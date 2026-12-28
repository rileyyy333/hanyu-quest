// speech.js — đọc (TTS), nhận dạng giọng nói (STT), chẩn đoán phát âm cho người Việt & chấm chính tả Pinyin
(function (root) {
  const DIG = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
  const T2S = {
    '嗎': '吗', '這': '这', '個': '个', '們': '们', '麼': '么', '說': '说', '請': '请', '謝': '谢',
    '對': '对', '沒': '没', '關': '关', '係': '系', '覺': '觉', '歡': '欢', '還': '还', '時': '时',
    '間': '间', '樣': '样', '問': '问', '題': '题', '寫': '写', '聽': '听', '讀': '读', '學': '学',
    '習': '习', '語': '语', '漢': '汉', '電': '电', '話': '话', '車': '车', '買': '买', '賣': '卖',
    '錢': '钱', '點': '点', '飯': '饭', '麵': '面', '館': '馆', '醫': '医', '藥': '药', '機': '机',
    '場': '场', '網': '网', '備': '备', '號': '号', '碼': '码', '練': '练', '試': '试', '銀': '银',
    '運': '运', '動': '动', '髮': '发', '護': '护', '養': '养', '貓': '猫', '節': '节', '圓': '圆',
    '夢': '梦', '戰': '战', '穫': '获', '獨': '独', '態': '态', '規': '规', '劃': '划', '〇': '零'
  };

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
      .replace(/./g, function (ch) { return T2S[ch] || ch; })
      .replace(/\d+/g, function (m) { return numToZh(m); })
      .replace(/两/g, '二')
      .replace(/[地得]/g, '的')
      .replace(/[她它]/g, '他')
      .replace(/嘛/g, '吗')
      .replace(/呐/g, '呢')
      .replace(/哩/g, '里')
      .replace(/[\s,.!?;:'"，。！？、；：“”‘’…\-（）()《》「」【】～·/[\]]/g, '')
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

  // 分档评分：2字短词需全对才拿≥2星（防止"你好→你们"蒙混过关），3-5字严格，长句按比例
  function starsFor(sim, targetLen) {
    if (targetLen && targetLen <= 2) {
      if (sim >= 0.9) return 3;
      if (sim >= 0.75) return 2;
      return sim >= 0.5 ? 1 : 0;
    }
    if (targetLen && targetLen <= 5) {
      if (sim >= 0.85) return 3;
      if (sim >= 0.72) return 2;
      return sim >= 0.45 ? 1 : 0;
    }
    if (sim >= 0.85) return 3;
    if (sim >= 0.65) return 2;
    return sim >= 0.4 ? 1 : 0;
  }

  // 针对越南学习者的发音难点启发式诊断
  function diagnose(heard, target, targetPy) {
    const py = String(targetPy || '').toLowerCase();
    const tips = [];
    if (/(zh|ch|sh|r)[aeiouüv]/.test(py)) {
      tips.push('Âm uốn lưỡi (zh/ch/sh/r): cong đầu lưỡi lên vòm miệng, khác tr/s tiếng Việt.');
    }
    if (/[jqx][iüuv]/.test(py)) {
      tips.push('Âm mặt lưỡi (j/q/x): kéo nhẹ khóe miệng sang hai bên; u sau j/q/x đọc tròn môi như ü.');
    }
    if (/[üǖǘǚǜ]/.test(py) || /yu/.test(py)) {
      tips.push('Âm ü: chu tròn môi như chữ “u” nhưng phát âm “i”.');
    }
    if (/\b[ptk]/.test(py)) {
      tips.push('Âm bật hơi (p/t/k): bật luồng hơi rõ ra ngoài, phân biệt với b/d/g không bật hơi.');
    }
    if (!tips.length) {
      tips.push('Chú ý thanh 2 (đi lên dứt khoát) và thanh 3 (hạ thấp giọng) rõ ràng hơn nhé!');
    }
    return tips[0];
  }

  // 拼音听写评分（支持带声调 nǐ hǎo、数字声调 ni3 hao3、以及无声调容错）
  const TONE_MAP = {
    'ā': ['a', 1], 'á': ['a', 2], 'ǎ': ['a', 3], 'à': ['a', 4],
    'ē': ['e', 1], 'é': ['e', 2], 'ě': ['e', 3], 'è': ['e', 4],
    'ī': ['i', 1], 'í': ['i', 2], 'ǐ': ['i', 3], 'ì': ['i', 4],
    'ō': ['o', 1], 'ó': ['o', 2], 'ǒ': ['o', 3], 'ò': ['o', 4],
    'ū': ['u', 1], 'ú': ['u', 2], 'ǔ': ['u', 3], 'ù': ['u', 4],
    'ǖ': ['v', 1], 'ǘ': ['v', 2], 'ǚ': ['v', 3], 'ǜ': ['v', 4], 'ü': ['v', 0]
  };
  function stripPinyin(str, keepTones) {
    const raw = String(str || '').toLowerCase().replace(/[,.!?;:'"，。！？、；：“”‘’\-]/g, ' ').trim();
    if (!raw) return '';
    let out = '';
    for (let i = 0; i < raw.length; i++) {
      const ch = raw[i];
      if (TONE_MAP[ch]) {
        out += TONE_MAP[ch][0] + (keepTones && TONE_MAP[ch][1] ? String(TONE_MAP[ch][1]) : '');
      } else {
        out += ch;
      }
    }
    if (!keepTones) out = out.replace(/[1-5]/g, '');
    return out.replace(/\s+/g, '');
  }
  function gradePinyin(userInput, targetPy) {
    const baseUser = stripPinyin(userInput, false);
    const baseTarget = stripPinyin(targetPy, false);
    if (!baseUser || !baseTarget) return { ok: false, exactTone: false, sim: 0 };
    const sim = 1 - lev(baseUser, baseTarget) / Math.max(baseUser.length, baseTarget.length);
    const toneUser = stripPinyin(userInput, true);
    const toneTarget = stripPinyin(targetPy, true);
    const exactTone = toneUser === toneTarget;
    return { ok: sim >= 0.85, exactTone: exactTone, sim: sim };
  }

  // 检测 Zalo / Facebook / Instagram / Line / TikTok 内置浏览器
  function inAppBrowser() {
    if (typeof navigator === 'undefined') return null;
    const ua = navigator.userAgent || '';
    if (/Zalo/i.test(ua)) return 'Zalo';
    if (/FBAN|FBAV/i.test(ua)) return 'Facebook';
    if (/Instagram/i.test(ua)) return 'Instagram';
    if (/Line\//i.test(ua)) return 'Line';
    return null;
  }

  const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
  const hasTTS = typeof window !== 'undefined' && 'speechSynthesis' in window;
  let voice = null, activeRec = null, voiceListeners = [];
  let currentUtterance = null, speakDelayTimer = null, turnSeqTimer = null, speakToken = 0, ttsUnlocked = false;

  function pickVoice() {
    if (!hasTTS) return;
    const vs = speechSynthesis.getVoices();
    const prev = !!voice;
    const isCantonese = function (v) { return /yue|zh[-_]HK|cantonese|hong\s*kong/i.test(v.lang + ' ' + v.name); };
    voice =
      vs.find(function (v) { return /(zh|cmn)[-_](Hans[-_])?CN/i.test(v.lang) && !isCantonese(v); }) ||
      vs.find(function (v) { return /(zh|cmn)[-_](Hans|SG)/i.test(v.lang) && !isCantonese(v); }) ||
      vs.find(function (v) { return /^(zh|cmn)\b/i.test(v.lang) && !isCantonese(v); }) || null;
    if (!prev && voice) voiceListeners.forEach(function (fn) { try { fn(); } catch (e) {} });
  }
  if (hasTTS) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }

  // iOS Safari 首次用户手势解锁 TTS 队列
  function unlockTTS() {
    if (ttsUnlocked || !hasTTS) return;
    ttsUnlocked = true;
    try {
      const u = new SpeechSynthesisUtterance('');
      u.volume = 0;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  if (typeof document !== 'undefined') {
    const onceUnlock = function () {
      unlockTTS();
      document.removeEventListener('pointerdown', onceUnlock);
      document.removeEventListener('touchstart', onceUnlock);
      document.removeEventListener('keydown', onceUnlock);
    };
    document.addEventListener('pointerdown', onceUnlock, { passive: true });
    document.addEventListener('touchstart', onceUnlock, { passive: true });
    document.addEventListener('keydown', onceUnlock);
  }

  function stop() {
    speakToken++;
    clearTimeout(speakDelayTimer);
    clearTimeout(turnSeqTimer);
    currentUtterance = null;
    if (hasTTS && (speechSynthesis.speaking || speechSynthesis.pending)) {
      try { speechSynthesis.cancel(); } catch (e) {}
    }
    if (activeRec) { try { activeRec.abort(); } catch (e) {} activeRec = null; }
  }

  function speakSingle(text, rate, pitch, onEnd, myToken) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'zh-CN';
    u.rate = rate || 0.85;
    if (typeof pitch === 'number') u.pitch = pitch;
    if (voice) u.voice = voice;
    currentUtterance = u; // 防止 Chrome GC 吞掉 onend
    let finished = false;
    const finish = function () {
      if (finished) return;
      finished = true;
      clearTimeout(guard);
      if (currentUtterance === u) currentUtterance = null;
      if (myToken === speakToken && typeof onEnd === 'function') onEnd();
    };
    const guard = setTimeout(finish, Math.max(3000, Math.ceil(String(text || '').length * (420 / Math.max(0.5, rate || 0.85))) + 1500));
    u.onend = finish;
    u.onerror = finish;
    try {
      if (speechSynthesis.paused) speechSynthesis.resume();
      speechSynthesis.speak(u);
    } catch (e) { finish(); }
  }

  function speak(text, rate, onEnd) {
    if (activeRec) { try { activeRec.abort(); } catch (e) {} activeRec = null; }
    speakToken++;
    const myToken = speakToken;
    clearTimeout(speakDelayTimer);
    clearTimeout(turnSeqTimer);
    if (!hasTTS) {
      if (typeof onEnd === 'function') speakDelayTimer = setTimeout(onEnd, 1100);
      return;
    }
    const busy = speechSynthesis.speaking || speechSynthesis.pending;
    if (busy) {
      try { speechSynthesis.cancel(); } catch (e) {}
      speakDelayTimer = setTimeout(function () {
        if (myToken === speakToken) speakSingle(text, rate, 1.0, onEnd, myToken);
      }, 55);
    } else {
      speakSingle(text, rate, 1.0, onEnd, myToken);
    }
  }

  // HSK 模拟考多角色对话分轮播报（男声/女声/提问不同音高 + 420ms 停顿）
  function speakTurns(turns, rate, onEnd) {
    if (!Array.isArray(turns) || !turns.length) {
      if (typeof onEnd === 'function') onEnd();
      return;
    }
    if (activeRec) { try { activeRec.abort(); } catch (e) {} activeRec = null; }
    speakToken++;
    const myToken = speakToken;
    clearTimeout(speakDelayTimer);
    clearTimeout(turnSeqTimer);
    if (!hasTTS) {
      if (typeof onEnd === 'function') speakDelayTimer = setTimeout(onEnd, 1200);
      return;
    }
    const busy = speechSynthesis.speaking || speechSynthesis.pending;
    if (busy) {
      try { speechSynthesis.cancel(); } catch (e) {}
    }
    let idx = 0;
    function nextTurn() {
      if (myToken !== speakToken) return;
      if (idx >= turns.length) {
        if (typeof onEnd === 'function') onEnd();
        return;
      }
      const turn = turns[idx++];
      const pitch = turn.role === 'M' ? 0.88 : turn.role === 'F' ? 1.14 : 1.0;
      speakSingle(turn.text, rate || 0.88, pitch, function () {
        if (myToken !== speakToken) return;
        turnSeqTimer = setTimeout(nextTurn, 420);
      }, myToken);
    }
    if (busy) speakDelayTimer = setTimeout(nextTurn, 60);
    else nextTurn();
  }

  function listen(target) {
    return new Promise(function (resolve) {
      if (!SR) return resolve({ error: 'unsupported', heard: '', sim: 0, stars: 0 });
      speakToken++;
      clearTimeout(speakDelayTimer);
      clearTimeout(turnSeqTimer);
      if (hasTTS && (speechSynthesis.speaking || speechSynthesis.pending)) {
        try { speechSynthesis.cancel(); } catch (e) {}
      }
      if (activeRec) { try { activeRec.abort(); } catch (e) {} activeRec = null; }
      const r = new SR();
      activeRec = r;
      r.lang = 'zh-CN'; r.maxAlternatives = 3; r.interimResults = false;
      const targetLen = normalize(target).length;
      const timeoutMs = Math.max(7500, Math.min(16000, 4500 + targetLen * 500));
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
      }, timeoutMs);
      r.onresult = function (e) {
        if (!e.results || !e.results[0] || !e.results[0].length) return;
        let best = -1, heard = '';
        const limit = Math.min(2, e.results[0].length);
        for (let i = 0; i < limit; i++) {
          const alt = e.results[0][i];
          const t = alt.transcript;
          let s = similarity(t, target);
          if (typeof alt.confidence === 'number' && alt.confidence > 0 && alt.confidence < 0.35) {
            s = s * 0.85;
          }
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

  const api = {
    numToZh, normalize, similarity, starsFor, diagnose, gradePinyin, inAppBrowser,
    speak, speakTurns, listen, stop,
    hasTTS: hasTTS, hasSTT: !!SR, hasVoice: function () { return !!voice; },
    onVoiceReady: function (fn) { if (typeof fn === 'function') voiceListeners.push(fn); }
  };
  if (typeof module !== 'undefined') module.exports = api; else root.Speech = api;
})(typeof window !== 'undefined' ? window : this);
