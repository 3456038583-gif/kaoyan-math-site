/* 28 考研初试倒计时 + 全站多主题引擎 + 专注番茄钟 + 快捷命令面板 (Cmd/Ctrl+K)
 * 全站 336 个页面共用：零外部依赖，所有偏好存 localStorage，不改动原有做题数据。
 */
(function () {
  var TARGET = new Date('2027-12-18T08:30:00+08:00');
  var LABEL = '28 考研初试';
  var DATE_TEXT = '2027.12.18';

  var THEME_KEY = 'kaoyan.theme.v1';
  var FS_KEY = 'kaoyan.fontsize.v1';
  var FOCUS_KEY = 'kaoyan.focus.v1';
  var LOG_KEY = 'kaoyan.studylog.v1';

  function todayKey() {
    var d = new Date();
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  var _tracking = false;
  function addStudyLog(deltaQ, deltaM) {
    var dq = Math.max(0, Math.round(Number(deltaQ) || 0));
    var dm = Math.max(0, Math.round(Number(deltaM) || 0));
    if (!dq && !dm) return;
    _tracking = true;
    try {
      var raw = localStorage.getItem(LOG_KEY);
      var map = raw ? JSON.parse(raw) : {};
      if (!map || typeof map !== 'object' || Array.isArray(map)) map = {};
      var k = todayKey();
      var cur = (map[k] && typeof map[k] === 'object') ? map[k] : { q: 0, m: 0 };
      cur.q = (Number(cur.q) || 0) + dq;
      cur.m = (Number(cur.m) || 0) + dm;
      map[k] = cur;
      localStorage.setItem(LOG_KEY, JSON.stringify(map));
    } catch (e) {}
    _tracking = false;
  }
  window.__kyAddStudyLog = addStudyLog;

  function countStudyItems(key, rawStr) {
    if (!rawStr) return 0;
    try {
      var v = JSON.parse(rawStr);
      if (key === 'kaoyanMath.scores.v1' && v && typeof v === 'object') {
        var n = 0;
        Object.keys(v).forEach(function (pk) {
          var o = v[pk];
          if (!o || typeof o !== 'object') return;
          if (o.sel && typeof o.sel === 'object') n += Object.keys(o.sel).length;
          if (o.big && typeof o.big === 'object') n += Object.keys(o.big).length;
          if (!o.sel && !o.big) n += Object.keys(o).length;
        });
        return n;
      }
      if ((key.indexOf('kaoyan-exam:') === 0 || key.indexOf('kaoyan-politics:') === 0) && v && typeof v === 'object') {
        if (v.picks && typeof v.picks === 'object') return Object.keys(v.picks).length;
        return Object.keys(v).length;
      }
      if (Array.isArray(v)) return v.length;
      if (v && typeof v === 'object') return Object.keys(v).length;
    } catch (e) {}
    return rawStr ? 1 : 0;
  }

  function isTrackedStudyKey(k) {
    if (!k || typeof k !== 'string' || k === LOG_KEY) return false;
    if (k === 'kaoyanMath.scores.v1' || k === 'kaoyanMath.mocks.v1' || k === 'kaoyanMath.wrong.v1' || k === 'kaoyanMath.notes.v1') return true;
    if (k.indexOf('kaoyan-exam:') === 0 && k.indexOf('summary') < 0) return true;
    if (k === 'kaoyan-writing.v1' || k === 'kaoyan-eng1-scores-v1' || k === 'kaoyan.essay.blank.v1') return true;
    if (k.indexOf('kaoyan-politics:') === 0 && k.indexOf('score') < 0) return true;
    if (k.indexOf('kaoyan-jieti-') === 0 && k !== 'kaoyan-jieti-nav.v1') return true;
    if (k.indexOf('kaoyan-vocab.') === 0 && k !== 'kaoyan-vocab.pos.v1' && k.indexOf('.plan.') < 0 && k.indexOf('.days.') < 0) return true;
    return false;
  }

  function installStudyTracker() {
    if (window.__kyStudyTrackerInstalled) return;
    window.__kyStudyTrackerInstalled = true;

    // 1. 监听各科答题/记分/背词写入，自动统计当日做题与复习条目数
    var prevSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      var shouldTrack = !_tracking && !window.__kySyncApplying && this === window.localStorage && isTrackedStudyKey(k);
      var oldVal = shouldTrack ? this.getItem(k) : null;
      prevSetItem.call(this, k, v);
      if (shouldTrack && oldVal !== String(v)) {
        var beforeN = countStudyItems(k, oldVal);
        var afterN = countStudyItems(k, String(v));
        var diff = afterN - beforeN;
        // 仅在新增条目时按实际差值计入（单次上限 20 防导入异常），避免实时编辑笔记/改选项虚增题数
        var delta = diff > 0 ? Math.min(20, diff) : 0;
        if (delta > 0) addStudyLog(delta, 0);
      }
    };

    // 2. 前台有效学习时长统计（每满 60 秒且 3 分钟内有交互，且番茄钟未运行时记 +1 分钟，防与番茄钟双重计费）
    var isStandaloneMath = location.hostname.indexOf('math.') === 0;
    var isStudyPage = isStandaloneMath || /^\/(math|exam|english|politics|vocab|library)\b/.test(location.pathname);
    if (isStudyPage) {
      var lastActive = Date.now();
      var bump = function () { lastActive = Date.now(); };
      ['pointerdown', 'keydown', 'scroll', 'wheel', 'touchstart'].forEach(function (ev) {
        window.addEventListener(ev, bump, { passive: true });
      });
      setInterval(function () {
        if (document.visibilityState === 'visible' && (Date.now() - lastActive) < 180000) {
          var f = loadFocus();
          if (!(f && f.running && f.endAt > Date.now())) {
            addStudyLog(0, 1);
          }
        }
      }, 60000);
    }
  }
  installStudyTracker();

  var THEMES = [
    { id: 'classic',    name: '墨笺纸感',   dot: 'linear-gradient(135deg,#fdfdfb 50%,#1b736c 50%)' },
    { id: 'glass',      name: '液态玻璃',   dot: 'linear-gradient(135deg,#bae6fd,#e9d5ff,#a7f3d0)' },
    { id: 'glass-dark', name: '暗夜玻璃',   dot: 'linear-gradient(135deg,#0f172a,#1e3a8a,#4c1d95)' },
    { id: 'dark',       name: '静谧深色',   dot: 'linear-gradient(135deg,#121614 50%,#7ab0df 50%)' },
    { id: 'sage',       name: '护眼青笺',   dot: 'linear-gradient(135deg,#e6efe8 50%,#22664b 50%)' },
    { id: 'eink',       name: '水墨宣纸',   dot: 'linear-gradient(135deg,#ffffff 50%,#111111 50%)' }
  ];

  /* ── 1. 立即应用主题与字号（减少首屏闪烁） ── */
  var THEME_META_COLOR = {
    classic: '#fdfdfb',
    glass: '#edf3fb',
    'glass-dark': '#090e1a',
    dark: '#121614',
    sage: '#e6efe8',
    eink: '#ffffff'
  };
  function updateThemeColorMeta(id) {
    var col = THEME_META_COLOR[id || 'classic'] || '#fdfdfb';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      (document.head || document.documentElement).appendChild(meta);
    }
    meta.setAttribute('content', col);
  }
  function getTheme() {
    try { return localStorage.getItem(THEME_KEY) || 'classic'; } catch (e) { return 'classic'; }
  }
  function applyTheme(id) {
    var root = document.documentElement;
    var norm = id || 'classic';
    if (norm === 'classic') {
      root.removeAttribute('data-style');
      // 显式指定浅色纸感，确保暗色操作系统用户也能切回亮色墨笺纸感
      root.setAttribute('data-theme', 'light');
    } else {
      root.setAttribute('data-style', norm);
      if (norm === 'glass' || norm === 'sage' || norm === 'eink') {
        root.setAttribute('data-theme', 'light');
      } else {
        root.setAttribute('data-theme', 'dark');
      }
    }
    updateThemeColorMeta(norm);
    try { localStorage.setItem(THEME_KEY, norm); } catch (e) {}
    document.querySelectorAll('.ky-th').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-t') === norm);
    });
    window.dispatchEvent(new CustomEvent('ky:theme', { detail: norm }));
  }
  window.__kyApplyTheme = applyTheme;
  window.__kyGetTheme = getTheme;
  function getFS() {
    try { return localStorage.getItem(FS_KEY) || 'md'; } catch (e) { return 'md'; }
  }
  function applyFS(sz) {
    var root = document.documentElement;
    if (!sz || sz === 'md') root.removeAttribute('data-fontsize');
    else root.setAttribute('data-fontsize', sz);
    try { localStorage.setItem(FS_KEY, sz || 'md'); } catch (e) {}
    document.querySelectorAll('.ky-fs button').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-fs') === (sz || 'md'));
    });
  }
  function showGlobalToast(text, ms) {
    var old = document.getElementById('ky-gtoast');
    if (old) old.remove();
    var el = document.createElement('div');
    el.id = 'ky-gtoast';
    el.className = 'ky-gtoast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.textContent = text;
    document.body.appendChild(el);
    var dur = (typeof ms === 'number' && ms > 0) ? ms : 2800;
    setTimeout(function () { if (el.parentNode) el.remove(); }, dur);
  }
  window.__kyToast = showGlobalToast;
  function ensureThemeCSS() {
    if (document.getElementById('ky-theme-css')) return;
    if (document.querySelector('link[href*="/theme.css"],link[href^="theme.css"]')) return;
    var lk = document.createElement('link');
    lk.id = 'ky-theme-css';
    lk.rel = 'stylesheet';
    lk.href = '/theme.css?v=20261208a';
    (document.head || document.documentElement).appendChild(lk);
  }

  ensureThemeCSS();
  applyTheme(getTheme());
  applyFS(getFS());

  /* ── 2. 倒计时栏样式与构建 ── */
  function injectStyle() {
    if (document.getElementById('cd-style')) return;
    var css = ''
      + '.cd-bar{position:relative;z-index:60;padding-top:env(safe-area-inset-top,0px);background:var(--surface,#fffdf8);'
      + 'border-bottom:1px solid var(--line,#e0dfd4);'
      + 'font-family:var(--sans,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif);'
      + 'color:var(--muted,#6d746c);font-size:12.5px;line-height:1.5;'
      + '-webkit-font-smoothing:antialiased;}'
      + '.cd-in{max-width:1360px;margin:0 auto;padding:8px 16px;'
      + 'display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;}'
      + '.cd-main{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;min-width:0;}'
      + '.cd-in.cd-has-tools{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;column-gap:12px;row-gap:6px;}'
      + '.cd-in.cd-has-tools .cd-main{grid-column:2;justify-self:center;}'
      + '.cd-in.cd-has-tools .ky-tools{grid-column:3;justify-self:end;margin-left:0;}'
      + '.cd-tag{display:inline-flex;align-items:center;gap:6px;'
      + 'font-family:var(--serif,"Noto Serif SC","Songti SC",serif);'
      + 'font-size:13px;font-weight:700;color:var(--ink,#141414);}'
      + '.cd-nums{display:inline-flex;align-items:baseline;gap:2px;'
      + 'font-family:var(--mono,"IBM Plex Mono",ui-monospace,Menlo,monospace);'
      + 'font-variant-numeric:tabular-nums;color:var(--red,#9f3528);font-weight:600;}'
      + '.cd-d{font-size:16px;}'
      + '.cd-unit{font-size:12px;color:var(--muted,#555555);font-weight:400;}'
      + '.cd-date{font-family:var(--mono,"IBM Plex Mono",ui-monospace,Menlo,monospace);'
      + 'font-size:12px;color:var(--muted,#555555);}'
      + '.cd-sep{width:1px;height:12px;background:var(--line,#dfdfd9);display:inline-block;}'
      + '.cd-done{color:var(--accent,#1b736c);font-family:var(--mono,monospace);font-weight:600;}'
      + '@media (max-width:1020px){'
      + '.cd-in.cd-has-tools{display:flex;justify-content:center;flex-wrap:wrap;gap:8px 12px;}'
      + '.cd-in.cd-has-tools .cd-main{grid-column:auto;justify-self:auto;}'
      + '.cd-in.cd-has-tools .ky-tools{grid-column:auto;justify-self:auto;margin-left:0;}'
      + '}'
      + '@media (max-width:640px){'
      + '.cd-in{padding:6px 12px;gap:8px;font-size:12px;}'
      + '.cd-main{gap:8px;}'
      + '.cd-date{display:none;}.cd-sep{display:none;}'
      + '.cd-d{font-size:15px;}'
      + '}'
      + '@media print{.cd-bar{display:none;}}';
    var st = document.createElement('style');
    st.id = 'cd-style';
    st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
  }

  function buildCountdown() {
    var bar = document.createElement('div');
    bar.className = 'cd-bar';
    bar.setAttribute('role', 'status');
    bar.innerHTML = ''
      + '<div class="cd-in">'
      + '<div class="cd-main">'
      + '<span class="cd-tag">' + LABEL + '倒计时</span>'
      + '<span class="cd-nums" id="cd-nums">'
      + '<span class="cd-d" id="cd-d">--</span><span class="cd-unit">天</span>'
      + '</span>'
      + '<span class="cd-sep" aria-hidden="true"></span>'
      + '<span class="cd-date">' + DATE_TEXT + ' 08:30 开考</span>'
      + '<span class="cd-focus-wrap">'
      + '<button type="button" class="cd-focus-btn" id="ky-fbtn" title="专注番茄钟 / 模考计时器"><svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="8" cy="8.5" r="5.5"/><path d="M8 5.5V8.5L10 9.8M6 1.5h4" stroke-linecap="round"/></svg>专注</button>'
      + '</span>'
      + '</div>'
      + '</div>';
    return bar;
  }

  function tickCountdown(numsRoot) {
    var diff = TARGET.getTime() - Date.now();
    if (diff <= 0) {
      numsRoot.innerHTML = '<span class="cd-done">已开考，稳住，能赢</span>';
      return false;
    }
    var now = new Date();
    var sameDay = now.getFullYear() === TARGET.getFullYear() && now.getMonth() === TARGET.getMonth() && now.getDate() === TARGET.getDate();
    if (sameDay) {
      var hrs = Math.floor(diff / 3600000);
      var mins = Math.max(1, Math.ceil((diff % 3600000) / 60000));
      numsRoot.innerHTML = '<span class="cd-d">' + (hrs > 0 ? (hrs + '时' + mins + '分') : (mins + '分')) + '</span><span class="cd-unit">后开考</span>';
      return true;
    }
    var day = Math.ceil(diff / 86400000);
    var dEl = document.getElementById('cd-d');
    if (dEl) dEl.textContent = day;
    return true;
  }

  /* ── 3. 专注番茄钟（跨页/跨标签页保持运行状态） ── */
  function chime() {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      var ctx = new Ctx();
      [523.25, 659.25, 783.99].forEach(function (freq, idx) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = freq;
        g.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.16);
        g.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + idx * 0.16 + 0.04);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.16 + 0.45);
        o.connect(g); g.connect(ctx.destination);
        o.start(ctx.currentTime + idx * 0.16);
        o.stop(ctx.currentTime + idx * 0.16 + 0.48);
      });
      setTimeout(function () { try { ctx.close(); } catch (e) {} }, 1200);
    } catch (e) {}
  }

  function loadFocus() {
    try {
      var d = JSON.parse(localStorage.getItem(FOCUS_KEY) || 'null');
      if (d && typeof d === 'object') return d;
    } catch (e) {}
    return { mins: 25, rem: 1500, running: false, endAt: 0 };
  }
  function saveFocus(f) {
    try { localStorage.setItem(FOCUS_KEY, JSON.stringify(f)); } catch (e) {}
  }
  function fmtSec(s) {
    s = Math.max(0, Math.round(s));
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return h > 0 ? (h + ':' + p(m) + ':' + p(sec)) : (p(m) + ':' + p(sec));
  }

  var baseTitle = '';
  function setTitleTimer(txt) {
    if (!baseTitle) baseTitle = document.title.replace(/^\[[\d:]+\]\s*/, '');
    var curClean = document.title.replace(/^\[[\d:]+\]\s*/, '');
    if (curClean && curClean !== baseTitle) baseTitle = curClean;
    document.title = txt ? ('[' + txt + '] ' + baseTitle) : baseTitle;
  }

  function initFocus() {
    var fbtn = document.getElementById('ky-fbtn');
    if (!fbtn) return;
    var pop = document.createElement('div');
    pop.id = 'ky-fpop';
    pop.className = 'ky-fpop';
    pop.hidden = true;
    pop.innerHTML = ''
      + '<div class="ky-pop-h"><span>专注计时器</span><span style="font-weight:400">跨页同步</span></div>'
      + '<div class="ky-ftime" id="ky-ftime">25:00</div>'
      + '<div class="ky-fpresets">'
      + '<button type="button" data-m="25">25分</button>'
      + '<button type="button" data-m="45">45分</button>'
      + '<button type="button" data-m="60">60分</button>'
      + '<button type="button" data-m="180">180模考</button>'
      + '</div>'
      + '<form class="ky-fcustom" id="ky-fcustom" novalidate>'
      + '<label class="ky-fclbl" for="ky-fmin">自定义</label>'
      + '<input type="number" id="ky-fmin" min="1" max="360" step="1" inputmode="numeric" placeholder="1–360" aria-label="自定义专注分钟数">'
      + '<span class="ky-fcunit">分</span>'
      + '<button type="submit" id="ky-fapply">设定</button>'
      + '</form>'
      + '<div class="ky-factions">'
      + '<button type="button" class="primary" id="ky-ftoggle">开始专注</button>'
      + '<button type="button" id="ky-freset">重置</button>'
      + '</div>';
    document.body.appendChild(pop);

    var state = loadFocus();
    var timeEl = document.getElementById('ky-ftime');
    var togBtn = document.getElementById('ky-ftoggle');
    var rstBtn = document.getElementById('ky-freset');
    var customForm = document.getElementById('ky-fcustom');
    var minInput = document.getElementById('ky-fmin');
    var tickTimer = null;

    function getRem() {
      if (state.running && state.endAt) {
        return Math.max(0, Math.ceil((state.endAt - Date.now()) / 1000));
      }
      return state.rem;
    }
    function syncTicker() {
      if (state.running && !tickTimer) {
        tickTimer = setInterval(renderFocus, 1000);
      } else if (!state.running && tickTimer) {
        clearInterval(tickTimer);
        tickTimer = null;
      }
    }
    var settlePending = false;
    function settleFocusIfNeeded(expectedEndAt) {
      settlePending = false;
      var latest = loadFocus();
      // 防止多标签页重复结算与重复响铃
      if (!latest.running || latest.endAt !== expectedEndAt) {
        state = latest;
        renderFocus();
        return;
      }
      state = { mins: latest.mins, rem: 0, running: false, endAt: 0, settledEndAt: expectedEndAt };
      saveFocus(state);
      addStudyLog(0, Math.max(1, Math.round(Number(state.mins) || 25)));
      chime();
      showGlobalToast('专注计时完成（' + state.mins + ' 分钟），已计入学习时长！', 5000);
      renderFocus();
    }
    function renderFocus() {
      var r = getRem();
      if (state.running && r <= 0) {
        var expEnd = state.endAt;
        if (!settlePending) {
          settlePending = true;
          // 前台可见页立刻结算；后台页延迟 300ms 复查 localStorage 避免多标签双响
          if (document.visibilityState === 'visible') {
            settleFocusIfNeeded(expEnd);
            return;
          } else {
            setTimeout(function () { settleFocusIfNeeded(expEnd); }, 300);
          }
        }
      }
      var formatted = fmtSec(r);
      timeEl.textContent = formatted;
      togBtn.textContent = state.running ? '暂停' : (r < state.mins * 60 && r > 0 ? '继续' : '开始专注');
      fbtn.classList.toggle('running', state.running);
      var ico = '<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="8" cy="8.5" r="5.5"/><path d="M8 5.5V8.5L10 9.8M6 1.5h4" stroke-linecap="round"/></svg>';
      fbtn.innerHTML = ico + (state.running ? formatted : '专注');
      setTitleTimer(state.running ? formatted : '');
      pop.querySelectorAll('.ky-fpresets button').forEach(function (b) {
        b.classList.toggle('on', Number(b.getAttribute('data-m')) === state.mins);
      });
      if (minInput && document.activeElement !== minInput) {
        minInput.value = String(state.mins);
      }
      syncTicker();
    }
    function openFocusPanel() {
      var tp = document.getElementById('ky-pop');
      if (tp) tp.hidden = true;
      var rect = fbtn.getBoundingClientRect();
      pop.style.top = Math.max(40, Math.min(window.innerHeight - 260, rect.bottom + 8)) + 'px';
      pop.hidden = false;
    }
    window.__kyOpenFocus = openFocusPanel;
    function toggleFocus() {
      if (state.running) {
        state.rem = getRem();
        state.running = false;
        state.endAt = 0;
      } else {
        if (state.rem <= 0) state.rem = state.mins * 60;
        state.running = true;
        state.endAt = Date.now() + state.rem * 1000;
      }
      saveFocus(state);
      renderFocus();
    }
    window.__kyToggleFocus = function (openPanelOnly) {
      if (openPanelOnly === true) { openFocusPanel(); return; }
      toggleFocus();
      showGlobalToast(state.running ? '专注计时已开始（' + fmtSec(getRem()) + '）' : '专注计时已暂停');
    };

    pop.querySelectorAll('.ky-fpresets button').forEach(function (b) {
      b.addEventListener('click', function () {
        var m = Number(b.getAttribute('data-m'));
        state = { mins: m, rem: m * 60, running: false, endAt: 0 };
        saveFocus(state);
        renderFocus();
      });
    });
    if (customForm && minInput) {
      minInput.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') e.stopPropagation();
      });
      customForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var raw = String(minInput.value || '').trim();
        var m = Math.round(Number(raw));
        if (!raw || !isFinite(m) || m < 1 || m > 360) {
          showGlobalToast('请输入 1 至 360 之间的分钟数');
          minInput.focus();
          minInput.select();
          return;
        }
        state = { mins: m, rem: m * 60, running: false, endAt: 0 };
        saveFocus(state);
        renderFocus();
        showGlobalToast('专注时长已设为 ' + m + ' 分钟');
      });
    }
    togBtn.addEventListener('click', toggleFocus);
    rstBtn.addEventListener('click', function () {
      state = { mins: state.mins, rem: state.mins * 60, running: false, endAt: 0 };
      saveFocus(state);
      renderFocus();
    });
    fbtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var tp = document.getElementById('ky-pop');
      if (tp) tp.hidden = true;
      var rect = fbtn.getBoundingClientRect();
      pop.style.top = Math.max(40, Math.min(Math.max(40, window.innerHeight - 260), rect.bottom + 8)) + 'px';
      pop.hidden = !pop.hidden;
    });
    document.addEventListener('click', function (e) {
      if (!pop.hidden && !pop.contains(e.target) && !fbtn.contains(e.target)) pop.hidden = true;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !pop.hidden) pop.hidden = true;
    });
    window.addEventListener('storage', function (e) {
      if (e.key === FOCUS_KEY) {
        state = loadFocus();
        renderFocus();
      } else if (e.key === THEME_KEY) {
        applyTheme(getTheme());
      } else if (e.key === FS_KEY) {
        applyFS(getFS());
      }
    });
    renderFocus();
  }

  /* ── 4. 顶栏注入外观切换 + 快捷命令面板按钮 ── */
  function initToolbarAndPalette() {
    var isStandalone = location.hostname.indexOf('math.') === 0 || (!document.querySelector('a[href="/exam/"]') && !document.querySelector('a[href="/politics/"]'));

    // 外观弹层
    var pop = document.createElement('div');
    pop.id = 'ky-pop';
    pop.className = 'ky-pop';
    pop.hidden = true;
    var thHtml = THEMES.map(function (t) {
      return '<button type="button" class="ky-th" data-t="' + t.id + '">'
        + '<span class="ky-dot" style="background:' + t.dot + '"></span>'
        + '<span>' + t.name + '</span></button>';
    }).join('');
    pop.innerHTML = ''
      + '<div class="ky-pop-h"><span>界面主题风格</span><span style="font-weight:400">全站同步</span></div>'
      + '<div class="ky-themes">' + thHtml + '</div>'
      + '<div class="ky-pop-h" style="margin-top:4px"><span>阅读字号</span></div>'
      + '<div class="ky-fs">'
      + '<button type="button" data-fs="md">标准</button>'
      + '<button type="button" data-fs="lg">舒适</button>'
      + '<button type="button" data-fs="xl">大字</button>'
      + '</div>';
    document.body.appendChild(pop);

    pop.querySelectorAll('.ky-th').forEach(function (b) {
      b.addEventListener('click', function () { applyTheme(b.getAttribute('data-t')); });
    });
    pop.querySelectorAll('.ky-fs button').forEach(function (b) {
      b.addEventListener('click', function () { applyFS(b.getAttribute('data-fs')); });
    });
    applyTheme(getTheme());
    applyFS(getFS());

    // 工具按钮组
    var isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
    var kbdText = isMac ? '⌘K' : 'Ctrl K';
    var tools = document.createElement('div');
    tools.className = 'ky-tools';
    tools.innerHTML = ''
      + '<button type="button" class="ky-tbtn" id="ky-cmd-btn" title="快捷跳转与命令 (' + kbdText + ')" aria-label="快捷搜索">'
      + '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="7" cy="7" r="4.8"/><path d="M10.8 10.8 14 14"/></svg>'
      + '<kbd>' + kbdText + '</kbd></button>'
      + '<button type="button" class="ky-tbtn" id="ky-theme-btn" title="切换界面主题与字号" aria-label="切换主题">'
      + '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="3"/><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M12.6 3.4l-1.4 1.4M4.8 11.2l-1.4 1.4"/></svg>'
      + '<span class="ky-lbl">外观</span></button>';

    var bar = document.querySelector('.sitebar, .topbar');
    if (bar) {
      // 顶栏左上角品牌图标 + 回到首页提示（全站 338 页统一）
      var brand = bar.querySelector('.sb-brand, .brand');
      if (brand && !brand.querySelector('.brand-ico')) {
        var ico = document.createElement('img');
        ico.className = 'brand-ico';
        ico.src = isStandalone ? 'img/icons/f/math-48.png' : '/img/icons/f/app-48.png';
        ico.alt = '';
        ico.width = 24;
        ico.height = 24;
        brand.insertBefore(ico, brand.firstChild);
        if (!isStandalone) {
          brand.setAttribute('href', '/');
          brand.setAttribute('title', '回到考研资料总库首页');
          brand.setAttribute('aria-label', '考研资料总库，点击回到首页');
        }
      }
      // 子页面导航条补上「首页」直达入口
      var isHome = location.pathname === '/' || location.pathname === '/index.html';
      var linksBox = bar.querySelector('.sb-links');
      if (!isStandalone && !isHome && linksBox && !linksBox.querySelector('a[href="/"]')) {
        var homeLink = document.createElement('a');
        homeLink.href = '/';
        homeLink.className = 'sb-home';
        homeLink.textContent = '首页';
        linksBox.insertBefore(homeLink, linksBox.firstChild);
      }
      bar.appendChild(tools);
    } else {
      var cdIn = document.querySelector('.cd-bar .cd-in');
      if (cdIn) {
        cdIn.classList.add('cd-has-tools');
        cdIn.appendChild(tools);
      } else {
        tools.style.cssText = 'position:fixed;top:12px;right:14px;z-index:90;';
        document.body.appendChild(tools);
      }
    }

    var themeBtn = document.getElementById('ky-theme-btn');
    themeBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var fp = document.getElementById('ky-fpop');
      if (fp) fp.hidden = true;
      var r = themeBtn.getBoundingClientRect();
      pop.style.top = Math.max(12, Math.min(Math.max(12, window.innerHeight - 280), Math.max(48, r.bottom + 8))) + 'px';
      pop.hidden = !pop.hidden;
    });
    document.addEventListener('click', function (e) {
      if (!pop.hidden && !pop.contains(e.target) && !themeBtn.contains(e.target)) pop.hidden = true;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !pop.hidden) pop.hidden = true;
    });

    // 命令面板 (Cmd/Ctrl + K)
    function copyFeedbackEmail() {
      var em = 'feikntn111@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(em).then(function () {
          showGlobalToast('✓ 已复制反馈邮箱：' + em);
        }).catch(function () { window.prompt('反馈邮箱：', em); });
      } else {
        window.prompt('反馈邮箱：', em);
      }
    }
    var mathBase = isStandalone ? '/' : '/math/';
    var ITEMS = [
      { label: '数学一 · 历年真题', sub: '2010–2027', url: mathBase + '?view=m1' },
      { label: '数学二 · 历年真题', sub: '2010–2027', url: mathBase + '?view=m2' },
      { label: '数学三 · 历年真题', sub: '2010–2027', url: mathBase + '?view=m3' },
      { label: '数学 · 92 套成套模拟卷', sub: '李林 / 张宇 / 崔命 / 郭伟 / 周洋鑫', url: mathBase + '?view=mock' },
      { label: '数学 · 反例大全（67 条）', sub: '小崔说数 · 经典反例 + 真题溯源', url: mathBase + '?view=counter' },
      { label: '数学 · 错题本', sub: 'Wrong Book', url: mathBase + '?view=wrong' },
      { label: '数学 · 重点题与真题互刷', sub: 'Key & Supp', url: mathBase + '?view=key' },
      { label: '数学 · 成绩趋势统计', sub: 'Stats', url: mathBase + '?view=stats' }
    ];
    if (!isStandalone) {
      ITEMS = [
        { label: '首页 · 考研资料总库', sub: 'Home', url: '/' }
      ].concat(ITEMS, [
        { label: '考研英语（英一 / 英二真题与作文）', sub: '40 套 + 作文', url: '/exam/' },
        { label: '英语一 · 答案速查（一刷 / 二刷）', sub: 'Quick Check', url: '/english/' },
        { label: '考研政治（真题 / 27 肖八 / 27 肖四）', sub: '18年 + 8套 + 4套', url: '/politics/' },
        { label: '政治 · 2027 肖四终极预测（4 套）', sub: 'Xiao4', url: '/politics/xiao4-1' },
        { label: '政治 · 2027 肖四大题背诵提纲 & 时政补漏', sub: '20 题 + 17 题', url: '/politics/xiao4-memo' },
        { label: '政治 · 2027 肖四大牙大题带背（按题型整理）', sub: '马原/新思想/史纲/思修', url: '/politics/xiao4-daya' },
        { label: '政治 · 2027 考研政治抄材料（水字数讲义）', sub: '13 维表述 · 万能模版', url: '/politics/chao-cailiao' },
        { label: '政治 · 27 一页纸知识点手册', sub: '35 页基础', url: '/politics/yiyeye' },
        { label: '政治 · 27 一页纸知识点习题（347 题）', sub: '15 章 · 双版解析', url: '/politics/kp347' },
        { label: '政治 · 27 一页纸解题方法手册', sub: '67 页解题', url: '/politics/jieti' },
        { label: '政治 · 27 一页纸判断对错练习', sub: '329 条自测', url: '/politics/panduan' },
        { label: '政治 · 2027 肖八模拟卷（8 套）', sub: 'Xiao8', url: '/politics/xiao8-1' },
        { label: '英语词汇 · 27 红宝书', sub: '6,531 词', url: '/vocab/' },
        { label: '考研知识库（高数 / 线代 / 概率 / 英语作文）', sub: '257 篇笔记', url: '/library/' },
        { label: '数据备份导出与桌面版', sub: 'JSON Backup', url: '/export/' },
        { label: '使用指南与常见问题', sub: 'Guide & Shortcuts', url: '/guide/' },
        { label: '意见反馈（复制邮箱 feikntn111@gmail.com）', sub: 'Feedback', act: copyFeedbackEmail }
      ]);
    } else {
      ITEMS.push(
        { label: '使用指南与常见问题（主站）', sub: 'Guide', url: 'https://kaoyan.feikntn111.com/guide/' },
        { label: '意见反馈（复制邮箱 feikntn111@gmail.com）', sub: 'Feedback', act: copyFeedbackEmail }
      );
    }
    ITEMS.push(
      { label: '专注番茄钟：开始 / 暂停计时', sub: 'Focus Timer', act: function () { if (window.__kyToggleFocus) window.__kyToggleFocus(); } },
      { label: '账号与云端同步（登录 / 立即同步）', sub: 'Cloud Sync', act: function () {
        var ab = document.getElementById('ky-auth-btn');
        if (ab) ab.click();
        else showGlobalToast('当前为本地离线环境，云同步需在线访问站点');
      } }
    );
    THEMES.forEach(function (t) {
      ITEMS.push({ label: '切换主题：' + t.name, sub: 'Theme · ' + t.id, act: function () { applyTheme(t.id); } });
    });

    var mask = document.createElement('div');
    mask.className = 'ky-cmd-mask';
    mask.id = 'ky-cmd-mask';
    mask.hidden = true;
    mask.innerHTML = ''
      + '<div class="ky-cmd" role="dialog" aria-modal="true" aria-label="快捷导航">'
      + '<div class="ky-cmd-in">'
      + '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="7" cy="7" r="4.8"/><path d="M10.8 10.8 14 14"/></svg>'
      + '<input type="text" id="ky-cmd-q" placeholder="搜索模块、模拟卷、错题本、专注或切换主题…" autocomplete="off" aria-label="快捷搜索命令">'
      + '</div>'
      + '<div class="ky-cmd-list" id="ky-cmd-list" role="listbox"></div>'
      + '<div class="ky-cmd-foot"><span>↑↓ 选择 · Enter 确认</span><span>Esc 关闭</span></div>'
      + '</div>';
    document.body.appendChild(mask);

    var qIn = document.getElementById('ky-cmd-q');
    var listEl = document.getElementById('ky-cmd-list');
    var curIdx = 0;
    var curItems = ITEMS;
    var prevFocus = null;

    function updateSel() {
      var btns = listEl.querySelectorAll('.ky-cmd-item');
      btns.forEach(function (b, i) {
        var on = i === curIdx;
        b.classList.toggle('sel', on);
        b.setAttribute('aria-selected', String(on));
        if (on && b.scrollIntoView) b.scrollIntoView({ block: 'nearest' });
      });
    }
    function renderList() {
      var kw = (qIn.value || '').trim().toLowerCase();
      curItems = kw ? ITEMS.filter(function (it) {
        return (it.label + ' ' + it.sub).toLowerCase().indexOf(kw) >= 0;
      }) : ITEMS;
      if (curIdx >= curItems.length) curIdx = 0;
      listEl.innerHTML = curItems.length ? curItems.map(function (it, i) {
        return '<button type="button" role="option" aria-selected="' + (i === curIdx) + '" class="ky-cmd-item' + (i === curIdx ? ' sel' : '') + '" data-i="' + i + '">'
          + '<span>' + it.label + '</span><small>' + it.sub + '</small></button>';
      }).join('') : '<div style="padding:18px;text-align:center;color:var(--muted);font-size:13px">没有匹配项</div>';
    }
    function closeCmd() {
      if (mask.hidden) return;
      mask.hidden = true;
      if (prevFocus && typeof prevFocus.focus === 'function') {
        try { prevFocus.focus(); } catch (e) {}
      }
      prevFocus = null;
    }
    function execItem(it) {
      if (!it) return;
      closeCmd();
      if (it.act) it.act();
      else if (it.url) location.href = it.url;
    }
    function openCmd() {
      prevFocus = document.activeElement;
      pop.hidden = true;
      var fp = document.getElementById('ky-fpop');
      if (fp) fp.hidden = true;
      var am = document.getElementById('ky-auth-mask');
      if (am) am.hidden = true;
      var fm = document.getElementById('fortuneModal');
      if (fm && !fm.hidden) fm.hidden = true;
      mask.hidden = false;
      qIn.value = '';
      curIdx = 0;
      renderList();
      setTimeout(function () { qIn.focus(); }, 20);
    }
    window.__kyOpenCmd = openCmd;

    document.getElementById('ky-cmd-btn').addEventListener('click', openCmd);
    mask.addEventListener('click', function (e) { if (e.target === mask) closeCmd(); });
    qIn.addEventListener('input', function () { curIdx = 0; renderList(); });
    listEl.addEventListener('click', function (e) {
      var b = e.target.closest('.ky-cmd-item');
      if (b) execItem(curItems[Number(b.getAttribute('data-i'))]);
    });
    listEl.addEventListener('mousemove', function (e) {
      var b = e.target.closest('.ky-cmd-item');
      if (!b) return;
      var idx = Number(b.getAttribute('data-i'));
      if (idx !== curIdx) {
        curIdx = idx;
        listEl.querySelectorAll('.ky-cmd-item').forEach(function (el, i) {
          el.classList.toggle('sel', i === curIdx);
          el.setAttribute('aria-selected', String(i === curIdx));
        });
      }
    });
    qIn.addEventListener('keydown', function (e) {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); curIdx = (curIdx + 1) % Math.max(1, curItems.length); updateSel(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); curIdx = (curIdx - 1 + curItems.length) % Math.max(1, curItems.length); updateSel(); }
      else if (e.key === 'Enter') { e.preventDefault(); execItem(curItems[curIdx]); }
      else if (e.key === 'Escape') { closeCmd(); }
    });
    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (mask.hidden) openCmd(); else closeCmd();
      } else if (e.key === 'Escape' && !mask.hidden) {
        closeCmd();
      }
    });
  }

  /* ── 5. 阅读进度条 + 回到顶部按钮 ── */
  function initScrollHelpers() {
    var prog = document.createElement('div');
    prog.className = 'ky-prog';
    document.body.appendChild(prog);

    var topBtn = document.createElement('button');
    topBtn.type = 'button';
    topBtn.className = 'ky-top';
    topBtn.title = '回到顶部';
    topBtn.setAttribute('aria-label', '回到顶部');
    topBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12.5V3.5"/><path d="M4 7.5 8 3.5l4 4"/></svg>';
    topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    document.body.appendChild(topBtn);

    var raf = 0;
    function onScroll() {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        var st = window.scrollY || document.documentElement.scrollTop || 0;
        var dh = document.documentElement.scrollHeight - window.innerHeight;
        prog.style.width = (dh > 20 ? Math.min(100, Math.max(0, (st / dh) * 100)) : 0) + '%';
        topBtn.classList.toggle('show', st > 420);
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── 6. 启动 ── */
  function start() {
    injectStyle();
    var bar = buildCountdown();
    document.body.insertBefore(bar, document.body.firstChild);
    var nums = document.getElementById('cd-nums');
    if (nums) {
      var cdTimer = null;
      var runTick = function () {
        if (!tickCountdown(nums) && cdTimer) {
          clearInterval(cdTimer);
          cdTimer = null;
        }
      };
      if (tickCountdown(nums)) {
        cdTimer = setInterval(runTick, 60000);
        document.addEventListener('visibilitychange', function () {
          if (!document.hidden) runTick();
        });
      }
    }
    initFocus();
    initToolbarAndPalette();
    initScrollHelpers();
    // 英语 / 政治辅助页（如作文、练习记录、成绩台账、背诵提纲）的子栏真题/模拟入口自动回指上次打开的卷子
    try {
      var pReal = document.querySelector('.pmodgroup a.pmod[href="/politics/"]:not(.on)');
      if (pReal) {
        var pr = JSON.parse(localStorage.getItem('kaoyanPolitics.position.v1') || 'null');
        var py = pr && /^20\d{2}$/.test(String(pr.y || '')) ? String(pr.y) : '2026';
        pReal.setAttribute('href', '/politics/' + py);
      }
      var pX8 = document.querySelector('.pmodgroup a.pmod[href^="/politics/xiao8-"]:not(.on)');
      var lX8 = localStorage.getItem('kaoyanPolitics.xiao8.v1');
      if (pX8 && lX8 && /^xiao8-[1-8]$/.test(lX8)) pX8.setAttribute('href', '/politics/' + lX8);
      var pX4 = document.querySelector('.pmodgroup a.pmod[href^="/politics/xiao4-"]:not(.on)');
      var lX4 = localStorage.getItem('kaoyanPolitics.xiao4.v1');
      if (pX4 && lX4 && /^xiao4-[1-4]$/.test(lX4)) pX4.setAttribute('href', '/politics/' + lX4);
      var exSubj = JSON.parse(localStorage.getItem('kaoyanExam.lastBySubj.v1') || 'null');
      if (exSubj && typeof exSubj === 'object') {
        var aE1 = document.querySelector('.pmodgroup a.pmod[href^="/exam/"][href$="-y1"]:not(.on)');
        var aE2 = document.querySelector('.pmodgroup a.pmod[href^="/exam/"][href$="-y2"]:not(.on)');
        if (aE1 && exSubj.y1 && /^\d{4}-y1$/.test(exSubj.y1)) aE1.setAttribute('href', '/exam/' + exSubj.y1);
        if (aE2 && exSubj.y2 && /^\d{4}-y2$/.test(exSubj.y2)) aE2.setAttribute('href', '/exam/' + exSubj.y2);
      }
    } catch (e) {}
    if (!document.getElementById('ky-sync-js')) {
      var sc = document.createElement('script');
      sc.id = 'ky-sync-js';
      sc.src = '/sync.js?v=20261214e';
      sc.defer = true;
      (document.body || document.documentElement).appendChild(sc);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
