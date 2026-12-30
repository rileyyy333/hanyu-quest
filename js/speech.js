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
    '夢': '梦', '戰': '战', '穫': '获', '獨': '独', '態': '态', '規': '规', '劃': '划', '〇': '零',
    '書': '书', '開': '开', '門': '门', '給': '给', '過': '过', '來': '来', '會': '会', '經': '经',
    '認': '认', '識': '识', '幫': '帮', '讓': '让', '從': '从', '進': '进', '種': '种', '張': '张',
    '塊': '块', '樂': '乐', '準': '准', '預': '预', '約': '约', '週': '周', '環': '环', '境': '境',
    '廳': '厅', '腦': '脑', '選': '选', '擇': '择', '決': '决', '驗': '验', '視': '视', '慣': '惯',
    '聯': '联', '繫': '系', '難': '难', '價': '价', '質': '质', '遊': '游', '長': '长', '東': '东',
    '見': '见', '愛': '爱', '親': '亲', '實': '实', '際': '际', '體': '体', '圖': '图', '辦': '办'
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
    // 年份 1900-2099 按逐位读（如 2026 -> 二零二六），其余千位金额/数量按中文千位读（如 1500 -> 一千五百）
    if (n < 10000 && !(n >= 1900 && n <= 2099)) {
      const th = Math.floor(n / 1000), rem = n % 1000;
      if (!rem) return DIG[th] + '千';
      if (rem < 100) return DIG[th] + '千零' + (rem >= 10 && rem < 20 ? '一' : '') + numToZh(rem);
      return DIG[th] + '千' + numToZh(rem);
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
      .replace(/[呀哇]/g, '啊')
      .replace(/嘛/g, '吗')
      .replace(/呐/g, '呢')
      .replace(/哩/g, '里')
      .replace(/([\u4e00-\u9fff])儿(?![童女孙子科])/g, '$1')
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

  // 拼音听写与声调规范化（先去声调辅助 diagnose，并将音节声调数字统一挪到音节末尾，使 hao3 === hǎo）
  const TONE_MAP = {
    'ā': ['a', 1], 'á': ['a', 2], 'ǎ': ['a', 3], 'à': ['a', 4],
    'ē': ['e', 1], 'é': ['e', 2], 'ě': ['e', 3], 'è': ['e', 4],
    'ī': ['i', 1], 'í': ['i', 2], 'ǐ': ['i', 3], 'ì': ['i', 4],
    'ō': ['o', 1], 'ó': ['o', 2], 'ǒ': ['o', 3], 'ò': ['o', 4],
    'ū': ['u', 1], 'ú': ['u', 2], 'ǔ': ['u', 3], 'ù': ['u', 4],
    'ǖ': ['v', 1], 'ǘ': ['v', 2], 'ǚ': ['v', 3], 'ǜ': ['v', 4], 'ü': ['v', 0]
  };
  function stripPinyinKeepSpaces(str) {
    const raw = String(str || '').toLowerCase();
    let out = '';
    for (let i = 0; i < raw.length; i++) {
      const ch = raw[i];
      out += TONE_MAP[ch] ? TONE_MAP[ch][0] : ch;
    }
    return out;
  }

  // 针对越南学习者的发音难点启发式诊断（先剥离声调再精准匹配，并结合 heard/target 差异）
  function diagnose(heard, target, targetPy) {
    const py = stripPinyinKeepSpaces(targetPy);
    const h = normalize(heard), t = normalize(target);
    const tips = [];
    if (/(zh|ch|sh|r)[aeiouv]/.test(py)) {
      tips.push('Âm uốn lưỡi (zh/ch/sh/r): cong đầu lưỡi lên vòm miệng, khác tr/s tiếng Việt.');
    }
    if (/[jqx][iuv]/.test(py)) {
      tips.push('Âm mặt lưỡi (j/q/x): kéo nhẹ khóe miệng sang hai bên; u sau j/q/x đọc tròn môi như ü.');
    }
    if (/v/.test(py) || /\byu/.test(py) || /(^|[^a-z])yu/.test(py)) {
      tips.push('Âm ü: chu tròn môi như chữ “u” nhưng phát âm “i”.');
    }
    if (/(^|[\s'-])[ptk][aeiouv]/.test(py)) {
      tips.push('Âm bật hơi (p/t/k): bật luồng hơi rõ ra ngoài, phân biệt với b/d/g không bật hơi.');
    }
    if (h && t && h.length < t.length * 0.7) {
      return 'Đọc chậm và đủ âm tiết hơn một chút nhé — ' + (tips[0] || 'Chú ý rõ thanh điệu từng chữ.');
    }
    if (!tips.length) {
      tips.push('Chú ý thanh 2 (đi lên dứt khoát) và thanh 3 (hạ thấp giọng) rõ ràng hơn nhé!');
    }
    return tips[0];
  }

  function normalizeSyllableTones(token) {
    let base = '', tone = '';
    for (let i = 0; i < token.length; i++) {
      const ch = token[i];
      if (TONE_MAP[ch]) {
        base += TONE_MAP[ch][0];
        if (TONE_MAP[ch][1]) tone = String(TONE_MAP[ch][1]);
      } else if (ch >= '1' && ch <= '5') {
        tone = ch === '5' ? '' : ch;
      } else if (ch >= 'a' && ch <= 'z') {
        base += ch;
      }
    }
    return base + tone;
  }

  function stripPinyin(str, keepTones) {
    const raw = String(str || '').toLowerCase().replace(/[,.!?;:'"，。！？、；：“”‘’\-]/g, ' ').trim();
    if (!raw) return '';
    if (!keepTones) {
      return stripPinyinKeepSpaces(raw).replace(/[1-5\s]/g, '');
    }
    // 按空格拆词；若为连写拼音（如 péngyou / hǎochī），按声调元音/数字切分音节并把声调移至音节末
    const words = raw.split(/\s+/).filter(Boolean);
    const out = [];
    const sylRe = /(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?[a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]+(?:ng|n|r)?[1-5]?/g;
    words.forEach(function (w) {
      const parts = w.match(sylRe);
      if (parts && parts.length > 1) {
        parts.forEach(function (p) { out.push(normalizeSyllableTones(p)); });
      } else {
        out.push(normalizeSyllableTones(w));
      }
    });
    return out.join('');
  }
  function gradePinyin(userInput, targetPy) {
    const rawUser = String(userInput || '').trim();
    const baseUser = stripPinyin(rawUser, false);
    const baseTarget = stripPinyin(targetPy, false);
    if (!baseUser || !baseTarget) return { ok: false, exactTone: false, toneWrong: false, sim: 0 };
    const simV = 1 - lev(baseUser, baseTarget) / Math.max(baseUser.length, baseTarget.length);
    // 手机键盘容错：允许用户用 u 代替 ü/v（如 luyou 对应 lǚyóu）
    const uUser = baseUser.replace(/v/g, 'u'), uTarget = baseTarget.replace(/v/g, 'u');
    const simU = 1 - lev(uUser, uTarget) / Math.max(uUser.length, uTarget.length);
    const sim = Math.max(simV, simU);
    const toneUser = stripPinyin(rawUser, true);
    const toneTarget = stripPinyin(targetPy, true);
    const hasToneInput = /[1-4āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(rawUser.toLowerCase());
    const exactTone = toneUser === toneTarget || toneUser.replace(/v/g, 'u') === toneTarget.replace(/v/g, 'u');
    const ok = sim >= 0.85;
    return { ok: ok, exactTone: exactTone, toneWrong: ok && hasToneInput && !exactTone, sim: sim };
  }

  // 检测 Zalo / Facebook / Instagram / Line / TikTok 内置浏览器
  function inAppBrowser() {
    if (typeof navigator === 'undefined') return null;
    const ua = navigator.userAgent || '';
    if (/Zalo/i.test(ua)) return 'Zalo';
    if (/FBAN|FBAV/i.test(ua)) return 'Facebook';
    if (/Instagram/i.test(ua)) return 'Instagram';
    if (/Line\//i.test(ua)) return 'Line';
    if (/TikTok|BytedanceWebview|Musical_ly/i.test(ua)) return 'TikTok';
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
      const wasSpeaking = hasTTS && (speechSynthesis.speaking || speechSynthesis.pending);
      if (wasSpeaking) {
        try { speechSynthesis.cancel(); } catch (e) {}
      }
      if (activeRec) { try { activeRec.abort(); } catch (e) {} activeRec = null; }
      const r = new SR();
      activeRec = r;
      r.lang = 'zh-CN'; r.maxAlternatives = 3; r.interimResults = false;
      const targetLen = normalize(target).length;
      const timeoutMs = Math.max(7500, Math.min(16000, 4500 + targetLen * 500));
      let done = false, watchdog = null, startDelay = null;
      function fin(o) {
        if (!done) {
          done = true;
          if (startDelay) { clearTimeout(startDelay); startDelay = null; }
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
        const limit = Math.min(3, e.results[0].length);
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
      const startRec = function () {
        if (done || activeRec !== r) return;
        try { r.start(); } catch (e) { fin({ error: 'error', heard: '', sim: 0, stars: 0 }); }
      };
      if (wasSpeaking) startDelay = setTimeout(startRec, 120);
      else startRec();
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
