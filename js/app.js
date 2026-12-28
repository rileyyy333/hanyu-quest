// app.js — Strawberry/Cream 双主题 + 护眼夜 + 串行弹窗队列 + 实时连击 + 键盘快捷键
(function () {
  const C = window.Core, Sp = window.Speech, Sfx = window.Sfx, DATA = window.GAME_DATA, Mock = window.MockExam, Ic = window.Icons, I = Ic.I, Chibi = window.Chibi;
  let S = C.Store.load();
  const $app = document.getElementById('app');
  let screen = 'home', run = null, tab = 'home', mockRun = null, mockTick = null, mockPaused = false;
  let popupQueue = [], popupOpen = false, pendingTimers = [], activePopupClosers = [];

  // Chế độ màu (Dâu tây / Kem sữa) + Sáng / Đêm dịu mắt
  const THEME_KEY = 'hanyuquest_theme', PALETTE_KEY = 'hanyuquest_palette';
  let theme = 'light', palette = 'strawberry';
  try {
    theme = localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
    palette = localStorage.getItem(PALETTE_KEY) === 'cream' ? 'cream' : 'strawberry';
  } catch (e) {}
  function applyTheme(t, p) {
    if (t) theme = t;
    if (p) palette = p;
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-palette', palette);
    try { localStorage.setItem(THEME_KEY, theme); localStorage.setItem(PALETTE_KEY, palette); } catch (e) {}
  }
  applyTheme(theme, palette);

  function themeBtnHtml() {
    const isDark = theme === 'dark', isCream = palette === 'cream';
    return '<div class="theme-controls">' +
      '<button type="button" class="theme-toggle" id="paletteBtn" aria-label="Đổi màu chủ đề">' +
      '<span class="swatch ' + (isCream ? 'cream' : 'strawberry') + '"></span><span>' + (isCream ? 'Kem · 奶油' : 'Dâu · 草莓') + '</span></button>' +
      '<button type="button" class="theme-toggle" id="themeBtn" aria-label="Đổi chế độ sáng tối">' +
      (isDark ? I.moon(15) + '<span>Đêm · 夜</span>' : I.sun(15) + '<span>Sáng · 日</span>') + '</button></div>';
  }
  function bindThemeBtn() {
    const b = document.getElementById('themeBtn');
    if (b) b.onclick = function () {
      applyTheme(theme === 'dark' ? 'light' : 'dark');
      Sfx.tap();
      toast(theme === 'dark' ? 'Chế độ Đêm dịu mắt · 夜间护眼模式' : 'Chế độ Sáng · 日间模式');
      render();
    };
    const pb = document.getElementById('paletteBtn');
    if (pb) pb.onclick = function () {
      applyTheme(null, palette === 'strawberry' ? 'cream' : 'strawberry');
      Sfx.tap();
      toast(palette === 'strawberry' ? 'Chủ đề Dâu tây · 草莓粉主题' : 'Chủ đề Kem sữa · 奶油柿主题');
      render();
    };
    $app.querySelectorAll('[data-set-palette]').forEach(function (el) {
      el.onclick = function () {
        applyTheme(null, el.dataset.setPalette);
        Sfx.tap();
        toast(palette === 'strawberry' ? 'Chủ đề Dâu tây · 草莓粉主题' : 'Chủ đề Kem sữa · 奶油柿主题');
        render();
      };
    });
  }

  function save() { C.Store.save(S); }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function cap(t) { t = String(t || ''); return t ? t.charAt(0).toUpperCase() + t.slice(1) : ''; }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function toast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.remove('hidden'); clearTimeout(toast.h); toast.h = setTimeout(function () { t.classList.add('hidden'); }, 2800); }
  function today() { return C.todayStr(); }
  function clearFocus() { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); }
  function addTimer(fn, ms) { const id = setTimeout(fn, ms); pendingTimers.push(id); return id; }
  function clearTimers() { pendingTimers.forEach(clearTimeout); pendingTimers = []; }

  // 串行弹窗队列：防止奖励弹窗重叠，统一锁定滚动、焦点循环与 Esc 回调
  function openPopupBox(html, onBind, onCancel) {
    const prevFocus = document.activeElement;
    clearFocus();
    popupOpen = true;
    document.body.style.overflow = 'hidden';
    const d = document.createElement('div');
    d.className = 'popup';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-modal', 'true');
    d.innerHTML = '<div class="box">' + html + '</div>';
    document.body.appendChild(d);
    let closed = false;
    function close(fromEsc) {
      if (closed) return;
      closed = true;
      document.removeEventListener('keydown', onKey);
      const idx = activePopupClosers.indexOf(close);
      if (idx >= 0) activePopupClosers.splice(idx, 1);
      d.remove();
      if (!document.querySelector('.popup')) {
        document.body.style.overflow = '';
        popupOpen = false;
      }
      if (fromEsc && typeof onCancel === 'function') onCancel();
      if (prevFocus && prevFocus.focus && document.contains(prevFocus)) {
        try { prevFocus.focus(); } catch (e) {}
      }
      if (!popupOpen && popupQueue.length) {
        const nextFn = popupQueue.shift();
        addTimer(nextFn, 160);
      }
    }
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); close(true); return; }
      if (e.key === 'Tab') {
        const btns = Array.prototype.slice.call(d.querySelectorAll('button:not(:disabled), [tabindex]:not([tabindex="-1"])'));
        if (!btns.length) return;
        const first = btns[0], last = btns[btns.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    activePopupClosers.push(close);
    d.addEventListener('click', function (e) { if (e.target === d) close(true); });
    document.addEventListener('keydown', onKey);
    onBind(d, function () { close(false); });
    const firstBtn = d.querySelector('button:not(:disabled)');
    if (firstBtn) try { firstBtn.focus(); } catch (e) {}
  }
  function enqueuePopup(fn) {
    if (popupOpen) popupQueue.push(fn);
    else fn();
  }
  function clearPopups() {
    clearTimers();
    if (mockTick) { clearInterval(mockTick); mockTick = null; }
    mockPaused = false;
    popupQueue = [];
    activePopupClosers.slice().forEach(function (fn) { fn(false); });
    document.querySelectorAll('.popup').forEach(function (el) { el.remove(); });
    document.body.style.overflow = '';
    popupOpen = false;
  }

  function modal(title, bodyHtml, buttons, onCancel) {
    openPopupBox(
      '<h2>' + esc(title) + '</h2><div style="margin:12px 0;color:var(--ink-muted)">' + bodyHtml + '</div>' +
      '<div class="row" style="margin-top:14px">' + buttons.map(function (b, i) {
        return '<button type="button" class="btn ' + (b.cls || '') + ' grow" style="margin:0" data-mb="' + i + '">' + esc(b.text) + '</button>';
      }).join('') + '</div>',
      function (d, close) {
        d.querySelectorAll('[data-mb]').forEach(function (el) {
          el.onclick = function () { close(); if (buttons[+el.dataset.mb].fn) buttons[+el.dataset.mb].fn(); };
        });
      },
      onCancel
    );
  }

  // 键盘快捷键：A/B/C/D 或 1/2/3/4 快速选答，Enter 推进下一步
  document.addEventListener('keydown', function (e) {
    if (popupOpen || e.ctrlKey || e.metaKey || e.altKey) return;
    const ae = document.activeElement;
    if (ae && (['INPUT', 'TEXTAREA', 'SELECT'].indexOf(ae.tagName) >= 0 || ae.isContentEditable)) return;
    if (e.key === 'Enter' && screen === 'level' && (!ae || ae.tagName !== 'BUTTON')) {
      const nx = document.getElementById('nx');
      if (nx && !nx.disabled) { e.preventDefault(); nx.click(); return; }
    }
    const map = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
    const idx = map[String(e.key || '').toLowerCase()];
    if (idx !== undefined && (screen === 'level' || screen === 'mockRun')) {
      const opts = $app.querySelectorAll('.opt:not(:disabled)');
      if (opts[idx]) opts[idx].click();
    }
  });

  function avatar(size, mode) {
    if (S.char === 'char_nhu') {
      const m = mode || (size >= 120 ? 'showcase' : 'home');
      const s = m === 'showcase' ? 200 : m === 'celebrate' ? 116 : 96;
      return '<div class="mascot-wrap chibi-wrap chibi-loading" style="width:' + s + 'px;height:' + s + 'px" title="Chạm để thả tim · 点击比心">' +
        '<canvas class="chibi-canvas" data-chibi="1" data-chibi-mode="' + m + '" width="640" height="640" role="button" tabindex="0" aria-label="Bé Như — Chạm để thả tim · 小如，点击比心"></canvas></div>';
    }
    return '<div class="mascot-wrap">' + Ic.mascot(S.char, S.equip.hat, S.equip.top, size || 84) + '</div>';
  }
  function titleBadgeHtml() {
    const it = S.title ? C.ITEMS[S.title] : null;
    if (!it) return '<span class="badge-tag">' + I.sparkle(14) + ' Người mới · 新手</span>';
    return '<span class="title-pill">' + Ic.titleArt(S.title, 20) + '<span>' + esc(it.zh) + ' · ' + esc(it.vi) + '</span></span>';
  }
  const LETTERS = ['A', 'B', 'C', 'D'];

  function nav() {
    const tabs = [
      ['home', I.home(22), 'Nhà'],
      ['map', I.map(22), 'Bản đồ'],
      ['char', I.user(22), 'Nhân vật'],
      ['rewards', I.gift(22), 'Điểm danh']
    ];
    return '<div class="nav-wrap"><nav class="nav" aria-label="Điều hướng chính">' + tabs.map(function (t) {
      return '<button type="button" class="' + (tab === t[0] ? 'on' : '') + '" aria-current="' + (tab === t[0] ? 'page' : 'false') + '" data-go="' + t[0] + '">' + t[1] + '<span>' + t[2] + '</span></button>';
    }).join('') + '</nav></div>';
  }
  function bindNav() {
    $app.querySelectorAll('[data-go]').forEach(function (b) {
      b.onclick = function () { Sp.stop(); clearPopups(); tab = b.dataset.go; screen = tab; render(); };
    });
  }

  // ---------- Chào mừng & Định cấp ----------
  function renderWelcome() {
    const starters = ['char_nhu', 'char_girl', 'char_boy'];
    $app.innerHTML = '<div class="card hero" style="text-align:center;padding:26px 20px">' +
      '<div style="margin-bottom:8px">' + avatar(112, 'celebrate') + '</div>' +
      '<span class="badge-tag">HSK 3–4 · Nghe &amp; Nói</span>' +
      '<h1 style="margin-top:10px">Hán Ngữ Phiêu Lưu</h1>' +
      '<p class="muted" style="margin-top:4px">汉语冒险 · Học tiếng Trung qua hành trình vui nhộn</p>' +
      '<p style="margin-top:12px;font-size:14.5px">5 chặng phiêu lưu: gọi món, phố cổ, kết bạn, quán cà phê và chuyện tình yêu!</p>' +
      '<div style="text-align:left;font-weight:800;font-size:14px;margin-top:14px">Chọn nhân vật đồng hành · 选择初始角色</div>' +
      '<div class="starter-grid">' + starters.map(function (id) {
        const it = C.ITEMS[id];
        return '<button type="button" class="starter-btn ' + (S.char === id ? 'on' : '') + '" data-pick-char="' + id + '">' +
          Ic.itemArt(id, 42) + '<span>' + esc(it.zh) + '</span><small>' + esc(id === 'char_nhu' ? 'Đặc biệt' : it.vi) + '</small></button>';
      }).join('') + '</div>' +
      '<label for="nm" style="display:block;text-align:left;font-weight:800;font-size:14px;margin-top:14px">Tên của bạn · 你的名字</label>' +
      '<input id="nm" class="input" maxlength="24" placeholder="Nhập tên của bạn…">' +
      '<button type="button" class="btn" id="go">' + I.map(19) + ' Bắt đầu từ đầu · 从头开始</button>' +
      '<button type="button" class="btn alt" id="test">' + I.target(19) + ' Thi thử HSK 3–4 · HSK 3–4 模拟考</button></div>';
    if (Chibi) Chibi.mountAll($app);
    $app.querySelectorAll('[data-pick-char]').forEach(function (b) {
      b.onclick = function () { S.char = b.dataset.pickChar; Sfx.tap(); renderWelcome(); };
    });
    const startWith = function (goTest) {
      S.name = document.getElementById('nm').value.trim() || 'Bạn mới';
      save();
      if (goTest) openMockLobby(); else { screen = 'home'; render(); }
    };
    document.getElementById('go').onclick = function () { startWith(false); };
    document.getElementById('test').onclick = function () { startWith(true); };
    document.getElementById('nm').onkeydown = function (e) { if (e.key === 'Enter') startWith(false); };
  }

  // ---------- Thi thử chuẩn HSK 3 & HSK 4 (Mock Exam) ----------
  function stopMockTimer() {
    if (mockTick) { clearInterval(mockTick); mockTick = null; }
    mockPaused = false;
  }

  function openMockLobby() {
    Sp.stop(); clearTimers(); stopMockTimer(); clearPopups();
    screen = 'mockLobby'; render();
  }

  function renderMockLobby() {
    const best = Mock.loadBest();
    const list = [Mock.EXAMS.hsk3, Mock.EXAMS.hsk4];
    let h = '<div class="section-head mock-lobby-head"><div class="row grow" style="gap:10px">' +
      '<button type="button" class="btn ghost icon-btn" id="mq" aria-label="Quay lại">' + I.x(20) + '</button>' +
      '<div class="grow"><h2>Thi thử HSK 3–4</h2><small>模拟考试 · 听力 / 阅读 / 书写</small></div></div>' + themeBtnHtml() + '</div>';
    list.forEach(function (ex) {
      const b = best[ex.id];
      h += '<div class="card hero exam-card">' +
        '<div class="row between"><span class="badge-tag">' + esc(ex.id.toUpperCase()) + ' · 300 điểm</span>' +
        (b !== undefined ? '<span class="pill ' + (b >= 180 ? '' : 'honey') + '">Cao nhất: ' + b + '/300' + (b >= 180 ? ' ' + I.check(13) : '') + '</span>' : '<span class="pill">Chưa thi</span>') + '</div>' +
        '<h2 style="margin-top:8px">' + esc(ex.title) + ' · ' + esc(ex.viTitle) + '</h2>' +
        '<p class="muted" style="margin-top:4px">' + esc(ex.desc) + '</p>' +
        '<div class="exam-meta"><span class="pill">' + I.volume(14) + ' Nghe 5 câu</span><span class="pill">' + I.book(14) + ' Đọc 5 câu</span><span class="pill">' + I.check(14) + ' Viết 5 câu</span><span class="pill honey">' + I.clock(14) + ' ' + ex.mins + ' phút</span></div>' +
        '<button type="button" class="btn ' + (ex.id === 'hsk4' ? 'alt' : '') + '" data-start-mock="' + ex.id + '">' + I.target(18) + ' Bắt đầu thi · 开始考试</button></div>';
    });
    h += '<div class="card"><small>Đạt ≥ 180/300 ở đề HSK 3 sẽ tự động mở khóa 3 bản đồ đầu; đạt ≥ 180/300 ở đề HSK 4 mở khóa toàn bộ 5 bản đồ phiêu lưu!</small></div>';
    $app.innerHTML = h;
    bindThemeBtn();
    document.getElementById('mq').onclick = function () { screen = 'home'; tab = 'home'; render(); };
    $app.querySelectorAll('[data-start-mock]').forEach(function (b) {
      b.onclick = function () { startMockExam(b.dataset.startMock); };
    });
  }

  function startMockExam(examId) {
    Sp.stop(); clearTimers(); stopMockTimer(); clearPopups();
    const ex = Mock.EXAMS[examId];
    mockRun = {
      exam: ex,
      i: 0,
      answers: ex.questions.map(function (q) { return q.kind === 'order' ? [] : null; }),
      scriptOpen: {},
      secLeft: ex.mins * 60,
      result: null
    };
    mockTick = setInterval(function () {
      if (screen !== 'mockRun' || !mockRun) { stopMockTimer(); return; }
      if (mockPaused) return;
      mockRun.secLeft--;
      const el = document.getElementById('mockTimer');
      if (el) {
        el.textContent = fmtTime(mockRun.secLeft);
        if (mockRun.secLeft <= 60) el.classList.add('urgent');
      }
      if (mockRun.secLeft <= 0) { stopMockTimer(); submitMockExam(true); }
    }, 1000);
    screen = 'mockRun';
    renderMockRun({ autoPlay: true, scrollTop: true });
  }

  function fmtTime(sec) {
    sec = Math.max(0, sec);
    const m = Math.floor(sec / 60), s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function fmtCloze(text) {
    return esc(text).replace(/（\s*）/g, '<span class="cloze-blank">（&nbsp;&nbsp;）</span>');
  }

  function isMockAnswered(idx) {
    const a = mockRun.answers[idx], q = mockRun.exam.questions[idx];
    return Array.isArray(a) ? a.length === q.shuffled.length : a !== null && a !== undefined;
  }

  function countMockUnanswered() {
    let n = 0;
    for (let k = 0; k < mockRun.exam.questions.length; k++) {
      if (!isMockAnswered(k)) n++;
    }
    return n;
  }

  function goMockQuestion(idx) {
    Sp.stop(); clearTimers();
    mockRun.i = Math.max(0, Math.min(mockRun.exam.questions.length - 1, idx));
    renderMockRun({ autoPlay: true, scrollTop: true });
  }

  function renderMockRun(opts) {
    opts = opts || {};
    if (opts.scrollTop) { clearFocus(); window.scrollTo(0, 0); }
    const ex = mockRun.exam, q = ex.questions[mockRun.i], ans = mockRun.answers[mockRun.i];
    const total = ex.questions.length;
    const secName = { listen: '听力 · Nghe', read: '阅读 · Đọc', write: '书写 · Viết' };
    const scriptShown = !!mockRun.scriptOpen[mockRun.i];

    const secFirst = {
      listen: Math.max(0, ex.questions.findIndex(function (x) { return x.sec === 'listen'; })),
      read: Math.max(0, ex.questions.findIndex(function (x) { return x.sec === 'read'; })),
      write: Math.max(0, ex.questions.findIndex(function (x) { return x.sec === 'write'; }))
    };
    const isDark = theme === 'dark';

    let h = '<div class="row"><button type="button" class="btn ghost icon-btn" id="mQuit" aria-label="Thoát">' + I.x(20) + '</button>' +
      '<div class="grow"><div class="row between"><b class="lv-title">' + esc(ex.title) + ' (' + (mockRun.i + 1) + '/' + total + ')</b>' +
      '<div class="row" style="gap:6px"><button type="button" class="btn ghost icon-btn" id="mThemeBtn" aria-label="Đổi chế độ sáng tối" title="Sáng / Đêm · 日夜护眼">' + (isDark ? I.sun(18) : I.moon(18)) + '</button>' +
      '<span class="timer-pill' + (mockRun.secLeft <= 60 ? ' urgent' : '') + '" id="mockTimer" role="timer">' + fmtTime(mockRun.secLeft) + '</span></div></div>' +
      '<div class="progress"><i style="width:' + ((mockRun.i + 1) / total * 100) + '%"></i></div></div></div>' +
      '<div class="sec-tabs">' +
      '<button type="button" class="sec-tab ' + (q.sec === 'listen' ? 'on' : '') + '" data-jump-sec="' + secFirst.listen + '">1. 听力 Nghe</button>' +
      '<button type="button" class="sec-tab ' + (q.sec === 'read' ? 'on' : '') + '" data-jump-sec="' + secFirst.read + '">2. 阅读 Đọc</button>' +
      '<button type="button" class="sec-tab ' + (q.sec === 'write' ? 'on' : '') + '" data-jump-sec="' + secFirst.write + '">3. 书写 Viết</button></div>' +
      '<div class="q-nav" aria-label="Danh sách câu hỏi">';
    for (let k = 0; k < total; k++) {
      h += '<button type="button" class="q-dot' + (k === mockRun.i ? ' on' : '') + (isMockAnswered(k) ? ' done' : '') + '" data-jump-q="' + k + '" aria-label="Câu ' + (k + 1) + '"' + (k === mockRun.i ? ' aria-current="step"' : '') + '>' + (k + 1) + '</button>';
    }
    h += '</div>';

    h += '<div class="card"><div class="row between"><span class="badge-tag">' + secName[q.sec] + '</span><small>Câu ' + (mockRun.i + 1) + '/' + total + '</small></div>';

    if (q.sec === 'listen') {
      h += '<button type="button" class="audio-circle" id="msp" aria-label="Nghe đề bài">' + I.volume(32) + '</button>' +
        '<div class="listen-tools">' +
        '<button type="button" class="btn ghost small" id="mslow">' + I.volume(15) + ' 0.75x 慢速</button>' +
        '<button type="button" class="btn ghost small" id="mscript">' + I.eye(16) + (scriptShown ? ' Ẩn bản ghi · 隐藏' : ' Xem bản ghi · 原文') + '</button></div>' +
        '<div id="mscriptBox" class="' + (scriptShown ? '' : 'hidden ') + 'passage-box" style="text-align:left;margin-top:8px">' + esc(q.audio) + '</div>';
      if (q.kind === 'tf') {
        h += '<div class="passage-box">' + esc(q.statement) + '<div class="word-py" style="margin-top:4px">' + esc(q.statementPy) + '</div></div>' +
          '<div class="opts">' +
          '<button type="button" class="opt ' + (ans === true ? 'picked' : '') + '" data-tf="1" aria-pressed="' + (ans === true ? 'true' : 'false') + '">' + I.check(18) + ' Đúng · 对</button>' +
          '<button type="button" class="opt ' + (ans === false ? 'picked' : '') + '" data-tf="0" aria-pressed="' + (ans === false ? 'true' : 'false') + '">' + I.x(18) + ' Sai · 错</button></div>';
      } else {
        h += '<h3 style="margin:8px 0 4px">' + esc(q.q) + '</h3><div class="word-py" style="margin-bottom:8px">' + esc(q.qPy) + '</div>' +
          '<div class="opts single">' + q.opts.map(function (o, i) {
            return '<button type="button" class="opt zh ' + (ans === i ? 'picked' : '') + '" data-mo="' + i + '" aria-pressed="' + (ans === i ? 'true' : 'false') + '"><span class="opt-key">' + LETTERS[i] + '</span><span class="grow">' + esc(o) + '</span></button>';
          }).join('') + '</div>';
      }
    } else if (q.sec === 'read') {
      if (q.passage) h += '<div class="passage-box">' + esc(q.passage) + '</div>';
      h += '<h3 style="margin:10px 0 4px;font-size:18px;line-height:1.45">' + fmtCloze(q.q) + '</h3><div class="word-py" style="margin-bottom:10px">' + esc(q.qPy) + '</div>' +
        '<div class="opts single">' + q.opts.map(function (o, i) {
          return '<button type="button" class="opt zh ' + (ans === i ? 'picked' : '') + '" data-mo="' + i + '" aria-pressed="' + (ans === i ? 'true' : 'false') + '"><span class="opt-key">' + LETTERS[i] + '</span><span class="grow">' + esc(o) + '</span></button>';
        }).join('') + '</div>';
    } else if (q.sec === 'write') {
      h += '<div class="row between" style="margin:10px 0 4px"><h3>连词成句 · Sắp xếp thành câu hoàn chỉnh</h3><span class="pill" style="font-size:12px">' + ans.length + '/' + q.shuffled.length + ' từ</span></div>' +
        '<small>Chạm vào từng từ theo thứ tự đúng (chạm lại để bỏ) · 句末标点已自动补齐</small>' +
        '<div class="order-slot" id="orderSlot">' +
        (ans.length ? ans.map(function (wIdx, pos) {
          return '<button type="button" class="word-chip picked" data-unpick="' + pos + '">' + esc(q.shuffled[wIdx]) + '</button>';
        }).join('') + '<span class="end-punc" aria-hidden="true">' + esc(q.endPunc || '。') + '</span>'
          : '<span class="muted">Chạm các từ bên dưới… · 点击下方词语组句</span>') +
        '</div>' +
        '<div class="row" style="flex-wrap:wrap;gap:8px;margin-bottom:10px">' +
        q.shuffled.map(function (w, idx) {
          const used = ans.indexOf(idx) >= 0;
          return '<button type="button" class="word-chip ' + (used ? 'used' : '') + '" data-pick="' + idx + '"' + (used ? ' disabled' : '') + '>' + esc(w) + '</button>';
        }).join('') + '</div>' +
        (ans.length ? '<button type="button" class="btn ghost small" id="mClear">' + I.refresh(15) + ' Xếp lại · 重排</button>' : '');
    }
    h += '</div>';

    const isLast = mockRun.i === total - 1;
    h += '<div class="row mock-actions">' +
      (mockRun.i > 0 ? '<button type="button" class="btn ghost grow" id="mPrev">Trước · 上一题</button>' : '') +
      '<button type="button" class="btn ' + (isLast ? '' : 'alt') + ' grow" id="mNext">' + (isLast ? I.check(17) + ' Nộp bài · 交卷' : 'Tiếp · 下一题 ' + I.chevron(16)) + '</button></div>';

    $app.innerHTML = h;

    const mtb = document.getElementById('mThemeBtn');
    if (mtb) mtb.onclick = function () {
      applyTheme(theme === 'dark' ? 'light' : 'dark');
      Sfx.tap();
      toast(theme === 'dark' ? 'Chế độ Đêm dịu mắt · 夜间护眼模式' : 'Chế độ Sáng · 日间模式');
      renderMockRun({ autoPlay: false, scrollTop: false });
    };

    document.getElementById('mQuit').onclick = function () {
      Sp.stop(); clearTimers();
      mockPaused = true;
      modal('Thoát bài thi? · 退出考试', '<p>Kết quả bài thi đang làm sẽ không được lưu.<br><small>当前答卷进度不会保存（计时已暂停）。</small></p>', [
        { text: 'Thi tiếp · 继续', cls: 'ghost', fn: function () { mockPaused = false; } },
        { text: 'Thoát · 退出', fn: function () { Sp.stop(); clearTimers(); stopMockTimer(); clearPopups(); mockRun = null; screen = 'mockLobby'; render(); } }
      ], function () { mockPaused = false; });
    };

    $app.querySelectorAll('[data-jump-sec]').forEach(function (b) {
      b.onclick = function () { Sfx.tap(); goMockQuestion(+b.dataset.jumpSec); };
    });
    $app.querySelectorAll('[data-jump-q]').forEach(function (b) {
      b.onclick = function () { Sfx.tap(); goMockQuestion(+b.dataset.jumpQ); };
    });

    if (q.sec === 'listen') {
      document.getElementById('msp').onclick = function () { Sp.speak(q.audio, 0.88); };
      document.getElementById('mslow').onclick = function () { Sp.speak(q.audio, 0.72); };
      if (opts.autoPlay) addTimer(function () { Sp.speak(q.audio, 0.88); }, 250);
      const msb = document.getElementById('mscript');
      msb.onclick = function () {
        const shown = !document.getElementById('mscriptBox').classList.toggle('hidden');
        mockRun.scriptOpen[mockRun.i] = shown;
        msb.innerHTML = I.eye(16) + (shown ? ' Ẩn bản ghi · 隐藏' : ' Xem bản ghi · 原文');
      };
      $app.querySelectorAll('[data-tf]').forEach(function (b) {
        b.onclick = function () { Sfx.tap(); mockRun.answers[mockRun.i] = b.dataset.tf === '1'; renderMockRun({ autoPlay: false, scrollTop: false }); };
      });
    }
    $app.querySelectorAll('[data-mo]').forEach(function (b) {
      b.onclick = function () { Sfx.tap(); mockRun.answers[mockRun.i] = +b.dataset.mo; renderMockRun({ autoPlay: false, scrollTop: false }); };
    });
    if (q.sec === 'write') {
      $app.querySelectorAll('[data-pick]').forEach(function (b) {
        b.onclick = function () {
          Sfx.tap();
          const idx = +b.dataset.pick;
          if (mockRun.answers[mockRun.i].indexOf(idx) < 0) mockRun.answers[mockRun.i].push(idx);
          renderMockRun({ autoPlay: false, scrollTop: false });
        };
      });
      $app.querySelectorAll('[data-unpick]').forEach(function (b) {
        b.onclick = function () { Sfx.tap(); mockRun.answers[mockRun.i].splice(+b.dataset.unpick, 1); renderMockRun({ autoPlay: false, scrollTop: false }); };
      });
      const clr = document.getElementById('mClear');
      if (clr) clr.onclick = function () { Sfx.tap(); mockRun.answers[mockRun.i] = []; renderMockRun({ autoPlay: false, scrollTop: false }); };
    }
    const prev = document.getElementById('mPrev');
    if (prev) prev.onclick = function () { goMockQuestion(mockRun.i - 1); };
    document.getElementById('mNext').onclick = function () {
      if (!isLast) { goMockQuestion(mockRun.i + 1); return; }
      const missed = countMockUnanswered();
      if (missed > 0) {
        mockPaused = true;
        modal('Xác nhận nộp bài · 确认交卷', '<p>Bạn còn <b>' + missed + ' câu</b> chưa trả lời.<br><small>还有 ' + missed + ' 题未作答，确定现在交卷吗？</small></p>', [
          { text: 'Làm tiếp · 继续', cls: 'ghost', fn: function () { mockPaused = false; } },
          { text: 'Nộp bài · 交卷', fn: function () { submitMockExam(false); } }
        ], function () { mockPaused = false; });
      } else {
        submitMockExam(false);
      }
    };
  }

  function submitMockExam(timeout) {
    Sp.stop(); clearTimers(); stopMockTimer(); clearPopups();
    const ex = mockRun.exam;
    const normalized = ex.questions.map(function (q, idx) {
      const a = mockRun.answers[idx];
      if (q.kind === 'order') return Array.isArray(a) ? a.map(function (i) { return q.shuffled[i]; }) : [];
      return a;
    });
    const res = Mock.gradeExam(ex, normalized);
    mockRun.result = res;
    mockRun.timeout = !!timeout;
    Mock.saveBest(ex.id, res.total);
    let unlockMsg = '';
    if (res.passed) {
      Sfx.win();
      if (ex.id === 'hsk4') { C.applyPlacement(S, 5); unlockMsg = 'Đạt HSK 4! Đã mở khóa toàn bộ 5 bản đồ phiêu lưu!'; }
      else { C.applyPlacement(S, 4); unlockMsg = 'Đạt HSK 3! Đã mở khóa 3 bản đồ đầu tiên!'; }
      save();
    } else {
      Sfx.fail();
    }
    mockRun.unlockMsg = unlockMsg;
    screen = 'mockResult';
    renderMockResult();
  }

  function formatUserAnswer(q, u) {
    if (q.kind === 'tf') {
      if (u === true) return 'Đúng (对)';
      if (u === false) return 'Sai (错)';
      return 'Chưa trả lời · 未作答';
    }
    if (q.kind === 'mcq') {
      return (typeof u === 'number' && q.opts[u] !== undefined) ? LETTERS[u] + '. ' + q.opts[u] : 'Chưa trả lời · 未作答';
    }
    if (q.kind === 'order') {
      return (Array.isArray(u) && u.length) ? u.join('') + (q.endPunc || '。') : 'Chưa trả lời · 未作答';
    }
    return 'Chưa trả lời · 未作答';
  }

  function renderMockResult() {
    window.scrollTo(0, 0);
    const ex = mockRun.exam, res = mockRun.result, timeout = !!mockRun.timeout, unlockMsg = mockRun.unlockMsg || '';
    let h = '<div class="section-head mock-lobby-head"><button type="button" class="btn ghost small" id="mLobbyBack">' + I.x(16) + ' Chọn đề khác · 换题</button>' + themeBtnHtml() + '</div>' +
      '<div class="card hero" style="text-align:center;padding:24px 18px">' +
      (res.passed ? '<div style="margin-bottom:8px">' + avatar(116, 'celebrate') + '</div>' : '') +
      '<span class="badge-tag">' + esc(ex.title) + ' · ' + (res.passed ? 'ĐẠT · 合格' : 'CHƯA ĐẠT · 未合格') + '</span>' +
      (timeout ? '<p class="muted" style="margin-top:6px">Hết giờ làm bài · 时间到自动交卷</p>' : '') +
      '<div class="score-big">' + res.total + '<span style="font-size:20px;color:var(--ink-muted)">/300</span></div>' +
      '<small>Điểm đạt chuẩn HSK: ≥ 180 / 300</small>' +
      '<div class="score-grid">' +
      '<div class="score-cell"><small>听力 Nghe</small><b>' + res.listen + '</b><small>/100</small></div>' +
      '<div class="score-cell"><small>阅读 Đọc</small><b>' + res.read + '</b><small>/100</small></div>' +
      '<div class="score-cell"><small>书写 Viết</small><b>' + res.write + '</b><small>/100</small></div></div>' +
      (unlockMsg ? '<p style="font-weight:800;color:var(--mint);margin-top:6px">' + esc(unlockMsg) + '</p>' : '<p class="muted" style="margin-top:6px">Xem lại lời giải bên dưới rồi thi lại nhé!</p>') +
      '<div class="row mock-actions" style="margin-top:12px">' +
      '<button type="button" class="btn ghost grow" id="mRetry">' + I.refresh(16) + ' Thi lại · 重考</button>' +
      '<button type="button" class="btn grow" id="mMap">' + I.map(16) + ' Bản đồ · 地图</button></div></div>';

    h += '<div class="card"><h3>Đáp án &amp; giải thích chi tiết · 答案解析</h3>';
    res.details.forEach(function (d) {
      const q = d.q;
      const ansText = q.kind === 'tf' ? (q.answer ? 'Đúng (对)' : 'Sai (错)') :
        q.kind === 'mcq' ? LETTERS[q.answer] + '. ' + q.opts[q.answer] : q.answer;
      const userText = formatUserAnswer(q, d.user);
      const pyText = q.statementPy || q.qPy || q.py || '';
      const promptHtml = q.kind === 'order'
        ? '<div class="key-prompt">连词成句: ' + esc(q.shuffled.join(' / ')) + '</div>'
        : '<div class="key-prompt">' + fmtCloze(q.q || q.statement) + '</div>';

      h += '<div class="key-item ' + (d.good ? 'ok' : 'bad') + '">' +
        '<div class="row between"><b>Câu ' + (d.idx + 1) + ' (' + (q.sec === 'listen' ? '听力' : q.sec === 'read' ? '阅读' : '书写') + ')</b>' +
        '<span class="key-status">' + (d.good ? I.check(14) + ' Đúng' : I.x(14) + ' Sai') + '</span></div>' +
        promptHtml +
        (pyText ? '<div class="key-py">' + esc(pyText) + '</div>' : '') +
        '<div class="key-line"><small><b>Bạn chọn · 你的作答:</b> ' + esc(userText) + '</small></div>' +
        '<div class="key-line"><small><b>Đáp án · 正确答案:</b> ' + esc(ansText) + '</small></div>' +
        '<div class="key-line"><small>' + esc(q.exp) + '</small></div></div>';
    });
    h += '</div>';

    $app.innerHTML = h;
    bindThemeBtn();
    if (Chibi) Chibi.mountAll($app);
    document.getElementById('mLobbyBack').onclick = function () { openMockLobby(); };
    document.getElementById('mRetry').onclick = function () { startMockExam(ex.id); };
    document.getElementById('mMap').onclick = function () { screen = 'map'; tab = 'map'; render(); };
  }

  // ---------- Trang chủ ----------
  function renderHome() {
    const st = C.currentStreak(S, today());
    const nextM = C.MILESTONES.find(function (m) { return m > st; });
    const done = S.last === today();
    let warn = '';
    if (!Sp.hasSTT) warn += '<div class="warn">' + I.info(18) + '<span>Trình duyệt chưa hỗ trợ chấm điểm giọng nói. Hãy dùng <b>Chrome/Edge</b>, hoặc bấm “Không có micro — Tôi đã tự đọc”.</span></div>';
    if (Sp.hasTTS && !Sp.hasVoice()) warn += '<div class="warn">' + I.info(18) + '<span>Máy chưa có giọng đọc tiếng Trung (Mandarin). Khi nghe sẽ có nút hiện chữ Hán để bạn vẫn chơi được.</span></div>';

    $app.innerHTML = '<div class="section-head"><span class="badge-tag">Hán Ngữ · 汉语</span>' + themeBtnHtml() + '</div>' +
      '<div class="card hero row">' + avatar(86) +
      '<div class="grow">' + titleBadgeHtml() +
      '<h2 style="margin-top:6px">' + esc(S.name) + '</h2>' +
      '<div class="pills"><span class="pill honey">' + I.coin(17) + ' ' + S.coins + '</span>' +
      '<span class="pill">' + I.sparkle(16) + ' ' + S.xp + ' XP</span></div></div></div>' +

      '<div class="card"><div class="row between"><div class="section-title" style="color:var(--primary)">' + I.flame(22) + '<h3 style="white-space:nowrap">Chuỗi: ' + st + ' ngày</h3></div>' +
      '<span class="pill ' + (done ? '' : 'honey') + '">' + (done ? I.check(15) + ' Đã xong' : 'Chưa điểm danh') + '</span></div>' +
      '<p class="muted" style="margin-top:6px">' + (done ? 'Hôm nay bạn đã giữ chuỗi thành công!' : 'Hoàn thành 1 màn đạt ≥ 60% để điểm danh hôm nay.') + '</p>' +
      (nextM ? '<div class="bar" style="margin:12px 0 6px"><i style="width:' + Math.min(100, st / nextM * 100) + '%"></i></div><small>Mốc tiếp theo: <b>' + C.LABELS[nextM] + '</b></small>' : '<p style="margin-top:8px;font-weight:800;color:var(--mint)">Bạn đã chinh phục mọi mốc điểm danh!</p>') +
      '<div class="pills"><span class="pill">Ngày học: ' + S.days.length + '</span><span class="pill">Kỷ lục: ' + S.best + '</span><span class="pill">' + I.ticket(15) + ' Thẻ bù: ' + S.passes + '</span></div></div>' +

      warn +
      '<button type="button" class="btn" data-go="map">' + I.map(19) + ' Tiếp tục phiêu lưu · 继续冒险</button>' +
      '<button type="button" class="btn ghost" id="homeTest">' + I.target(19) + ' Thi thử HSK 3–4 · HSK 3–4 模拟考</button>' + nav();
    bindNav();
    bindThemeBtn();
    if (Chibi) Chibi.mountAll($app);
    document.getElementById('homeTest').onclick = openMockLobby;
  }

  // ---------- Bản đồ ----------
  function renderMap() {
    const totalLevels = DATA.maps.reduce(function (sum, m) { return sum + m.levels.length; }, 0);
    let h = '<div class="section-head"><div class="section-title">' + I.map(22) + '<h2>Bản đồ HSK 3–4 · 地图</h2></div><span class="badge-tag">' + totalLevels + ' màn</span></div>';
    DATA.maps.forEach(function (m, mi) {
      const open = C.mapUnlocked(S, DATA, mi);
      const cleared = m.levels.filter(function (l) { return (S.stars[l.id] || 0) >= 1; }).length;
      const prevMap = mi > 0 ? DATA.maps[mi - 1] : null;
      h += '<div class="card map-card' + (open ? '' : ' is-locked') + '" data-map-theme="' + (m.theme || 'noodle') + '">' +
        '<div class="map-banner">' + Ic.mapArt(mi, !open) +
        '<div class="grow"><div class="row between"><span class="map-tag">Chặng ' + (mi + 1) + ' · ' + esc(m.tag || 'HSK 3–4') + '</span>' +
        (open ? '<span class="pill" style="padding:2px 9px;font-size:12px">' + cleared + '/' + m.levels.length + '</span>' : '<span class="pill" style="padding:2px 8px;font-size:11.5px">' + I.lock(12) + ' Khóa</span>') + '</div>' +
        '<h3 style="margin-top:2px">' + esc(m.zh) + ' · ' + esc(m.vi) + '</h3>' +
        (open ? '<div class="bar" style="height:6px;margin-top:6px"><i style="width:' + (cleared / m.levels.length * 100) + '%"></i></div>' : '<small>Hoàn thành ' + esc(prevMap.zh) + ' (' + esc(prevMap.vi) + ') để mở khóa</small>') + '</div></div>';
      if (open) {
        h += '<div class="map-body"><div class="lv-list">';
        let seq = 0;
        m.levels.forEach(function (l, li) {
          const ok = C.levelUnlocked(S, DATA, mi, li), s = S.stars[l.id] || 0, boss = l.type === 'dialogue', vocab = l.type === 'vocab';
          if (!boss && !vocab) seq++;
          const numBadge = boss ? I.chat(16) : vocab ? I.book(16) : seq;
          h += '<button type="button" class="lv ' + (boss ? 'boss ' : '') + (vocab ? 'vocab ' : '') + (ok ? '' : 'locked') + '" data-lv="' + mi + ',' + li + '">' +
            '<span class="lv-num">' + numBadge + '</span>' +
            '<div class="grow"><div style="font-weight:800;font-size:15.5px">' + esc(l.zh) + '</div><small>' + esc(l.vi) + '</small></div>' +
            (ok ? Ic.starsSvg(s, 17) : '<span class="muted">' + I.lock(18) + '</span>') + '</button>';
        });
        h += '</div></div>';
      }
      h += '</div>';
    });
    $app.innerHTML = h + nav();
    bindNav();
    $app.querySelectorAll('[data-lv]').forEach(function (e) {
      e.onclick = function () {
        const p = e.dataset.lv.split(',').map(Number);
        if (!C.levelUnlocked(S, DATA, p[0], p[1])) return toast('Hãy hoàn thành màn trước (≥ 60%)! · 请先通过上一关');
        startLevel(p[0], p[1]);
      };
    });
  }

  // ---------- Nhân vật ----------
  function renderChar() {
    const slotName = { char: 'Nhân vật · 角色', hat: 'Mũ · 帽子', top: 'Trang phục · 服装', title: 'Danh hiệu · 称号' };
    const isNhu = S.char === 'char_nhu';
    let h = '<div class="section-head"><div class="section-title">' + I.user(22) + '<h2>Nhân vật · 角色</h2></div>' + themeBtnHtml() + '</div>' +
      '<div class="card hero" style="text-align:center;padding:22px">' + avatar(124, 'showcase') +
      (isNhu ? '<div style="margin-top:4px"><span class="badge-tag">' + I.sparkle(13) + ' Chạm để thả tim · 点击角色比心</span></div>' : '') +
      '<h2 style="margin-top:8px">' + esc(S.name) + '</h2>' +
      '<div style="margin-top:8px">' + titleBadgeHtml() + '</div></div>';

    ['char', 'hat', 'top', 'title'].forEach(function (type) {
      const ids = Object.keys(C.ITEMS).filter(function (id) { return C.ITEMS[id].type === type; });
      const dimForNhu = isNhu && (type === 'hat' || type === 'top');
      h += '<div class="card"><h3>' + slotName[type] + '</h3>' +
        (dimForNhu && type === 'hat' ? '<div class="nhu-note">' + I.info(16) + '<span>小如 là nhân vật minh họa đặc biệt có trang phục riêng — Mũ &amp; Trang phục bên dưới chỉ hiển thị trên 4 nhân vật thường.<br><small>小如为特别限定立绘角色，帽子与服装仅对其他4位萌宠生效。</small></span></div>' : '') +
        '<div class="items-grid' + (dimForNhu ? ' nhu-muted' : '') + '">';
      if (type === 'hat' || type === 'top') {
        const isNone = !S.equip[type];
        h += '<button type="button" class="item-btn ' + (isNone ? 'on' : '') + '" data-eq="' + type + ':">' + I.x(22) + '<span>Không dùng</span><small>卸下</small></button>';
      }
      ids.forEach(function (id) {
        const it = C.ITEMS[id], own = S.owned.indexOf(id) >= 0;
        const on = (type === 'char' && S.char === id) || (type === 'title' && S.title === id) || ((type === 'hat' || type === 'top') && S.equip[type] === id);
        const visual = Ic.itemArt(id, 46) + (own ? '' : '<span class="lock-pin" aria-hidden="true">' + I.lock(12) + '</span>');
        h += '<button type="button" class="item-btn ' + (on ? 'on ' : '') + (own ? '' : 'lock') + '" ' + (own ? 'data-eq="' + type + ':' + id + '"' : 'data-lock="' + id + '"') + '>' +
          visual + '<span>' + esc(it.zh) + '</span><small>' + esc(it.vi) + '</small></button>';
      });
      h += '</div></div>';
    });

    const muted = Sfx.isMuted();
    h += '<div class="card"><h3>Chủ đề giao diện · 主题选择</h3><small>Chọn màu yêu thích của bạn (hỗ trợ cả chế độ Đêm dịu mắt)</small>' +
      '<div class="theme-cards">' +
      '<button type="button" class="theme-card ' + (palette === 'strawberry' ? 'on' : '') + '" data-set-palette="strawberry"><span class="swatch strawberry"></span><span>Dâu tây<br><small>草莓粉</small></span></button>' +
      '<button type="button" class="theme-card ' + (palette === 'cream' ? 'on' : '') + '" data-set-palette="cream"><span class="swatch cream"></span><span>Kem sữa<br><small>奶油柿</small></span></button>' +
      '</div></div>' +
      '<div class="card row between"><div class="grow"><h3>Âm thanh · 音效</h3><small>' + (muted ? 'Đang tắt · 已静音' : 'Đang bật · 已开启') + '</small></div>' +
      '<button type="button" class="btn ghost small" id="sfxBtn">' + (muted ? I.volumeOff(17) : I.volume(17)) + ' ' + (muted ? 'Bật · 开' : 'Tắt · 关') + '</button></div>' +
      '<div class="card row between"><div class="grow"><h3>Cài đặt · 设置</h3><small>Xóa tiến độ để chơi lại từ đầu</small></div>' +
      '<button type="button" class="btn ghost small" id="resetSave">' + I.trash(17) + ' Đặt lại</button></div>';
    $app.innerHTML = h + nav();
    bindNav();
    bindThemeBtn();
    if (Chibi) Chibi.mountAll($app);
    document.getElementById('sfxBtn').onclick = function () {
      const on = Sfx.toggle();
      toast(on ? 'Đã bật âm thanh · 已开启音效' : 'Đã tắt âm thanh · 已关闭音效');
      render();
    };
    $app.querySelectorAll('[data-eq]').forEach(function (e) {
      e.onclick = function () {
        const p = e.dataset.eq.split(':'), type = p[0], id = p[1] || null;
        if (type === 'char') S.char = id; else if (type === 'title') S.title = id; else S.equip[type] = id;
        Sfx.tap(); save(); render();
      };
    });
    $app.querySelectorAll('[data-lock]').forEach(function (e) {
      e.onclick = function () {
        const it = C.ITEMS[e.dataset.lock];
        toast(it.zh + ' (' + it.vi + ') — ' + it.unlock);
      };
    });
    document.getElementById('resetSave').onclick = function () {
      modal('Đặt lại tiến độ · 重置存档', '<p>Bạn có chắc muốn xóa toàn bộ tiến độ và chơi lại từ đầu?<br><small>确定清除全部进度并重新开始吗？</small></p>', [
        { text: 'Hủy · 取消', cls: 'ghost' },
        { text: 'Xóa · 重置', fn: function () { S = C.Store.reset(); Mock.clearBest(); run = null; mockRun = null; screen = 'home'; tab = 'home'; render(); } }
      ]);
    };
  }

  // ---------- Điểm danh & phần thưởng ----------
  function renderWeekStrip() {
    const now = new Date();
    const dayLabels = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    let out = '<div class="week-strip" aria-label="7 ngày gần nhất">';
    for (let offset = 6; offset >= 0; offset--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset);
      const ds = C.todayStr(d);
      const checked = S.days.indexOf(ds) >= 0;
      const isToday = offset === 0;
      out += '<div class="week-day' + (checked ? ' done' : '') + (isToday ? ' today' : '') + '">' +
        '<span>' + (isToday ? 'Nay' : dayLabels[d.getDay()]) + '</span>' +
        '<span class="week-dot">' + (checked ? I.check(13) : d.getDate()) + '</span></div>';
    }
    return out + '</div>';
  }

  function renderRewards() {
    const st = C.currentStreak(S, today()), month = today().slice(0, 7), bought = S.passLog[month] || 0;
    const canBuy = S.coins >= 50 && bought < 2;
    let h = '<div class="section-head"><div class="section-title">' + I.gift(22) + '<h2>Điểm danh · 打卡奖励</h2></div></div>' +
      '<div class="card hero"><div class="row between"><div class="section-title" style="color:var(--primary)">' + I.flame(22) + '<h3 style="white-space:nowrap">Chuỗi: ' + st + ' ngày</h3></div>' +
      '<span class="pill honey">' + I.coin(16) + ' ' + S.coins + '</span></div>' +
      renderWeekStrip() +
      '<p class="muted" style="margin:6px 0 12px">Thẻ bù hiện có: <b>' + S.passes + '</b> · Đã mua tháng này: <b>' + bought + '/2</b></p>' +
      '<button type="button" class="btn gold small" id="buy"' + (canBuy ? '' : ' disabled') + '>' + I.ticket(18) + ' Mua thẻ bù (50 xu)</button>' +
      (canBuy ? '' : '<p class="muted" style="margin-top:6px;font-size:12.5px">' + (bought >= 2 ? 'Tháng này đã mua đủ 2 thẻ · 本月已达上限' : 'Cần 50 xu để mua thẻ bù · 满 50 金币可购买') + '</p>') +
      '<p class="muted" style="margin-top:8px;font-size:13px">Thẻ bù giúp giữ chuỗi nếu bỏ lỡ tối đa 2 ngày. Nếu đứt chuỗi, tổng số ngày học vẫn được giữ nguyên.</p></div>';

    h += '<div class="card"><h3 style="margin-bottom:10px">Mốc phần thưởng · 打卡里程碑</h3>';
    C.MILESTONES.forEach(function (m) {
      const got = S.claimed.indexOf(m) >= 0;
      h += '<div class="mile ' + (got ? 'done' : '') + '"><div class="mile-ic">' + (got ? I.check(18) : I.lock(16)) + '</div>' +
        '<div class="grow"><b>' + esc(C.LABELS[m]) + '</b><div class="mile-chips">' +
        C.MILESTONE_REWARDS[m].map(function (id) {
          const it = C.ITEMS[id];
          return '<span class="mile-chip">' + Ic.itemArt(id, 22) + '<span>' + esc(it.zh) + ' (' + esc(it.vi) + ')</span></span>';
        }).join('') + '</div></div></div>';
    });
    h += '</div>';

    const certs = S.owned.filter(function (id) { return C.ITEMS[id] && C.ITEMS[id].type === 'cert'; });
    if (certs.length) {
      h += '<div class="card"><h3>Chứng nhận · 电子证书</h3>';
      certs.forEach(function (id) {
        h += '<button type="button" class="btn alt" data-cert="' + id + '">' + Ic.certArt(id, 24) + ' ' + esc(C.ITEMS[id].zh) + ' · ' + esc(C.ITEMS[id].vi) + ' ' + I.download(17) + '</button>';
      });
      h += '</div>';
    }

    const allBadges = Object.keys(C.ITEMS).filter(function (id) { return C.ITEMS[id].type === 'badge'; });
    const ownedCount = allBadges.filter(function (id) { return S.owned.indexOf(id) >= 0; }).length;
    h += '<div class="card"><div class="row between"><h3>Bộ sưu tập huy hiệu · 徽章墙</h3><span class="pill" style="font-size:12px">' + ownedCount + '/' + allBadges.length + '</span></div>' +
      '<div class="items-grid">' + allBadges.map(function (id) {
        const it = C.ITEMS[id], own = S.owned.indexOf(id) >= 0;
        return '<button type="button" class="item-btn ' + (own ? 'on' : 'lock') + '" data-badge="' + id + '">' +
          Ic.badgeArt(id, 46) + (own ? '' : '<span class="lock-pin" aria-hidden="true">' + I.lock(12) + '</span>') +
          '<span>' + esc(it.zh) + '</span><small>' + esc(it.vi) + '</small></button>';
      }).join('') + '</div></div>';

    $app.innerHTML = h + nav();
    bindNav();
    document.getElementById('buy').onclick = function () {
      const r = C.buyPass(S, today());
      if (r.ok) { Sfx.tap(); save(); toast('Đã mua thẻ bù! · 补签卡购买成功'); render(); }
      else toast(r.reason === 'limit' ? 'Tháng này đã mua tối đa 2 thẻ · 本月限购2张' : 'Chưa đủ 50 xu · 金币不足');
    };
    $app.querySelectorAll('[data-badge]').forEach(function (b) {
      b.onclick = function () { const it = C.ITEMS[b.dataset.badge]; toast(it.zh + ' (' + it.vi + ') — ' + it.unlock); };
    });
    $app.querySelectorAll('[data-cert]').forEach(function (b) { b.onclick = function () { downloadCert(b.dataset.cert); }; });
  }

  function downloadCert(id) {
    const it = C.ITEMS[id], cv = document.createElement('canvas'); cv.width = 1000; cv.height = 700;
    const g = cv.getContext('2d'), gold = id === 'c365', rose = id === 'c180';
    g.fillStyle = gold ? '#FFF7DC' : rose ? '#FFF2F6' : '#FFFBF5'; g.fillRect(0, 0, 1000, 700);
    const border = gold ? '#D99B16' : rose ? '#C23B63' : '#C53D2B';
    g.strokeStyle = border; g.lineWidth = 12; g.strokeRect(26, 26, 948, 648);
    g.strokeStyle = gold ? '#F3D17A' : '#F3C4D3'; g.lineWidth = 3; g.strokeRect(42, 42, 916, 616);
    g.textAlign = 'center'; g.fillStyle = '#3A262E';
    g.font = 'bold 58px "Microsoft YaHei",sans-serif'; g.fillText('荣 誉 证 书', 500, 145);
    g.font = 'bold 26px "Nunito","Segoe UI",sans-serif'; g.fillStyle = border; g.fillText('CHỨNG NHẬN · HÁN NGỮ PHIÊU LƯU', 500, 195);
    g.font = 'bold 64px "Nunito","Segoe UI",sans-serif'; g.fillStyle = '#3A262E'; g.fillText(S.name, 500, 315, 860);
    g.strokeStyle = border; g.lineWidth = 2.5; g.beginPath(); g.moveTo(310, 342); g.lineTo(690, 342); g.stroke();
    g.fillStyle = '#3A262E'; g.font = '32px "Microsoft YaHei",sans-serif';
    g.fillText('已坚持学习中文 ' + it.days + ' 天', 500, 408);
    g.font = '27px "Nunito","Segoe UI",sans-serif'; g.fillStyle = '#745863';
    g.fillText('Đã kiên trì học tiếng Trung ' + it.days + ' ngày liên tiếp', 500, 456);
    g.fillStyle = border; g.font = 'bold 28px "Microsoft YaHei","Nunito",sans-serif'; g.fillText(it.zh + ' · ' + it.vi, 500, 520);
    g.beginPath(); g.arc(820, 550, 48, 0, Math.PI * 2); g.fillStyle = '#FFD166'; g.fill(); g.strokeStyle = border; g.lineWidth = 4; g.stroke();
    g.fillStyle = '#3A262E'; g.font = 'bold 20px "Microsoft YaHei",sans-serif'; g.fillText(it.days + '天', 820, 558);
    g.font = '22px "Nunito","Segoe UI",sans-serif'; g.fillStyle = '#745863'; g.fillText(today(), 500, 612);
    const a = document.createElement('a'); a.download = 'chungnhan-' + id + '.png'; a.href = cv.toDataURL('image/png'); a.click();
  }

  // ---------- Màn chơi (Từ vựng, Thường & Đối thoại BOSS) ----------
  function startLevel(mi, li) {
    Sp.stop(); clearPopups();
    const map = DATA.maps[mi], lv = map.levels[li];
    if (lv.type === 'vocab') {
      const steps = lv.words.map(function (w, idx) {
        return { t: 'vocab', w: w, idx: idx, count: lv.words.length };
      });
      run = { mi: mi, li: li, lv: lv, steps: steps, retries: [], inRetry: false, i: 0, ok: 0, speakStars: 0, vocabScores: {}, total: steps.length, combo: 0, maxCombo: 0 };
      screen = 'level'; render(); return;
    }
    if (lv.type === 'dialogue') {
      const steps = lv.lines.map(function (ln) {
        return { t: 'dialogue', npc: lv.npc, ln: ln, opts: shuffle([ln.answerZh].concat(ln.distractors)) };
      });
      run = { mi: mi, li: li, lv: lv, steps: steps, retries: [], inRetry: false, i: 0, ok: 0, speakStars: 0, vocabScores: {}, total: steps.length, combo: 0, maxCombo: 0 };
      screen = 'level'; render(); return;
    }
    const pool = [];
    map.levels.forEach(function (l) { if (l.items) l.items.forEach(function (x) { pool.push(x); }); });
    const items = lv.items.map(function (x) { return { zh: x[0], py: x[1], vi: cap(x[2]), em: x[3] }; });
    function others(it, key, n) {
      const seen = {}; seen[it[key]] = 1; const out = [];
      shuffle(pool.map(function (x) { return { zh: x[0], py: x[1], vi: cap(x[2]), em: x[3] }; })).forEach(function (o) {
        if (out.length < n && !seen[o[key]]) { seen[o[key]] = 1; out.push(o); }
      });
      return out;
    }
    const steps = [{ t: 'learn' }];
    shuffle(items.map(function (it, i) { return { it: it, i: i }; })).forEach(function (o, k) {
      if (k % 2 === 0) steps.push({ t: 'listen', kind: 'vi', it: o.it, opts: shuffle([o.it].concat(others(o.it, 'vi', 3))) });
      else steps.push({ t: 'listen', kind: 'pic', it: o.it, opts: shuffle([o.it].concat(others(o.it, 'em', 3))) });
    });
    shuffle(items).forEach(function (it) { steps.push({ t: 'speak', it: it }); });
    shuffle(items).slice(0, 2).forEach(function (it) { steps.push({ t: 'read', it: it, opts: shuffle([it].concat(others(it, 'zh', 3))) }); });
    run = { mi: mi, li: li, lv: lv, items: items, steps: steps, retries: [], inRetry: false, i: 0, ok: 0, speakStars: 0, total: steps.length - 1, combo: 0, maxCombo: 0 };
    screen = 'level'; render();
  }

  function syncComboPill() {
    const slot = document.getElementById('comboSlot');
    if (!slot) return;
    if (run && run.lv && run.lv.type === 'vocab') { slot.innerHTML = ''; return; }
    slot.innerHTML = run.combo >= 2 ? '<span class="pill combo">' + I.flame(14) + ' x' + run.combo + '</span>' : '';
  }

  function addCombo(good) {
    if (run && run.lv && run.lv.type === 'vocab') return;
    if (good) { run.combo++; if (run.combo > run.maxCombo) run.maxCombo = run.combo; }
    else run.combo = 0;
    syncComboPill();
  }

  function header() {
    const pct = Math.min(100, (run.i / run.steps.length) * 100);
    const showCombo = run.lv.type !== 'vocab' && run.combo >= 2;
    return '<div class="row"><button type="button" class="btn ghost icon-btn" id="quit" aria-label="Thoát màn chơi">' + I.x(20) + '</button>' +
      '<div class="grow"><div class="row between"><b class="lv-title">' +
      (run.inRetry ? 'Ôn lại câu sai · 错题重练' : esc(run.lv.zh) + ' · ' + esc(run.lv.vi)) + '</b>' +
      '<span id="comboSlot">' + (showCombo ? '<span class="pill combo">' + I.flame(14) + ' x' + run.combo + '</span>' : '') + '</span>' +
      '</div><div class="progress"><i style="width:' + pct + '%"></i></div></div></div>';
  }

  function next() {
    Sp.stop();
    clearTimers();
    run.i++;
    if (run.i >= run.steps.length) {
      if (!run.inRetry && run.retries.length > 0) {
        run.inRetry = true;
        run.steps = run.retries.slice();
        run.retries = [];
        run.i = 0;
        toast('Ôn lại ' + run.steps.length + ' câu làm sai nhé! · 错题重练');
        renderLevel();
        return;
      }
      return finish();
    }
    renderLevel();
  }

  function bindQuit() {
    document.getElementById('quit').onclick = function () {
      const wasAutoNext = !!($app.querySelector('#fb .review-box.ok') && !$app.querySelector('#nx'));
      Sp.stop();
      clearTimers();
      modal('Thoát màn chơi? · 退出关卡', '<p>Tiến độ màn này sẽ không được lưu.<br><small>本关进度不会保存。</small></p>', [
        { text: 'Chơi tiếp · 继续', cls: 'ghost', fn: function () { if (wasAutoNext) next(); } },
        { text: 'Thoát · 退出', fn: function () { Sp.stop(); clearPopups(); run = null; screen = 'map'; tab = 'map'; render(); } }
      ], function () { if (wasAutoNext) next(); });
    };
  }

  function renderLevel() {
    clearFocus();
    window.scrollTo(0, 0);
    const st = run.steps[run.i];
    let h = header();
    if (st.t === 'vocab') {
      const w = st.w;
      const targetHl = esc(w.hl || w.zh);
      const exHtml = esc(w.exZh).replace(targetHl, function () { return '<mark class="vocab-hl">' + targetHl + '</mark>'; });
      h += '<div class="card hero vocab-card">' +
        '<div class="row between"><span class="badge-tag">' + I.book(14) + ' Từ ' + (st.idx + 1) + '/' + st.count + ' · 词语</span><small>Nghe &amp; đọc theo · 跟读</small></div>' +
        '<div class="vocab-zh">' + esc(w.zh) + '</div>' +
        '<div class="vocab-py">' + esc(w.py) + '</div>' +
        '<div class="vocab-vi">' + esc(w.vi) + '</div>' +
        '<div class="vocab-audio-row">' +
        '<button type="button" class="audio-circle" id="sp" aria-label="Nghe phát âm từ">' + I.volume(32) + '</button>' +
        '<button type="button" class="btn ghost small" id="spSlow">' + I.volume(15) + ' 0.65x 慢速 · Chậm</button></div>' +
        '<div class="vocab-tip">' + I.info(16) + '<div><b>Cách đọc · 读音提示:</b> ' + esc(w.tip) + '</div></div>' +
        '<div class="vocab-ex">' +
        '<div class="row between" style="margin-bottom:6px"><small><b>Nội dung &amp; ví dụ · 例句内容</b></small>' +
        '<button type="button" class="btn ghost small vocab-ex-btn" id="spEx">' + I.volume(14) + ' Nghe câu</button></div>' +
        '<div class="vocab-ex-zh">' + exHtml + '</div>' +
        '<div class="word-py" style="margin-top:3px">' + esc(w.exPy) + '</div>' +
        '<div class="word-vi" style="margin-top:2px">' + esc(w.exVi) + '</div></div>' +
        '<div id="res" aria-live="polite"></div>' +
        (Sp.hasSTT
          ? '<button type="button" class="btn" id="mic">' + I.mic(19) + ' Bấm và đọc theo · 点击跟读</button><button type="button" class="btn alt" id="self">' + I.check(19) + ' Không có micro — Tự đọc · 我已跟读</button>'
          : '<div class="warn">' + I.info(18) + '<span>Trình duyệt không hỗ trợ chấm điểm giọng nói. Bạn tự đọc to theo mẫu rồi bấm xác nhận nhé.</span></div><button type="button" class="btn" id="self">' + I.check(19) + ' Tôi đã đọc theo · 我已跟读</button>') +
        '<div class="row" style="margin-top:8px">' +
        (st.idx > 0 ? '<button type="button" class="btn ghost grow" style="margin:0" id="vPrev">← Từ trước · 上一个</button>' : '') +
        '<button type="button" class="btn ghost grow" style="margin:0" id="skip">Bỏ qua (0 điểm) · 跳过</button></div></div>';
    } else if (st.t === 'learn') {
      h += '<div class="card"><div class="section-title" style="margin-bottom:8px">' + I.book(20) + '<h3>Học câu mới (HSK 3–4) · 学一学</h3></div>' +
        run.items.map(function (it, i) {
          return '<button type="button" class="word-row" data-say="' + i + '"><span class="word-em">' + esc(it.em) + '</span>' +
            '<div class="grow"><div class="word-zh">' + esc(it.zh) + '</div><div class="word-py">' + esc(it.py) + '</div><div class="word-vi">' + esc(it.vi) + '</div></div>' +
            '<span style="color:var(--primary)">' + I.volume(20) + '</span></button>';
        }).join('') + '</div><button type="button" class="btn" id="nx">Bắt đầu thử thách · 开始挑战 ' + I.chevron(18) + '</button>';
    } else if (st.t === 'listen') {
      const noVoice = !Sp.hasVoice();
      h += '<div class="card"><div class="section-title">' + I.volume(20) + '<h3>Nghe và chọn · 听一听，选一选</h3></div>' +
        '<button type="button" class="audio-circle" id="sp" aria-label="Phát âm thanh">' + I.volume(32) + '</button>' +
        (noVoice ? '<div style="text-align:center;margin-bottom:8px"><button type="button" class="btn ghost small" id="hintBtn">' + I.eye(17) + ' Xem chữ Hán · 显示汉字</button><div id="hintText"></div></div>' : '') +
        '<div class="opts ' + (st.kind === 'vi' ? 'single' : '') + '">' + st.opts.map(function (o, i) {
          return st.kind === 'vi'
            ? '<button type="button" class="opt" data-o="' + i + '"><span class="opt-key">' + LETTERS[i] + '</span><span class="grow">' + esc(o.vi) + '</span></button>'
            : '<button type="button" class="opt pic" data-o="' + i + '" aria-label="' + esc(o.vi) + '"><span class="opt-key">' + LETTERS[i] + '</span><span class="opt-pic-em">' + esc(o.em) + '</span><span class="opt-pic-lbl">' + esc(o.vi) + '</span></button>';
        }).join('') + '</div><div id="fb" aria-live="polite"></div></div>';
    } else if (st.t === 'speak') {
      h += '<div class="card"><div class="section-title">' + I.mic(20) + '<h3>Nói theo · 跟我说</h3></div>' +
        '<div class="big-zh">' + esc(st.it.zh) + '</div><div class="py">' + esc(st.it.py) + '</div><div class="vi">' + esc(st.it.vi) + '</div>' +
        '<button type="button" class="audio-circle" id="sp" aria-label="Nghe câu mẫu">' + I.volume(32) + '</button><div id="res" aria-live="polite"></div>' +
        (Sp.hasSTT
          ? '<button type="button" class="btn" id="mic">' + I.mic(19) + ' Bấm và nói · 点击说话</button><button type="button" class="btn alt" id="self">' + I.check(19) + ' Không có micro — Tự đọc · 无麦跟读</button>'
          : '<div class="warn">' + I.info(18) + '<span>Trình duyệt không hỗ trợ chấm điểm giọng nói. Bạn tự đọc to rồi bấm xác nhận nhé.</span></div><button type="button" class="btn" id="self">' + I.check(19) + ' Tôi đã tự đọc xong · 我已跟读</button>') +
        '<button type="button" class="btn ghost" id="skip">Bỏ qua (0 điểm) · 跳过</button></div>';
    } else if (st.t === 'read') {
      h += '<div class="card"><div class="section-title">' + I.book(20) + '<h3>Pinyin → Chữ Hán · 拼音选汉字</h3></div>' +
        '<div class="py" style="font-size:19px;margin:12px 0 4px">' + esc(st.it.py) + '</div><div class="vi">' + esc(st.it.vi) + '</div>' +
        '<div class="opts single">' + st.opts.map(function (o, i) { return '<button type="button" class="opt zh" data-o="' + i + '"><span class="opt-key">' + LETTERS[i] + '</span><span class="grow">' + esc(o.zh) + '</span></button>'; }).join('') + '</div><div id="fb" aria-live="polite"></div></div>';
    } else if (st.t === 'dialogue') {
      const ln = st.ln;
      h += '<div class="card"><div class="section-title">' + I.chat(20) + '<h3>Đối thoại tình huống · 情景对话</h3></div>' +
        '<div class="npc-box">' + Ic.npcAvatar(run.mi, 58) + '<div class="bubble"><small><b>' + esc(st.npc.name) + '</b></small>' +
        '<div class="bubble-zh">' + esc(ln.npcZh) + '</div>' +
        '<div id="dHint" class="hidden"><div class="word-py">' + esc(ln.npcPy) + '</div><small>' + esc(ln.npcVi) + '</small></div>' +
        '<div class="row" style="margin-top:8px"><button type="button" class="btn ghost small" id="dsp">' + I.volume(16) + ' Nghe</button><button type="button" class="btn ghost small" id="dtrans">' + I.eye(16) + ' Gợi ý</button></div></div></div>' +
        '<p style="margin:10px 0 4px;font-weight:800;font-size:14.5px">Bạn trả lời thế nào? · 你怎么回答？</p>' +
        '<div class="opts single">' + st.opts.map(function (o, i) { return '<button type="button" class="opt zh" data-o="' + i + '"><span class="opt-key">' + LETTERS[i] + '</span><span class="grow">' + esc(o) + '</span></button>'; }).join('') + '</div><div id="fb" aria-live="polite"></div></div>';
    }
    $app.innerHTML = h;
    bindQuit();

    if (st.t === 'vocab') {
      const w = st.w;
      const isLastWord = st.idx === st.count - 1;
      let finished = false;
      document.getElementById('sp').onclick = function () { Sp.speak(w.zh, 0.85); };
      document.getElementById('spSlow').onclick = function () { Sp.speak(w.zh, 0.65); };
      document.getElementById('spEx').onclick = function () { Sp.speak(w.exZh, 0.86); };
      addTimer(function () { Sp.speak(w.zh, 0.85); }, 250);
      document.getElementById('skip').onclick = function () { finished = true; Sp.stop(); next(); };
      const vPrevBtn = document.getElementById('vPrev');
      if (vPrevBtn) vPrevBtn.onclick = function () { Sp.stop(); clearTimers(); run.i = Math.max(0, run.i - 1); renderLevel(); };
      function doneVocab(n, msg) {
        if (finished) return;
        finished = true;
        if (!run.inRetry) {
          const prevSc = run.vocabScores[st.idx] || 0;
          if (n > prevSc) {
            run.speakStars += (n - prevSc);
            run.vocabScores[st.idx] = n;
          }
        }
        if (n >= 2) Sfx.ok(1); else Sfx.wrong();
        const resEl = document.getElementById('res');
        resEl.innerHTML = '<div class="review-box ' + (n >= 2 ? 'ok' : '') + '">' + Ic.starsSvg(n, 28) +
          '<div style="margin:6px 0 8px">' + msg + '</div>' +
          '<div class="row">' +
          (st.idx > 0 ? '<button type="button" class="btn ghost grow" style="margin:0" id="vPrev2">← Từ trước</button>' : '') +
          '<button type="button" class="btn alt grow" style="margin:0" id="nx">' +
          (isLastWord ? I.check(18) + ' Hoàn thành 10 từ · 完成本节' : 'Từ tiếp theo · 下一个 ' + I.chevron(17)) + '</button></div></div>';
        resEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        document.getElementById('nx').onclick = next;
        const vp2 = document.getElementById('vPrev2');
        if (vp2) vp2.onclick = function () { Sp.stop(); clearTimers(); run.i = Math.max(0, run.i - 1); renderLevel(); };
        const m = document.getElementById('mic'), sf = document.getElementById('self');
        if (m) m.style.display = 'none';
        if (sf) sf.style.display = 'none';
        document.getElementById('skip').style.display = 'none';
        if (vPrevBtn) vPrevBtn.style.display = 'none';
      }
      document.getElementById('self').onclick = function () { Sp.stop(); doneVocab(3, 'Tuyệt vời! Đã đọc xong “' + esc(w.zh) + '” · 已完成跟读'); };
      if (Sp.hasSTT) {
        const mic = document.getElementById('mic'); let tries = 0;
        mic.onclick = function () {
          mic.disabled = true; mic.classList.add('listening'); mic.innerHTML = I.mic(19) + ' Đang nghe… · 正在听…';
          Sp.listen(w.zh).then(function (r) {
            if (finished || r.error === 'aborted' || screen !== 'level' || !run || run.steps[run.i] !== st || !document.getElementById('res')) return;
            mic.disabled = false; mic.classList.remove('listening'); mic.innerHTML = I.mic(19) + ' Thử lại · 再试一次';
            if (r.error === 'timeout') {
              document.getElementById('res').innerHTML = '<div class="warn">' + I.info(18) + '<span>Hết thời gian nghe, bạn hãy bấm nói lại nhé · 录音超时，请重试。</span></div>'; return;
            }
            if (r.error && r.error !== 'no-speech') {
              document.getElementById('res').innerHTML = '<div class="warn">' + I.info(18) + '<span>' + (r.error === 'not-allowed' || r.error === 'service-not-allowed' ? 'Chưa cấp quyền micro. Bạn có thể bấm nút “Không có micro — Tự đọc” bên dưới.' : 'Không nhận dạng được (' + esc(r.error) + '). Hãy thử lại.') + '</span></div>'; return;
            }
            if (!r.heard) { document.getElementById('res').innerHTML = '<div class="warn">' + I.info(18) + '<span>Không nghe thấy gì. Hãy đọc to rõ từ “' + esc(w.zh) + '” nhé.</span></div>'; return; }
            tries++;
            if (r.stars >= 2 || tries >= 3) doneVocab(r.stars, 'Tôi nghe được: <b>' + esc(r.heard) + '</b><br>' + (r.stars === 3 ? 'Phát âm chuẩn quá!' : r.stars === 2 ? 'Khá tốt!' : 'Cố lên nhé!'));
            else document.getElementById('res').innerHTML = '<div class="warn">' + I.info(18) + '<span>Tôi nghe được: <b>' + esc(r.heard) + '</b> — đọc lại một lần nữa nhé (' + tries + '/3)</span></div>';
          });
        };
      }
    } else if (st.t === 'learn') {
      $app.querySelectorAll('[data-say]').forEach(function (e) { e.onclick = function () { Sp.speak(run.items[+e.dataset.say].zh, 0.88); }; });
      document.getElementById('nx').onclick = next;
    } else if (st.t === 'listen' || st.t === 'read') {
      let hintRevealed = false;
      if (st.t === 'listen') {
        document.getElementById('sp').onclick = function () { Sp.speak(st.it.zh, 0.88); };
        addTimer(function () { Sp.speak(st.it.zh, 0.88); }, 250);
        const hb = document.getElementById('hintBtn');
        if (hb) hb.onclick = function () {
          hintRevealed = true;
          hb.style.display = 'none';
          document.getElementById('hintText').innerHTML = '<div class="big-zh" style="font-size:20px">' + esc(st.it.zh) + '</div><div class="py" style="font-size:14.5px">' + esc(st.it.py) + '</div>';
        };
      } else Sp.speak(st.it.zh, 0.88);
      let locked = false;
      $app.querySelectorAll('.opt').forEach(function (b) {
        b.onclick = function () {
          if (locked) return; locked = true;
          $app.querySelectorAll('.opt').forEach(function (x) { x.disabled = true; });
          const good = st.opts[+b.dataset.o] === st.it;
          b.classList.add(good ? 'right' : 'wrong');
          addCombo(good);
          const fb = document.getElementById('fb');
          if (good) {
            if (!run.inRetry) run.ok++;
            Sfx.ok(run.combo);
            let advanced = false;
            const advanceOnce = function () { if (!advanced && screen === 'level' && run && run.steps[run.i] === st) { advanced = true; next(); } };
            Sp.speak(st.it.zh, 0.88, function () { addTimer(advanceOnce, 320); });
            fb.innerHTML = '<div class="review-box ok"><b>Chính xác! · 正确' + (run.combo >= 2 ? ' (Combo x' + run.combo + ')' : '') + '</b>' +
              (hintRevealed ? '<div class="vi" style="margin:4px 0 0">' + esc(st.it.vi) + '</div>' : '<div style="font-size:18px;font-weight:800;margin:4px 0">' + esc(st.it.zh) + '</div><div class="py" style="font-size:14px">' + esc(st.it.py) + '</div>') + '</div>';
            addTimer(advanceOnce, Math.min(3200, Math.max(1250, st.it.zh.length * 220)));
          } else {
            Sfx.wrong();
            $app.querySelectorAll('.opt').forEach(function (x) { if (st.opts[+x.dataset.o] === st.it) x.classList.add('right'); });
            if (!run.inRetry) run.retries.push(Object.assign({}, st, { retryCount: 0, opts: shuffle(st.opts) }));
            else if ((st.retryCount || 0) < 1) run.steps.push(Object.assign({}, st, { retryCount: (st.retryCount || 0) + 1, opts: shuffle(st.opts) }));
            Sp.speak(st.it.zh, 0.85);
            fb.innerHTML = '<div class="review-box"><b>Chưa đúng · 答错了 — Xem lại đáp án:</b>' +
              '<div style="font-size:20px;font-weight:800;margin:6px 0">' + esc(st.it.zh) + '</div>' +
              '<div class="py" style="font-size:14.5px">' + esc(st.it.py) + '</div>' +
              '<div class="vi">' + esc(st.it.vi) + '</div>' +
              '<div class="row" style="margin-top:8px"><button type="button" class="btn ghost small" id="rep">' + I.volume(17) + ' Nghe lại</button><button type="button" class="btn alt grow" style="margin:0" id="nx">Tiếp tục · 继续</button></div></div>';
            fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            document.getElementById('rep').onclick = function () { Sp.speak(st.it.zh, 0.85); };
            document.getElementById('nx').onclick = next;
          }
        };
      });
    } else if (st.t === 'dialogue') {
      const ln = st.ln;
      document.getElementById('dsp').onclick = function () { Sp.speak(ln.npcZh, 0.88); };
      const dtrans = document.getElementById('dtrans');
      dtrans.onclick = function () {
        const shown = !document.getElementById('dHint').classList.toggle('hidden');
        dtrans.innerHTML = I.eye(16) + (shown ? ' Ẩn gợi ý' : ' Gợi ý');
      };
      addTimer(function () { Sp.speak(ln.npcZh, 0.88); }, 250);
      let locked = false;
      $app.querySelectorAll('.opt').forEach(function (b) {
        b.onclick = function () {
          if (locked) return; locked = true;
          $app.querySelectorAll('.opt').forEach(function (x) { x.disabled = true; });
          const chosen = st.opts[+b.dataset.o], good = chosen === ln.answerZh;
          b.classList.add(good ? 'right' : 'wrong');
          addCombo(good);
          const fb = document.getElementById('fb');
          if (good) {
            if (!run.inRetry) run.ok++;
            Sfx.ok(run.combo);
            Sp.speak(ln.answerZh, 0.88);
            fb.innerHTML = '<div class="review-box ok"><b>Trả lời chuẩn xác! · 回答得真好' + (run.combo >= 2 ? ' (Combo x' + run.combo + ')' : '') + '</b>' +
              '<div class="py" style="font-size:14px;margin-top:4px">' + esc(ln.answerPy) + '</div>' +
              '<div class="vi" style="margin:2px 0 8px">' + esc(ln.answerVi) + '</div>' +
              '<button type="button" class="btn alt" id="nx">Tiếp tục · 继续对话</button></div>';
            fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            document.getElementById('nx').onclick = next;
          } else {
            Sfx.wrong();
            $app.querySelectorAll('.opt').forEach(function (x) { if (st.opts[+x.dataset.o] === ln.answerZh) x.classList.add('right'); });
            if (!run.inRetry) run.retries.push(Object.assign({}, st, { retryCount: 0, opts: shuffle(st.opts) }));
            else if ((st.retryCount || 0) < 1) run.steps.push(Object.assign({}, st, { retryCount: (st.retryCount || 0) + 1, opts: shuffle(st.opts) }));
            Sp.speak(ln.answerZh, 0.85);
            fb.innerHTML = '<div class="review-box"><b>Câu trả lời phù hợp hơn là:</b>' +
              '<div style="font-size:19px;font-weight:800;margin:6px 0">' + esc(ln.answerZh) + '</div>' +
              '<div class="py" style="font-size:14px">' + esc(ln.answerPy) + '</div>' +
              '<div class="vi">' + esc(ln.answerVi) + '</div>' +
              '<div class="row" style="margin-top:8px"><button type="button" class="btn ghost small" id="rep">' + I.volume(17) + ' Nghe lại</button><button type="button" class="btn alt grow" style="margin:0" id="nx">Tiếp tục · 继续</button></div></div>';
            fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            document.getElementById('rep').onclick = function () { Sp.speak(ln.answerZh, 0.85); };
            document.getElementById('nx').onclick = next;
          }
        };
      });
    } else if (st.t === 'speak') {
      let finished = false;
      document.getElementById('sp').onclick = function () { Sp.speak(st.it.zh, 0.85); };
      Sp.speak(st.it.zh, 0.85);
      document.getElementById('skip').onclick = function () { finished = true; Sp.stop(); addCombo(false); next(); };
      function done(n, msg) {
        if (finished) return;
        finished = true;
        if (!run.inRetry) run.speakStars += n;
        addCombo(n >= 2);
        if (n >= 2) Sfx.ok(run.combo); else Sfx.wrong();
        const resEl = document.getElementById('res');
        resEl.innerHTML = '<div class="review-box ' + (n >= 2 ? 'ok' : '') + '">' + Ic.starsSvg(n, 28) +
          '<div style="margin:6px 0 8px">' + msg + '</div><button type="button" class="btn alt" id="nx">Tiếp tục · 继续</button></div>';
        resEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        document.getElementById('nx').onclick = next;
        const m = document.getElementById('mic'), sf = document.getElementById('self'); if (m) m.style.display = 'none'; if (sf) sf.style.display = 'none';
        document.getElementById('skip').style.display = 'none';
      }
      document.getElementById('self').onclick = function () { Sp.stop(); done(3, 'Đã tự luyện đọc! · 已完成跟读练习'); };
      if (Sp.hasSTT) {
        const mic = document.getElementById('mic'); let tries = 0;
        mic.onclick = function () {
          mic.disabled = true; mic.classList.add('listening'); mic.innerHTML = I.mic(19) + ' Đang nghe… · 正在听…';
          Sp.listen(st.it.zh).then(function (r) {
            if (finished || r.error === 'aborted' || screen !== 'level' || !run || run.steps[run.i] !== st || !document.getElementById('res')) return;
            mic.disabled = false; mic.classList.remove('listening'); mic.innerHTML = I.mic(19) + ' Thử lại · 再试一次';
            if (r.error === 'timeout') {
              document.getElementById('res').innerHTML = '<div class="warn">' + I.info(18) + '<span>Hết thời gian nghe, bạn hãy bấm nói lại nhé · 录音超时，请重试。</span></div>'; return;
            }
            if (r.error && r.error !== 'no-speech') {
              document.getElementById('res').innerHTML = '<div class="warn">' + I.info(18) + '<span>' + (r.error === 'not-allowed' || r.error === 'service-not-allowed' ? 'Chưa cấp quyền micro. Bạn có thể bấm nút “Không có micro — Tự đọc” bên dưới.' : 'Không nhận dạng được (' + esc(r.error) + '). Hãy thử lại.') + '</span></div>'; return;
            }
            if (!r.heard) { document.getElementById('res').innerHTML = '<div class="warn">' + I.info(18) + '<span>Không nghe thấy gì. Hãy nói to hơn và thử lại.</span></div>'; return; }
            tries++;
            if (r.stars >= 2 || tries >= 3) done(r.stars, 'Tôi nghe được: <b>' + esc(r.heard) + '</b><br>' + (r.stars === 3 ? 'Tuyệt vời!' : r.stars === 2 ? 'Khá tốt!' : 'Cố lên nhé!'));
            else document.getElementById('res').innerHTML = '<div class="warn">' + I.info(18) + '<span>Tôi nghe được: <b>' + esc(r.heard) + '</b> — thử lại nhé (' + tries + '/3)</span></div>';
          });
        };
      }
    }
  }

  function renderLevelResult() {
    window.scrollTo(0, 0);
    const fv = run && run.finishView;
    if (!fv) { screen = 'map'; tab = 'map'; return renderMap(); }
    if (!fv.res.passed) {
      $app.innerHTML = '<div class="card hero" style="text-align:center;padding:26px 20px">' +
        '<div class="result-badge fail">' + I.refresh(34) + '</div>' +
        '<h2>Chưa đạt 60% · 未过关</h2>' +
        '<p style="font-size:18px;margin:8px 0">Điểm: <b>' + fv.pct + '%</b> (cần ≥ 60%)</p>' +
        '<p class="muted">Đừng nản chí! Thử lại lần nữa để mở khóa màn tiếp theo nhé.</p></div>' +
        '<button type="button" class="btn" id="retryLv">' + I.refresh(18) + ' Thử lại màn này · 再试一次</button>' +
        '<button type="button" class="btn ghost" id="back">Về bản đồ · 回地图</button>';
      document.getElementById('retryLv').onclick = function () { startLevel(run.mi, run.li); };
      document.getElementById('back').onclick = function () { clearPopups(); screen = 'map'; tab = 'map'; render(); };
      return;
    }
    const res = fv.res, ci = res.checkin;
    let h = '<div class="card hero" style="text-align:center;padding:26px 20px">' +
      '<div style="margin-bottom:8px">' + avatar(116, 'celebrate') + '</div>' +
      '<h2>Hoàn thành! · 过关了!</h2>' +
      '<div class="stars-pop" style="margin:10px 0">' + Ic.starsSvg(fv.n, 34) + '</div>' +
      '<div class="pills" style="justify-content:center"><span class="pill' + (fv.pct === 100 ? ' combo' : '') + '">Điểm: ' + fv.pct + '%</span>' +
      '<span class="pill honey">' + I.coin(16) + ' +' + res.coins + '</span>' +
      '<span class="pill">' + I.sparkle(15) + ' +' + res.xp + ' XP</span></div>' +
      (run.maxCombo >= 3 && run.lv.type !== 'vocab' ? '<div style="margin-top:10px"><span class="pill combo">' + I.flame(15) + ' Combo tối đa: x' + run.maxCombo + '</span></div>' : '') +
      (res.isReplay ? '<p class="muted" style="margin-top:8px">Chế độ ôn tập · 复习模式</p>' : '') +
      (ci.isNew ? '<p style="margin-top:10px;font-weight:800;color:var(--mint)">Điểm danh hôm nay thành công! Chuỗi: ' + ci.streak + ' ngày' + (ci.used ? ' (đã dùng ' + ci.used + ' thẻ bù)' : '') + '</p>' : '') + '</div>';
    $app.innerHTML = h + '<button type="button" class="btn" id="back">' + I.map(19) + ' Về bản đồ · 回地图</button>';
    if (Chibi) Chibi.mountAll($app);
    document.getElementById('back').onclick = function () { clearPopups(); screen = 'map'; tab = 'map'; render(); };
  }

  function finish() {
    Sp.stop();
    screen = 'levelResult';
    const score = (run.ok + run.speakStars / 3) / run.total;
    const pct = Math.round(score * 100);
    const n = C.levelStars(score);
    const comboBonus = run.lv.type === 'vocab' ? 0 : (run.maxCombo >= 3 ? Math.min(run.maxCombo, 5) : 0);
    const canPerfect = pct === 100 && run.lv.type !== 'vocab';
    const mapId = DATA.maps[run.mi].id;
    const res = C.finishLevel(S, run.lv.id, n, today(), comboBonus, canPerfect, mapId);
    if (res.passed && run.mi + 1 < DATA.maps.length && C.mapUnlocked(S, DATA, run.mi + 1)) {
      if (S.unlockedMaps.indexOf(run.mi + 1) < 0) S.unlockedMaps.push(run.mi + 1);
    }
    save();
    run.finishView = { pct: pct, n: n, res: res };
    if (!res.passed) {
      Sfx.fail();
      renderLevelResult();
      return;
    }
    Sfx.win();
    renderLevelResult();

    // 串行依次弹出：先弹 100% 装扮，关掉后再弹打卡里程碑，绝不重叠！
    if (res.perfectItem) addTimer(function () { enqueuePopup(function () { popupPerfect(res.perfectItem); }); }, 320);
    res.checkin.rewards.forEach(function (r) {
      addTimer(function () { enqueuePopup(function () { popupReward(r); }); }, 340);
    });
  }

  function popupPerfect(id) {
    const it = C.ITEMS[id];
    openPopupBox(
      '<span class="badge-tag">100% Hoàn hảo · 满分通关</span>' +
      '<div style="margin:14px 0 8px">' + Ic.itemArt(id, 78) + '</div>' +
      '<h2>' + esc(it.zh) + '</h2><p class="muted" style="margin:4px 0 14px">' + esc(it.vi) + ' · Đã thêm vào tủ đồ!</p>' +
      '<div class="row"><button type="button" class="btn ghost grow" style="margin:0" id="pkClose">Để sau · 稍后</button>' +
      '<button type="button" class="btn grow" style="margin:0" id="pkWear">Mặc ngay · 穿戴</button></div>',
      function (d, close) {
        d.querySelector('#pkClose').onclick = close;
        d.querySelector('#pkWear').onclick = function () {
          S.equip[it.type] = id; save(); Sfx.tap(); close();
          if (S.char === 'char_nhu') toast('Đã lưu ' + it.zh + '! (Mũ/áo áp dụng cho 4 nhân vật thường · 帽服仅对其他4位萌宠生效)');
          else toast('Đã mặc ' + it.zh + ' (' + it.vi + ')!');
        };
      }
    );
  }

  function popupReward(r) {
    openPopupBox(
      '<div class="result-badge">' + I.gift(34) + '</div><h2>Mốc ' + esc(C.LABELS[r.days]) + '!</h2>' +
      '<p class="muted" style="margin:6px 0 12px">Phần thưởng điểm danh của bạn:</p>' +
      '<div class="mile-chips" style="justify-content:center">' +
      r.items.map(function (id) { return '<span class="mile-chip">' + Ic.itemArt(id, 24) + '<span>' + esc(C.ITEMS[id].zh) + ' · ' + esc(C.ITEMS[id].vi) + '</span></span>'; }).join('') +
      '</div><button type="button" class="btn" style="margin-top:16px" id="ok">Tuyệt vời! · 太棒了</button>',
      function (d, close) { d.querySelector('#ok').onclick = close; }
    );
  }

  if (Sp.onVoiceReady) Sp.onVoiceReady(function () { if (screen === 'home' && S.name) renderHome(); });

  function render() {
    clearFocus();
    window.scrollTo(0, 0);
    if (!S.name) return renderWelcome();
    if (screen === 'mockLobby') return renderMockLobby();
    if (screen === 'mockRun') { if (!mockRun) { screen = 'mockLobby'; return renderMockLobby(); } return renderMockRun({ autoPlay: false, scrollTop: false }); }
    if (screen === 'mockResult') { if (!mockRun || !mockRun.result) { screen = 'mockLobby'; return renderMockLobby(); } return renderMockResult(); }
    if (screen === 'level') { if (!run) { screen = 'map'; tab = 'map'; return renderMap(); } return renderLevel(); }
    if (screen === 'levelResult') { if (!run || !run.finishView) { screen = 'map'; tab = 'map'; return renderMap(); } return renderLevelResult(); }
    if (screen === 'map') return renderMap();
    if (screen === 'char') return renderChar();
    if (screen === 'rewards') return renderRewards();
    renderHome();
  }
  render();
})();
