// speech.js — đọc (TTS) và nhận dạng giọng nói (STT) bằng trình duyệt / 语音朗读与识别
(function (root) {
  const DIG = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];

  // Chuyển số Ả Rập sang tiếng Trung đúng ngữ pháp (88 -> 八十八, 24 -> 二十四, 10 -> 十)
  function numToZh(n) {
    n = parseInt(n, 10);
    if (isNaN(n)) return '';
    if (n === 0) return '零';
    if (n < 10) return DIG[n];
    if (n < 20) return '十' + (n % 10 ? DIG[n % 10] : '');
    if (n < 100) return DIG[Math.floor(n / 10)] + '十' + (n % 10 ? DIG[n % 10] : '');
    if (n < 1000) {
      const h = Math.floor(n / 100), rem = n % 100;
      if (!rem) return DIG[h] + '百';
      if (rem < 10) return DIG[h] + '百零' + DIG[rem];
      return DIG[h] + '百' + (rem < 20 ? '一' : '') + numToZh(rem);
    }
    return String(n).replace(/[0-9]/g, function (d) { return DIG[+d]; });
  }

  function normalize(t) {
    return String(t || '')
      .replace(/\d+/g, function (m) { return numToZh(m); })
      .replace(/两/g, '二')
      .replace(/[地得]/g, '的')
      .replace(/[她它]/g, '他')
      .replace(/[\s,.!?;:'"，。！？、；：“”‘’…\-]/g, '')
      .toLowerCase();
  }

  function lev(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = []; for (let j = 0; j <= n; j++) prev[j] = j;
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++)
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  function similarity(heard, target) {
    const a = normalize(heard), b = normalize(target);
    if (!a || !b) return 0;
    return 1 - lev(a, b) / Math.max(a.length, b.length);
  }
  function starsFor(sim, targetLen) {
    if (sim >= 0.85) return 3;
    if (sim >= 0.65 || (targetLen && targetLen <= 2 && sim >= 0.5)) return 2;
    return sim >= 0.4 ? 1 : 0;
  }

  const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
  const hasTTS = typeof window !== 'undefined' && 'speechSynthesis' in window;
  let voice = null, activeRec = null, voiceListeners = [];

  function pickVoice() {
    if (!hasTTS) return;
    const vs = speechSynthesis.getVoices();
    const prev = !!voice;
    voice = vs.find(function (v) { return /zh[-_]CN/i.test(v.lang); }) ||
      vs.find(function (v) { return /^zh/i.test(v.lang); }) || null;
    if (!prev && voice) voiceListeners.forEach(function (fn) { try { fn(); } catch (e) {} });
  }
  if (hasTTS) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }

  function stop() {
    if (hasTTS) try { speechSynthesis.cancel(); } catch (e) {}
    if (activeRec) { try { activeRec.abort(); } catch (e) {} activeRec = null; }
  }

  function speak(text, rate, onEnd) {
    if (activeRec) { try { activeRec.abort(); } catch (e) {} activeRec = null; }
    if (!hasTTS) {
      if (typeof onEnd === 'function') setTimeout(onEnd, 1100);
      return;
    }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'zh-CN'; u.rate = rate || 0.85;
    if (voice) u.voice = voice;
    if (typeof onEnd === 'function') {
      let called = false;
      const done = function () { if (!called) { called = true; onEnd(); } };
      u.onend = done;
      u.onerror = done;
    }
    speechSynthesis.speak(u);
  }

  function listen(target) {
    return new Promise(function (resolve) {
      if (!SR) return resolve({ error: 'unsupported', heard: '', sim: 0, stars: 0 });
      stop();
      const r = new SR();
      activeRec = r;
      r.lang = 'zh-CN'; r.maxAlternatives = 5; r.interimResults = false;
      const targetLen = normalize(target).length;
      let done = false, watchdog = null;
      function fin(o) {
        if (!done) {
          done = true;
          if (watchdog) { clearTimeout(watchdog); watchdog = null; }
          if (activeRec === r) activeRec = null;
          resolve(o);
        }
      }
      watchdog = setTimeout(function () {
        try { r.stop(); } catch (e) {}
        fin({ error: 'timeout', heard: '', sim: 0, stars: 0 });
      }, 9000);
      r.onresult = function (e) {
        if (!e.results || !e.results[0] || !e.results[0].length) return;
        let best = -1, heard = '';
        for (let i = 0; i < e.results[0].length; i++) {
          const t = e.results[0][i].transcript, s = similarity(t, target);
          if (s > best) { best = s; heard = t; }
        }
        const score = Math.max(0, best);
        fin({ heard: heard, sim: score, stars: starsFor(score, targetLen) });
      };
      r.onerror = function (e) { fin({ error: e.error || 'error', heard: '', sim: 0, stars: 0 }); };
      r.onend = function () { fin({ error: 'no-speech', heard: '', sim: 0, stars: 0 }); };
      try { r.start(); } catch (e) { fin({ error: 'error', heard: '', sim: 0, stars: 0 }); }
    });
  }

  const api = { numToZh, normalize, similarity, starsFor, speak, listen, stop,
    hasTTS: hasTTS, hasSTT: !!SR, hasVoice: function () { return !!voice; },
    onVoiceReady: function (fn) { if (typeof fn === 'function') voiceListeners.push(fn); } };
  if (typeof module !== 'undefined') module.exports = api; else root.Speech = api;
})(typeof window !== 'undefined' ? window : this);
