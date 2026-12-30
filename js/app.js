// app.js — Hán Ngữ Phiêu Lưu (WCAG 2.1 AA · iOS/Zalo兼容 · 复习本 · 金币小店 · 备份码 · 静音/护眼)
(function () {
  const C = window.Core, Sp = window.Speech, Sfx = window.Sfx, DATA = window.GAME_DATA, Mock = window.MockExam, Ic = window.Icons, I = Ic.I, Chibi = window.Chibi;
  let S = C.Store.load();
  const $app = document.getElementById('app');
  const $navRoot = document.getElementById('nav-root');
  const $srLive = document.getElementById('sr-live');
  let screen = 'home', run = null, tab = 'home', mockRun = null, mockTick = null, mockPaused = false;
  let mockPractice = false, reviewTab = 'mistakes', reviewMap = 'all', reviewQuery = '', reviewPage = 1, charTab = 'wardrobe';
  let mapGroup = -1, mapQuery = '', wardrobeOnlyOwned = false, fromWelcome = false;
  let collapsedMaps = {}, wardrobeOpen = { hat: false, top: false }, micUnavailable = false, modalSeq = 0;
  let popupQueue = [], popupOpen = false, pendingTimers = [], activePopupClosers = [];
  const storageOk = C.Store.available();

  // Chế độ màu (Dâu tây / Kem sữa) + Sáng / Đêm dịu mắt
  const THEME_KEY = 'hanyuquest_theme', PALETTE_KEY = 'hanyuquest_palette';
  let theme = 'light', palette = 'strawberry';
  try {
    theme = localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
    palette = localStorage.getItem(PALETTE_KEY) === 'cream' ? 'cream' : 'strawberry';
  } catch (e) {}

  function updateMetaTheme() {
    const m = document.querySelector('meta[name="theme-color"]');
    if (!m) return;
    if (theme === 'dark') m.setAttribute('content', palette === 'cream' ? '#1B1714' : '#1D161A');
    else m.setAttribute('content', palette === 'cream' ? '#FFFBF5' : '#FFF7FA');
  }
  function applyTheme(t, p) {
    if (t) theme = t;
    if (p) palette = p;
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-palette', palette);
    updateMetaTheme();
    try { localStorage.setItem(THEME_KEY, theme); localStorage.setItem(PALETTE_KEY, palette); } catch (e) {}
  }
  applyTheme(theme, palette);

  // 关卡/模拟考中途防误刷新丢失进度
  if (typeof window !== 'undefined') {
    window.addEventListener('beforeunload', function (e) {
      if ((screen === 'mockRun' && mockRun) || (screen === 'level' && run && run.i > 0)) {
        e.preventDefault();
        e.returnValue = '';
      }
    });
  }

  function micErrorMsg(err) {
    const inApp = Sp.inAppBrowser && Sp.inAppBrowser();
    if (err === 'not-allowed') return 'Trình duyệt chưa cấp quyền micro. Hãy bấm biểu tượng ổ khóa trên thanh địa chỉ để cho phép Micro, hoặc dùng nút “Tự đọc”. · 请在浏览器地址栏允许麦克风权限。';
    if (err === 'audio-capture') return 'Không tìm thấy micro trên thiết bị. Bạn hãy dùng nút “Không có micro — Tự đọc” bên dưới nhé. · 未检测到麦克风。';
    if (err === 'network') return 'Nhận dạng giọng nói cần kết nối mạng ổn định. Hãy kiểm tra Wi-Fi/4G rồi thử lại. · 语音识别需要联网。';
    if (err === 'service-not-allowed') return (inApp ? 'Trình duyệt trong ' + inApp + ' chặn micro. Hãy bấm góc phải → “Mở bằng Chrome/Safari”!' : 'Trình duyệt hiện không cho phép nhận dạng giọng nói. Hãy mở bằng Chrome/Safari hoặc dùng nút “Tự đọc”.');
    if (err === 'timeout') return 'Hết thời gian nghe, bạn hãy bấm nói lại nhé · 录音超时，请重试。';
    return 'Không nhận dạng được giọng nói. Hãy đọc to rõ hơn hoặc dùng nút “Tự đọc” bên dưới nhé.';
  }

  // 15 分钟护眼休息温和提醒（仅在前台活跃学习时累计分钟，切后台 >= 2 分钟自动重置）
  let activeMins = 0, hiddenAt = 0;
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) hiddenAt = Date.now();
      else if (hiddenAt && Date.now() - hiddenAt >= 120000) activeMins = 0;
    });
  }
  setInterval(function () {
    if (document.hidden || !S.name) return;
    activeMins++;
    if (activeMins >= 15) {
      activeMins = 0;
      if (!S.eyeReminder || popupOpen || screen === 'mockRun') return;
      toast('Bạn đã học 15 phút rồi — hãy nghỉ mắt 20 giây nhé! · 已学习15分钟，记得远眺护眼哦');
    }
  }, 60 * 1000);

  function announce(msg) {
    if (!$srLive) return;
    $srLive.textContent = '';
    setTimeout(function () { $srLive.textContent = msg; }, 30);
  }

  function themeBtnHtml() {
    const isDark = theme === 'dark', isCream = palette === 'cream';
    return '<div class="theme-controls">' +
      '<button type="button" class="theme-toggle" id="paletteBtn" aria-label="Đổi màu chủ đề, hiện tại ' + (isCream ? 'Kem sữa' : 'Dâu tây') + '" aria-pressed="' + (isCream ? 'true' : 'false') + '">' +
      '<span class="swatch ' + (isCream ? 'cream' : 'strawberry') + '"></span><span>' + (isCream ? 'Kem · 奶油' : 'Dâu · 草莓') + '</span></button>' +
      '<button type="button" class="theme-toggle" id="themeBtn" aria-label="Đổi chế độ sáng tối, hiện tại ' + (isDark ? 'Đêm dịu mắt' : 'Sáng') + '" aria-pressed="' + (isDark ? 'true' : 'false') + '">' +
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
  function focusHeading() {
    const h = $app.querySelector('h1');
    if (h) { h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (e) {} }
  }
  function addTimer(fn, ms) { const id = setTimeout(fn, ms); pendingTimers.push(id); return id; }
  function clearTimers() { pendingTimers.forEach(clearTimeout); pendingTimers = []; }

  function setBgInert(on) {
    try { $app.inert = !!on; } catch (e) {}
    if ($navRoot) { try { $navRoot.inert = !!on; } catch (e) {} }
    if (on) {
      $app.setAttribute('aria-hidden', 'true');
      if ($navRoot) $navRoot.setAttribute('aria-hidden', 'true');
    } else {
      $app.removeAttribute('aria-hidden');
      if ($navRoot) $navRoot.removeAttribute('aria-hidden');
    }
  }

  // 串行弹窗队列：锁定背景 inert、aria-labelledby、焦点循环（含 a[href]）与遮罩/Esc 关闭
  function openPopupBox(html, onBind, onCancel, onClose) {
    const prevFocus = document.activeElement;
    popupOpen = true;
    document.body.style.overflow = 'hidden';
    setBgInert(true);
    const d = document.createElement('div');
    d.className = 'popup';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-modal', 'true');
    d.innerHTML = '<div class="box">' + html + '</div>';
    const heading = d.querySelector('h2');
    if (heading) {
      heading.id = 'modalTitle_' + (++modalSeq);
      d.setAttribute('aria-labelledby', heading.id);
    }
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
        setBgInert(false);
        popupOpen = false;
      }
      if (typeof onClose === 'function') onClose();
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
        const btns = Array.prototype.slice.call(d.querySelectorAll('button:not(:disabled), a[href], textarea:not(:disabled), input:not(:disabled), [tabindex]:not([tabindex="-1"])'));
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
    const firstBtn = d.querySelector('button:not(:disabled), a[href], textarea:not(:disabled)');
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
    setBgInert(false);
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

  function perfectAuraCount() {
    return C.ALL_PERFECT_POOL.filter(function (id) { return S.owned.indexOf(id) >= 0; }).length;
  }

  function avatar(size, mode) {
    if (S.char === 'char_nhu') {
      const m = mode || (size >= 120 ? 'showcase' : 'home');
      const s = m === 'showcase' ? 200 : m === 'celebrate' ? 116 : 96;
      const aura = Math.min(5, Math.ceil(perfectAuraCount() / 20));
      return '<div class="mascot-wrap chibi-wrap chibi-loading" style="width:' + s + 'px;height:' + s + 'px">' +
        '<canvas class="chibi-canvas" data-chibi="1" data-chibi-mode="' + m + '" data-chibi-skin="' + esc(S.nhuFx || 'default') + '" data-chibi-aura="' + aura + '" width="640" height="640" role="button" tabindex="0" title="Chạm để thả tim · 点击比心" aria-label="Bé Như — Chạm để thả tim · 小如，点击比心"></canvas></div>';
    }
    return '<div class="mascot-wrap">' + Ic.mascot(S.char, S.equip.hat, S.equip.top, size || 84) + '</div>';
  }
  function titleBadgeHtml() {
    const it = S.title ? C.ITEMS[S.title] : null;
    if (!it) return '<span class="badge-tag">' + I.sparkle(14) + ' Người mới · <span lang="zh-Hans">新手</span></span>';
    return '<span class="title-pill">' + Ic.titleArt(S.title, 20) + '<span><span lang="zh-Hans">' + esc(it.zh) + '</span> · ' + esc(it.vi) + '</span></span>';
  }
  const LETTERS = ['A', 'B', 'C', 'D'];

  function renderNav(show) {
    if (!$navRoot) return;
    if (!show) { $navRoot.innerHTML = ''; return; }
    const tabs = [
      ['home', I.home(22), 'Trang chủ'],
      ['map', I.map(22), 'Bản đồ'],
      ['char', I.user(22), 'Nhân vật'],
      ['rewards', I.gift(22), 'Điểm danh']
    ];
    $navRoot.innerHTML = '<div class="nav-wrap"><nav class="nav" aria-label="Điều hướng chính">' + tabs.map(function (t) {
      return '<button type="button" class="' + (tab === t[0] ? 'on' : '') + '" aria-current="' + (tab === t[0] ? 'page' : 'false') + '" data-go="' + t[0] + '">' + t[1] + '<span>' + t[2] + '</span></button>';
    }).join('') + '</nav></div>';
    $navRoot.querySelectorAll('[data-go]').forEach(function (b) {
      b.onclick = function () { Sp.stop(); clearPopups(); tab = b.dataset.go; screen = tab; render(); };
    });
  }
  function bindNavLinks() {
    $app.querySelectorAll('[data-go]').forEach(function (b) {
      b.onclick = function () { Sp.stop(); clearPopups(); tab = b.dataset.go; screen = tab; render(); };
    });
  }

  // ---------- Chào mừng & Chọn nhân vật ----------
  function renderWelcome(draftName) {
    renderNav(false);
    const starters = ['char_nhu', 'char_girl', 'char_boy'];
    const nameVal = typeof draftName === 'string' ? draftName : '';
    $app.innerHTML = '<div class="section-head"><span class="badge-tag">HSK 3–4 · <span lang="zh-Hans">实战进阶</span></span>' + themeBtnHtml() + '</div>' +
      '<div class="card hero" style="text-align:center;padding:22px 18px">' +
      '<div style="margin-bottom:8px">' + avatar(112, 'celebrate') + '</div>' +
      '<span class="badge-tag">HSK 3–4 + Thực tế · Nghe, Nói &amp; Gõ Pinyin</span>' +
      '<h1 style="margin-top:10px">Hán Ngữ Phiêu Lưu</h1>' +
      '<p class="muted" style="margin-top:4px"><span lang="zh-Hans">汉语冒险</span> · Học tiếng Trung qua hành trình vui nhộn</p>' +
      '<p style="margin-top:12px;font-size:14.5px">50 chặng phiêu lưu HSK 3–4 &amp; thực tế: ẩm thực, chợ đêm, du lịch, làm bánh, cắm trại, du học, công tác, pháp luật, thiên văn &amp; đại tiệc 50 chặng!</p>' +
      '<div style="text-align:left;font-weight:800;font-size:14px;margin-top:14px">Chọn nhân vật đồng hành · <span class="nowrap" lang="zh-Hans">选择初始角色</span></div>' +
      '<div class="starter-grid">' + starters.map(function (id) {
        const it = C.ITEMS[id];
        return '<button type="button" class="starter-btn ' + (S.char === id ? 'on' : '') + '" aria-pressed="' + (S.char === id ? 'true' : 'false') + '" data-pick-char="' + id + '">' +
          Ic.itemArt(id, 42) + '<span lang="zh-Hans">' + esc(it.zh) + '</span><small>' + esc(id === 'char_nhu' ? 'Bé Như · Đặc biệt' : it.vi) + '</small></button>';
      }).join('') + '</div>' +
      '<label for="nm" style="display:block;text-align:left;font-weight:800;font-size:14px;margin-top:14px">Tên của bạn · <span lang="zh-Hans">你的名字</span></label>' +
      '<input id="nm" class="input" maxlength="24" placeholder="Nhập tên của bạn…" value="' + esc(nameVal) + '">' +
      '<button type="button" class="btn" id="go">' + I.map(19) + ' Bắt đầu từ đầu · <span lang="zh-Hans">从头开始</span></button>' +
      '<button type="button" class="btn alt" id="test">' + I.target(19) + ' Thi thử HSK 3–4 &amp; Mở khóa · <span lang="zh-Hans">定级跳关</span></button></div>';
    bindThemeBtn();
    if (Chibi) Chibi.mountAll($app);
    $app.querySelectorAll('[data-pick-char]').forEach(function (b) {
      b.onclick = function () {
        const curName = document.getElementById('nm') ? document.getElementById('nm').value : '';
        S.char = b.dataset.pickChar;
        Sfx.tap();
        renderWelcome(curName);
      };
    });
    const startWith = function (goTest) {
      if (goTest) {
        const typed = document.getElementById('nm').value.trim();
        fromWelcome = true;
        if (typed) S.name = typed;
        openMockLobby();
      } else {
        fromWelcome = false;
        S.name = document.getElementById('nm').value.trim() || 'Bạn mới';
        save();
        screen = 'home'; render();
      }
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
    renderNav(false);
    const rawBest = Mock.loadBest();
    const sBest = (S && S.mockBest) || {};
    const best = {
      hsk3: Math.max(typeof rawBest.hsk3 === 'number' ? rawBest.hsk3 : -1, typeof sBest.hsk3 === 'number' ? sBest.hsk3 : -1),
      hsk4: Math.max(typeof rawBest.hsk4 === 'number' ? rawBest.hsk4 : -1, typeof sBest.hsk4 === 'number' ? sBest.hsk4 : -1)
    };
    if (best.hsk3 < 0) delete best.hsk3;
    if (best.hsk4 < 0) delete best.hsk4;
    const hist = Mock.loadHistory();
    const list = [Mock.EXAMS.hsk3, Mock.EXAMS.hsk4];
    let h = '<div class="section-head mock-lobby-head"><div class="row grow" style="gap:10px">' +
      '<button type="button" class="btn ghost icon-btn" id="mq" aria-label="Quay lại">' + I.x(20) + '</button>' +
      '<div class="grow"><h1 class="page-h1">Thi thử HSK 3–4</h1><small><span lang="zh-Hans">模拟考试 · 听力 / 阅读 / 书写</span></small></div></div>' + themeBtnHtml() + '</div>' +
      '<div class="card"><div class="row between" style="flex-wrap:wrap;gap:8px"><div class="grow"><b>Chế độ làm bài · <span lang="zh-Hans">考试模式</span></b><br>' +
      '<small>' + (mockPractice ? 'Luyện tập: có Pinyin &amp; xem lời thoại · 练习模式（含拼音与原文）' : 'Thi thật chuẩn HSK: ẩn Pinyin &amp; lời thoại · 真实考场（隐藏拼音与原文）') + '</small></div>' +
      '<button type="button" class="btn ghost small" id="modeToggle" aria-pressed="' + (mockPractice ? 'true' : 'false') + '">' + (mockPractice ? 'Luyện tập · 练习' : 'Thi thật · 正式') + '</button></div></div>';

    list.forEach(function (ex) {
      const b = best[ex.id];
      h += '<div class="card hero exam-card">' +
        '<div class="row between" style="flex-wrap:wrap;gap:6px"><span class="badge-tag">' + esc(ex.id.toUpperCase()) + ' · 300 điểm</span>' +
        (b !== undefined ? '<span class="pill ' + (b >= 180 ? '' : 'honey') + '">Cao nhất: ' + b + '/300' + (b >= 180 ? ' ' + I.check(13) : '') + '</span>' : '<span class="pill">Chưa thi</span>') + '</div>' +
        '<h2 style="margin-top:8px"><span lang="zh-Hans">' + esc(ex.title) + '</span> · ' + esc(ex.viTitle) + '</h2>' +
        '<p class="muted" style="margin-top:4px">' + esc(ex.desc) + '</p>' +
        '<div class="exam-meta"><span class="pill">' + I.volume(14) + ' Nghe 5 câu</span><span class="pill">' + I.book(14) + ' Đọc 5 câu</span><span class="pill">' + I.check(14) + ' Viết 5 câu</span><span class="pill honey">' + I.clock(14) + ' ' + ex.mins + ' phút</span></div>' +
        '<button type="button" class="btn ' + (ex.id === 'hsk4' ? 'alt' : '') + '" data-start-mock="' + ex.id + '">' + I.target(18) + ' Bắt đầu thi · <span lang="zh-Hans">开始考试</span></button></div>';
    });

    if (hist.length) {
      h += '<div class="card"><h2 style="margin-bottom:8px">Lịch sử thi gần đây · <span lang="zh-Hans">最近成绩</span></h2>' +
        '<div class="pills">' + hist.map(function (item) {
          return '<span class="pill ' + (item.score >= 180 ? '' : 'honey') + '">' + esc(item.examId.toUpperCase()) + ': <b>' + item.score + '/300</b>' + (item.date ? ' (' + esc(item.date.slice(5)) + ')' : '') + '</span>';
        }).join('') + '</div></div>';
    }
    h += '<div class="card"><small>Hoàn thành bài thi tự động điểm danh hôm nay (+xu &amp; XP). Đạt ≥ 180/300 HSK 3 mở khóa 10 chặng đầu; đạt ≥ 180/300 HSK 4 mở khóa toàn bộ 50 bản đồ phiêu lưu!</small></div>';
    $app.innerHTML = h;
    bindThemeBtn();
    focusHeading();
    document.getElementById('mq').onclick = function () {
      if (fromWelcome && !S.days.length && !Object.keys(S.stars || {}).length) {
        fromWelcome = false;
        renderWelcome(S.name || '');
        return;
      }
      if (!S.name) { S.name = 'Bạn mới'; save(); }
      fromWelcome = false;
      screen = 'home'; tab = 'home'; render();
    };
    document.getElementById('modeToggle').onclick = function () {
      mockPractice = !mockPractice;
      Sfx.tap();
      renderMockLobby();
    };
    $app.querySelectorAll('[data-start-mock]').forEach(function (b) {
      b.onclick = function () { startMockExam(b.dataset.startMock); };
    });
  }

  function playMockAudio(q, rate) {
    if (Array.isArray(q.turns) && q.turns.length) Sp.speakTurns(q.turns, rate || 0.88);
    else Sp.speak(q.audio, rate || 0.88);
  }

  function startMockExam(examId) {
    Sp.stop(); clearTimers(); stopMockTimer(); clearPopups();
    const ex = Mock.EXAMS[examId];
    mockRun = {
      exam: ex,
      practice: mockPractice,
      i: 0,
      answers: ex.questions.map(function (q) { return q.kind === 'order' ? [] : null; }),
      scriptOpen: {},
      playCounts: {},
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
      if (mockRun.secLeft === 300) announce('Còn 5 phút làm bài');
      else if (mockRun.secLeft === 60) announce('Còn 1 phút làm bài');
      else if (mockRun.secLeft === 30) announce('Còn 30 giây');
      if (mockRun.secLeft <= 0) { announce('Hết giờ làm bài'); stopMockTimer(); submitMockExam(true); }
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

  function mockAnswerStatus(idx) {
    const a = mockRun.answers[idx], q = mockRun.exam.questions[idx];
    if (Array.isArray(a)) {
      if (a.length === q.shuffled.length) return 'done';
      if (a.length > 0) return 'partial';
      return 'empty';
    }
    return (a !== null && a !== undefined) ? 'done' : 'empty';
  }

  function countMockUnanswered() {
    let empty = 0, partial = 0;
    for (let k = 0; k < mockRun.exam.questions.length; k++) {
      const st = mockAnswerStatus(k);
      if (st === 'empty') empty++;
      else if (st === 'partial') partial++;
    }
    return { empty: empty, partial: partial, total: empty + partial };
  }

  function goMockQuestion(idx) {
    Sp.stop(); clearTimers();
    mockRun.i = Math.max(0, Math.min(mockRun.exam.questions.length - 1, idx));
    renderMockRun({ autoPlay: true, scrollTop: true });
  }

  function renderMockRun(opts) {
    renderNav(false);
    opts = opts || {};
    if (opts.scrollTop) window.scrollTo(0, 0);
    const ex = mockRun.exam, q = ex.questions[mockRun.i], ans = mockRun.answers[mockRun.i];
    const total = ex.questions.length;
    const secName = { listen: '听力 · Nghe', read: '阅读 · Đọc', write: '书写 · Viết' };
    const showPinyin = !!mockRun.practice;
    const allowScript = !!mockRun.practice;
    const noVoiceInRealExam = !mockRun.practice && !Sp.hasVoice();
    const playsUsed = (mockRun.playCounts && mockRun.playCounts[mockRun.i]) || 0;
    const playsLeft = mockRun.practice ? 99 : Math.max(0, 2 - playsUsed);
    const scriptShown = allowScript && !!mockRun.scriptOpen[mockRun.i];
    const secFirst = {
      listen: Math.max(0, ex.questions.findIndex(function (x) { return x.sec === 'listen'; })),
      read: Math.max(0, ex.questions.findIndex(function (x) { return x.sec === 'read'; })),
      write: Math.max(0, ex.questions.findIndex(function (x) { return x.sec === 'write'; }))
    };
    const isDark = theme === 'dark';

    let h = '<div class="row"><button type="button" class="btn ghost icon-btn" id="mQuit" aria-label="Thoát bài thi">' + I.x(20) + '</button>' +
      '<div class="grow"><div class="row between"><h1 class="lv-title" style="font-size:15px"><span lang="zh-Hans">' + esc(ex.title) + '</span> (' + (mockRun.i + 1) + '/' + total + ')</h1>' +
      '<div class="row" style="gap:6px"><button type="button" class="btn ghost icon-btn" id="mThemeBtn" aria-label="Đổi chế độ sáng tối" aria-pressed="' + (isDark ? 'true' : 'false') + '" title="Sáng / Đêm · 日夜护眼">' + (isDark ? I.sun(18) : I.moon(18)) + '</button>' +
      '<span class="timer-pill' + (mockRun.secLeft <= 60 ? ' urgent' : '') + '" id="mockTimer" role="timer" aria-live="off" aria-atomic="true">' + fmtTime(mockRun.secLeft) + '</span></div></div>' +
      '<div class="progress"><i style="width:' + ((mockRun.i + 1) / total * 100) + '%"></i></div></div></div>' +
      '<div class="sec-tabs">' +
      '<button type="button" class="sec-tab ' + (q.sec === 'listen' ? 'on' : '') + '" aria-pressed="' + (q.sec === 'listen' ? 'true' : 'false') + '" data-jump-sec="' + secFirst.listen + '">1. <span lang="zh-Hans">听力</span> Nghe</button>' +
      '<button type="button" class="sec-tab ' + (q.sec === 'read' ? 'on' : '') + '" aria-pressed="' + (q.sec === 'read' ? 'true' : 'false') + '" data-jump-sec="' + secFirst.read + '">2. <span lang="zh-Hans">阅读</span> Đọc</button>' +
      '<button type="button" class="sec-tab ' + (q.sec === 'write' ? 'on' : '') + '" aria-pressed="' + (q.sec === 'write' ? 'true' : 'false') + '" data-jump-sec="' + secFirst.write + '">3. <span lang="zh-Hans">书写</span> Viết</button></div>' +
      '<div class="q-nav" aria-label="Danh sách câu hỏi">';
    for (let k = 0; k < total; k++) {
      const st = mockAnswerStatus(k);
      h += '<button type="button" class="q-dot' + (k === mockRun.i ? ' on' : '') + (st === 'done' ? ' done' : st === 'partial' ? ' partial' : '') + '" data-jump-q="' + k + '" aria-label="Câu ' + (k + 1) + (st === 'done' ? ' (đã làm)' : st === 'partial' ? ' (chưa xếp xong)' : '') + '"' + (k === mockRun.i ? ' aria-current="step"' : '') + '>' + (k + 1) + '</button>';
    }
    h += '</div>';

    h += '<div class="card"><div class="row between"><span class="badge-tag">' + secName[q.sec] + '</span><small>Câu ' + (mockRun.i + 1) + '/' + total + '</small></div>';

    if (q.sec === 'listen') {
      h += '<button type="button" class="audio-circle" id="msp" aria-label="Nghe đề bài"' + (playsLeft <= 0 ? ' disabled' : '') + '>' + I.volume(32) + '</button>' +
        (!mockRun.practice ? '<div style="text-align:center;margin-bottom:6px"><small id="mPlaysLeft">Thi thật: còn <b>' + playsLeft + '/2</b> lượt nghe · 正式考场每题限听2遍</small></div>' : '') +
        (noVoiceInRealExam ? '<div class="warn" style="margin:6px 0">' + I.info(16) + '<span>Thiết bị chưa có giọng đọc tiếng Trung. Bạn có thể chuyển sang chế độ <b>Luyện tập</b> ở sảnh thi để xem lời thoại.</span></div>' : '') +
        '<div class="listen-tools">' +
        '<button type="button" class="btn ghost small" id="mslow"' + (playsLeft <= 0 ? ' disabled' : '') + '>' + I.volume(15) + ' 0.75x <span lang="zh-Hans">慢速</span></button>' +
        (allowScript ? '<button type="button" class="btn ghost small" id="mscript" aria-expanded="' + (scriptShown ? 'true' : 'false') + '" aria-controls="mscriptBox">' + I.eye(16) + (scriptShown ? ' Ẩn lời thoại · 隐藏' : ' Xem lời thoại · 原文') + '</button>' : '') + '</div>' +
        (allowScript ? '<div id="mscriptBox" class="' + (scriptShown ? '' : 'hidden ') + 'passage-box" lang="zh-Hans" style="text-align:left;margin-top:8px">' + esc(q.audio) + '</div>' : '');
      if (q.kind === 'tf') {
        h += '<div class="passage-box"><span lang="zh-Hans">' + esc(q.statement) + '</span>' + (showPinyin ? '<div class="word-py" style="margin-top:4px">' + esc(q.statementPy) + '</div>' : '') + '</div>' +
          '<div class="opts">' +
          '<button type="button" class="opt ' + (ans === true ? 'picked' : '') + '" data-tf="1" aria-pressed="' + (ans === true ? 'true' : 'false') + '">' + I.check(18) + ' Đúng · <span lang="zh-Hans">对</span></button>' +
          '<button type="button" class="opt ' + (ans === false ? 'picked' : '') + '" data-tf="0" aria-pressed="' + (ans === false ? 'true' : 'false') + '">' + I.x(18) + ' Sai · <span lang="zh-Hans">错</span></button></div>';
      } else {
        h += '<h2 style="margin:8px 0 4px;font-size:18px" lang="zh-Hans">' + esc(q.q) + '</h2>' + (showPinyin ? '<div class="word-py" style="margin-bottom:8px">' + esc(q.qPy) + '</div>' : '') +
          '<div class="opts single">' + q.opts.map(function (o, i) {
            return '<button type="button" class="opt zh ' + (ans === i ? 'picked' : '') + '" data-mo="' + i + '" aria-pressed="' + (ans === i ? 'true' : 'false') + '"><span class="opt-key">' + LETTERS[i] + '</span><span class="grow" lang="zh-Hans">' + esc(o) + '</span></button>';
          }).join('') + '</div>';
      }
    } else if (q.sec === 'read') {
      if (q.passage) h += '<div class="passage-box" lang="zh-Hans">' + esc(q.passage) + '</div>';
      h += '<h2 style="margin:10px 0 4px;font-size:18px;line-height:1.45" lang="zh-Hans">' + fmtCloze(q.q) + '</h2>' + (showPinyin ? '<div class="word-py" style="margin-bottom:10px">' + esc(q.qPy) + '</div>' : '') +
        '<div class="opts single">' + q.opts.map(function (o, i) {
          return '<button type="button" class="opt zh ' + (ans === i ? 'picked' : '') + '" data-mo="' + i + '" aria-pressed="' + (ans === i ? 'true' : 'false') + '"><span class="opt-key">' + LETTERS[i] + '</span><span class="grow" lang="zh-Hans">' + esc(o) + '</span></button>';
        }).join('') + '</div>';
    } else if (q.sec === 'write') {
      h += '<div class="row between" style="margin:10px 0 4px;flex-wrap:wrap;gap:6px"><h2 style="font-size:16.5px"><span lang="zh-Hans">连词成句</span> · Sắp xếp thành câu hoàn chỉnh</h2><span class="pill" style="font-size:12px">' + ans.length + '/' + q.shuffled.length + ' từ</span></div>' +
        '<small>Chạm vào từng từ theo thứ tự đúng (chạm lại để bỏ) · 句末标点已自动补齐</small>' +
        '<div class="order-slot" id="orderSlot">' +
        (ans.length ? ans.map(function (wIdx, pos) {
          return '<button type="button" class="word-chip picked" lang="zh-Hans" data-unpick="' + pos + '">' + esc(q.shuffled[wIdx]) + '</button>';
        }).join('') + '<span class="end-punc" aria-hidden="true">' + esc(q.endPunc || '。') + '</span>'
          : '<span class="muted">Chạm các từ bên dưới… · 点击下方词语组句</span>') +
        '</div>' +
        '<div class="row" style="flex-wrap:wrap;gap:8px;margin-bottom:10px">' +
        q.shuffled.map(function (w, idx) {
          const used = ans.indexOf(idx) >= 0;
          const dupCount = q.shuffled.filter(function (x) { return x === w; }).length;
          const dupOrd = dupCount > 1 ? ' (' + (q.shuffled.slice(0, idx + 1).filter(function (x) { return x === w; }).length) + ')' : '';
          return '<button type="button" class="word-chip ' + (used ? 'used' : '') + '" lang="zh-Hans" aria-label="' + esc(w) + dupOrd + '" data-pick="' + idx + '"' + (used ? ' disabled' : '') + '>' + esc(w) + '</button>';
        }).join('') + '</div>' +
        (ans.length ? '<div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn ghost small" id="mListenSent">' + I.volume(15) + ' Nghe câu · 听这句</button><button type="button" class="btn ghost small" id="mClear">' + I.refresh(15) + ' Xếp lại · 重排</button></div>' : '');
    }
    h += '</div>';

    const isLast = mockRun.i === total - 1;
    h += '<div class="row mock-actions">' +
      (mockRun.i > 0 ? '<button type="button" class="btn ghost grow" id="mPrev">Trước · 上一题</button>' : '') +
      '<button type="button" class="btn ' + (isLast ? '' : 'alt') + ' grow" id="mNext">' + (isLast ? I.check(17) + ' Nộp bài · 交卷' : 'Tiếp · 下一题 ' + I.chevron(16)) + '</button></div>';

    $app.innerHTML = h;

    if (opts.restoreFocus) {
      const fEl = $app.querySelector(opts.restoreFocus) || $app.querySelector('#mNext, #mClear');
      if (fEl && !fEl.disabled) try { fEl.focus({ preventScroll: true }); } catch (e) {}
    } else if (opts.scrollTop) {
      focusHeading();
    }

    const mtb = document.getElementById('mThemeBtn');
    if (mtb) mtb.onclick = function () {
      applyTheme(theme === 'dark' ? 'light' : 'dark');
      Sfx.tap();
      toast(theme === 'dark' ? 'Chế độ Đêm dịu mắt · 夜间护眼模式' : 'Chế độ Sáng · 日间模式');
      renderMockRun({ autoPlay: false, scrollTop: false, restoreFocus: '#mThemeBtn' });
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
      const tryPlay = function (rate) {
        if (!mockRun.practice) {
          if (Sp.hasTTS && !Sp.hasVoice()) {
            toast('Thiết bị chưa có giọng đọc tiếng Trung — không trừ lượt nghe · 无语音包不扣次数');
            return;
          }
          const used = (mockRun.playCounts[mockRun.i] || 0);
          if (used >= 2) { toast('Thi thật mỗi câu chỉ nghe tối đa 2 lần · 正式考场每题限听2遍'); return; }
          mockRun.playCounts[mockRun.i] = used + 1;
          const leftNow = Math.max(0, 2 - mockRun.playCounts[mockRun.i]);
          const plEl = document.getElementById('mPlaysLeft');
          if (plEl) plEl.innerHTML = 'Thi thật: còn <b>' + leftNow + '/2</b> lượt nghe · 正式考场每题限听2遍';
          playMockAudio(q, rate);
          if (leftNow <= 0) {
            const b1 = document.getElementById('msp'), b2 = document.getElementById('mslow');
            if (b1) b1.disabled = true;
            if (b2) b2.disabled = true;
          }
          return;
        }
        playMockAudio(q, rate);
      };
      document.getElementById('msp').onclick = function () { tryPlay(0.88); };
      document.getElementById('mslow').onclick = function () { tryPlay(0.72); };
      if (opts.autoPlay && playsLeft > 0 && (!Sp.hasTTS || Sp.hasVoice())) tryPlay(0.88);
      const msb = document.getElementById('mscript');
      if (msb) msb.onclick = function () {
        const shown = !document.getElementById('mscriptBox').classList.toggle('hidden');
        mockRun.scriptOpen[mockRun.i] = shown;
        msb.setAttribute('aria-expanded', shown ? 'true' : 'false');
        msb.innerHTML = I.eye(16) + (shown ? ' Ẩn lời thoại · 隐藏' : ' Xem lời thoại · 原文');
      };
      $app.querySelectorAll('[data-tf]').forEach(function (b) {
        b.onclick = function () {
          Sfx.tap();
          mockRun.answers[mockRun.i] = b.dataset.tf === '1';
          renderMockRun({ autoPlay: false, scrollTop: false, restoreFocus: '[data-tf="' + b.dataset.tf + '"]' });
        };
      });
    }
    $app.querySelectorAll('[data-mo]').forEach(function (b) {
      b.onclick = function () {
        Sfx.tap();
        mockRun.answers[mockRun.i] = +b.dataset.mo;
        renderMockRun({ autoPlay: false, scrollTop: false, restoreFocus: '[data-mo="' + b.dataset.mo + '"]' });
      };
    });
    if (q.sec === 'write') {
      $app.querySelectorAll('[data-pick]').forEach(function (b) {
        b.onclick = function () {
          Sfx.tap();
          const idx = +b.dataset.pick;
          if (mockRun.answers[mockRun.i].indexOf(idx) < 0) mockRun.answers[mockRun.i].push(idx);
          renderMockRun({ autoPlay: false, scrollTop: false, restoreFocus: '[data-pick]:not(:disabled)' });
        };
      });
      $app.querySelectorAll('[data-unpick]').forEach(function (b) {
        b.onclick = function () {
          Sfx.tap();
          mockRun.answers[mockRun.i].splice(+b.dataset.unpick, 1);
          renderMockRun({ autoPlay: false, scrollTop: false, restoreFocus: '[data-pick]:not(:disabled)' });
        };
      });
      const clr = document.getElementById('mClear');
      if (clr) clr.onclick = function () { Sfx.tap(); mockRun.answers[mockRun.i] = []; renderMockRun({ autoPlay: false, scrollTop: false, restoreFocus: '[data-pick]:not(:disabled)' }); };
      const ls = document.getElementById('mListenSent');
      if (ls) ls.onclick = function () {
        const sent = mockRun.answers[mockRun.i].map(function (wIdx) { return q.shuffled[wIdx]; }).join('');
        if (sent) Sp.speak(sent, 0.86);
      };
    }
    const prev = document.getElementById('mPrev');
    if (prev) prev.onclick = function () { goMockQuestion(mockRun.i - 1); };
    document.getElementById('mNext').onclick = function () {
      if (!isLast) { goMockQuestion(mockRun.i + 1); return; }
      const missed = countMockUnanswered();
      if (missed.total > 0) {
        mockPaused = true;
        const msg = (missed.empty ? '<b>' + missed.empty + ' câu</b> chưa trả lời' : '') +
          (missed.empty && missed.partial ? ' và ' : '') +
          (missed.partial ? '<b>' + missed.partial + ' câu viết</b> chưa xếp đủ từ' : '');
        modal('Xác nhận nộp bài · 确认交卷', '<p>Bạn còn ' + msg + '.<br><small>还有未完成题目，确定现在交卷吗？</small></p>', [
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
    if (!S.mockBest || typeof S.mockBest !== 'object') S.mockBest = {};
    if (typeof S.mockBest[ex.id] !== 'number' || res.total > S.mockBest[ex.id]) S.mockBest[ex.id] = res.total;
    Mock.pushHistory(ex.id, res.total, today());
    const reward = C.recordMockCheckin(S, res.total, today());
    mockRun.reward = reward;
    // 将模拟考答错的题目自动收录进复习本错题本
    res.details.forEach(function (d) {
      if (!d.good) {
        const q = d.q;
        C.addMistake(S, {
          zh: q.kind === 'order' ? q.answer : (q.q || q.statement || ''),
          py: q.statementPy || q.qPy || q.py || '',
          vi: q.exp || ''
        });
      }
    });
    let unlockMsg = '';
    if (res.passed) {
      Sfx.win();
      if (ex.id === 'hsk4') { C.applyPlacement(S, 5); unlockMsg = 'Đạt HSK 4! Đã mở khóa toàn bộ 50 bản đồ phiêu lưu!'; }
      else { C.applyPlacement(S, 4); unlockMsg = 'Đạt HSK 3! Đã mở khóa 3 chặng đầu tiên!'; }
    } else {
      Sfx.fail();
    }
    save();
    mockRun.unlockMsg = unlockMsg;
    screen = 'mockResult';
    renderMockResult();
    if (reward && reward.checkin && reward.checkin.rewards.length) {
      reward.checkin.rewards.forEach(function (r) {
        enqueuePopup(function () { popupReward(r); });
      });
    }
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
    renderNav(false);
    window.scrollTo(0, 0);
    const ex = mockRun.exam, res = mockRun.result, timeout = !!mockRun.timeout, unlockMsg = mockRun.unlockMsg || '', rw = mockRun.reward;
    let h = '<div class="section-head mock-lobby-head"><button type="button" class="btn ghost small" id="mLobbyBack">' + I.x(16) + ' Chọn đề khác · 换题</button>' + themeBtnHtml() + '</div>' +
      '<div class="card hero" style="text-align:center;padding:24px 18px">' +
      (res.passed ? '<div style="margin-bottom:8px">' + avatar(116, 'celebrate') + '</div>' : '') +
      '<span class="badge-tag"><span lang="zh-Hans">' + esc(ex.title) + '</span> · ' + (res.passed ? 'ĐẠT · 合格' : 'CHƯA ĐẠT · 未合格') + '</span>' +
      (timeout ? '<p class="muted" style="margin-top:6px">Hết giờ làm bài · 时间到自动交卷</p>' : '') +
      '<h1 class="score-big">' + res.total + '<span style="font-size:20px;color:var(--ink-muted)">/300</span></h1>' +
      '<small>Điểm đạt chuẩn HSK: ≥ 180 / 300</small>' +
      '<div class="score-grid">' +
      '<div class="score-cell"><small><span lang="zh-Hans">听力</span><br>Nghe</small><b>' + res.listen + '</b><small>/100</small></div>' +
      '<div class="score-cell"><small><span lang="zh-Hans">阅读</span><br>Đọc</small><b>' + res.read + '</b><small>/100</small></div>' +
      '<div class="score-cell"><small><span lang="zh-Hans">书写</span><br>Viết</small><b>' + res.write + '</b><small>/100</small></div></div>' +
      (rw ? '<div class="pills" style="justify-content:center;margin-bottom:6px"><span class="pill honey">' + I.coin(15) + ' +' + rw.coins + '</span><span class="pill">' + I.sparkle(14) + ' +' + rw.xp + ' XP</span>' +
        (rw.checkin && rw.checkin.isNew ? '<span class="pill">' + I.check(14) + ' Điểm danh ' + rw.checkin.streak + ' ngày</span>' : '') + '</div>' : '') +
      (unlockMsg ? '<p style="font-weight:800;color:var(--mint);margin-top:6px">' + esc(unlockMsg) + '</p>' : '<p class="muted" style="margin-top:6px">Xem lại lời giải bên dưới rồi thi lại nhé!</p>') +
      '<div class="row mock-actions" style="margin-top:12px">' +
      '<button type="button" class="btn ghost grow" id="mRetry">' + I.refresh(16) + ' Thi lại · 重考</button>' +
      '<button type="button" class="btn grow" id="mMap">' + I.map(16) + ' Bản đồ · 地图</button></div></div>';

    h += '<div class="card"><h2>Đáp án &amp; giải thích chi tiết · <span lang="zh-Hans">答案解析</span></h2>';
    res.details.forEach(function (d) {
      const q = d.q;
      const ansText = q.kind === 'tf' ? (q.answer ? 'Đúng (对)' : 'Sai (错)') :
        q.kind === 'mcq' ? LETTERS[q.answer] + '. ' + q.opts[q.answer] : q.answer;
      const userText = formatUserAnswer(q, d.user);
      const pyText = q.statementPy || q.qPy || q.py || '';
      const promptHtml = q.kind === 'order'
        ? '<div class="key-prompt" lang="zh-Hans">连词成句: ' + esc(q.shuffled.join(' / ')) + '</div>'
        : '<div class="key-prompt" lang="zh-Hans">' + fmtCloze(q.q || q.statement) + '</div>';

      h += '<div class="key-item ' + (d.good ? 'ok' : 'bad') + '">' +
        '<div class="row between"><b>Câu ' + (d.idx + 1) + ' (<span lang="zh-Hans">' + (q.sec === 'listen' ? '听力' : q.sec === 'read' ? '阅读' : '书写') + '</span>)</b>' +
        '<span class="key-status">' + (d.good ? I.check(14) + ' Đúng' : I.x(14) + ' Sai') + '</span></div>' +
        (q.audio ? '<div class="key-line"><small><b>Lời thoại · 原文:</b> <span lang="zh-Hans">' + esc(q.audio) + '</span></small></div>' : '') +
        promptHtml +
        (pyText ? '<div class="key-py">' + esc(pyText) + '</div>' : '') +
        '<div class="key-line"><small><b>Bạn chọn · 你的作答:</b> <span lang="zh-Hans">' + esc(userText) + '</span></small></div>' +
        '<div class="key-line"><small><b>Đáp án · 正确答案:</b> <span lang="zh-Hans">' + esc(ansText) + '</span></small></div>' +
        '<div class="key-line"><small>' + esc(q.exp) + '</small></div></div>';
    });
    h += '</div>';

    $app.innerHTML = h;
    bindThemeBtn();
    focusHeading();
    if (Chibi) Chibi.mountAll($app);
    document.getElementById('mLobbyBack').onclick = function () { openMockLobby(); };
    document.getElementById('mRetry').onclick = function () { startMockExam(ex.id); };
    document.getElementById('mMap').onclick = function () { screen = 'map'; tab = 'map'; render(); };
  }

  // ---------- Sổ ôn tập (错题本一键重测 & 500 高频词搜索/横滑分图/分页) ----------
  function startMistakeQuiz() {
    const mistakes = Array.isArray(S.mistakes) ? S.mistakes.slice(0, 10) : [];
    if (mistakes.length < 2) { toast('Cần ít nhất 2 câu sai để tạo bài ôn tập · 至少需要2道错题'); return; }
    Sp.stop(); clearTimers(); clearPopups();
    const pool = [];
    DATA.maps.slice(0, 10).forEach(function (m) {
      m.levels.forEach(function (l) { if (l.items) l.items.forEach(function (x) { pool.push({ zh: x[0], py: x[1], vi: cap(x[2]), em: x[3] }); }); });
    });
    const steps = mistakes.map(function (m) {
      const it = { zh: m.zh, py: m.py || '', vi: m.vi || m.zh, em: '📝' };
      const opts = [it];
      const seen = {}; seen[it.vi] = 1;
      shuffle(pool).forEach(function (p) { if (opts.length < 4 && !seen[p.vi]) { seen[p.vi] = 1; opts.push(p); } });
      return { t: 'listen', kind: 'vi', it: it, opts: shuffle(opts) };
    });
    run = {
      mi: 0, li: 0, isMistakeQuiz: true,
      lv: { id: 'mistake_quiz', zh: '错题专项重测', vi: 'Ôn tập câu hay sai', type: 'quiz' },
      items: mistakes, steps: steps, retries: [], inRetry: false, i: 0, ok: 0, speakStars: 0,
      total: steps.length, combo: 0, maxCombo: 0
    };
    screen = 'level'; render();
  }

  function renderReview() {
    renderNav(false);
    const allVocab = [];
    DATA.maps.forEach(function (m, mi) {
      m.levels.forEach(function (l) {
        if (l.type === 'vocab') l.words.forEach(function (w) { allVocab.push(Object.assign({ mapIdx: mi, mapVi: m.vi }, w)); });
      });
    });
    const qNorm = reviewQuery.trim().toLowerCase();
    const shownVocab = allVocab.filter(function (w) {
      if (reviewMap !== 'all' && w.mapIdx !== +reviewMap) return false;
      if (!qNorm) return true;
      return w.zh.indexOf(qNorm) >= 0 || (w.py && w.py.toLowerCase().indexOf(qNorm) >= 0) ||
        (w.vi && w.vi.toLowerCase().indexOf(qNorm) >= 0) || (w.hv && w.hv.toLowerCase().indexOf(qNorm) >= 0);
    });
    const pageLimit = reviewPage * 40;
    const pagedVocab = shownVocab.slice(0, pageLimit);
    const mistakes = Array.isArray(S.mistakes) ? S.mistakes : [];

    let h = '<div class="section-head"><div class="row grow" style="gap:10px">' +
      '<button type="button" class="btn ghost icon-btn" id="revBack" aria-label="Quay lại">' + I.x(20) + '</button>' +
      '<div class="grow"><h1 class="page-h1">Sổ ôn tập · <span lang="zh-Hans">复习本</span></h1><small>Ôn lại câu sai &amp; ' + allVocab.length + ' từ vựng HSK 3–4</small></div></div></div>' +
      '<div class="sec-tabs" role="tablist" style="grid-template-columns:1fr 1fr">' +
      '<button type="button" role="tab" class="sec-tab ' + (reviewTab === 'mistakes' ? 'on' : '') + '" aria-selected="' + (reviewTab === 'mistakes' ? 'true' : 'false') + '" data-rtab="mistakes">Câu hay sai (' + mistakes.length + ')</button>' +
      '<button type="button" role="tab" class="sec-tab ' + (reviewTab === 'vocab' ? 'on' : '') + '" aria-selected="' + (reviewTab === 'vocab' ? 'true' : 'false') + '" data-rtab="vocab">' + allVocab.length + ' từ cốt lõi · <span lang="zh-Hans">词表</span></button></div>';

    if (reviewTab === 'mistakes') {
      if (!mistakes.length) {
        h += '<div class="card" style="text-align:center;padding:24px"><p>Chưa có câu sai nào được lưu!</p><small>Khi làm sai trong màn chơi hoặc thi thử HSK, câu đó sẽ tự động lưu vào đây để bạn nghe ôn lại.</small></div>';
      } else {
        h += '<div class="card"><div class="row between" style="flex-wrap:wrap;gap:8px;margin-bottom:8px"><h2>Câu cần ôn lại · <span lang="zh-Hans">错题本</span></h2>' +
          '<div class="row" style="gap:6px">' +
          (mistakes.length >= 2 ? '<button type="button" class="btn small" style="margin:0" id="quizMistakes">' + I.target(14) + ' Ôn trắc nghiệm · 重测</button>' : '') +
          '<button type="button" class="btn ghost small" style="margin:0" id="clearMistakes">' + I.trash(14) + ' Xóa hết</button></div></div>' +
          mistakes.map(function (m, i) {
            return '<div class="mistake-row">' +
              '<button type="button" class="word-row grow" style="margin:0" data-say-m="' + i + '">' +
              '<div class="grow"><div class="word-zh" lang="zh-Hans">' + esc(m.zh) + '</div>' +
              (m.py ? '<div class="word-py">' + esc(m.py) + '</div>' : '') +
              (m.vi ? '<div class="word-vi">' + esc(m.vi) + '</div>' : '') + '</div>' +
              '<span style="color:var(--primary)">' + I.volume(20) + '</span></button>' +
              '<button type="button" class="btn ghost icon-btn" data-del-m="' + i + '" aria-label="Đánh dấu đã thuộc · 移除此错题" title="Đã thuộc · 已掌握">' + I.check(18) + '</button></div>';
          }).join('') + '</div>';
      }
    } else {
      h += '<input id="revSearch" class="input" style="margin:8px 0 6px" type="search" placeholder="Tìm từ (chữ Hán, Pinyin, tiếng Việt, Hán-Việt)… · 搜索词表" value="' + esc(reviewQuery) + '">' +
        '<div class="filter-chips scroll-row" aria-label="Lọc theo chặng">' +
        '<button type="button" class="chip-btn ' + (reviewMap === 'all' ? 'on' : '') + '" data-rmap="all">Tất cả (' + allVocab.length + ')</button>' +
        DATA.maps.map(function (m, mi) {
          return '<button type="button" class="chip-btn ' + (String(reviewMap) === String(mi) ? 'on' : '') + '" data-rmap="' + mi + '">C' + (mi + 1) + ' · ' + esc(m.zh) + '</button>';
        }).join('') + '</div>' +
        '<div class="card"><h2>' + shownVocab.length + ' từ vựng trọng tâm HSK 3–4</h2><small>Chạm vào từng từ để nghe phát âm chuẩn</small>' +
        (pagedVocab.length ? pagedVocab.map(function (w, i) {
          return '<button type="button" class="word-row" data-say-v="' + i + '">' +
            '<div class="grow"><div class="word-zh" lang="zh-Hans">' + esc(w.zh) + ' <small style="font-weight:700;color:var(--primary)">' + esc(w.py) + '</small></div>' +
            (w.hv ? '<div style="font-size:12px;color:var(--secondary);font-weight:700">Hán-Việt: ' + esc(w.hv) + '</div>' : '') +
            '<div class="word-vi">' + esc(w.vi) + ' · ' + esc(w.mapVi) + '</div></div>' +
            '<span style="color:var(--primary)">' + I.volume(20) + '</span></button>';
        }).join('') : '<p class="muted" style="padding:14px 0">Không tìm thấy từ phù hợp · 未找到匹配词汇</p>') +
        (shownVocab.length > pageLimit ? '<button type="button" class="btn ghost" id="revMore" style="margin-top:8px">Xem thêm (' + (shownVocab.length - pageLimit) + ' từ) · 加载更多</button>' : '') +
        '</div>';
    }
    $app.innerHTML = h;
    if (!qNorm) focusHeading();
    document.getElementById('revBack').onclick = function () { Sp.stop(); screen = 'home'; tab = 'home'; render(); };
    $app.querySelectorAll('[data-rtab]').forEach(function (b) {
      b.onclick = function () { Sp.stop(); reviewTab = b.dataset.rtab; Sfx.tap(); renderReview(); };
    });
    $app.querySelectorAll('[data-rmap]').forEach(function (b) {
      b.onclick = function () { Sp.stop(); reviewMap = b.dataset.rmap; reviewPage = 1; Sfx.tap(); renderReview(); };
    });
    const rs = document.getElementById('revSearch');
    if (rs) {
      rs.oninput = function () { reviewQuery = rs.value; reviewPage = 1; renderReview(); const el = document.getElementById('revSearch'); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } };
    }
    const rm = document.getElementById('revMore');
    if (rm) rm.onclick = function () { reviewPage++; Sfx.tap(); renderReview(); };
    const qm = document.getElementById('quizMistakes');
    if (qm) qm.onclick = function () { Sfx.tap(); startMistakeQuiz(); };
    const cm = document.getElementById('clearMistakes');
    if (cm) cm.onclick = function () { S.mistakes = []; save(); Sfx.tap(); toast('Đã dọn sạch sổ câu sai'); renderReview(); };
    $app.querySelectorAll('[data-del-m]').forEach(function (b) {
      b.onclick = function () {
        S.mistakes.splice(+b.dataset.delM, 1);
        save(); Sfx.tap(); toast('Đã đánh dấu thuộc! · 已掌握');
        renderReview();
      };
    });
    $app.querySelectorAll('[data-say-m]').forEach(function (b) {
      b.onclick = function () { Sp.speak(mistakes[+b.dataset.sayM].zh, 0.85); };
    });
    $app.querySelectorAll('[data-say-v]').forEach(function (b) {
      b.onclick = function () { Sp.speak(pagedVocab[+b.dataset.sayV].zh, 0.82); };
    });
  }

  // ---------- Trang chủ ----------
  function renderHome() {
    renderNav(true);
    const st = C.currentStreak(S, today());
    const nextM = C.MILESTONES.find(function (m) { return m > st; });
    const done = S.last === today();
    let warn = '';
    const inApp = Sp.inAppBrowser && Sp.inAppBrowser();
    if (inApp) warn += '<div class="warn">' + I.info(18) + '<div class="grow"><span>Bạn đang mở bằng trình duyệt trong <b>' + esc(inApp) + '</b>. Hãy bấm góc phải → <b>Mở bằng Chrome / Safari</b> để dùng giọng nói &amp; lưu tiến độ ổn định nhé!</span><div style="margin-top:6px"><button type="button" class="btn ghost small" id="copyUrlBtn">Sao chép link · 复制链接</button></div></div></div>';
    if (!storageOk) warn += '<div class="warn">' + I.info(18) + '<span>Trình duyệt đang ở chế độ riêng tư — tiến độ sẽ không lưu sau khi đóng tab. Hãy dùng nút Sao lưu trong mục Nhân vật.</span></div>';
    if (!Sp.hasSTT) warn += '<div class="warn">' + I.info(18) + '<span>Trình duyệt chưa hỗ trợ chấm điểm giọng nói. Hãy dùng <b>Chrome/Edge</b>, hoặc bấm “Không có micro — Tự đọc”.</span></div>';
    if (Sp.hasTTS && !Sp.hasVoice()) warn += '<div class="warn">' + I.info(18) + '<span>Máy chưa có giọng đọc tiếng Trung (Mandarin). Khi nghe sẽ có nút hiện chữ Hán để bạn vẫn chơi được.</span></div>';

    const mistakeCount = Array.isArray(S.mistakes) ? S.mistakes.length : 0;
    $app.innerHTML = '<div class="section-head"><span class="badge-tag">Hán Ngữ · <span lang="zh-Hans">汉语</span></span>' + themeBtnHtml() + '</div>' +
      '<div class="card hero row">' + avatar(86, 'home') +
      '<div class="grow">' + titleBadgeHtml() +
      '<h1 class="page-h1" style="margin-top:6px">' + esc(S.name) + '</h1>' +
      '<div class="pills"><span class="pill honey">' + I.coin(17) + ' ' + S.coins + '</span>' +
      '<span class="pill">' + I.sparkle(16) + ' ' + S.xp + ' XP</span></div></div></div>' +

      '<div class="card"><div class="row between" style="flex-wrap:wrap;gap:6px"><div class="section-title" style="color:var(--primary)">' + I.flame(22) + '<h2 style="font-size:16.5px;white-space:nowrap">Chuỗi: ' + st + ' ngày</h2></div>' +
      '<span class="pill ' + (done ? '' : 'honey') + '">' + (done ? I.check(15) + ' Đã xong' : 'Chưa điểm danh') + '</span></div>' +
      '<p class="muted" style="margin-top:6px">' + (done ? 'Hôm nay bạn đã giữ chuỗi thành công!' : 'Hoàn thành 1 màn đạt ≥ 60% hoặc thi thử HSK để điểm danh hôm nay.') + '</p>' +
      (nextM ? '<div class="bar" style="margin:12px 0 6px"><i style="width:' + Math.min(100, st / nextM * 100) + '%"></i></div><small>Mốc tiếp theo: <b>' + C.LABELS[nextM] + '</b></small>' : '<p style="margin-top:8px;font-weight:800;color:var(--mint)">Bạn đã chinh phục mọi mốc điểm danh!</p>') +
      '<div class="pills"><span class="pill">Ngày học: ' + S.days.length + '</span><span class="pill">Kỷ lục: ' + S.best + '</span><span class="pill">' + I.ticket(15) + ' Thẻ bù: ' + S.passes + '</span></div></div>' +

      warn +
      '<button type="button" class="btn" data-go="map">' + I.map(19) + ' Tiếp tục phiêu lưu · <span lang="zh-Hans">继续冒险</span></button>' +
      '<div class="row" style="gap:8px;margin-top:8px">' +
      '<button type="button" class="btn ghost grow" style="margin:0" id="homeTest">' + I.target(18) + ' Thi thử HSK 3–4</button>' +
      '<button type="button" class="btn ghost grow" style="margin:0" id="homeReview">' + I.book(18) + ' Sổ ôn tập' + (mistakeCount ? ' (' + mistakeCount + ')' : '') + '</button></div>';
    bindNavLinks();
    bindThemeBtn();
    focusHeading();
    if (Chibi) Chibi.mountAll($app);
    document.getElementById('homeTest').onclick = openMockLobby;
    document.getElementById('homeReview').onclick = function () { Sp.stop(); screen = 'review'; render(); };
    const copyUrlBtn = document.getElementById('copyUrlBtn');
    if (copyUrlBtn) copyUrlBtn.onclick = function () {
      const url = window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { toast('Đã sao chép link! · 已复制链接'); }).catch(function () { toast(url); });
      else toast(url);
    };
  }

  // ---------- Bản đồ (50地图分5大篇章导航 + 关键词搜索 + 智能折叠，首屏仅渲染10张高效流畅) ----------
  function findNextUnfinished() {
    for (let mi = 0; mi < DATA.maps.length; mi++) {
      if (!C.mapUnlocked(S, DATA, mi)) break;
      const m = DATA.maps[mi];
      for (let li = 0; li < m.levels.length; li++) {
        if ((S.stars[m.levels[li].id] || 0) < 1 && C.levelUnlocked(S, DATA, mi, li)) {
          return { mi: mi, li: li, map: m, lv: m.levels[li] };
        }
      }
    }
    return null;
  }

  function renderMap(keepScroll) {
    renderNav(true);
    const totalLevels = DATA.maps.reduce(function (sum, m) { return sum + m.levels.length; }, 0);
    const curTarget = findNextUnfinished();
    if (mapGroup < 0) mapGroup = curTarget ? Math.floor(curTarget.mi / 10) : 0;
    const groups = [
      { label: 'C1–10', sub: 'HSK 3–4' },
      { label: 'C11–20', sub: 'HSK 3–4' },
      { label: 'C21–30', sub: 'HSK 4+' },
      { label: 'C31–40', sub: 'HSK 4+' },
      { label: 'C41–50', sub: 'HSK 4+' }
    ];
    const qNorm = mapQuery.trim().toLowerCase();
    const visibleMaps = [];
    DATA.maps.forEach(function (m, mi) {
      if (qNorm) {
        if (m.zh.toLowerCase().indexOf(qNorm) >= 0 || m.vi.toLowerCase().indexOf(qNorm) >= 0 || String(mi + 1) === qNorm) {
          visibleMaps.push({ m: m, mi: mi });
        }
      } else if (Math.floor(mi / 10) === mapGroup) {
        visibleMaps.push({ m: m, mi: mi });
      }
    });

    let h = '<div class="section-head"><div class="section-title">' + I.map(22) + '<h1 class="page-h1">Bản đồ HSK 3–4 · <span class="nowrap" lang="zh-Hans">地图</span></h1></div><span class="badge-tag">50 chặng · ' + totalLevels + ' màn</span></div>';
    if (curTarget) {
      h += '<div class="card hero continue-card"><div class="row between" style="gap:10px;flex-wrap:wrap">' +
        '<div class="grow"><span class="badge-tag">Tiếp tục · <span lang="zh-Hans">当前进度</span></span>' +
        '<div style="font-weight:800;margin-top:5px">Chặng ' + (curTarget.mi + 1) + ': <span lang="zh-Hans">' + esc(curTarget.lv.zh) + '</span> · ' + esc(curTarget.lv.vi) + '</div></div>' +
        '<button type="button" class="btn small" id="quickResume">Chơi ngay ' + I.chevron(15) + '</button></div></div>';
    }
    h += '<input id="mapSearch" class="input" style="margin:6px 0" type="search" placeholder="Tìm chặng (vd: Cà phê, 夜市, Du học, 31)… · 搜索50张地图" value="' + esc(mapQuery) + '">' +
      '<div class="filter-chips scroll-row" role="tablist" aria-label="Chọn phần bản đồ">' +
      groups.map(function (g, gi) {
        const active = !qNorm && mapGroup === gi;
        return '<button type="button" role="tab" class="chip-btn ' + (active ? 'on' : '') + '" aria-selected="' + (active ? 'true' : 'false') + '" data-mgroup="' + gi + '">' + g.label + ' <small style="opacity:.8">(' + g.sub + ')</small></button>';
      }).join('') + '</div>';

    if (!visibleMaps.length) {
      h += '<div class="card" style="text-align:center;padding:24px"><p>Không tìm thấy chặng phù hợp · 未找到匹配地图</p></div>';
    }

    visibleMaps.forEach(function (entry) {
      const m = entry.m, mi = entry.mi;
      const open = C.mapUnlocked(S, DATA, mi);
      const cleared = m.levels.filter(function (l) { return (S.stars[l.id] || 0) >= 1; }).length;
      const allCleared = cleared === m.levels.length;
      const defaultExpand = (curTarget && curTarget.mi === mi) || (!curTarget && mi === mapGroup * 10);
      const isCollapsed = open && (collapsedMaps[mi] !== undefined ? collapsedMaps[mi] : (allCleared || !defaultExpand));
      const prevMap = mi > 0 ? DATA.maps[mi - 1] : null;
      const levelTag = mi >= 20 ? 'HSK 4+ 进阶' : (m.tag || 'HSK 3–4');
      const extraNote = m.id === 'm5' ? ' · 16+' : '';
      const bannerInner = Ic.mapArt(mi, !open) +
        '<div class="grow"><div class="row between" style="flex-wrap:wrap;gap:4px"><span class="map-tag">Chặng ' + (mi + 1) + ' · ' + esc(levelTag) + extraNote + '</span>' +
        (open ? '<span class="pill" style="padding:2px 9px;font-size:12px">' + cleared + '/' + m.levels.length + (allCleared ? ' ' + I.check(12) : '') + '</span>' : '<span class="pill" style="padding:2px 8px;font-size:11.5px">' + I.lock(12) + ' Khóa</span>') + '</div>' +
        '<h2 style="margin-top:3px;font-size:16.5px"><span lang="zh-Hans">' + esc(m.zh) + '</span> · ' + esc(m.vi) + '</h2>' +
        (open ? '<div class="bar" style="height:6px;margin-top:6px"><i style="width:' + (cleared / m.levels.length * 100) + '%"></i></div>' : '<small>Hoàn thành <span lang="zh-Hans">' + esc(prevMap.zh) + '</span> (' + esc(prevMap.vi) + ') để mở khóa</small>') + '</div>';

      h += '<div class="card map-card' + (open ? '' : ' is-locked') + (isCollapsed ? ' is-collapsed' : '') + '" data-map-theme="' + (m.theme || 'noodle') + '">' +
        (open
          ? '<button type="button" class="map-banner map-banner-btn" data-toggle-map="' + mi + '" aria-expanded="' + (!isCollapsed ? 'true' : 'false') + '">' + bannerInner + '</button>'
          : '<div class="map-banner">' + bannerInner + '</div>');
      if (open && !isCollapsed) {
        h += '<div class="map-body"><div class="lv-list">';
        let seq = 0;
        m.levels.forEach(function (l, li) {
          const ok = C.levelUnlocked(S, DATA, mi, li), s = S.stars[l.id] || 0, boss = l.type === 'dialogue', vocab = l.type === 'vocab';
          if (!boss && !vocab) seq++;
          const numBadge = boss ? I.chat(16) : vocab ? I.book(16) : seq;
          h += '<button type="button" class="lv ' + (boss ? 'boss ' : '') + (vocab ? 'vocab ' : '') + (ok ? '' : 'locked') + '"' + (ok ? '' : ' aria-disabled="true"') + ' data-lv="' + mi + ',' + li + '">' +
            '<span class="lv-num">' + numBadge + '</span>' +
            '<div class="grow"><div style="font-weight:800;font-size:15.5px" lang="zh-Hans">' + esc(l.zh) + '</div><small>' + esc(l.vi) + (vocab ? ' · Khởi động' : '') + '</small></div>' +
            (ok ? Ic.starsSvg(s, 17) : '<span class="muted" aria-label="Đã khóa">' + I.lock(18) + '</span>') + '</button>';
        });
        h += '</div></div>';
      }
      h += '</div>';
    });
    $app.innerHTML = h;
    if (!keepScroll && !qNorm) focusHeading();
    const qr = document.getElementById('quickResume');
    if (qr && curTarget) qr.onclick = function () { startLevel(curTarget.mi, curTarget.li); };
    const ms = document.getElementById('mapSearch');
    if (ms) {
      ms.oninput = function () {
        mapQuery = ms.value;
        renderMap(true);
        const el = document.getElementById('mapSearch');
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      };
    }
    $app.querySelectorAll('[data-mgroup]').forEach(function (b) {
      b.onclick = function () { mapQuery = ''; mapGroup = +b.dataset.mgroup; Sfx.tap(); renderMap(true); };
    });
    $app.querySelectorAll('[data-toggle-map]').forEach(function (b) {
      b.onclick = function () {
        const mi = +b.dataset.toggleMap;
        const m = DATA.maps[mi];
        const allCleared = m.levels.every(function (l) { return (S.stars[l.id] || 0) >= 1; });
        const defaultExpand = (curTarget && curTarget.mi === mi) || (!curTarget && mi === mapGroup * 10);
        const cur = collapsedMaps[mi] !== undefined ? collapsedMaps[mi] : (allCleared || !defaultExpand);
        collapsedMaps[mi] = !cur;
        Sfx.tap();
        const sy = window.scrollY;
        renderMap(true);
        window.scrollTo(0, sy);
      };
    });
    $app.querySelectorAll('[data-lv]').forEach(function (e) {
      e.onclick = function () {
        const p = e.dataset.lv.split(',').map(Number);
        if (!C.levelUnlocked(S, DATA, p[0], p[1])) return toast('Hãy hoàn thành màn trước (≥ 60%)! · 请先通过上一关');
        startLevel(p[0], p[1]);
      };
    });
  }

  // ---------- Nhân vật, Cửa hàng xu & Cài đặt (3 子标签清晰分栏 + 保持滚动位置) ----------
  function renderChar(keepScroll) {
    renderNav(true);
    const slotName = { char: 'Nhân vật · 角色', hat: 'Mũ · 帽子', top: 'Trang phục · 服装', title: 'Danh hiệu · 称号' };
    const isNhu = S.char === 'char_nhu';
    const fxIds = Object.keys(C.ITEMS).filter(function (id) { return C.ITEMS[id].type === 'fx'; });
    const perfOwned = perfectAuraCount();

    if (Chibi && Chibi.unmount) Chibi.unmount($app);
    let h = '<div class="section-head"><div class="section-title">' + I.user(22) + '<h1 class="page-h1">Nhân vật · <span class="nowrap" lang="zh-Hans">角色</span></h1></div>' + themeBtnHtml() + '</div>' +
      '<div class="card hero' + (charTab === 'wardrobe' ? ' wardrobe-sticky' : '') + '" style="text-align:center;padding:16px 18px">' + avatar(charTab === 'wardrobe' ? 96 : 124, 'showcase') +
      (isNhu ? '<div style="margin-top:4px"><span class="badge-tag">' + I.sparkle(13) + ' Chạm để thả tim · Hào quang ' + perfOwned + '/' + C.ALL_PERFECT_POOL.length + '</span></div>' : '') +
      '<h2 style="margin-top:6px">' + esc(S.name) + '</h2>' +
      '<div style="margin-top:6px">' + titleBadgeHtml() + '</div></div>' +
      '<div class="sec-tabs" role="tablist">' +
      '<button type="button" role="tab" class="sec-tab ' + (charTab === 'wardrobe' ? 'on' : '') + '" aria-selected="' + (charTab === 'wardrobe' ? 'true' : 'false') + '" data-ctab="wardrobe">Tủ đồ · <span lang="zh-Hans">装扮</span></button>' +
      '<button type="button" role="tab" class="sec-tab ' + (charTab === 'shop' ? 'on' : '') + '" aria-selected="' + (charTab === 'shop' ? 'true' : 'false') + '" data-ctab="shop">Cửa hàng · <span lang="zh-Hans">小店</span></button>' +
      '<button type="button" role="tab" class="sec-tab ' + (charTab === 'settings' ? 'on' : '') + '" aria-selected="' + (charTab === 'settings' ? 'true' : 'false') + '" data-ctab="settings">Cài đặt · <span lang="zh-Hans">设置</span></button></div>';

    if (charTab === 'shop') {
      h += '<div class="card"><div class="row between" style="flex-wrap:wrap;gap:6px"><h2>Cửa hàng xu · <span lang="zh-Hans">小如特效小店</span></h2><span class="pill honey">' + I.coin(15) + ' ' + S.coins + '</span></div>' +
        '<small>Đổi hiệu ứng thả tim cho Bé Như bằng xu · 用金币解锁小如专属比心粒子皮肤</small>' +
        '<div class="items-grid">' +
        '<button type="button" class="item-btn ' + (S.nhuFx === 'default' ? 'on' : '') + '" aria-pressed="' + (S.nhuFx === 'default' ? 'true' : 'false') + '" data-fx-use="default">' + I.sparkle(26) + '<span>Mặc định</span><small lang="zh-Hans">默认粉金</small></button>' +
        fxIds.map(function (id) {
          const it = C.ITEMS[id], own = S.owned.indexOf(id) >= 0, active = S.nhuFx === it.skin;
          return '<button type="button" class="item-btn ' + (active ? 'on ' : '') + (own ? '' : 'shop-lock') + '"' +
            (own ? ' aria-pressed="' + (active ? 'true' : 'false') + '" data-fx-use="' + it.skin + '"' : ' aria-label="Mua ' + esc(it.vi) + ' giá ' + it.price + ' xu" data-fx-buy="' + id + '"') + '>' +
            Ic.itemArt(id, 42) + '<span lang="zh-Hans">' + esc(it.zh) + '</span><small>' + esc(it.vi) + (own ? '' : ' · ' + it.price + ' xu') + '</small></button>';
        }).join('') + '</div></div>';
    } else if (charTab === 'wardrobe') {
      h += '<div class="row between" style="margin:8px 0 4px;gap:8px;flex-wrap:wrap"><small>Ưu tiên hiển thị đồ đã sở hữu · 优先展示已拥有装扮</small>' +
        '<button type="button" class="chip-btn ' + (wardrobeOnlyOwned ? 'on' : '') + '" style="min-height:36px;padding:4px 12px" id="toggleOwnedOnly">' + (wardrobeOnlyOwned ? I.check(13) + ' ' : '') + 'Chỉ xem đã mở · 仅看已有</button></div>';
      ['char', 'hat', 'top', 'title'].forEach(function (type) {
        const rawIds = Object.keys(C.ITEMS).filter(function (id) { return C.ITEMS[id].type === type; });
        // 按“已穿戴 -> 已拥有 -> 未解锁”排序，确保4格预览永远展示你已解锁/穿戴的装扮
        const sortedIds = rawIds.slice().sort(function (a, b) {
          const aEq = (type === 'char' && S.char === a) || (type === 'title' && S.title === a) || ((type === 'hat' || type === 'top') && S.equip[type] === a) ? 2 : 0;
          const bEq = (type === 'char' && S.char === b) || (type === 'title' && S.title === b) || ((type === 'hat' || type === 'top') && S.equip[type] === b) ? 2 : 0;
          const aOwn = S.owned.indexOf(a) >= 0 ? 1 : 0;
          const bOwn = S.owned.indexOf(b) >= 0 ? 1 : 0;
          return (bEq + bOwn) - (aEq + aOwn);
        });
        const ids = wardrobeOnlyOwned ? sortedIds.filter(function (id) { return S.owned.indexOf(id) >= 0; }) : sortedIds;
        const isNhuExcluded = isNhu && (type === 'hat' || type === 'top');
        const collapsible = type === 'hat' || type === 'top';
        const isOpen = !collapsible || !!wardrobeOpen[type];
        const visibleIds = (collapsible && !isOpen) ? ids.slice(0, 3) : ids;
        const hiddenCount = Math.max(0, ids.length - visibleIds.length);
        const ownedInType = rawIds.filter(function (id) { return S.owned.indexOf(id) >= 0; }).length;
        const eqIt = collapsible && S.equip[type] ? C.ITEMS[S.equip[type]] : null;

        h += '<div class="card">';
        if (collapsible) {
          h += '<div class="row between slot-head" data-toggle-slot="' + type + '" style="cursor:pointer;gap:8px">' +
            '<div class="grow"><h2>' + slotName[type] + '</h2>' +
            '<small>' + ownedInType + '/' + ids.length +
            (eqIt ? ' · Đang chọn: <span lang="zh-Hans">' + esc(eqIt.zh) + '</span>' : '') +
            (isOpen ? ' · Thu gọn · 收起' : ' · Còn ' + hiddenCount + ' món · 点击展开') + '</small></div>' +
            '<button type="button" class="btn ghost icon-btn slot-toggle" data-toggle-slot="' + type + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '" aria-label="' + (isOpen ? 'Thu gọn ' : 'Mở rộng ') + slotName[type] + '" title="' + (isOpen ? 'Thu gọn · 收起' : 'Mở rộng · 展开') + '">' + (isOpen ? I.minus(18) : I.plus(18)) + '</button></div>';
        } else {
          h += '<h2>' + slotName[type] + '</h2>';
        }
        h += (isNhuExcluded && type === 'hat' ? '<div class="nhu-note">' + I.info(16) + '<span>Bé Như (<span lang="zh-Hans">小如</span>) có trang phục riêng — Mũ &amp; Trang phục hiển thị trên 4 nhân vật thường, đồng thời mỗi trang phục 100% bạn sở hữu sẽ thắp sáng thêm <b>sao hào quang</b> quanh Bé Như (' + perfOwned + '/' + C.ALL_PERFECT_POOL.length + ')!</span></div>' : '') +
          '<div class="items-grid' + (isNhuExcluded ? ' nhu-dashed' : '') + '">';
        if (type === 'hat' || type === 'top') {
          const isNone = !S.equip[type];
          h += '<button type="button" class="item-btn ' + (isNone ? 'on' : '') + '" aria-pressed="' + (isNone ? 'true' : 'false') + '" data-eq="' + type + ':">' + I.x(22) + '<span>Không dùng</span><small lang="zh-Hans">卸下</small></button>';
        }
        visibleIds.forEach(function (id) {
          const it = C.ITEMS[id], own = S.owned.indexOf(id) >= 0;
          const on = (type === 'char' && S.char === id) || (type === 'title' && S.title === id) || ((type === 'hat' || type === 'top') && S.equip[type] === id);
          const visual = Ic.itemArt(id, 46) + (own ? '' : '<span class="lock-pin" aria-hidden="true">' + I.lock(12) + '</span>');
          h += '<button type="button" class="item-btn ' + (on ? 'on ' : '') + (own ? '' : 'lock') + '"' + (own ? ' aria-pressed="' + (on ? 'true' : 'false') + '" data-eq="' + type + ':' + id + '"' : ' aria-disabled="true" data-lock="' + id + '"') + '>' +
            visual + '<span lang="zh-Hans">' + esc(it.zh) + '</span><small>' + esc(it.vi) + (own ? '' : ' (Khóa)') + '</small></button>';
        });
        h += '</div></div>';
      });
    } else {
      const muted = Sfx.isMuted();
      h += '<div class="card"><h2>Chủ đề giao diện · <span lang="zh-Hans">主题选择</span></h2><small>Chọn màu yêu thích của bạn (hỗ trợ cả chế độ Đêm dịu mắt)</small>' +
        '<div class="theme-cards">' +
        '<button type="button" class="theme-card ' + (palette === 'strawberry' ? 'on' : '') + '" aria-pressed="' + (palette === 'strawberry' ? 'true' : 'false') + '" data-set-palette="strawberry"><span class="swatch strawberry"></span><span>Dâu tây<br><small lang="zh-Hans">草莓粉</small></span></button>' +
        '<button type="button" class="theme-card ' + (palette === 'cream' ? 'on' : '') + '" aria-pressed="' + (palette === 'cream' ? 'true' : 'false') + '" data-set-palette="cream"><span class="swatch cream"></span><span>Kem sữa<br><small lang="zh-Hans">奶油柿</small></span></button>' +
        '</div></div>' +
        '<div class="card"><h2 style="margin-bottom:10px">Cài đặt · <span lang="zh-Hans">学习设置</span></h2>' +
        '<div class="row between" style="margin-bottom:12px"><div class="grow"><h3>Âm thanh · <span lang="zh-Hans">音效</span></h3><small>Hiệu ứng âm thanh khi bấm và trả lời</small></div>' +
        '<button type="button" class="btn ghost small" id="sfxBtn" aria-label="Âm thanh: ' + (muted ? 'Đang tắt' : 'Đang bật') + '" aria-pressed="' + (!muted ? 'true' : 'false') + '">' + (muted ? I.volumeOff(16) + ' Đang tắt · 关' : I.volume(16) + ' Đang bật · 开') + '</button></div>' +
        '<div class="row between" style="margin-bottom:12px"><div class="grow"><h3>Chế độ nơi công cộng · <span lang="zh-Hans">免开口模式</span></h3><small>Thay câu nói bằng câu đọc (Pinyin → chữ Hán) khi ở xe buýt, thư viện</small></div>' +
        '<button type="button" class="btn ghost small" id="muteModeBtn" aria-label="Chế độ nơi công cộng: ' + (S.muteMode ? 'Đang bật' : 'Đang tắt') + '" aria-pressed="' + (S.muteMode ? 'true' : 'false') + '">' + (S.muteMode ? 'Đang bật · 开' : 'Đang tắt · 关') + '</button></div>' +
        '<div class="row between"><div class="grow"><h3>Nhắc nghỉ mắt 15 phút · <span lang="zh-Hans">护眼提醒</span></h3><small>Nhắc nhẹ sau mỗi 15 phút học liên tục</small></div>' +
        '<button type="button" class="btn ghost small" id="eyeBtn" aria-label="Nhắc nghỉ mắt 15 phút: ' + (S.eyeReminder ? 'Đang bật' : 'Đang tắt') + '" aria-pressed="' + (S.eyeReminder ? 'true' : 'false') + '">' + (S.eyeReminder ? 'Đang bật · 开' : 'Đang tắt · 关') + '</button></div></div>' +

        '<div class="card"><h2>Sao lưu &amp; Quyền riêng tư · <span lang="zh-Hans">存档备份与隐私</span></h2>' +
        '<small>Dữ liệu học tập chỉ lưu cục bộ trên trình duyệt của bạn. Nhận dạng giọng nói dùng dịch vụ của trình duyệt; ứng dụng không ghi âm hay tải dữ liệu lên máy chủ. · 数据仅本地保存，本应用不录音不上传。</small>' +
        '<div class="backup-actions">' +
        '<button type="button" class="btn ghost small" id="exportSave">' + I.download(16) + ' Xuất mã · 导出</button>' +
        '<button type="button" class="btn ghost small" id="importSave">' + I.upload(16) + ' Nhập mã · 导入</button>' +
        '<button type="button" class="btn ghost small" id="resetSave">' + I.trash(16) + ' Đặt lại · 重置</button></div></div>';
    }

    $app.innerHTML = h;
    bindThemeBtn();
    if (!keepScroll) focusHeading();
    if (Chibi) Chibi.mountAll($app);

    const stayChar = function () {
      const sy = window.scrollY;
      renderChar(true);
      window.scrollTo(0, sy);
    };

    const toOwn = document.getElementById('toggleOwnedOnly');
    if (toOwn) toOwn.onclick = function () { wardrobeOnlyOwned = !wardrobeOnlyOwned; Sfx.tap(); stayChar(); };
    $app.querySelectorAll('[data-ctab]').forEach(function (b) {
      b.onclick = function () { charTab = b.dataset.ctab; Sfx.tap(); renderChar(true); };
    });
    $app.querySelectorAll('[data-toggle-slot]').forEach(function (el) {
      el.onclick = function (e) {
        if (el.tagName !== 'BUTTON' && e.target.closest('button')) return;
        const type = el.dataset.toggleSlot;
        wardrobeOpen[type] = !wardrobeOpen[type];
        Sfx.tap();
        stayChar();
      };
    });
    $app.querySelectorAll('[data-fx-use]').forEach(function (b) {
      b.onclick = function () {
        S.nhuFx = b.dataset.fxUse;
        if (S.char !== 'char_nhu') { S.char = 'char_nhu'; toast('Đã chuyển sang Bé Như & đổi hiệu ứng!'); }
        else toast('Đã đổi hiệu ứng thả tim cho Bé Như!');
        Sfx.tap(); save(); stayChar();
      };
    });
    $app.querySelectorAll('[data-fx-buy]').forEach(function (b) {
      b.onclick = function () {
        const id = b.dataset.fxBuy, it = C.ITEMS[id];
        const r = C.buyShopItem(S, id);
        if (r.ok) {
          if (S.char !== 'char_nhu') S.char = 'char_nhu';
          Sfx.win(); save();
          toast('Đã mở khóa hiệu ứng ' + it.vi + ' (' + it.zh + ')!');
          stayChar();
        } else {
          toast('Cần ' + it.price + ' xu để mở khóa · 需要 ' + it.price + ' 金币');
        }
      };
    });
    const sfxB = document.getElementById('sfxBtn');
    if (sfxB) sfxB.onclick = function () {
      const on = Sfx.toggle();
      toast(on ? 'Đã bật âm thanh · 已开启音效' : 'Đã tắt âm thanh · 已关闭音效');
      stayChar();
    };
    const mmB = document.getElementById('muteModeBtn');
    if (mmB) mmB.onclick = function () {
      S.muteMode = !S.muteMode; save(); Sfx.tap();
      toast(S.muteMode ? 'Đã bật chế độ nơi công cộng (tạm ẩn bài nói)' : 'Đã tắt chế độ nơi công cộng');
      stayChar();
    };
    const eyeB = document.getElementById('eyeBtn');
    if (eyeB) eyeB.onclick = function () {
      S.eyeReminder = !S.eyeReminder; save(); Sfx.tap();
      toast(S.eyeReminder ? 'Đã bật nhắc nghỉ mắt 15 phút' : 'Đã tắt nhắc nghỉ mắt');
      stayChar();
    };
    const expB = document.getElementById('exportSave');
    if (expB) expB.onclick = function () {
      const code = C.Store.exportCode(S);
      openPopupBox(
        '<h2>Mã sao lưu tiến độ · <span lang="zh-Hans">导出存档码</span></h2>' +
        '<p class="muted" style="margin:6px 0">Sao chép đoạn mã dưới đây để khôi phục khi đổi thiết bị:</p>' +
        '<textarea class="input" id="expCode" rows="4" readonly aria-label="Mã sao lưu tiến độ" style="font-size:12px;word-break:break-all">' + esc(code) + '</textarea>' +
        '<div class="row" style="margin-top:10px">' +
        '<button type="button" class="btn ghost grow" style="margin:0" id="expClose">Đóng · 关闭</button>' +
        '<button type="button" class="btn grow" style="margin:0" id="expCopy">Sao chép · 复制</button></div>',
        function (d, close) {
          d.querySelector('#expClose').onclick = close;
          d.querySelector('#expCopy').onclick = function () {
            const ta = d.querySelector('#expCode');
            const fallback = function () {
              ta.focus(); ta.select();
              try { ta.setSelectionRange(0, code.length); } catch (e) {}
              let ok = false;
              try { ok = document.execCommand('copy'); } catch (e) {}
              Sfx.tap();
              toast(ok ? 'Đã sao chép mã sao lưu! · 已复制存档码' : 'Hãy nhấn giữ ô mã để sao chép · 请长按输入框复制');
            };
            if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
              navigator.clipboard.writeText(code).then(function () {
                Sfx.tap(); toast('Đã sao chép mã sao lưu! · 已复制存档码');
              }).catch(fallback);
            } else { fallback(); }
          };
        }
      );
    };
    const impB = document.getElementById('importSave');
    if (impB) impB.onclick = function () {
      openPopupBox(
        '<h2>Khôi phục tiến độ · <span lang="zh-Hans">导入存档码</span></h2>' +
        '<p class="muted" style="margin:6px 0">Dán mã sao lưu bắt đầu bằng <b>HQ1:</b> vào ô bên dưới:</p>' +
        '<textarea class="input" id="impCode" rows="4" aria-label="Ô dán mã sao lưu tiến độ" placeholder="HQ1:..." style="font-size:12px"></textarea>' +
        '<div class="row" style="margin-top:10px">' +
        '<button type="button" class="btn ghost grow" style="margin:0" id="impClose">Hủy · 取消</button>' +
        '<button type="button" class="btn grow" style="margin:0" id="impGo">Khôi phục · 恢复</button></div>',
        function (d, close) {
          d.querySelector('#impClose').onclick = close;
          d.querySelector('#impGo').onclick = function () {
            const val = d.querySelector('#impCode').value;
            const restored = C.Store.importCode(val);
            if (!restored) { toast('Mã sao lưu không hợp lệ · 存档码无效'); return; }
            S = restored; Sfx.win(); close();
            toast('Khôi phục tiến độ thành công! · 存档恢复成功');
            screen = 'home'; tab = 'home'; render();
          };
        }
      );
    };
    $app.querySelectorAll('[data-eq]').forEach(function (e) {
      e.onclick = function () {
        const p = e.dataset.eq.split(':'), type = p[0], id = p[1] || null;
        if (type === 'char') S.char = id; else if (type === 'title') S.title = id; else S.equip[type] = id;
        Sfx.tap(); save(); stayChar();
      };
    });
    $app.querySelectorAll('[data-lock]').forEach(function (e) {
      e.onclick = function () {
        const it = C.ITEMS[e.dataset.lock];
        toast(it.zh + ' (' + it.vi + ') — ' + it.unlock);
      };
    });
    const rstB = document.getElementById('resetSave');
    if (rstB) rstB.onclick = function () {
      modal('Đặt lại tiến độ · 重置存档', '<p>Bạn có chắc muốn xóa toàn bộ tiến độ và chơi lại từ đầu?<br><small>确定清除全部进度并重新开始吗？</small></p>', [
        { text: 'Hủy · 取消', cls: 'ghost' },
        { text: 'Xóa · 重置', fn: function () { S = C.Store.reset(); Mock.clearBest(); applyTheme('light', 'strawberry'); run = null; mockRun = null; screen = 'home'; tab = 'home'; render(); } }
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
    renderNav(true);
    const st = C.currentStreak(S, today()), month = today().slice(0, 7), bought = S.passLog[month] || 0;
    const canBuy = S.coins >= 50 && bought < 2;
    const stats = S.stats || { spoken: 0, exams: 0, levelsCleared: 0 };
    const totalStars = Object.keys(S.stars || {}).reduce(function (a, k) { return a + (S.stars[k] || 0); }, 0);

    let h = '<div class="section-head"><div class="section-title">' + I.gift(22) + '<h1 class="page-h1">Điểm danh · <span lang="zh-Hans">打卡奖励</span></h1></div>' + themeBtnHtml() + '</div>' +
      '<div class="card hero"><div class="row between"><div class="section-title" style="color:var(--primary)">' + I.flame(22) + '<h2 style="font-size:16.5px;white-space:nowrap">Chuỗi: ' + st + ' ngày</h2></div>' +
      '<span class="pill honey">' + I.coin(16) + ' ' + S.coins + '</span></div>' +
      renderWeekStrip() +
      '<p class="muted" style="margin:6px 0 12px">Thẻ bù hiện có: <b>' + S.passes + '</b> · Đã mua tháng này: <b>' + bought + '/2</b></p>' +
      '<button type="button" class="btn gold small" id="buy"' + (canBuy ? '' : ' disabled') + '>' + I.ticket(18) + ' Mua thẻ bù (50 xu)</button>' +
      (canBuy ? '' : '<p class="muted" style="margin-top:6px;font-size:12.5px">' + (bought >= 2 ? 'Tháng này đã mua đủ 2 thẻ · 本月已达上限' : 'Cần 50 xu để mua thẻ bù · 满 50 金币可购买') + '</p>') +
      '<p class="muted" style="margin-top:8px;font-size:13px">Thẻ bù giúp giữ chuỗi nếu bỏ lỡ tối đa 2 ngày. Nếu đứt chuỗi, tổng số ngày học vẫn được giữ nguyên.</p></div>' +

      // 学习简报（家长与学生直观查看学习成效）
      '<div class="card"><h2 style="margin-bottom:8px">Báo cáo học tập · <span lang="zh-Hans">学习简报</span></h2>' +
      '<div class="score-grid">' +
      '<div class="score-cell"><small>Màn đã qua</small><b>' + Object.keys(S.stars || {}).length + '/' + DATA.maps.reduce(function (a, m) { return a + m.levels.length; }, 0) + '</b><small>' + totalStars + ' sao</small></div>' +
      '<div class="score-cell"><small>Lần luyện nói</small><b>' + (stats.spoken || 0) + '</b><small>lượt đọc</small></div>' +
      '<div class="score-cell"><small>Đề HSK đã thi</small><b>' + (stats.exams || 0) + '</b><small>bài thi</small></div></div></div>';

    h += '<div class="card"><h2 style="margin-bottom:10px">Mốc phần thưởng · <span lang="zh-Hans">打卡里程碑</span></h2>';
    C.MILESTONES.forEach(function (m) {
      const got = S.claimed.indexOf(m) >= 0;
      h += '<div class="mile ' + (got ? 'done' : '') + '"><div class="mile-ic">' + (got ? I.check(18) : I.lock(16)) + '</div>' +
        '<div class="grow"><b>' + esc(C.LABELS[m]) + '</b><div class="mile-chips">' +
        C.MILESTONE_REWARDS[m].map(function (id) {
          const it = C.ITEMS[id];
          return '<span class="mile-chip">' + Ic.itemArt(id, 22) + '<span><span lang="zh-Hans">' + esc(it.zh) + '</span> (' + esc(it.vi) + ')</span></span>';
        }).join('') + '</div></div></div>';
    });
    h += '</div>';

    const certs = S.owned.filter(function (id) { return C.ITEMS[id] && C.ITEMS[id].type === 'cert'; });
    if (certs.length) {
      h += '<div class="card"><h2>Chứng nhận · <span lang="zh-Hans">电子证书</span></h2>';
      certs.forEach(function (id) {
        h += '<button type="button" class="btn alt" data-cert="' + id + '">' + Ic.certArt(id, 24) + ' <span lang="zh-Hans">' + esc(C.ITEMS[id].zh) + '</span> · ' + esc(C.ITEMS[id].vi) + ' ' + I.download(17) + '</button>';
      });
      h += '</div>';
    }

    const allBadges = Object.keys(C.ITEMS).filter(function (id) { return C.ITEMS[id].type === 'badge'; });
    const ownedCount = allBadges.filter(function (id) { return S.owned.indexOf(id) >= 0; }).length;
    h += '<div class="card"><div class="row between"><h2>Bộ sưu tập huy hiệu · <span lang="zh-Hans">徽章墙</span></h2><span class="pill" style="font-size:12px">' + ownedCount + '/' + allBadges.length + '</span></div>' +
      '<div class="items-grid">' + allBadges.map(function (id) {
        const it = C.ITEMS[id], own = S.owned.indexOf(id) >= 0;
        return '<button type="button" class="item-btn ' + (own ? 'on' : 'lock') + '"' + (own ? '' : ' aria-disabled="true"') + ' data-badge="' + id + '">' +
          Ic.badgeArt(id, 46) + (own ? '' : '<span class="lock-pin" aria-hidden="true">' + I.lock(12) + '</span>') +
          '<span lang="zh-Hans">' + esc(it.zh) + '</span><small>' + esc(it.vi) + '</small></button>';
      }).join('') + '</div></div>';

    $app.innerHTML = h;
    bindThemeBtn();
    focusHeading();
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

  // iOS Safari / Zalo / Messenger 兼容电子证书保存（toBlob + Web Share + 长按保存预览弹窗）
  function downloadCert(id) {
    const it = C.ITEMS[id], cv = document.createElement('canvas'); cv.width = 1000; cv.height = 700;
    const g = cv.getContext('2d'), gold = id === 'c365', rose = id === 'c180';
    g.fillStyle = gold ? '#FFF7DC' : rose ? '#FFF2F6' : '#FFFBF5'; g.fillRect(0, 0, 1000, 700);
    const border = gold ? '#D99B16' : rose ? '#C23B63' : '#C53D2B';
    g.strokeStyle = border; g.lineWidth = 12; g.strokeRect(26, 26, 948, 648);
    g.strokeStyle = gold ? '#F3D17A' : '#F3C4D3'; g.lineWidth = 3; g.strokeRect(42, 42, 916, 616);
    g.textAlign = 'center'; g.fillStyle = '#3A262E';
    g.font = 'bold 58px "Microsoft YaHei",sans-serif'; g.fillText('荣 誉 证 书', 500, 145);
    g.font = 'bold 26px system-ui,sans-serif'; g.fillStyle = border; g.fillText('CHỨNG NHẬN · HÁN NGỮ PHIÊU LƯU', 500, 195);
    g.font = 'bold 64px system-ui,sans-serif'; g.fillStyle = '#3A262E'; g.fillText(S.name, 500, 315, 860);
    g.strokeStyle = border; g.lineWidth = 2.5; g.beginPath(); g.moveTo(310, 342); g.lineTo(690, 342); g.stroke();
    g.fillStyle = '#3A262E'; g.font = '32px "Microsoft YaHei",sans-serif';
    g.fillText('已坚持学习中文 ' + it.days + ' 天', 500, 408);
    g.font = '27px system-ui,sans-serif'; g.fillStyle = '#745863';
    g.fillText('Đã kiên trì học tiếng Trung ' + it.days + ' ngày liên tiếp', 500, 456);
    g.fillStyle = border; g.font = 'bold 28px "Microsoft YaHei",sans-serif';
    g.fillText(it.zh + ' · ' + it.vi, 500, 526);
    g.fillStyle = '#745863'; g.font = '22px system-ui,sans-serif';
    g.fillText('Ngày cấp: ' + today(), 500, 608);

    const filename = 'chungnhan-' + id + '.png';
    const showPreview = function (url, revokeOnClose) {
      openPopupBox(
        '<h2>' + esc(it.zh) + ' · ' + esc(it.vi) + '</h2>' +
        '<img src="' + url + '" alt="Chứng nhận học tiếng Trung" style="width:100%;border-radius:12px;margin:10px 0;border:1px solid var(--border)">' +
        '<p class="muted" style="font-size:13px">Nhấn giữ ảnh để lưu về máy · 长按图片即可保存</p>' +
        '<div class="row" style="margin-top:10px">' +
        '<button type="button" class="btn ghost grow" style="margin:0" id="cClose">Đóng · 关闭</button>' +
        '<a class="btn grow" style="margin:0;text-decoration:none" id="cDl" href="' + url + '" download="' + filename + '">' + I.download(16) + ' Tải ảnh</a></div>',
        function (d, close) { d.querySelector('#cClose').onclick = close; },
        null,
        function () { if (revokeOnClose) setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 1000); }
      );
    };

    if (cv.toBlob) {
      cv.toBlob(function (blob) {
        if (!blob) return showPreview(cv.toDataURL('image/png'), false);
        try {
          if (navigator.canShare && typeof File !== 'undefined') {
            const f = new File([blob], filename, { type: 'image/png' });
            if (navigator.canShare({ files: [f] })) {
              navigator.share({ files: [f], title: it.vi }).catch(function () { showPreview(URL.createObjectURL(blob), true); });
              return;
            }
          }
        } catch (e) {}
        showPreview(URL.createObjectURL(blob), true);
      }, 'image/png');
    } else {
      showPreview(cv.toDataURL('image/png'), false);
    }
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
      run = { mi: mi, li: li, lv: lv, steps: steps, retries: [], inRetry: false, i: 0, ok: 0, speakStars: 0, chatLog: [], total: steps.length, combo: 0, maxCombo: 0 };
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
    const listenSteps = shuffle(items.map(function (it, i) { return { it: it, i: i }; })).map(function (o, k) {
      return k % 2 === 0
        ? { t: 'listen', kind: 'vi', it: o.it, opts: shuffle([o.it].concat(others(o.it, 'vi', 3))) }
        : { t: 'listen', kind: 'pic', it: o.it, opts: shuffle([o.it].concat(others(o.it, 'em', 3))) };
    });
    const speakOrRead = S.muteMode
      ? shuffle(items).slice(0, 3).map(function (it) { return { t: 'read', it: it, opts: shuffle([it].concat(others(it, 'zh', 3))) }; })
      : shuffle(items).slice(0, 3).map(function (it) { return { t: 'speak', it: it }; });
    const readSteps = shuffle(items).slice(0, 2).map(function (it) { return { t: 'read', it: it, opts: shuffle([it].concat(others(it, 'zh', 3))) }; });
    // 交错排布听、说、读，避免连续出现 5 道口语题让公共场合玩家尴尬
    const mixed = [];
    const maxLen = Math.max(listenSteps.length, speakOrRead.length + readSteps.length);
    const tailPool = speakOrRead.concat(readSteps);
    for (let k = 0; k < maxLen; k++) {
      if (listenSteps[k]) mixed.push(listenSteps[k]);
      if (tailPool[k]) mixed.push(tailPool[k]);
    }
    mixed.forEach(function (s) { steps.push(s); });
    // 听写拼音输入题（补齐"写"的能力：从本关挑1个高频短句/关键词让学习者拼写拼音）
    const vocabLv = DATA.maps[mi].levels.find(function (l) { return l.type === 'vocab'; });
    if (vocabLv && vocabLv.words && vocabLv.words.length) {
      const wPick = vocabLv.words[(li * 2) % vocabLv.words.length];
      steps.push({ t: 'dictpy', it: { zh: wPick.zh, py: wPick.py, vi: wPick.vi, hv: wPick.hv || '' } });
    }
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
      '<div class="grow"><div class="row between"><h1 class="lv-title" style="font-size:15px">' +
      (run.inRetry ? 'Ôn lại câu sai · <span lang="zh-Hans">错题重练</span>' : '<span lang="zh-Hans">' + esc(run.lv.zh) + '</span> · ' + esc(run.lv.vi)) + '</h1>' +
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
    renderNav(false);
    window.scrollTo(0, 0);
    const st = run.steps[run.i];
    let h = header();
    if (st.t === 'vocab') {
      const w = st.w;
      const targetHl = esc(w.hl || w.zh);
      const exHtml = esc(w.exZh).replace(targetHl, function () { return '<mark class="vocab-hl">' + targetHl + '</mark>'; });
      const prevStars = run.vocabScores[st.idx] || 0;
      h += '<div class="card hero vocab-card">' +
        '<div class="row between"><span class="badge-tag">' + I.book(14) + ' Từ ' + (st.idx + 1) + '/' + st.count + ' · <span lang="zh-Hans">词语</span></span>' +
        (prevStars ? '<span class="pill" style="font-size:12px">' + I.check(13) + ' Đã học (' + prevStars + '★)</span>' : '<small>Nghe &amp; đọc theo · 跟读</small>') + '</div>' +
        '<div class="vocab-zh" lang="zh-Hans">' + esc(w.zh) + '</div>' +
        '<div class="vocab-py">' + esc(w.py) + '</div>' +
        (w.hv ? '<div style="margin:4px 0"><span class="pill" style="font-size:12px">Hán-Việt: <b>' + esc(w.hv) + '</b></span></div>' : '') +
        '<div class="vocab-vi">' + esc(w.vi) + '</div>' +
        '<div class="vocab-audio-row">' +
        '<button type="button" class="audio-circle" id="sp" aria-label="Nghe phát âm từ">' + I.volume(32) + '</button>' +
        '<button type="button" class="btn ghost small" id="spSlow">' + I.volume(15) + ' 0.65x <span lang="zh-Hans">慢速</span> · Chậm</button></div>' +
        '<div class="vocab-tip">' + I.info(16) + '<div><b>Cách đọc · <span lang="zh-Hans">读音提示</span>:</b> ' + esc(w.tip) + '</div></div>' +
        '<div class="vocab-ex">' +
        '<div class="row between" style="margin-bottom:6px"><small><b>Câu ví dụ · <span lang="zh-Hans">例句</span></b></small>' +
        '<button type="button" class="btn ghost small vocab-ex-btn" id="spEx">' + I.volume(14) + ' Nghe câu</button></div>' +
        '<div class="vocab-ex-zh" lang="zh-Hans">' + exHtml + '</div>' +
        '<div class="word-py" style="margin-top:3px">' + esc(w.exPy) + '</div>' +
        '<div class="word-vi" style="margin-top:2px">' + esc(w.exVi) + '</div></div>' +
        '<div id="res" aria-live="polite"></div>' +
        (Sp.hasSTT
          ? '<button type="button" class="btn" id="mic">' + I.mic(19) + ' Bấm và đọc theo · <span lang="zh-Hans">点击跟读</span></button><button type="button" class="btn alt" id="self">' + I.check(19) + ' Không có micro — Tự đọc · <span lang="zh-Hans">我已跟读</span></button>'
          : '<div class="warn">' + I.info(18) + '<span>Trình duyệt không hỗ trợ chấm điểm giọng nói. Bạn tự đọc to theo mẫu rồi bấm xác nhận nhé.</span></div><button type="button" class="btn" id="self">' + I.check(19) + ' Không có micro — Tự đọc · <span lang="zh-Hans">我已跟读</span></button>') +
        '<div class="row" style="margin-top:8px">' +
        (st.idx > 0 ? '<button type="button" class="btn ghost grow" style="margin:0" id="vPrev">← Từ trước · 上一个</button>' : '') +
        '<button type="button" class="btn ghost grow" style="margin:0" id="skip">' + (prevStars ? 'Từ tiếp theo · 下一个' : 'Bỏ qua (0 điểm) · 跳过') + '</button></div></div>';
    } else if (st.t === 'learn') {
      h += '<div class="card"><div class="section-title" style="margin-bottom:8px">' + I.book(20) + '<h2>Học câu mới (HSK 3–4) · <span lang="zh-Hans">学一学</span></h2></div>' +
        run.items.map(function (it, i) {
          return '<button type="button" class="word-row" data-say="' + i + '"><span class="word-em" aria-hidden="true">' + esc(it.em) + '</span>' +
            '<div class="grow"><div class="word-zh" lang="zh-Hans">' + esc(it.zh) + '</div><div class="word-py">' + esc(it.py) + '</div><div class="word-vi">' + esc(it.vi) + '</div></div>' +
            '<span style="color:var(--primary)">' + I.volume(20) + '</span></button>';
        }).join('') + '</div><button type="button" class="btn" id="nx">Bắt đầu thử thách · <span lang="zh-Hans">开始挑战</span> ' + I.chevron(18) + '</button>';
    } else if (st.t === 'listen') {
      const noVoice = !Sp.hasVoice();
      h += '<div class="card"><div class="section-title">' + I.volume(20) + '<h2>Nghe và chọn · <span lang="zh-Hans">听一听，选一选</span></h2></div>' +
        '<div class="vocab-audio-row"><button type="button" class="audio-circle" id="sp" aria-label="Phát âm thanh">' + I.volume(32) + '</button>' +
        '<button type="button" class="btn ghost small" id="spSlow">' + I.volume(15) + ' 0.75x <span lang="zh-Hans">慢速</span></button></div>' +
        (noVoice ? '<div style="text-align:center;margin-bottom:8px"><button type="button" class="btn ghost small" id="hintBtn">' + I.eye(17) + ' Xem chữ Hán · 显示汉字</button><div id="hintText"></div></div>' : '') +
        '<div class="opts ' + (st.kind === 'vi' ? 'single' : '') + '">' + st.opts.map(function (o, i) {
          return st.kind === 'vi'
            ? '<button type="button" class="opt" data-o="' + i + '"><span class="opt-key">' + LETTERS[i] + '</span><span class="grow">' + esc(o.vi) + '</span></button>'
            : '<button type="button" class="opt pic" data-o="' + i + '" aria-label="Lựa chọn ' + LETTERS[i] + '"><span class="opt-key">' + LETTERS[i] + '</span><span class="opt-pic-em" aria-hidden="true">' + esc(o.em) + '</span><span class="opt-pic-lbl">' + esc(o.vi) + '</span></button>';
        }).join('') + '</div><div id="fb" aria-live="polite"></div></div>';
    } else if (st.t === 'speak') {
      h += '<div class="card"><div class="section-title">' + I.mic(20) + '<h2>Nói theo · <span lang="zh-Hans">跟我说</span></h2></div>' +
        '<div class="big-zh" lang="zh-Hans">' + esc(st.it.zh) + '</div><div class="py">' + esc(st.it.py) + '</div><div class="vi">' + esc(st.it.vi) + '</div>' +
        '<div class="vocab-audio-row"><button type="button" class="audio-circle" id="sp" aria-label="Nghe câu mẫu">' + I.volume(32) + '</button>' +
        '<button type="button" class="btn ghost small" id="spSlow">' + I.volume(15) + ' 0.75x <span lang="zh-Hans">慢速</span></button></div>' +
        '<div id="res" aria-live="polite"></div>' +
        (Sp.hasSTT
          ? '<button type="button" class="btn" id="mic">' + I.mic(19) + ' Bấm và nói · <span lang="zh-Hans">点击说话</span></button><button type="button" class="btn alt" id="self">' + I.check(19) + ' Không có micro — Tự đọc · <span lang="zh-Hans">无麦跟读</span></button><small style="display:block;text-align:center;margin-top:6px">Nhận dạng giọng nói qua trình duyệt · 浏览器语音识别（不录音不上传）</small>'
          : '<div class="warn">' + I.info(18) + '<span>Trình duyệt không hỗ trợ chấm điểm giọng nói. Bạn tự đọc to rồi bấm xác nhận nhé.</span></div><button type="button" class="btn" id="self">' + I.check(19) + ' Không có micro — Tự đọc · <span lang="zh-Hans">我已跟读</span></button>') +
        '<button type="button" class="btn ghost" id="skip">Bỏ qua (0 điểm) · 跳过</button></div>';
    } else if (st.t === 'read') {
      h += '<div class="card"><div class="section-title">' + I.book(20) + '<h2>Pinyin → Chữ Hán · <span lang="zh-Hans">拼音选汉字</span></h2></div>' +
        '<div class="py" style="font-size:19px;margin:12px 0 4px">' + esc(st.it.py) + '</div><div class="vi">' + esc(st.it.vi) + '</div>' +
        '<div class="opts single">' + st.opts.map(function (o, i) { return '<button type="button" class="opt zh" data-o="' + i + '"><span class="opt-key">' + LETTERS[i] + '</span><span class="grow" lang="zh-Hans">' + esc(o.zh) + '</span></button>'; }).join('') + '</div><div id="fb" aria-live="polite"></div></div>';
    } else if (st.t === 'dictpy') {
      h += '<div class="card"><div class="section-title">' + I.book(20) + '<h2>Nghe &amp; gõ Pinyin · <span lang="zh-Hans">听写拼音</span></h2></div>' +
        '<div class="vocab-audio-row"><button type="button" class="audio-circle" id="sp" aria-label="Nghe từ cần viết">' + I.volume(32) + '</button>' +
        '<button type="button" class="btn ghost small" id="spSlow">' + I.volume(15) + ' 0.65x <span lang="zh-Hans">慢速</span></button></div>' +
        '<div class="vi" style="font-size:17px;font-weight:800;margin:4px 0">' + esc(st.it.vi) + '</div>' +
        (st.it.hv ? '<div style="text-align:center;margin-bottom:6px"><span class="pill" style="font-size:12px">Hán-Việt: <b>' + esc(st.it.hv) + '</b></span></div>' : '') +
        '<small style="display:block;text-align:center;margin-bottom:8px">Nhập Pinyin (có dấu hoặc không dấu đều được, vd: <b>ni hao</b> hoặc <b>ni3 hao3</b>)</small>' +
        '<input id="pyInput" class="input" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Gõ Pinyin vào đây…">' +
        '<div class="row" style="gap:8px;margin-top:8px"><button type="button" class="btn grow" style="margin:0" id="pyCheck">' + I.check(18) + ' Kiểm tra · <span lang="zh-Hans">检查</span></button>' +
        '<button type="button" class="btn ghost" style="width:auto;margin:0" id="pySkip">Bỏ qua</button></div>' +
        '<div id="fb" aria-live="polite"></div></div>';
    } else if (st.t === 'dialogue') {
      const ln = st.ln;
      const logHtml = (run.chatLog && run.chatLog.length)
        ? '<div class="chat-log">' + run.chatLog.map(function (item) {
          return '<div class="chat-line npc"><small>' + esc(st.npc.name) + ':</small> <span lang="zh-Hans">' + esc(item.npc) + '</span></div>' +
            '<div class="chat-line me"><small>' + esc(S.name) + ':</small> <span lang="zh-Hans">' + esc(item.me) + '</span></div>';
        }).join('') + '</div>' : '';
      h += '<div class="card"><div class="section-title">' + I.chat(20) + '<h2>Đối thoại tình huống · <span lang="zh-Hans">情景对话</span></h2></div>' +
        logHtml +
        '<div class="npc-box">' + Ic.npcAvatar(run.mi, 58) + '<div class="bubble"><small><b>' + esc(st.npc.name) + '</b></small>' +
        '<div class="bubble-zh" lang="zh-Hans">' + esc(ln.npcZh) + '</div>' +
        '<div id="dHint" class="hidden"><div class="word-py">' + esc(ln.npcPy) + '</div><small>' + esc(ln.npcVi) + '</small></div>' +
        '<div class="row" style="margin-top:8px"><button type="button" class="btn ghost small" id="dsp">' + I.volume(16) + ' Nghe</button><button type="button" class="btn ghost small" id="dtrans" aria-expanded="false" aria-controls="dHint">' + I.eye(16) + ' Gợi ý</button></div></div></div>' +
        '<p style="margin:10px 0 4px;font-weight:800;font-size:14.5px">Bạn trả lời thế nào? · <span lang="zh-Hans">你怎么回答？</span></p>' +
        '<div class="opts single">' + st.opts.map(function (o, i) { return '<button type="button" class="opt zh" data-o="' + i + '"><span class="opt-key">' + LETTERS[i] + '</span><span class="grow" lang="zh-Hans">' + esc(o) + '</span></button>'; }).join('') + '</div><div id="fb" aria-live="polite"></div></div>';
    }
    $app.innerHTML = h;
    bindQuit();
    focusHeading();

    if (st.t === 'vocab') {
      const w = st.w;
      const isLastWord = st.idx === st.count - 1;
      let finished = false;
      document.getElementById('sp').onclick = function () { Sp.speak(w.zh, 0.85); };
      document.getElementById('spSlow').onclick = function () { Sp.speak(w.zh, 0.65); };
      document.getElementById('spEx').onclick = function () { Sp.speak(w.exZh, 0.86); };
      Sp.speak(w.zh, 0.85);
      document.getElementById('skip').onclick = function () { finished = true; Sp.stop(); next(); };
      const vPrevBtn = document.getElementById('vPrev');
      if (vPrevBtn) vPrevBtn.onclick = function () { Sp.stop(); clearTimers(); run.i = Math.max(0, run.i - 1); renderLevel(); };
      function doneVocab(n, msg, countedSpoken) {
        if (finished) return;
        finished = true;
        if (countedSpoken) { S.stats.spoken = (S.stats.spoken || 0) + 1; save(); }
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
        try { document.getElementById('nx').focus({ preventScroll: true }); } catch (e) {}
        const vp2 = document.getElementById('vPrev2');
        if (vp2) vp2.onclick = function () { Sp.stop(); clearTimers(); run.i = Math.max(0, run.i - 1); renderLevel(); };
        const m = document.getElementById('mic'), sf = document.getElementById('self');
        if (m) m.style.display = 'none';
        if (sf) sf.style.display = 'none';
        document.getElementById('skip').style.display = 'none';
        if (vPrevBtn) vPrevBtn.style.display = 'none';
      }
      document.getElementById('self').onclick = function () {
        Sp.stop();
        const selfStars = (Sp.hasSTT && !micUnavailable) ? 2.4 : 3;
        doneVocab(selfStars, 'Đã tự đọc từ “<span lang="zh-Hans">' + esc(w.zh) + '</span>” · 已完成跟读' + (selfStars < 3 ? '<br><small>(Dùng micro để đạt 3 sao tối đa · 使用麦克风可获满分3星)</small>' : ''), true);
      };
      if (Sp.hasSTT) {
        const mic = document.getElementById('mic'); let tries = 0;
        mic.onclick = function () {
          mic.disabled = true; mic.classList.add('listening'); mic.innerHTML = I.mic(19) + ' Đang nghe… · 正在听…';
          Sp.listen(w.zh).then(function (r) {
            if (r.error === 'aborted') {
              if (!finished && screen === 'level' && run && run.steps[run.i] === st && mic.isConnected) {
                mic.disabled = false; mic.classList.remove('listening'); mic.innerHTML = I.mic(19) + ' Bấm để nói · 点击说话';
              }
              return;
            }
            if (finished || screen !== 'level' || !run || run.steps[run.i] !== st || !document.getElementById('res')) return;
            mic.disabled = false; mic.classList.remove('listening'); mic.innerHTML = I.mic(19) + ' Thử lại · 再试一次';
            if (r.error === 'timeout') {
              document.getElementById('res').innerHTML = '<div class="warn">' + I.info(18) + '<span>' + micErrorMsg('timeout') + '</span></div>'; return;
            }
            if (r.error && r.error !== 'no-speech') {
              const noMic = r.error === 'not-allowed' || r.error === 'service-not-allowed' || r.error === 'audio-capture' || r.error === 'network';
              if (noMic) micUnavailable = true;
              document.getElementById('res').innerHTML = '<div class="warn">' + I.info(18) + '<span>' + micErrorMsg(r.error) + '</span></div>'; return;
            }
            if (!r.heard) { document.getElementById('res').innerHTML = '<div class="warn">' + I.info(18) + '<span>Không nghe thấy gì. Hãy đọc to rõ từ “' + esc(w.zh) + '” nhé.</span></div>'; return; }
            tries++;
            const diagTip = r.stars < 3 && Sp.diagnose ? '<br><small style="color:var(--primary)">' + esc(Sp.diagnose(r.heard, w.zh, w.py)) + '</small>' : '';
            if (r.stars >= 2 || tries >= 3) {
              if (r.stars === 0) { C.addMistake(S, { zh: w.zh, py: w.py, vi: w.vi }); save(); }
              doneVocab(r.stars, 'Hệ thống nghe được: <b lang="zh-Hans">' + esc(r.heard) + '</b><br>' + (r.stars === 3 ? 'Phát âm chuẩn quá!' : r.stars === 2 ? 'Khá tốt!' : 'Cố lên nhé! Đã lưu vào Sổ ôn tập.') + diagTip, r.stars > 0);
            } else {
              document.getElementById('res').innerHTML = '<div class="warn">' + I.info(18) + '<span>Hệ thống nghe được: <b lang="zh-Hans">' + esc(r.heard) + '</b> — đọc lại một lần nữa nhé (' + tries + '/3)' + diagTip + '</span></div>';
            }
          });
        };
      }
    } else if (st.t === 'dictpy') {
      document.getElementById('sp').onclick = function () { Sp.speak(st.it.zh, 0.85); };
      document.getElementById('spSlow').onclick = function () { Sp.speak(st.it.zh, 0.65); };
      Sp.speak(st.it.zh, 0.85);
      let locked = false;
      const inp = document.getElementById('pyInput');
      const finishPy = function (good, userVal, toneWrong) {
        if (locked) return; locked = true;
        inp.disabled = true;
        document.getElementById('pyCheck').disabled = true;
        document.getElementById('pySkip').disabled = true;
        addCombo(good);
        const fb = document.getElementById('fb');
        if (good) {
          if (!run.inRetry) run.ok++;
          Sfx.ok(run.combo);
          Sp.speak(st.it.zh, 0.85);
          fb.innerHTML = '<div class="review-box ok"><b>Chính xác! · 拼写正确</b><div lang="zh-Hans" style="font-size:20px;font-weight:900;margin:4px 0">' + esc(st.it.zh) + '</div><div class="py">' + esc(st.it.py) + '</div>' +
            (toneWrong ? '<small style="color:var(--primary)">Mẹo thanh điệu: chữ đúng rồi, chú ý dấu thanh chuẩn là <b>' + esc(st.it.py) + '</b> nhé! · 拼音对了，注意声调哦</small>' : '') +
            '<button type="button" class="btn alt" id="nx">Tiếp tục · 继续</button></div>';
        } else {
          Sfx.wrong();
          C.addMistake(S, st.it); save();
          if (!run.inRetry) run.retries.push(st);
          fb.innerHTML = '<div class="review-box"><b>Đáp án chuẩn · 正确拼音</b><div lang="zh-Hans" style="font-size:20px;font-weight:900;margin:4px 0">' + esc(st.it.zh) + '</div><div class="py">' + esc(st.it.py) + '</div>' +
            (userVal ? '<small>Bạn nhập: ' + esc(userVal) + '</small>' : '') +
            '<button type="button" class="btn alt" id="nx">Tiếp tục · 继续</button></div>';
        }
        document.getElementById('nx').onclick = next;
        try { document.getElementById('nx').focus({ preventScroll: true }); } catch (e) {}
      };
      document.getElementById('pyCheck').onclick = function () {
        const val = inp.value.trim();
        if (!val) { toast('Hãy nhập Pinyin trước khi kiểm tra nhé!'); inp.focus(); return; }
        const g = Sp.gradePinyin(val, st.it.py);
        finishPy(g.ok, val, g.toneWrong);
      };
      document.getElementById('pySkip').onclick = function () { finishPy(false, '', false); };
      inp.onkeydown = function (e) { if (e.key === 'Enter') document.getElementById('pyCheck').click(); };
      try { inp.focus({ preventScroll: true }); } catch (e) {}
    } else if (st.t === 'learn') {
      $app.querySelectorAll('[data-say]').forEach(function (e) { e.onclick = function () { Sp.speak(run.items[+e.dataset.say].zh, 0.88); }; });
      document.getElementById('nx').onclick = next;
    } else if (st.t === 'listen' || st.t === 'read') {
      let hintRevealed = false;
      if (st.t === 'listen') {
        document.getElementById('sp').onclick = function () { Sp.speak(st.it.zh, 0.88); };
        document.getElementById('spSlow').onclick = function () { Sp.speak(st.it.zh, 0.72); };
        Sp.speak(st.it.zh, 0.88);
        const hb = document.getElementById('hintBtn');
        if (hb) hb.onclick = function () {
          hintRevealed = true;
          hb.style.display = 'none';
          document.getElementById('hintText').innerHTML = '<div class="big-zh" lang="zh-Hans" style="font-size:20px">' + esc(st.it.zh) + '</div><div class="py" style="font-size:14.5px">' + esc(st.it.py) + '</div>';
        };
      }
      // 注意：read（拼音选汉字）默认不自动播音，答完后再播报强化认字效果
      let locked = false;
      $app.querySelectorAll('.opt').forEach(function (b) {
        b.onclick = function () {
          if (locked) return; locked = true;
          $app.querySelectorAll('.opt').forEach(function (x) { x.disabled = true; });
          const good = st.opts[+b.dataset.o] === st.it;
          b.classList.add(good ? 'right' : 'wrong');
          b.insertAdjacentHTML('beforeend', '<span class="opt-mark" aria-hidden="true">' + (good ? I.check(16) : I.x(16)) + '</span>');
          addCombo(good);
          const fb = document.getElementById('fb');
          if (good) {
            if (!run.inRetry) run.ok++;
            Sfx.ok(run.combo);
            let advanced = false;
            const advanceOnce = function () { if (!advanced && screen === 'level' && run && run.steps[run.i] === st) { advanced = true; next(); } };
            Sp.speak(st.it.zh, 0.88, function () { addTimer(advanceOnce, 320); });
            fb.innerHTML = '<div class="review-box ok"><b>Chính xác! · 正确' + (run.combo >= 2 ? ' (Combo x' + run.combo + ')' : '') + '</b>' +
              (hintRevealed ? '<div class="vi" style="margin:4px 0 0">' + esc(st.it.vi) + '</div>' : '<div lang="zh-Hans" style="font-size:18px;font-weight:800;margin:4px 0">' + esc(st.it.zh) + '</div><div class="py" style="font-size:14px">' + esc(st.it.py) + '</div>') + '</div>';
            addTimer(advanceOnce, Math.min(3200, Math.max(1250, st.it.zh.length * 220)));
          } else {
            Sfx.wrong();
            C.addMistake(S, st.it); save();
            $app.querySelectorAll('.opt').forEach(function (x) {
              if (st.opts[+x.dataset.o] === st.it) {
                x.classList.add('right');
                x.insertAdjacentHTML('beforeend', '<span class="opt-mark" aria-hidden="true">' + I.check(16) + '</span>');
              }
            });
            if (!run.inRetry) run.retries.push(Object.assign({}, st, { retryCount: 0, opts: shuffle(st.opts) }));
            else if ((st.retryCount || 0) < 1) run.steps.push(Object.assign({}, st, { retryCount: (st.retryCount || 0) + 1, opts: shuffle(st.opts) }));
            Sp.speak(st.it.zh, 0.85);
            fb.innerHTML = '<div class="review-box"><b>Chưa đúng · 答错了 — Xem lại đáp án:</b>' +
              '<div lang="zh-Hans" style="font-size:20px;font-weight:800;margin:6px 0">' + esc(st.it.zh) + '</div>' +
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
        dtrans.setAttribute('aria-expanded', shown ? 'true' : 'false');
        dtrans.innerHTML = I.eye(16) + (shown ? ' Ẩn gợi ý' : ' Gợi ý');
      };
      Sp.speak(ln.npcZh, 0.88);
      let locked = false;
      $app.querySelectorAll('.opt').forEach(function (b) {
        b.onclick = function () {
          if (locked) return; locked = true;
          $app.querySelectorAll('.opt').forEach(function (x) { x.disabled = true; });
          const chosen = st.opts[+b.dataset.o], good = chosen === ln.answerZh;
          b.classList.add(good ? 'right' : 'wrong');
          b.insertAdjacentHTML('beforeend', '<span class="opt-mark" aria-hidden="true">' + (good ? I.check(16) : I.x(16)) + '</span>');
          addCombo(good);
          const fb = document.getElementById('fb');
          if (good) {
            if (!run.inRetry) {
              run.ok++;
              run.chatLog.push({ npc: ln.npcZh, me: ln.answerZh });
            }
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
            C.addMistake(S, { zh: ln.answerZh, py: ln.answerPy, vi: ln.answerVi }); save();
            $app.querySelectorAll('.opt').forEach(function (x) {
              if (st.opts[+x.dataset.o] === ln.answerZh) {
                x.classList.add('right');
                x.insertAdjacentHTML('beforeend', '<span class="opt-mark" aria-hidden="true">' + I.check(16) + '</span>');
              }
            });
            if (!run.inRetry) run.retries.push(Object.assign({}, st, { retryCount: 0, opts: shuffle(st.opts) }));
            else if ((st.retryCount || 0) < 1) run.steps.push(Object.assign({}, st, { retryCount: (st.retryCount || 0) + 1, opts: shuffle(st.opts) }));
            Sp.speak(ln.answerZh, 0.85);
            fb.innerHTML = '<div class="review-box"><b>Câu trả lời phù hợp hơn là:</b>' +
              '<div lang="zh-Hans" style="font-size:19px;font-weight:800;margin:6px 0">' + esc(ln.answerZh) + '</div>' +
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
      document.getElementById('spSlow').onclick = function () { Sp.speak(st.it.zh, 0.72); };
      Sp.speak(st.it.zh, 0.85);
      document.getElementById('skip').onclick = function () { finished = true; Sp.stop(); addCombo(false); next(); };
      function done(n, msg, countedSpoken) {
        if (finished) return;
        finished = true;
        if (countedSpoken) { S.stats.spoken = (S.stats.spoken || 0) + 1; save(); }
        if (!run.inRetry) run.speakStars += n;
        addCombo(n >= 2);
        if (n >= 2) Sfx.ok(run.combo); else Sfx.wrong();
        const resEl = document.getElementById('res');
        resEl.innerHTML = '<div class="review-box ' + (n >= 2 ? 'ok' : '') + '">' + Ic.starsSvg(n, 28) +
          '<div style="margin:6px 0 8px">' + msg + '</div><button type="button" class="btn alt" id="nx">Tiếp tục · 继续</button></div>';
        resEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        document.getElementById('nx').onclick = next;
        try { document.getElementById('nx').focus({ preventScroll: true }); } catch (e) {}
        const m = document.getElementById('mic'), sf = document.getElementById('self'); if (m) m.style.display = 'none'; if (sf) sf.style.display = 'none';
        document.getElementById('skip').style.display = 'none';
      }
      document.getElementById('self').onclick = function () {
        Sp.stop();
        // 有可用麦设备点“无麦自读”给 2 星；无麦或已触发硬件/权限不可用时给 3 星公平保底
        const selfStars = (Sp.hasSTT && !micUnavailable) ? 2 : 3;
        done(selfStars, 'Đã tự luyện đọc! · 已完成跟读练习' + (selfStars === 2 ? '<br><small>(Dùng micro để đạt 3 sao tối đa · 使用麦克风可获满分3星)</small>' : ''), true);
      };
      if (Sp.hasSTT) {
        const mic = document.getElementById('mic'); let tries = 0;
        mic.onclick = function () {
          mic.disabled = true; mic.classList.add('listening'); mic.innerHTML = I.mic(19) + ' Đang nghe… · 正在听…';
          Sp.listen(st.it.zh).then(function (r) {
            if (r.error === 'aborted') {
              if (!finished && screen === 'level' && run && run.steps[run.i] === st && mic.isConnected) {
                mic.disabled = false; mic.classList.remove('listening'); mic.innerHTML = I.mic(19) + ' Bấm để nói · 点击说话';
              }
              return;
            }
            if (finished || screen !== 'level' || !run || run.steps[run.i] !== st || !document.getElementById('res')) return;
            mic.disabled = false; mic.classList.remove('listening'); mic.innerHTML = I.mic(19) + ' Thử lại · 再试一次';
            if (r.error === 'timeout') {
              document.getElementById('res').innerHTML = '<div class="warn">' + I.info(18) + '<span>' + micErrorMsg('timeout') + '</span></div>'; return;
            }
            if (r.error && r.error !== 'no-speech') {
              const noMic = r.error === 'not-allowed' || r.error === 'service-not-allowed' || r.error === 'audio-capture' || r.error === 'network';
              if (noMic) micUnavailable = true;
              document.getElementById('res').innerHTML = '<div class="warn">' + I.info(18) + '<span>' + micErrorMsg(r.error) + '</span></div>'; return;
            }
            if (!r.heard) { document.getElementById('res').innerHTML = '<div class="warn">' + I.info(18) + '<span>Không nghe thấy gì. Hãy nói to hơn và thử lại.</span></div>'; return; }
            tries++;
            const diagTip = r.stars < 3 && Sp.diagnose ? '<br><small style="color:var(--primary)">' + esc(Sp.diagnose(r.heard, st.it.zh, st.it.py)) + '</small>' : '';
            if (r.stars >= 2 || tries >= 3) {
              if (r.stars === 0) { C.addMistake(S, st.it); save(); }
              done(r.stars, 'Hệ thống nghe được: <b lang="zh-Hans">' + esc(r.heard) + '</b><br>' + (r.stars === 3 ? 'Tuyệt vời!' : r.stars === 2 ? 'Khá tốt!' : 'Cố lên nhé! Đã lưu vào Sổ ôn tập.') + diagTip, r.stars > 0);
            } else {
              document.getElementById('res').innerHTML = '<div class="warn">' + I.info(18) + '<span>Hệ thống nghe được: <b lang="zh-Hans">' + esc(r.heard) + '</b> — thử lại nhé (' + tries + '/3)' + diagTip + '</span></div>';
            }
          });
        };
      }
    }
  }

  function nextLevelCoords(mi, li) {
    if (li + 1 < DATA.maps[mi].levels.length) return { mi: mi, li: li + 1 };
    if (mi + 1 < DATA.maps.length && C.mapUnlocked(S, DATA, mi + 1)) return { mi: mi + 1, li: 0 };
    return null;
  }

  function renderLevelResult() {
    renderNav(false);
    window.scrollTo(0, 0);
    const fv = run && run.finishView;
    if (!fv) { screen = 'map'; tab = 'map'; return renderMap(); }
    if (!fv.res.passed) {
      $app.innerHTML = '<div class="card hero" style="text-align:center;padding:26px 20px">' +
        '<div class="result-badge fail">' + I.refresh(34) + '</div>' +
        '<h1>Chưa đạt 60% · <span lang="zh-Hans">未过关</span></h1>' +
        '<p style="font-size:18px;margin:8px 0">Điểm: <b>' + fv.pct + '%</b> (cần ≥ 60%)</p>' +
        '<p class="muted">Đừng nản chí! Thử lại lần nữa để mở khóa màn tiếp theo nhé.</p></div>' +
        '<button type="button" class="btn" id="retryLv">' + I.refresh(18) + ' Thử lại màn này · 再试一次</button>' +
        '<button type="button" class="btn ghost" id="back">Về bản đồ · 回地图</button>';
      focusHeading();
      document.getElementById('retryLv').onclick = function () { startLevel(run.mi, run.li); };
      document.getElementById('back').onclick = function () { clearPopups(); screen = 'map'; tab = 'map'; render(); };
      return;
    }
    const res = fv.res, ci = res.checkin;
    const nxt = run.isMistakeQuiz ? null : nextLevelCoords(run.mi, run.li);
    let h = '<div class="card hero" style="text-align:center;padding:26px 20px">' +
      '<div style="margin-bottom:8px">' + avatar(116, 'celebrate') + '</div>' +
      '<h1>Hoàn thành! · <span lang="zh-Hans">过关了!</span></h1>' +
      '<div class="stars-pop" style="margin:10px 0">' + Ic.starsSvg(fv.n, 34) + '</div>' +
      '<div class="pills" style="justify-content:center"><span class="pill' + (fv.pct === 100 ? ' combo' : '') + '">Điểm: ' + fv.pct + '%</span>' +
      '<span class="pill honey">' + I.coin(16) + ' +' + res.coins + '</span>' +
      '<span class="pill">' + I.sparkle(15) + ' +' + res.xp + ' XP</span></div>' +
      (run.maxCombo >= 3 && run.lv.type !== 'vocab' ? '<div style="margin-top:10px"><span class="pill combo">' + I.flame(15) + ' Combo tối đa: x' + run.maxCombo + '</span></div>' : '') +
      (res.isReplay ? '<p class="muted" style="margin-top:8px">Chế độ ôn tập · 复习模式</p>' : '') +
      (ci.isNew ? '<p style="margin-top:10px;font-weight:800;color:var(--mint)">Điểm danh hôm nay thành công! Chuỗi: ' + ci.streak + ' ngày' + (ci.used ? ' (đã dùng ' + ci.used + ' thẻ bù)' : '') + '</p>' : '') + '</div>';
    $app.innerHTML = h +
      (nxt ? '<button type="button" class="btn" id="nextLv">Màn tiếp theo · <span lang="zh-Hans">下一关</span> ' + I.chevron(18) + '</button>' : '') +
      '<button type="button" class="btn ' + (nxt ? 'ghost' : '') + '" id="back">' + I.map(19) + ' Về bản đồ · <span lang="zh-Hans">回地图</span></button>';
    focusHeading();
    if (Chibi) Chibi.mountAll($app);
    const nl = document.getElementById('nextLv');
    if (nl) nl.onclick = function () { startLevel(nxt.mi, nxt.li); };
    document.getElementById('back').onclick = function () { clearPopups(); screen = 'map'; tab = 'map'; render(); };
  }

  function finish() {
    Sp.stop();
    screen = 'levelResult';
    const score = (run.ok + run.speakStars / 3) / run.total;
    const pct = Math.min(100, Math.round(score * 100));
    const n = C.levelStars(score);
    if (run.isMistakeQuiz) {
      const passed = n >= 1;
      const coins = passed ? 10 : 0, xp = passed ? 15 : 0;
      if (passed) { S.coins += coins; S.xp += xp; save(); }
      const ci = passed ? C.checkin(S, today()) : { isNew: false, streak: S.streak, used: 0, rewards: [] };
      if (ci.isNew) save();
      run.finishView = { pct: pct, n: n, res: { passed: passed, coins: coins, xp: xp, isReplay: false, perfectItem: null, checkin: ci } };
      if (passed) Sfx.win(); else Sfx.fail();
      renderLevelResult();
      ci.rewards.forEach(function (r) { enqueuePopup(function () { popupReward(r); }); });
      return;
    }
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

    // 立即入队展示奖励弹窗，防止玩家快速点击回地图吞掉弹窗
    if (res.perfectItem) enqueuePopup(function () { popupPerfect(res.perfectItem); });
    res.checkin.rewards.forEach(function (r) {
      enqueuePopup(function () { popupReward(r); });
    });
  }

  function popupPerfect(id) {
    const it = C.ITEMS[id];
    openPopupBox(
      '<span class="badge-tag">100% Hoàn hảo · 满分通关</span>' +
      '<div style="margin:14px 0 8px">' + Ic.itemArt(id, 78) + '</div>' +
      '<h2 lang="zh-Hans">' + esc(it.zh) + '</h2><p class="muted" style="margin:4px 0 14px">' + esc(it.vi) + ' · Đã thêm vào tủ đồ!</p>' +
      '<div class="row"><button type="button" class="btn ghost grow" style="margin:0" id="pkClose">Để sau · 稍后</button>' +
      '<button type="button" class="btn grow" style="margin:0" id="pkWear">Mặc ngay · 穿戴</button></div>',
      function (d, close) {
        d.querySelector('#pkClose').onclick = close;
        d.querySelector('#pkWear').onclick = function () {
          S.equip[it.type] = id; save(); Sfx.tap(); close();
          if (S.char === 'char_nhu') toast('Đã lưu ' + it.zh + ' & thắp sáng sao hào quang cho Bé Như!');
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
      r.items.map(function (id) { return '<span class="mile-chip">' + Ic.itemArt(id, 24) + '<span><span lang="zh-Hans">' + esc(C.ITEMS[id].zh) + '</span> · ' + esc(C.ITEMS[id].vi) + '</span></span>'; }).join('') +
      '</div><button type="button" class="btn" style="margin-top:16px" id="ok">Tuyệt vời! · 太棒了</button>',
      function (d, close) { d.querySelector('#ok').onclick = close; }
    );
  }

  if (Sp.onVoiceReady) Sp.onVoiceReady(function () { if (screen === 'home' && S.name) renderHome(); });

  function render() {
    window.scrollTo(0, 0);
    if (!S.name) return renderWelcome();
    if (screen === 'review') return renderReview();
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
