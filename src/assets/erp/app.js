(function (root) {
  const ERP = (root.SKIT_ERP = root.SKIT_ERP || {});
  const { esc } = ERP.UI;

  const State = {
    route: 'dashboard',
    isLive: false,
    isOnline: typeof navigator !== 'undefined' ? navigator.onLine !== false : true,
    modal: null,
    themeMode: localStorage.getItem('skit_erp_theme_mode') || localStorage.getItem('skit_erp_theme') || 'auto',
    themePalette: (() => {
      const saved = localStorage.getItem('skit_erp_theme_palette') || 'classic';
      if (saved === 'ios' || saved === 'glass') return 'apple';
      return ['classic', 'apple', 'anime'].includes(saved) ? saved : 'classic';
    })(),
    animeStyle: (() => {
      const saved = localStorage.getItem('skit_erp_anime_style') || 'rpg';
      return ['rpg', 'space', 'manga'].includes(saved) ? saved : 'rpg';
    })(),
    wallpaperId: (() => {
      const w = localStorage.getItem('skit_erp_wallpaper') || 'rpg';
      return ['rpg', 'space', 'manga', 'own', 'custom'].includes(w) ? w : 'rpg';
    })(),
    customWallpaper: localStorage.getItem('skit_erp_custom_bg') || '',
    lighterMode: localStorage.getItem('skit_erp_lighter') === '1',
    minimalMode: localStorage.getItem('skit_erp_minimal') === '1',
    googleWorkspaceEnabled: localStorage.getItem('skit_erp_google_enabled') === '1',
    hapticsEnabled: localStorage.getItem('skit_erp_haptics') !== '0',
    attAlertsEnabled: localStorage.getItem('skit_erp_att_alerts') !== '0',
    attAlertThreshold: (() => {
      const n = parseInt(localStorage.getItem('skit_erp_att_threshold') || '75', 10);
      return Number.isFinite(n) && n >= 50 && n <= 99 ? n : 75;
    })(),
    appLockEnabled: (() => {
      try {
        if (typeof root !== 'undefined' && root.SKITAndroid && typeof root.SKITAndroid.isAppLockEnabled === 'function') {
          return !!root.SKITAndroid.isAppLockEnabled();
        }
      } catch (_) {}
      return localStorage.getItem('skit_erp_app_lock') === '1';
    })(),
    usingOfflineCache: null,
    updateRepo: localStorage.getItem('skit_erp_update_repo') || (ERP.APP_UPDATE && ERP.APP_UPDATE.defaultRepo) || '',
    updateState: {
      checking: false,
      available: false,
      status: 'idle',
      progress: 0,
      statusText: '',
      remote: null,
      notifiedVersion: null
    },
    deletedNotices: (() => {
      try {
        const saved = JSON.parse(localStorage.getItem('skit_erp_deleted_notices') || '[]');
        return Array.isArray(saved) ? saved : [];
      } catch (_) {
        return [];
      }
    })(),
    alertsEnabled: localStorage.getItem('skit_erp_alerts') !== '0',
    alertLeadMins: (() => {
      try {
        const saved = JSON.parse(localStorage.getItem('skit_erp_alert_mins') || 'null');
        if (Array.isArray(saved)) {
          const valid = [10, 5, 4, 2, 1].filter((m) => saved.includes(m));
          return valid;
        }
      } catch (_) {}
      return [4];
    })(),
    heroTiles: (() => {
      try {
        const saved = JSON.parse(localStorage.getItem('skit_erp_hero_tiles') || 'null');
        if (Array.isArray(saved) && saved.length === 4) return saved;
      } catch (_) {}
      return (ERP.DEFAULT_HERO_TILES || ['routine', 'marks', 'event-qr', '__all_apps__']).slice();
    })(),
    shell: { notifCount: 0, msgCount: 0, topNotices: [] },
    data: {},
    loading: {},
    ui: {
      menuFilter: '',
      editTileSlot: 0,
      wifiUnlocked: false,
      wifiShareWithId: true,
      wifiShowDraft: false,
      spaceActive: false,
      spaceScore: 0
    },
    rpgSave: (() => {
      try {
        const r = JSON.parse(localStorage.getItem('skit_erp_rpg_save') || 'null');
        return r && typeof r.stage === 'number' ? r : { stage: 1, xp: 0, gold: 50, wins: 0 };
      } catch (_) { return { stage: 1, xp: 0, gold: 50, wins: 0 }; }
    })(),
    spaceHi: (() => {
      const n = parseInt(localStorage.getItem('skit_erp_space_hi') || '0', 10);
      return Number.isFinite(n) && n >= 0 ? n : 0;
    })(),
    savedWifi: (() => {
      try {
        const s = JSON.parse(localStorage.getItem('skit_erp_wifi_saved') || 'null');
        return s && s.password ? s : null;
      } catch (_) { return null; }
    })()
  };

  const darkMq = (typeof window !== 'undefined' && typeof window.matchMedia === 'function')
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : null;

  function isSystemDark() {
    if (typeof root !== 'undefined' && root.SKITAndroid && typeof root.SKITAndroid.isSystemDark === 'function') {
      try {
        return !!root.SKITAndroid.isSystemDark();
      } catch (_) {}
    }
    return !!(darkMq && darkMq.matches);
  }

  function getResolvedTheme() {
    if (State.themeMode === 'auto') return isSystemDark() ? 'dark' : 'light';
    return State.themeMode === 'dark' ? 'dark' : 'light';
  }

  let lastAnimRoute = null;
  let lastAnimTab = null;
  let routeAnimUntil = 0;
  let lastAnimModal = null;
  let modalAnimUntil = 0;

  function resolveActiveWallpaperCss(palette) {
    const palMeta = (ERP.THEMES || []).find((p) => p.id === palette);
    if (!palMeta || !palMeta.supportsWallpaper) return '';
    const wpId = State.wallpaperId || State.animeStyle || 'rpg';
    if ((wpId === 'own' || wpId === 'custom') && State.customWallpaper) {
      return `url("${State.customWallpaper}")`;
    }
    const styles = ERP.ANIME_STYLES || ERP.WALLPAPERS || [];
    const found = styles.find((w) => w.id === State.animeStyle) || styles[0];
    return found ? found.css : '';
  }

  const OFFLINE_SNAP_KEY = 'skit_erp_offline_snapshot';

  function triggerHaptic(kind = 'tap') {
    if (!State.hapticsEnabled) return;
    if (typeof root !== 'undefined' && root.SKITAndroid && typeof root.SKITAndroid.triggerHaptic === 'function') {
      try {
        root.SKITAndroid.triggerHaptic(kind === 'heavy' ? 0 : (kind === 'tick' ? 4 : 3));
        return;
      } catch (_) {}
    }
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try { navigator.vibrate(kind === 'heavy' ? 18 : 9); } catch (_) {}
    }
  }
  ERP.haptic = triggerHaptic;

  function saveOfflineSnapshot() {
    if (!State.isLive) return;
    try {
      const payload = {
        savedAt: Date.now(),
        dashboard: State.data.dashboard || null,
        routine: Array.isArray(State.data.routine) ? State.data.routine : null
      };
      localStorage.setItem(OFFLINE_SNAP_KEY, JSON.stringify(payload));
    } catch (_) {}
  }

  function hydrateOfflineSnapshot() {
    if (!State.isLive) return;
    try {
      const raw = JSON.parse(localStorage.getItem(OFFLINE_SNAP_KEY) || 'null');
      if (!raw || typeof raw !== 'object') return;
      const flags = { dashboard: false, routine: false, savedAt: raw.savedAt || 0 };
      if (!State.data.dashboard && raw.dashboard) {
        State.data.dashboard = raw.dashboard;
        flags.dashboard = true;
      }
      if ((!State.data.routine || !State.data.routine.length) && Array.isArray(raw.routine) && raw.routine.length) {
        State.data.routine = raw.routine;
        flags.routine = true;
      }
      if (flags.dashboard || flags.routine) State.usingOfflineCache = flags;
    } catch (_) {}
  }

  function computeAttendanceDropReport() {
    const threshold = Number(State.attAlertThreshold) || 75;
    const banner = (State.data.attendance && State.data.attendance.banner)
      || (State.data.attendanceAll && State.data.attendanceAll.banner)
      || '';
    const aggMatch = banner.match(/Aggregate\s*:\s*([\d.]+)%?/i);
    const subs = getErpAttendanceSubjects();
    let aggPct = aggMatch ? parseFloat(aggMatch[1]) : null;
    if (aggPct == null && subs.length && ERP.AttendanceCalc) {
      const totP = subs.reduce((s, x) => s + (x.present || 0) + (x.makeup || 0), 0);
      const totH = subs.reduce((s, x) => s + (x.total || 0), 0);
      if (totH > 0) aggPct = (totP / totH) * 100;
    }
    const lowSubjects = [];
    let calcSummaryPct = null;
    if (subs.length && ERP.AttendanceCalc && typeof ERP.AttendanceCalc.calculate === 'function') {
      const calc = ERP.AttendanceCalc.calculate({ subjects: subs, targetPct: threshold });
      if (calc && calc.summary && calc.summary.total > 0) calcSummaryPct = calc.summary.percentage;
      for (const s of ((calc && calc.subjects) || [])) {
        if (s.newTotal > 0 && s.percentage < threshold) {
          lowSubjects.push({
            name: s.name || s.code || 'Subject',
            code: s.code || '',
            pct: s.percentage,
            needClasses: s.action && s.action.actionType === 'TO_TAKE' ? (s.action.hours || 0) : 0
          });
        }
      }
      lowSubjects.sort((a, b) => (a.pct - b.pct) || (b.needClasses - a.needClasses));
    }
    if (aggPct == null && calcSummaryPct != null) aggPct = calcSummaryPct;
    const isOverallLow = aggPct != null && aggPct < threshold;
    const isAlert = !!State.attAlertsEnabled && (isOverallLow || lowSubjects.length > 0);
    if (!isAlert) {
      return { threshold, aggPct, isOverallLow: false, lowSubjects: [], isAlert: false, title: '', headline: '', signature: '' };
    }
    const fmt = (n) => String(Number(Number(n).toFixed(2)));
    const focusList = lowSubjects.slice(0, 3).map((x) => `${x.name} (${fmt(x.pct)}%${x.needClasses > 0 ? ` · take ${x.needClasses}` : ''})`).join(', ');
    const headline = [
      isOverallLow ? `Overall attendance is ${fmt(aggPct)}% (below ${threshold}%). Take classes soon.` : `Attendance dropped below ${threshold}% in ${lowSubjects.length} subject${lowSubjects.length > 1 ? 's' : ''}.`,
      focusList ? `Focus more on: ${focusList}` : ''
    ].filter(Boolean).join(' ');
    const title = isOverallLow
      ? `Attendance Drop Alert (${fmt(aggPct)}%)`
      : `Low Attendance in ${lowSubjects.length} Subject${lowSubjects.length > 1 ? 's' : ''}`;
    const signature = `${threshold}|${aggPct != null ? fmt(aggPct) : 'na'}|${lowSubjects.map((x) => `${x.name}:${fmt(x.pct)}`).join(',')}`;
    return { threshold, aggPct, isOverallLow, lowSubjects, isAlert: true, title, headline, signature };
  }

  function checkAndNotifyAttendanceDrop() {
    const rep = computeAttendanceDropReport();
    if (!rep.isAlert) return rep;
    const todayKey = new Date().toISOString().slice(0, 10);
    const dedupeVal = `${todayKey}::${rep.signature}`;
    if (localStorage.getItem('skit_erp_att_notif_sig') !== dedupeVal) {
      localStorage.setItem('skit_erp_att_notif_sig', dedupeVal);
      if (typeof root !== 'undefined' && root.SKITAndroid && typeof root.SKITAndroid.showClassAlert === 'function') {
        try { root.SKITAndroid.showClassAlert(rep.title, rep.headline, 9910); } catch (_) {}
      }
      toast(`${rep.title} — ${rep.headline}`);
    }
    return rep;
  }

  function syncAndroidWidgets() {
    if (typeof root === 'undefined' || !root.SKITAndroid || typeof root.SKITAndroid.updateWidgetData !== 'function') return;
    try {
      const todayName = ERP.UI.todayWeekdayName();
      const routine = State.data.routine || [];
      const row = routine.find((r) => r.day && r.day.toUpperCase() === todayName);
      const slots = (row && row.slots) || [];
      const nowD = new Date();
      const nowMin = nowD.getHours() * 60 + nowD.getMinutes();
      const timeNow = `${String(nowD.getHours()).padStart(2, '0')}:${String(nowD.getMinutes()).padStart(2, '0')}`;

      const ttBars = routine.slice(0, 6).map((r) => {
        const hrs = (r.slots || []).reduce((s, sl) => s + (parseFloat(sl.duration) || 1), 0);
        return { d: String(r.day || '').slice(0, 3).toUpperCase(), h: Number(hrs.toFixed(1)), act: String(r.day || '').toUpperCase() === todayName };
      });
      const weeklyHrs = ttBars.reduce((s, b) => s + (b.h || 0), 0);
      const ttTitle = `${todayName.charAt(0) + todayName.slice(1).toLowerCase()} · ${slots.length} classes`;
      const ttSub = `${weeklyHrs}h/wk · Synced ${timeNow}`;
      const ttBody = slots.length
        ? slots.slice(0, 5).map((s) => `${s.time} · ${s.subject}${s.room ? ` (${s.room})` : ''}`).join('\n')
        : 'No classes scheduled today';

      let doneCount = 0;
      let lectHrs = 0;
      let labHrs = 0;
      let pickedNext = null;
      const ncDots = [];
      const ttSlots = slots.slice(0, 5).map((sl) => {
        const st = ERP.Schedule.evaluateSlot(sl, todayName, null);
        const dur = parseFloat(sl.duration) || 1;
        if (/lab|practical/i.test(`${sl.subject || ''} ${sl.room || ''}`) || dur > 1.2) labHrs += dur;
        else lectHrs += dur;
        if (st.state === 'ended') doneCount += 1;
        const stKey = st.state === 'red' ? 'live' : (st.state === 'yellow' || st.state === 'green' ? 'next' : (st.state === 'ended' ? 'ended' : 'later'));
        ncDots.push(stKey);
        if (!pickedNext && (st.state === 'red' || st.state === 'yellow' || st.state === 'green' || st.state === 'later')) {
          pickedNext = { sl, st };
        }
        return { t: sl.time || '', s: sl.subject || 'Class', r: sl.room || '', st: stKey };
      });
      if (slots.length > 5) {
        for (const sl of slots.slice(5)) {
          const st = ERP.Schedule.evaluateSlot(sl, todayName, null);
          if (st.state === 'ended') doneCount += 1;
          ncDots.push(st.state === 'red' ? 'live' : (st.state === 'yellow' || st.state === 'green' ? 'next' : (st.state === 'ended' ? 'ended' : 'later')));
        }
      }

      let ncBadge = 'NEXT CLASSROOM';
      let ncSubject = slots.length ? 'All classes completed' : 'No classes today';
      let ncRoom = slots.length ? 'Done for the day' : 'Enjoy your break';
      let ncTime = `Updated ${timeNow}`;
      let ncRingPct = slots.length ? Math.round((doneCount / slots.length) * 100) : 0;
      let ncRingLabel = slots.length ? `${doneCount}/${slots.length}` : '0/0';
      if (pickedNext) {
        const { sl, st } = pickedNext;
        ncBadge = st.state === 'red' ? 'LIVE CLASSROOM' : (st.badge ? st.badge.toUpperCase() : 'NEXT CLASSROOM');
        ncSubject = sl.subject || 'Class';
        ncRoom = `Venue: ${sl.room || 'TBA'}`;
        ncTime = `${sl.time || ''}${sl.faculty ? ` · ${sl.faculty}` : ''}`;
        if (st.state === 'red' && ERP.Schedule && typeof ERP.Schedule.parseTimeRange === 'function') {
          const rng = ERP.Schedule.parseTimeRange(sl.time);
          if (rng && rng.endMin > rng.startMin) {
            const elapsed = Math.max(0, Math.min(rng.endMin - rng.startMin, nowMin - rng.startMin));
            const rem = Math.max(0, rng.endMin - nowMin);
            ncRingPct = Math.round((elapsed / (rng.endMin - rng.startMin)) * 100);
            ncRingLabel = `${rem}m`;
          }
        }
      }

      const rep = computeAttendanceDropReport();
      const banner = (State.data.attendance && State.data.attendance.banner) || '';
      const aggMatch = banner.match(/Aggregate\s*:\s*([\d.]+)%?/i);
      const aggNum = aggMatch ? parseFloat(aggMatch[1]) : rep.aggPct;
      const attPct = aggNum != null ? `${ERP.UI.fmtPct2(aggNum)}%` : '--%';
      const subs = getErpAttendanceSubjects();
      const totP = subs.reduce((s, x) => s + (x.present || 0) + (x.makeup || 0), 0);
      const totH = subs.reduce((s, x) => s + (x.total || 0), 0);
      const attCounts = totH > 0 ? `${totP}/${totH}` : '';
      const attSubjects = subs
        .filter((x) => (x.total || 0) > 0)
        .map((x) => ({
          n: String(x.name || x.code || 'Subject').replace(/^(?:[A-Z]{2,5}\d{2,4}[.\d]*\s*[-:]?\s*)/i, ''),
          p: Number((((x.present || 0) + (x.makeup || 0)) / x.total * 100).toFixed(1))
        }))
        .sort((a, b) => a.p - b.p)
        .slice(0, 4);
      const attStatus = rep.isAlert
        ? `Below ${rep.threshold}%`
        : (aggNum != null ? `Safe · Goal ${rep.threshold}%` : 'Live Attendance');
      const attSub = rep.lowSubjects.length
        ? `Focus: ${rep.lowSubjects.slice(0, 2).map((x) => `${x.name} (${ERP.UI.fmtPct2(x.pct)}%)`).join(', ')}`
        : (aggNum != null ? `Synced ${timeNow} · ${attCounts || 'On track'}` : 'Open app to sync attendance');

      root.SKITAndroid.updateWidgetData(JSON.stringify({
        ttTitle, ttSub, ttBody,
        ttSlots, ttBars,
        ttDone: doneCount, ttTotal: slots.length,
        ttLect: Number(lectHrs.toFixed(1)), ttLab: Number(labHrs.toFixed(1)),
        ncBadge, ncSubject, ncRoom, ncTime,
        ncDone: doneCount, ncTotal: slots.length,
        ncRingPct, ncRingLabel, ncDots,
        attPct, attStatus, attSub,
        attPctNum: aggNum != null ? Number(aggNum.toFixed(2)) : -1,
        attThreshold: rep.threshold || 75,
        attAlert: !!rep.isAlert,
        attCounts,
        attSubjects
      }));
    } catch (_) {}
  }

  function applyTheme() {
    const resolved = getResolvedTheme();
    const palette = ['classic', 'apple', 'anime'].includes(State.themePalette) ? State.themePalette : 'classic';
    const animeStyle = ['rpg', 'space', 'manga'].includes(State.animeStyle) ? State.animeStyle : 'rpg';
    State.themePalette = palette;
    State.animeStyle = animeStyle;
    ERP.iconPack = (palette === 'anime' && !State.minimalMode) ? animeStyle : 'default';

    const rootEl = document.getElementById('skit-erp-plus-root') || document.documentElement;
    rootEl.setAttribute('data-theme', resolved);
    rootEl.setAttribute('data-palette', palette);
    if (palette === 'anime') rootEl.setAttribute('data-anime-style', animeStyle);
    else if (typeof rootEl.removeAttribute === 'function') rootEl.removeAttribute('data-anime-style');
    rootEl.classList.toggle('is-lighter', !!State.lighterMode);
    rootEl.classList.toggle('is-minimal', !!State.minimalMode);

    const wpKey = palette === 'anime'
      ? (((State.wallpaperId === 'own' || State.wallpaperId === 'custom') && State.customWallpaper)
          ? `own:${State.customWallpaper.length}`
          : animeStyle)
      : '';
    if (rootEl.style && typeof rootEl.style.setProperty === 'function' && rootEl.getAttribute('data-wp-key') !== wpKey) {
      rootEl.setAttribute('data-wp-key', wpKey);
      const wpCss = resolveActiveWallpaperCss(palette);
      if (wpCss) rootEl.style.setProperty('--erp-wallpaper', wpCss);
      else rootEl.style.removeProperty('--erp-wallpaper');
    }

    document.documentElement.setAttribute('data-theme', resolved);
    document.documentElement.setAttribute('data-palette', palette);
    if (palette === 'anime') document.documentElement.setAttribute('data-anime-style', animeStyle);
    else if (typeof document.documentElement.removeAttribute === 'function') document.documentElement.removeAttribute('data-anime-style');
    document.documentElement.classList.toggle('is-lighter', !!State.lighterMode);
    document.documentElement.classList.toggle('is-minimal', !!State.minimalMode);

    localStorage.setItem('skit_erp_theme_mode', State.themeMode);
    localStorage.setItem('skit_erp_theme', resolved);
    localStorage.setItem('skit_erp_theme_palette', palette);
    localStorage.setItem('skit_erp_anime_style', animeStyle);
    localStorage.setItem('skit_erp_wallpaper', State.wallpaperId || '');
    localStorage.setItem('skit_erp_lighter', State.lighterMode ? '1' : '0');
    localStorage.setItem('skit_erp_minimal', State.minimalMode ? '1' : '0');

    let statusHex = resolved === 'dark' ? '#000000' : '#040d2e';
    let navHex = resolved === 'dark' ? '#000000' : '#ffffff';
    let lightStatus = false;
    let lightNav = resolved !== 'dark';

    if (palette === 'apple') {
      statusHex = resolved === 'dark' ? '#000000' : '#f2f2f7';
      navHex = resolved === 'dark' ? '#000000' : '#f2f2f7';
      lightStatus = resolved !== 'dark';
      lightNav = resolved !== 'dark';
    } else if (palette === 'anime') {
      const st = (ERP.ANIME_STYLES || []).find((s) => s.id === animeStyle);
      const navLight = { rpg: '#eef4ff', space: '#eef6ff', manga: '#f7f3e8' };
      const navDark = { rpg: '#05060e', space: '#030712', manga: '#0e0e11' };
      statusHex = animeStyle === 'manga' ? (resolved === 'dark' ? '#0e0e11' : '#111111') : ((st && st.statusBar) || '#05060e');
      navHex = resolved === 'dark' ? (navDark[animeStyle] || '#05060e') : (navLight[animeStyle] || '#f7f3e8');
      lightStatus = false;
      lightNav = resolved !== 'dark';
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', statusHex);
    if (root.SKITAndroid) {
      if (typeof root.SKITAndroid.setBarColors === 'function') {
        try { root.SKITAndroid.setBarColors(statusHex, navHex, lightStatus, lightNav); } catch (_) {}
      } else if (typeof root.SKITAndroid.setSystemBars === 'function') {
        try { root.SKITAndroid.setSystemBars(resolved === 'dark'); } catch (_) {}
      }
      if ((googleWorkspaceBooted || State.route === 'gmail' || State.route === 'classroom') && typeof root.SKITAndroid.updateGoogleTheme === 'function') {
        try { root.SKITAndroid.updateGoogleTheme(resolved === 'dark', buildGoogleWorkspaceThemeCss()); } catch (_) {}
      }
    }
  }

  let googleWorkspaceBooted = false;

  function buildGoogleWorkspaceThemeCss(service = State.route) {
    const resolved = getResolvedTheme();
    const isDark = resolved === 'dark';
    const pal = State.themePalette || 'classic';
    const animeAccents = { rpg: '#38bdf8', space: '#22d3ee', manga: '#111111' };
    let bg = isDark ? '#000000' : '#f4f7fc';
    let cardBg = isDark ? '#0e1017' : '#ffffff';
    let border = isDark ? '#27272a' : '#e2e8f0';
    let accent = isDark ? '#3b82f6' : '#0066ff';

    if (pal === 'apple') {
      bg = isDark ? '#000000' : '#f2f2f7';
      cardBg = isDark ? '#1c1c1e' : '#ffffff';
      border = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(60,60,67,0.14)';
      accent = isDark ? '#0a84ff' : '#007aff';
    } else if (pal === 'anime') {
      const sub = ['rpg', 'space', 'manga'].includes(State.animeStyle) ? State.animeStyle : 'rpg';
      const subCfg = {
        rpg: { accent: '#0284c7', dAccent: '#38bdf8', lBg: '#eef4ff', dBg: '#05060e', dCard: '#0c1020', lBor: '#bfdbfe', dBor: 'rgba(56,189,248,0.36)' },
        space: { accent: '#0284c7', dAccent: '#22d3ee', lBg: '#edf6ff', dBg: '#030712', dCard: '#081226', lBor: '#bae6fd', dBor: 'rgba(34,211,238,0.36)' },
        manga: { accent: '#111111', dAccent: '#f5f0e4', lBg: '#f7f3e8', dBg: '#0e0e11', dCard: '#17171b', lBor: '#111111', dBor: '#e5e0d4' }
      }[sub];
      accent = isDark ? subCfg.dAccent : subCfg.accent;
      bg = isDark ? subCfg.dBg : subCfg.lBg;
      cardBg = isDark ? subCfg.dCard : '#ffffff';
      border = isDark ? subCfg.dBor : subCfg.lBor;
    }

    const universalDarkSkin = isDark ? `
      html {
        background-color: ${bg} !important;
        filter: invert(0.92) hue-rotate(180deg) contrast(1.03) saturate(1.06) !important;
        min-height: 100%;
      }
      body {
        border-top: 1.5px solid ${accent} !important;
      }
      img, picture, video, canvas, iframe, [role="img"], [style*="background-image"] {
        filter: invert(1) hue-rotate(180deg) !important;
      }
    ` : '';

    const gmailSkin = service === 'gmail' ? `
      a[href*="#compose"], button[aria-label*="Compose"] {
        background: ${accent} !important;
        color: #ffffff !important;
        border-radius: 16px !important;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.22) !important;
      }
    ` : '';

    return `
      :root {
        color-scheme: light !important;
        accent-color: ${accent} !important;
        --gm3-sys-color-primary: ${accent};
        --mdc-theme-primary: ${accent};
      }
      html, body {
        background-color: ${bg};
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      }
      a[href*="play.google.com/store/apps"],
      a[href*="intent://"],
      [aria-label*="Get the Gmail app"],
      [aria-label*="Get the Classroom app"],
      [aria-label*="Gmail is better"],
      [data-promo-id],
      .smartbanner,
      #smartbanner {
        display: none !important;
      }
      ${universalDarkSkin}
      ${gmailSkin}
      ::-webkit-scrollbar { width: 0; height: 0; display: none; }
    `;
  }

  function syncNativeGoogleView() {
    if (!root.SKITAndroid || typeof root.SKITAndroid.showGoogleView !== 'function') return;
    const isGoogleRoute = State.route === 'gmail' || State.route === 'classroom';
    const devOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
    const hiddenByOverlay = !!State.modal || !!document.getElementById('erp-nyan-overlay') || devOffline;
    if (!isGoogleRoute || hiddenByOverlay || !State.isLive) {
      if (typeof root.SKITAndroid.hideGoogleView === 'function') {
        try { root.SKITAndroid.hideGoogleView(); } catch (_) {}
      }
      return;
    }
    const stageEl = document.querySelector('#skit-erp-plus-root [data-google-stage]');
    if (!stageEl || typeof stageEl.getBoundingClientRect !== 'function') return;
    const rect = stageEl.getBoundingClientRect();
    const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) ? window.devicePixelRatio : 1;
    const vh = (typeof window !== 'undefined' && window.innerHeight) ? window.innerHeight : (rect.bottom || 800);
    const topPx = Math.max(0, Math.round(rect.top * dpr));
    const bottomPx = Math.max(0, Math.round((vh - rect.bottom) * dpr));
    const url = stageEl.getAttribute('data-google-url') || (State.route === 'classroom' ? 'https://classroom.google.com/' : 'https://mail.google.com/mail/mu/');
    const isDark = getResolvedTheme() === 'dark';
    googleWorkspaceBooted = true;
    try {
      root.SKITAndroid.showGoogleView(State.route, url, topPx, bottomPx, isDark, buildGoogleWorkspaceThemeCss(State.route));
    } catch (_) {}
  }

  function getActiveNotifications() {
    const raw = (State.data.notices && State.data.notices.length)
      ? State.data.notices
      : ((State.data.dashboard && State.data.dashboard.recentNotices) || []);
    const deleted = new Set(State.deletedNotices || []);
    return raw.filter((n) => !deleted.has(ERP.UI.noticeKey(n)));
  }

  function getActiveCallouts() {
    const raw = (State.data.dashboard && State.data.dashboard.callouts) || [];
    const deleted = new Set(State.deletedNotices || []);
    return raw.filter((c) => {
      const k = ERP.UI.calloutKey ? ERP.UI.calloutKey(c) : '';
      return k && !deleted.has(k);
    });
  }

  function parseRepoSpec(spec) {
    const s = String(spec || '').trim().replace(/\.git$/i, '').replace(/\/+$/, '');
    if (!s) return null;
    const ghMatch = s.match(/github\.com\/([^/\s]+)\/([^/\s]+)/i);
    if (ghMatch) return `${ghMatch[1]}/${ghMatch[2]}`;
    const shortMatch = s.match(/^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/);
    return shortMatch ? `${shortMatch[1]}/${shortMatch[2]}` : null;
  }

  async function checkForAppUpdate(manual = false) {
    const repoSlug = parseRepoSpec((ERP.APP_UPDATE && ERP.APP_UPDATE.defaultRepo) || State.updateRepo);
    if (!repoSlug) {
      if (manual) toast('Update service unavailable right now.');
      State.updateState = { ...State.updateState, checking: false, statusText: 'Unable to check for updates.' };
      if (manual) render();
      return null;
    }
    const branch = (ERP.APP_UPDATE && ERP.APP_UPDATE.branch) || 'main';
    const curCode = Number((ERP.APP_UPDATE && ERP.APP_UPDATE.versionCode) || 1);
    const curName = String((ERP.APP_UPDATE && ERP.APP_UPDATE.versionName) || '1.0.0');
    State.updateState = { ...State.updateState, checking: true, statusText: 'Checking for updates...' };
    if (manual) render();
    try {
      const url = `https://raw.githubusercontent.com/${repoSlug}/${branch}/version.json?t=${Date.now()}`;
      const res = await fetch(url, { cache: 'no-store' });
      if (!res || !res.ok) throw new Error(`HTTP ${(res && res.status) || 'error'}`);
      const data = await res.json();
      const remoteCode = Number(data.versionCode || 0);
      const remoteName = String(data.versionName || '');
      const isNewer = (remoteCode > curCode) || (remoteCode === curCode && remoteName && remoteName !== curName);
      const apkUrl = data.apkUrl || `https://raw.githubusercontent.com/${repoSlug}/${branch}/SKIT-ERP-Plus.apk`;
      const remObj = {
        versionCode: remoteCode,
        versionName: remoteName || `Build ${remoteCode}`,
        apkUrl,
        notes: data.notes || data.releaseNotes || 'A new version is available. Please update.',
        publishedAt: data.publishedAt || ''
      };
      if (isNewer) {
        State.updateState = {
          ...State.updateState,
          checking: false,
          available: true,
          status: 'available',
          statusText: `Update v${remObj.versionName} available — tap Update Now`,
          remote: remObj
        };
        if (State.updateState.notifiedVersion !== remObj.versionName) {
          State.updateState.notifiedVersion = remObj.versionName;
          toast(`Update v${remObj.versionName} available — please update!`);
          if (ERP.Schedule && typeof ERP.Schedule.fireSystemNotification === 'function') {
            ERP.Schedule.fireSystemNotification(
              `SKIT ERP++ Update v${remObj.versionName}`,
              remObj.notes,
              `app-update-${remObj.versionName}`
            );
          }
        }
      } else {
        State.updateState = {
          ...State.updateState,
          checking: false,
          available: false,
          status: 'up_to_date',
          statusText: `You are on the latest version (v${curName})`,
          remote: remObj
        };
        if (manual) toast(`Up to date (v${curName})`);
      }
      render();
      return State.updateState;
    } catch (err) {
      State.updateState = {
        ...State.updateState,
        checking: false,
        status: 'error',
        statusText: `Update check failed (${err && err.message ? err.message : 'offline'})`
      };
      if (manual) toast(State.updateState.statusText);
      render();
      return null;
    }
  }

  function startAppUpdateInstall() {
    const u = State.updateState;
    if (!u || !u.remote || !u.remote.apkUrl) {
      toast('No update package URL found.');
      return;
    }
    if (root.SKITAndroid && typeof root.SKITAndroid.downloadAndInstallUpdate === 'function') {
      if (u.status === 'permission' && typeof root.SKITAndroid.installPendingUpdate === 'function') {
        root.SKITAndroid.installPendingUpdate();
        return;
      }
      State.updateState = { ...u, status: 'downloading', progress: 2, statusText: 'Downloading update...' };
      render();
      try {
        root.SKITAndroid.downloadAndInstallUpdate(u.remote.apkUrl, u.remote.versionName || '');
      } catch (err) {
        toast('Could not start in-app updater');
      }
    } else {
      window.open(u.remote.apkUrl, '_blank', 'noopener');
    }
  }

  let lastKeepAliveAt = 0;
  let keepAliveInFlight = false;
  async function keepSessionAlive(force = false) {
    if (!State.isLive || ERP.Parser.isLoginOrBypassPath()) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    const now = Date.now();
    if (keepAliveInFlight || (!force && now - lastKeepAliveAt < 45000)) return;
    keepAliveInFlight = true;
    lastKeepAliveAt = now;
    try {
      const res = await fetch(`https://erp.skit.ac.in/dashboard/index?_ka=${now}`, {
        credentials: 'include',
        cache: 'no-store'
      });
      if (res && res.ok) {
        setOnlineState(true);
        if (!res.url || !res.url.includes('/signin/index')) {
          if (ERP.Parser && typeof ERP.Parser.notifySessionAlive === 'function') {
            ERP.Parser.notifySessionAlive(true);
          }
        }
      }
    } catch (_) {
    } finally {
      keepAliveInFlight = false;
    }
  }

  root.__SKIT_UPDATE_STATE__ = function (status, progress, msg) {
    State.updateState = {
      ...State.updateState,
      status: status || 'idle',
      progress: Number(progress) || 0,
      statusText: msg || ''
    };
    if (status === 'error' && msg) toast(msg);
    render();
  };

  root.__SKIT_ON_GOOGLE_STATE__ = function (canGoBack) {
    const next = !!canGoBack;
    if (State.ui.googleCanGoBack !== next) {
      State.ui.googleCanGoBack = next;
      const btn = document.querySelector('.erp-gwrap-bar [data-google-nav="back"]');
      if (btn) {
        btn.disabled = !next;
        btn.classList.toggle('is-dim', !next);
      }
    }
  };

  let netCheckInFlight = null;
  function updateNetworkPillDom(loadingOverride) {
    const pill = document.querySelector('#skit-erp-plus-root .erp-mode-pill');
    if (!pill) return false;
    const isSync = typeof loadingOverride === 'boolean' ? loadingOverride : !!State.loading[State.route];
    pill.className = `erp-mode-pill ${State.isOnline ? 'is-live' : 'is-offline'}`;
    const spans = pill.querySelectorAll('span');
    if (spans && spans.length >= 2) {
      spans[spans.length - 1].textContent = !State.isOnline ? 'Offline' : (isSync ? 'Syncing' : 'Online');
    }
    return true;
  }
  function setOnlineState(online) {
    const next = !!online;
    if (State.isOnline !== next) {
      State.isOnline = next;
      if (State.route === 'gmail' || State.route === 'classroom') {
        render();
      } else if (!updateNetworkPillDom()) {
        render();
      }
    }
  }
  ERP.setOnline = setOnlineState;

  async function checkConnectivity(showToast = false) {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setOnlineState(false);
      if (showToast) toast('Offline — No internet connection');
      return false;
    }
    if (!State.isLive) {
      const online = typeof navigator !== 'undefined' ? navigator.onLine !== false : true;
      setOnlineState(online);
      if (showToast) toast(online ? 'Online' : 'Offline — No internet connection');
      return online;
    }
    if (netCheckInFlight) return netCheckInFlight;
    netCheckInFlight = (async () => {
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => { try { ctrl.abort(); } catch (_) {} }, 7500) : null;
      try {
        await fetch(`https://erp.skit.ac.in/dashboard/index?_net=${Date.now()}`, {
          method: 'HEAD',
          cache: 'no-store',
          credentials: 'include',
          signal: ctrl ? ctrl.signal : undefined
        });
        setOnlineState(true);
        if (showToast) toast('Online — Connected');
        return true;
      } catch (_) {
        const navOn = typeof navigator === 'undefined' || navigator.onLine !== false;
        if (!navOn || showToast) setOnlineState(false);
        if (showToast) toast('Offline — No internet connection');
        return navOn ? State.isOnline : false;
      } finally {
        if (timer) clearTimeout(timer);
        netCheckInFlight = null;
      }
    })();
    return netCheckInFlight;
  }

  function getErpAttendanceSubjects() {
    const primary = (State.ui.attTab === 'individual' ? State.data.attendanceAll : State.data.attendance) || {};
    const secondary = (State.ui.attTab === 'individual' ? State.data.attendance : State.data.attendanceAll) || {};
    let subs = ERP.AttendanceCalc.extractFromErpTable(primary.table);
    if (!subs.length && secondary.table) {
      subs = ERP.AttendanceCalc.extractFromErpTable(secondary.table);
    }
    return subs;
  }

  function recomputeAttendanceCalc() {
    return ERP.AttendanceCalc.calculate({
      subjects: getErpAttendanceSubjects(),
      targetPct: State.ui.attTarget || 75,
      isSummaryCentric: State.ui.attCalcMode === 'summary',
      summarySim: State.ui.attSummarySim || {},
      subjectSims: State.ui.attSubjectSims || {}
    });
  }

  let attRefreshInFlight = false;
  async function refreshAttendanceSilently() {
    if (!State.isLive || attRefreshInFlight || State.loading.attendance || State.loading['attendance-all']) return;
    const isIndiv = (State.route === 'attendance-all') || (State.route === 'attendance' && State.ui.attTab === 'individual');
    const erpPath = isIndiv ? '/reports/student_attendance_all' : '/reports/student_aggregate';
    attRefreshInFlight = true;
    try {
      const { doc } = await ERP.Parser.fetchPage(erpPath);
      const next = ERP.Parser.parseAttendance(doc);
      const prev = isIndiv ? State.data.attendanceAll : State.data.attendance;
      const changed = JSON.stringify(prev || null) !== JSON.stringify(next || null);
      if (isIndiv) State.data.attendanceAll = next;
      else State.data.attendance = next;
      if (changed) {
        if (State.ui.attCalcOpen) State.ui.attCalcResult = recomputeAttendanceCalc();
        checkAndNotifyAttendanceDrop();
        syncAndroidWidgets();
        if (State.route === 'attendance' || State.route === 'attendance-all' || State.route === 'dashboard') {
          render();
        }
      }
    } catch (_) {
    } finally {
      attRefreshInFlight = false;
    }
  }

  function toast(msg) {
    let wrap = document.querySelector('.erp-toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'erp-toast-wrap';
      document.body.appendChild(wrap);
    }
    const el = document.createElement('div');
    el.className = 'erp-toast';
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  function routeMeta(id) {
    return ERP.ROUTES.find((r) => r.id === id) || ERP.ROUTES[0];
  }

  function loadDirectoryCompanions(routeId) {
    if (!State.isLive || !State.isOnline) return;
    if (routeId === 'teacher') {
      if (!State.data.routine && !State.loading.routine) loadRouteData('routine', true);
      if (!State.data.staff && !State.loading.staff) loadRouteData('staff', true, true);
    } else if (routeId === 'staff') {
      if (!State.data.teacher && !State.loading.teacher) loadRouteData('teacher', true, true);
    }
  }

  async function loadRouteData(routeId, force = false, skipCompanions = false) {
    if (!State.isLive) return;
    if (routeId === 'gmail' || routeId === 'classroom') return;
    if (State.loading[routeId]) return;

    const alreadyLoaded = {
      dashboard: () => !!State.data.dashboard,
      routine: () => !!State.data.routine,
      subject: () => !!State.data.subjects,
      marks: () => !!State.data.marks,
      notice: () => !!State.data.notices,
      holiday: () => !!State.data.holidays,
      conversation: () => !!State.data.conversations,
      fees: () => !!State.data.feeStatement,
      transactions: () => !!State.data.transactions,
      'caution-money': () => State.data.cautionMoney !== undefined,
      attendance: () => !!State.data.attendance,
      'attendance-all': () => !!State.data.attendanceAll,
      profile: () => !!State.data.profile,
      docs: () => !!State.data.docs,
      laundry: () => !!State.data.laundry,
      teacher: () => !!State.data.teacher,
      staff: () => !!State.data.staff,
      'open-elective': () => !!State.data['open-elective'],
      'event-qr': () => !!State.data['event-qr'],
      'event-access': () => !!State.data['event-access'],
      enrollment: () => !!State.data.enrollment,
      marksheets: () => !!State.data.marksheets,
      gyandaan: () => !!State.data.gyandaan
    };

    if (!force && alreadyLoaded[routeId] && alreadyLoaded[routeId]()) {
      if (!skipCompanions) loadDirectoryCompanions(routeId);
      return;
    }

    const meta = routeMeta(routeId);
    if (!meta || !meta.erpPath || meta.erpPath.startsWith('#')) return;

    State.loading[routeId] = true;
    if (!skipCompanions) loadDirectoryCompanions(routeId);
    const modeLbl = document.querySelector('#skit-erp-plus-root .erp-mode-pill span:last-child');
    if (modeLbl && State.isOnline) modeLbl.textContent = 'Syncing';
    try {
      const { doc, html } = await ERP.Parser.fetchPage(meta.erpPath);
      ingestDocument(routeId, doc, html);
    } catch (err) {
      if (err && err.message === 'SESSION_EXPIRED') {
        toast('Session expired — redirecting to SKIT Login...');
        setTimeout(() => { location.href = 'https://erp.skit.ac.in/signin/index'; }, 900);
      } else {
        toast(`Could not load ${meta.title}: ${err.message || err}`);
      }
    } finally {
      State.loading[routeId] = false;
      render();
    }
  }

  function ingestDocument(routeId, doc, rawHtml = '') {
    try {
      const shell = ERP.Parser.parseShell(doc);
      if (shell.notifCount || shell.msgCount || shell.topNotices.length) {
        State.shell = { ...State.shell, ...shell };
      }
    } catch (_) {}

    switch (routeId) {
      case 'dashboard':
        State.data.dashboard = ERP.Parser.parseDashboard(doc);
        if (State.usingOfflineCache) State.usingOfflineCache = { ...State.usingOfflineCache, dashboard: false };
        saveOfflineSnapshot();
        syncAndroidWidgets();
        // Warm key routes silently in background for instant zero-delay tab switches
        if (State.isLive) {
          if (!State.data.routine || (State.usingOfflineCache && State.usingOfflineCache.routine)) {
            ERP.Parser.fetchPage('/routine').then((r) => {
              State.data.routine = ERP.Parser.parseRoutine(r.doc);
              if (State.usingOfflineCache) State.usingOfflineCache = { ...State.usingOfflineCache, routine: false };
              saveOfflineSnapshot();
              ERP.Schedule.syncAndroidNativeAlarms(State.data.routine, State.alertsEnabled, State.alertLeadMins);
              syncAndroidWidgets();
              render();
            }).catch(() => {});
          }
          setTimeout(() => {
            if (!State.data.notices && !State.loading.notice) {
              ERP.Parser.fetchPage('/notice').then((r) => {
                State.data.notices = ERP.Parser.parseNotices(r.doc);
              }).catch(() => {});
            }
            if (!State.data.attendance && !State.loading.attendance) {
              ERP.Parser.fetchPage('/reports/student_aggregate').then((r) => {
                State.data.attendance = ERP.Parser.parseAttendance(r.doc);
                syncAndroidWidgets();
              }).catch(() => {});
            }
          }, 160);
        }
        break;
      case 'routine':
        State.data.routine = ERP.Parser.parseRoutine(doc);
        if (State.usingOfflineCache) State.usingOfflineCache = { ...State.usingOfflineCache, routine: false };
        saveOfflineSnapshot();
        ERP.Schedule.syncAndroidNativeAlarms(State.data.routine, State.alertsEnabled, State.alertLeadMins);
        syncAndroidWidgets();
        break;
      case 'profile':
        State.data.profile = ERP.Parser.parseProfile(doc);
        break;
      case 'docs':
        State.data.docs = ERP.Parser.parseDocs(doc);
        break;
      case 'subject':
        State.data.subjects = ERP.Parser.parseSubjects(doc);
        break;
      case 'marks':
        State.data.marks = ERP.Parser.parseMarks(doc);
        break;
      case 'notice':
        State.data.notices = ERP.Parser.parseNotices(doc);
        if (State.isLive && !State.data.dashboard) {
          ERP.Parser.fetchPage('/dashboard/index').then((r) => {
            State.data.dashboard = ERP.Parser.parseDashboard(r.doc);
            render();
          }).catch(() => {});
        }
        break;
      case 'holiday':
        State.data.holidays = ERP.Parser.parseHolidays(doc);
        break;
      case 'conversation':
        State.data.conversations = ERP.Parser.parseConversations(doc);
        break;
      case 'fees':
        State.data.feeStatement = ERP.Parser.parseFeeStatement(doc);
        break;
      case 'transactions':
        State.data.transactions = ERP.Parser.parseTransactions(doc);
        break;
      case 'caution-money':
        State.data.cautionMoney = (doc.body && doc.body.textContent || rawHtml).trim();
        break;
      case 'attendance':
        State.data.attendance = ERP.Parser.parseAttendance(doc);
        if (State.isLive && !State.data.attendanceAll) {
          ERP.Parser.fetchPage('/reports/student_attendance_all').then((r) => {
            State.data.attendanceAll = ERP.Parser.parseAttendance(r.doc);
            if (State.ui.attCalcOpen) State.ui.attCalcResult = recomputeAttendanceCalc();
            checkAndNotifyAttendanceDrop();
            syncAndroidWidgets();
            render();
          }).catch(() => {});
        }
        if (State.ui.attCalcOpen) State.ui.attCalcResult = recomputeAttendanceCalc();
        checkAndNotifyAttendanceDrop();
        syncAndroidWidgets();
        break;
      case 'attendance-all':
        State.data.attendanceAll = ERP.Parser.parseAttendance(doc);
        if (State.ui.attCalcOpen) State.ui.attCalcResult = recomputeAttendanceCalc();
        checkAndNotifyAttendanceDrop();
        syncAndroidWidgets();
        break;
      case 'laundry':
        State.data.laundry = ERP.Parser.parseLaundry(doc);
        break;
      case 'teacher':
        State.data.teacher = ERP.Parser.parseDirectory(doc);
        break;
      case 'staff':
        State.data.staff = ERP.Parser.parseDirectory(doc);
        break;
      case 'open-elective':
        State.data['open-elective'] = ERP.Parser.parseOpenElective(doc);
        break;
      case 'event-qr':
        State.data['event-qr'] = ERP.Parser.parseMyQr(doc);
        break;
      case 'event-access':
        State.data['event-access'] = ERP.Parser.parseTablePage(doc, '#withoutBtn, table');
        break;
      case 'enrollment':
        State.data.enrollment = ERP.Parser.parseExamPdfPage(doc);
        break;
      case 'marksheets':
        State.data.marksheets = ERP.Parser.parseExamPdfPage(doc);
        break;
      case 'gyandaan':
        State.data.gyandaan = ERP.Parser.parseGyandaan(doc);
        break;
      case 'feedback': {
        const f = ERP.Parser.parseGenericFormPage(doc);
        if (f.selects.teacher && f.selects.teacher.length) {
          State.data.feedbackRecipients = f.selects.teacher;
        }
        break;
      }
      case 'grievance': {
        State.data.grievance = ERP.Parser.parseTablePage(doc, '#example1, table');
        if (State.isLive && !State.data.grievanceCategories) {
          ERP.Parser.fetchPage('/grievance/add').then((r) => {
            const f = ERP.Parser.parseGenericFormPage(r.doc);
            const firstSel = Object.values(f.selects)[0];
            if (firstSel && firstSel.length) {
              State.data.grievanceCategories = firstSel;
              render();
            }
          }).catch(() => {});
        }
        break;
      }
      case 'moocs': {
        State.data.moocs = ERP.Parser.parseTablePage(doc, '#xscrollable, table');
        if (State.isLive && !State.data.moocsOpts) {
          ERP.Parser.fetchPage('/moocs/add').then((r) => {
            const f = ERP.Parser.parseGenericFormPage(r.doc);
            State.data.moocsOpts = {
              agencies: f.selects.initiative_agency || [],
              semesters: f.selects.semester || [],
              months: f.selects.month || [],
              categories: f.selects.category || []
            };
            render();
          }).catch(() => {});
        }
        break;
      }
      case 'conveyance': {
        const f = ERP.Parser.parseGenericFormPage(doc);
        const firstSel = Object.values(f.selects)[0];
        if (firstSel && firstSel.length) State.data.conveyanceRoutes = firstSel;
        break;
      }
      case 'parking':
        State.data.parking = ERP.Parser.parseTablePage(doc, '#example1, table');
        break;
      case 'od':
        State.data.od = ERP.Parser.parseTablePage(doc, '#scrollable, table');
        break;
      case 'tpcell':
        State.data.tpcell = ERP.Parser.parseTablePage(doc, '#withoutBtnSearch, table');
        break;
      case 'wifi': {
        const u = doc.querySelector('input[name="username"]');
        if (u && u.value) State.data.wifiUser = u.value;
        break;
      }
      case 'antiragging': {
        const f = ERP.Parser.parseGenericFormPage(doc);
        const nad = doc.querySelector('#nad_id');
        const pdf = doc.querySelector('a[href*=".pdf"]');
        State.data.antiragging = {
          alertText: f.alertText || 'Anti-Ragging Undertaking',
          nadId: nad ? nad.value : '',
          pdfUrl: pdf ? new URL(pdf.getAttribute('href'), 'https://erp.skit.ac.in').href : ''
        };
        break;
      }
      case 'abc-id': {
        State.data['abc-id'] = ERP.Parser.parseGenericFormPage(doc);
        break;
      }
    }
  }

  function navigate(routeId, preserveRoutineDay = false) {
    if (!State.googleWorkspaceEnabled && (routeId === 'gmail' || routeId === 'classroom')) {
      routeId = 'dashboard';
    }
    if (!ERP.Views[routeId]) routeId = 'dashboard';
    if (routeId !== 'wifi') {
      State.ui.wifiUnlocked = false;
      State.ui.wifiShowDraft = false;
    }
    if (routeId === 'routine' && !preserveRoutineDay) {
      State.ui.routineDay = null;
    }
    State.route = routeId;
    State.modal = null;
    if (!State.isLive && location.hash !== `#/${routeId}`) {
      history.replaceState(null, '', `#/${routeId}`);
    }
    render();
    if (routeId === 'attendance' || routeId === 'attendance-all') {
      const hasCached = routeId === 'attendance' ? !!State.data.attendance : !!State.data.attendanceAll;
      if (hasCached) refreshAttendanceSilently();
      else loadRouteData(routeId);
    } else {
      loadRouteData(routeId);
    }
    const mainEl = document.querySelector('#skit-erp-plus-root .erp-main');
    if (mainEl) mainEl.scrollTop = 0;
    else window.scrollTo(0, 0);
  }

  function renderSearchModalBody() {
    const q = (State.ui.cmdQ || '').toLowerCase();
    const minHidden = State.minimalMode ? new Set(['edit-shortcuts', 'install']) : null;
    const hits = ERP.ROUTES.filter((r) => {
      if (!State.googleWorkspaceEnabled && (r.id === 'gmail' || r.id === 'classroom')) return false;
      if (minHidden && minHidden.has(r.id)) return false;
      return !q || `${r.title} ${r.category} ${r.keywords}`.toLowerCase().includes(q);
    });
    const isAnimeMenu = State.themePalette === 'anime' && !State.minimalMode;
    const isAppleBrowse = State.themePalette === 'apple' && !State.minimalMode;
    const st = ['rpg', 'space', 'manga'].includes(State.animeStyle) ? State.animeStyle : 'rpg';
    const artUri = ((State.wallpaperId === 'own' || State.wallpaperId === 'custom') && State.customWallpaper)
      ? State.customWallpaper
      : (ERP.ANIME_ART && ERP.ANIME_ART[st]) || '';
    const menuTitles = {
      rpg: ['[ RPG SKILL TREE ]', `${hits.length} Guild Skills`],
      space: ['STAR MAP // SECTORS', `${hits.length} Orbital Modules`],
      manga: ['CHAPTER DIRECTORY', `VOL. 24 · ${hits.length} Chapters`]
    };
    const [mTitle, mSub] = menuTitles[st] || ['All Apps', `${hits.length} modules`];
    const ahCatColor = {
      Overview: '#007aff',
      Workspace: '#5856d6',
      Announcements: '#ff9500',
      Academics: '#ff2d55',
      Examinations: '#af52de',
      'Fees & Docs': '#34c759',
      'Campus Life': '#30b0c7',
      'Forms & Support': '#ff3b30',
      'Resources & Directory': '#007aff',
      Account: '#636366'
    };

    const renderMenuTiles = () => {
      if (isAppleBrowse) {
        const cats = [...new Set(hits.map((r) => r.category))];
        if (!cats.length) {
          return `<div class="erp-card erp-empty">No matching modules.</div>`;
        }
        return `<div class="erp-ah-browse">${cats.map((cat) => {
          const tint = ahCatColor[cat] || '#007aff';
          const catHits = hits.filter((r) => r.category === cat);
          return `
            <div class="erp-ah-browse-sec">
              <div class="erp-ah-browse-cat">${esc(cat)}</div>
              <div class="erp-ah-browse-group">
                ${catHits.map((r) => `
                  <button class="erp-app-tile is-ah-row" type="button" ${r.isActionModal ? `data-open-modal="${esc(r.isActionModal)}"` : `data-route="${esc(r.id)}"`}>
                    <span class="erp-ah-cat-badge" style="background:${tint};">${ERP.icon(r.icon, 17)}</span>
                    <span class="erp-ah-row-copy">
                      <b>${esc(r.title)}</b>
                      <small>${esc(r.erpPath && !r.erpPath.startsWith('#') ? r.erpPath.replace(/^https?:\/\//, '') : r.category)}</small>
                    </span>
                    <span class="erp-ah-row-chev">${ERP.icon('chevronRight', 15)}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          `;
        }).join('')}</div>`;
      }
      if (!isAnimeMenu) {
        return `<div class="erp-app-grid">${hits.map((r) => `
          <button class="erp-app-tile" ${r.isActionModal ? `data-open-modal="${esc(r.isActionModal)}"` : `data-route="${esc(r.id)}"`}>
            ${ERP.icon(r.icon, 21)}
            <span>${esc(r.title)}</span>
          </button>`).join('')}</div>`;
      }
      if (st === 'rpg') {
        return `<div class="erp-menu-skill-grid">${hits.map((r) => `
          <button class="erp-app-tile is-skill-orb" ${r.isActionModal ? `data-open-modal="${esc(r.isActionModal)}"` : `data-route="${esc(r.id)}"`}>
            <span class="erp-skill-orb-ring">${ERP.icon(r.icon, 20)}</span>
            <span>${esc(r.title)}</span>
          </button>`).join('')}</div>`;
      }
      if (st === 'space') {
        const cats = [...new Set(hits.map((r) => r.category))];
        return `<div class="erp-menu-ops-wrap">${cats.map((cat) => `
          <div class="erp-menu-ops-sec">
            <div class="erp-space-mono" style="margin-bottom:6px;">SECTOR // ${esc(cat.toUpperCase())}</div>
            <div class="erp-menu-ops-list">${hits.filter((r) => r.category === cat).map((r, i) => `
              <button class="erp-app-tile is-ops-row" ${r.isActionModal ? `data-open-modal="${esc(r.isActionModal)}"` : `data-route="${esc(r.id)}"`}>
                <span class="erp-ops-code">S${String(i + 1).padStart(2, '0')}</span>
                ${ERP.icon(r.icon, 18)}
                <span class="erp-ops-name">${esc(r.title)}</span>
                ${ERP.icon('chevronRight', 14)}
              </button>`).join('')}</div>
          </div>`).join('')}</div>`;
      }
      // manga -> Volume Chapter Directory rows
      const cats = [...new Set(hits.map((r) => r.category))];
      let chNum = 1;
      return `<div class="erp-menu-manga-list">${cats.map((cat) => `
        <div class="erp-menu-manga-sec">
          <div class="erp-manga-cat">${esc(cat)}</div>
          ${hits.filter((r) => r.category === cat).map((r) => `
            <button class="erp-app-tile is-manga-row" ${r.isActionModal ? `data-open-modal="${esc(r.isActionModal)}"` : `data-route="${esc(r.id)}"`}>
              <span class="erp-manga-ch-num">CH.${String(chNum++).padStart(2, '0')}</span>
              <span class="erp-manga-row-ico">${ERP.icon(r.icon, 16)}</span>
              <span class="erp-manga-row-title">${esc(r.title)}</span>
              ${ERP.icon('chevronRight', 14)}
            </button>`).join('')}
        </div>`).join('')}</div>`;
    };

    return `
      ${isAnimeMenu && artUri ? `
        <div class="erp-menu-banner is-${esc(st)}">
          <img src="${artUri}" alt="${esc(mTitle)}"/>
          <div class="erp-menu-banner-scrim"></div>
          <div class="erp-menu-banner-copy">
            <b>${esc(mTitle)}</b>
            <span>${esc(mSub)}</span>
          </div>
        </div>
      ` : ''}
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;flex-wrap:wrap;">
        <span class="erp-nav-group-label" style="padding:0;">${isAnimeMenu ? esc(mTitle) : (isAppleBrowse ? `Health Categories (${hits.length})` : `All Apps (${hits.length})`)}</span>
        <div style="display:flex;align-items:center;gap:6px;">
          <button class="erp-btn erp-btn-sm" data-route="settings">${ERP.icon('settings', 14)} Settings</button>
          ${!State.minimalMode ? `<button class="erp-btn erp-btn-primary erp-btn-sm" data-open-modal="edit-shortcuts">${ERP.icon('grid', 14)} Edit Icons</button>` : ''}
        </div>
      </div>
      ${renderMenuTiles()}
      ${!State.minimalMode ? `
        <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border);">
          <div class="erp-nav-group-label" style="padding-left:0;">External SKIT Portals</div>
          <div class="erp-grid erp-grid-2" style="margin-top:6px;">
            ${ERP.EXTERNAL_LINKS.map((l) => `
              <a class="erp-list-item" style="text-decoration:none;color:inherit;" href="${esc(l.url)}" target="_blank" rel="noopener">
                <div class="erp-item-main">
                  <div class="erp-item-title">${esc(l.title)}</div>
                  <div class="erp-item-meta">${esc(l.note)}</div>
                </div>
                ${ERP.icon('external', 15)}
              </a>
            `).join('')}
          </div>
        </div>
      ` : ''}
      ${State.isLive ? `
        <div style="display:flex;gap:8px;margin-top:14px;padding-top:14px;border-top:1px solid var(--border);">
          ${!State.minimalMode ? `<button class="erp-btn erp-btn-sm" style="flex:1;" data-classic-toggle>Classic ERP</button>` : ''}
          <a class="erp-btn erp-btn-danger erp-btn-sm" style="flex:1;" href="https://erp.skit.ac.in/signin/signout">${ERP.icon('logout', 14)} Log out</a>
        </div>
      ` : ''}
    `;
  }

  function resolveShortcutMeta(id) {
    if (id === '__all_apps__') return { id: '__all_apps__', title: 'All Apps', icon: 'grid' };
    return ERP.ROUTES.find((x) => x.id === id && !x.isActionModal) || ERP.ROUTES[0];
  }

  function renderEditShortcutsBody() {
    const slot = Number.isInteger(State.ui.editTileSlot) ? State.ui.editTileSlot : 0;
    const q = (State.ui.shortcutQ || '').toLowerCase();
    const options = [
      { id: '__all_apps__', title: 'All Apps', category: 'Shortcut', icon: 'grid', keywords: 'apps drawer search' },
      ...ERP.ROUTES.filter((r) => !r.isActionModal && (State.googleWorkspaceEnabled || (r.id !== 'gmail' && r.id !== 'classroom')))
    ].filter((r) => !q || `${r.title} ${r.category} ${r.keywords}`.toLowerCase().includes(q));

    return `
      <p class="erp-subtitle" style="margin:0 0 10px;">Tap a slot below, then choose which app icon to place on your Dashboard.</p>
      <div style="background:var(--navy);border-radius:18px;padding:12px 10px;margin-bottom:14px;">
        <div class="erp-action-tiles" style="gap:8px;">
          ${State.heroTiles.map((tid, idx) => {
            const meta = resolveShortcutMeta(tid);
            const active = slot === idx;
            return `<button class="erp-action-tile" data-select-tile-slot="${idx}">
              <span class="erp-action-box" style="${active ? 'background:var(--electric);border-color:#93c5fd;box-shadow:0 0 0 3px rgba(0,102,255,0.45);' : ''}">${ERP.icon(meta.icon, 20)}</span>
              <span>${idx + 1}. ${esc(meta.title.split(' ')[0])}</span>
            </button>`;
          }).join('')}
        </div>
      </div>

      <div class="erp-input-wrap" style="margin-bottom:12px;">
        ${ERP.icon('search', 15)}
        <input class="erp-input" type="search" placeholder="Search app for Slot ${slot + 1}..." value="${esc(State.ui.shortcutQ || '')}" data-bind-input="shortcutQ" data-zone-target="shortcut-picker">
      </div>

      <div class="erp-app-grid" data-zone="shortcut-picker">
        ${options.map((r) => {
          const isSelected = State.heroTiles[slot] === r.id;
          return `<button class="erp-app-tile" style="${isSelected ? 'border-color:var(--electric);background:var(--electric-soft);' : ''}" data-assign-tile="${esc(r.id)}">
            ${ERP.icon(r.icon, 20)}
            <span>${esc(r.title)}</span>
          </button>`;
        }).join('')}
      </div>

      <div style="display:flex;gap:8px;margin-top:14px;">
        <button class="erp-btn erp-btn-sm" style="flex:1;" data-reset-tiles>Reset Default</button>
        <button class="erp-btn erp-btn-primary erp-btn-sm" style="flex:1;" data-close-modal>Done</button>
      </div>
    `;
  }

  function renderNotificationsModalBody() {
    const notices = getActiveNotifications();
    const callouts = getActiveCallouts();
    const up = State.updateState || {};
    const rem = up.remote || null;
    const attDrop = computeAttendanceDropReport();
    return `
      ${attDrop.isAlert && ERP.UI.renderAttDropCard ? ERP.UI.renderAttDropCard({ attDropReport: attDrop }, true) : ''}
      ${up.available && rem ? `
        <div class="erp-card" style="padding:12px 13px;margin-bottom:12px;border-color:var(--electric);background:var(--electric-soft);">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
            <div style="font-size:13.5px;font-weight:800;color:var(--text);">App Update Available · v${esc(rem.versionName)}</div>
            <span class="erp-pill primary">New</span>
          </div>
          <div style="font-size:12px;color:var(--text-muted);margin-bottom:8px;">${esc(rem.notes || 'A new update is available. Tap below to download and install inside the app.')}</div>
          ${up.status === 'downloading' || up.status === 'installing' ? `<div style="font-size:11.5px;font-weight:700;color:var(--electric);margin-bottom:8px;">${esc(up.statusText || 'Downloading...')} ${Number(up.progress) || 0}%</div>` : ''}
          <button class="erp-btn erp-btn-primary erp-btn-sm erp-btn-block" type="button" data-install-update>
            ${ERP.icon('download', 14)} ${up.status === 'permission' ? 'Allow &amp; Install Update' : (up.status === 'downloading' ? 'Downloading...' : `Update Now · v${esc(rem.versionName)}`)}
          </button>
        </div>
      ` : ''}

      <div class="erp-card" style="padding:11px 13px;margin-bottom:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="min-width:0;">
            <div class="erp-item-title" style="font-size:13.5px;">Class Venue Alerts</div>
            <div class="erp-item-meta">${State.alertsEnabled ? `Active · Fires ${(State.alertLeadMins && State.alertLeadMins.length) ? State.alertLeadMins.map((m) => `${m}m`).join(', ') + ' before' : 'when times are selected'}` : 'Paused · Tap switch to enable'}</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
            <button class="erp-switch ${State.alertsEnabled ? 'is-on' : ''}" type="button" data-toggle-alerts aria-pressed="${State.alertsEnabled ? 'true' : 'false'}" aria-label="Toggle Class Alerts"></button>
          </div>
        </div>
      </div>

      ${callouts.length ? `
        <div style="margin-bottom:12px;">
          <div class="erp-nav-group-label" style="padding:0 0 6px;">Highlights (${callouts.length})</div>
          <div class="erp-list">
            ${callouts.map((c) => {
              const txt = ERP.UI.calloutText(c);
              const ck = ERP.UI.calloutKey(c);
              const href = c && typeof c === 'object' ? c.href : '';
              return `
                <div class="erp-list-item">
                  <span class="erp-list-icon">${ERP.icon('info', 15)}</span>
                  <div class="erp-item-main">
                    <div class="erp-item-title" style="font-size:13px;">${esc(txt)}</div>
                    ${href ? `<a class="erp-btn erp-btn-sm" style="margin-top:6px;" href="${esc(href)}" target="_blank" rel="noopener">Open</a>` : ''}
                  </div>
                  ${ck ? `<button class="erp-icon-btn erp-icon-btn-light" style="width:28px;height:28px;flex-shrink:0;" type="button" data-delete-notice="${esc(ck)}" aria-label="Dismiss alert">${ERP.icon('close', 13)}</button>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}

      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
        <span class="erp-nav-group-label" style="padding:0;">Recent Notices (${notices.length})</span>
        <button class="erp-btn erp-btn-primary erp-btn-sm" type="button" data-route="notice">All Notices</button>
      </div>

      <div class="erp-list">
        ${notices.slice(0, 6).map((n) => {
          const nk = ERP.UI.noticeKey(n);
          return `
            <div class="erp-list-item clickable" data-open-notice="${esc(n.href || '#notice')}" data-title="${esc(n.title || 'Notice')}" data-date="${esc(n.date || '')}" data-notice-key="${esc(nk)}">
              <span class="erp-list-icon">${ERP.icon('bell', 16)}</span>
              <div class="erp-item-main">
                <div class="erp-item-title">${esc(n.title || 'Circular / Notice')}</div>
                ${n.date ? `<div class="erp-item-meta">${esc(n.date)}</div>` : ''}
              </div>
              <button class="erp-icon-btn erp-icon-btn-light" style="width:30px;height:30px;color:var(--danger);flex-shrink:0;" type="button" data-delete-notice="${esc(nk)}" aria-label="Delete notice">${ERP.icon('trash', 14)}</button>
            </div>
          `;
        }).join('') || `<div class="erp-empty" style="padding:18px 10px;">No active college notices right now.</div>`}
      </div>
    `;
  }

  function getShareAppDetails() {
    const upMeta = ERP.APP_UPDATE || { versionCode: 1, versionName: '1.0.0', defaultRepo: 'JacobKing1000/Skit-Erp', branch: 'main' };
    const u = State.updateState || {};
    const rem = u.remote || null;
    const repoSlug = parseRepoSpec(upMeta.defaultRepo || State.updateRepo) || 'JacobKing1000/Skit-Erp';
    const branch = upMeta.branch || 'main';
    const latestVer = (rem && rem.versionName) || upMeta.versionName || '1.3.6';
    const apkUrl = (rem && rem.apkUrl) || `https://raw.githubusercontent.com/${repoSlug}/${branch}/SKIT-ERP-Plus.apk`;
    const notes = (rem && rem.notes) || 'SKIT ERP++ with live attendance tracking, bunk calculator, timetable alerts & custom themes.';
    return { latestVer, apkUrl, notes, checked: !!rem, checking: !!u.checking };
  }

  function renderShareAppModalBody() {
    const info = getShareAppDetails();
    const qrMarkup = ERP.Charts && typeof ERP.Charts.qrSvg === 'function'
      ? ERP.Charts.qrSvg(info.apkUrl, 136)
      : '';
    return `
      <div class="erp-card" style="padding:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
          <div style="font-size:15px;font-weight:800;color:var(--text);">SKIT ERP++ Latest App</div>
          <span class="erp-pill primary">v${esc(info.latestVer)}</span>
        </div>
        <div style="font-size:12.5px;color:var(--text-muted);margin-bottom:10px;line-height:1.45;">
          ${esc(info.notes)}
        </div>
        ${qrMarkup ? `
          <div class="erp-qr-panel">
            <div class="erp-qr-box" aria-label="QR code to download SKIT ERP++ latest APK">${qrMarkup}</div>
            <div class="erp-qr-caption">Scan QR to download direct v${esc(info.latestVer)} APK</div>
          </div>
        ` : ''}
        <div style="padding:9px 10px;border-radius:10px;background:var(--bg-soft);border:1px solid var(--border);font-size:11.5px;color:var(--text-subtle);word-break:break-all;margin-bottom:12px;">
          ${esc(info.apkUrl)}
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <button class="erp-btn erp-btn-primary erp-btn-block" type="button" data-share-app>
            ${ERP.icon('share', 16)} Share Link to Social Media
          </button>
          <div style="display:flex;gap:8px;">
            <button class="erp-btn erp-btn-sm" style="flex:1;" type="button" data-download-latest>
              ${ERP.icon('download', 14)} Download Latest
            </button>
            <button class="erp-btn erp-btn-sm" style="flex:1;" type="button" data-copy="${esc(info.apkUrl)}">
              ${ERP.icon('copy', 14)} Copy Link
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderModal() {
    if (!State.modal) return '';
    const m = State.modal;
    if (m.type === 'person-detail') {
      const p = m.person || {};
      const imgUrl = p.fullImageUrl || p.avatarUrl || '';
      const init = ERP.UI.initials(p.name || 'S');
      const details = (p.details && p.details.length)
        ? p.details
        : [
            p.id ? { label: 'ID', value: p.id } : null,
            p.department ? { label: 'Department', value: p.department } : null,
            p.role ? { label: 'Designation', value: p.role } : null,
            p.email ? { label: 'Email', value: p.email } : null,
            p.phone ? { label: 'Phone', value: p.phone } : null
          ].filter(Boolean);
      return `
        <div class="erp-modal-backdrop" data-close-backdrop>
          <div class="erp-modal">
            <div class="erp-modal-head">
              <h3 class="erp-card-title">${ERP.icon('users', 17)} ${m.dirType === 'staff' ? 'Staff Profile' : 'Teacher Profile'}</h3>
              <button class="erp-icon-btn erp-icon-btn-light" data-close-modal aria-label="Close">${ERP.icon('close', 18)}</button>
            </div>
            <div class="erp-modal-body">
              <div class="erp-person-hero">
                ${imgUrl
                  ? `<div class="erp-media-wrap is-inline"><img class="erp-person-photo" src="${esc(imgUrl)}" alt="${esc(p.name || 'Profile')}" data-fallback-init="${esc(init)}" data-fallback-cls="erp-avatar-lg"><button class="erp-enlarge-fab" type="button" data-open-media="${esc(imgUrl)}" data-media-title="${esc(p.name || 'Profile Photo')}" aria-label="Enlarge photo">${ERP.icon('maximize', 13)} Enlarge</button></div>`
                  : `<div class="erp-avatar erp-avatar-lg" style="width:96px;height:96px;font-size:28px;">${esc(init)}</div>`}
                <div class="erp-person-name">${esc(p.name || 'Staff Member')}</div>
                <div class="erp-person-badges">
                  ${p.role ? `<span class="erp-pill primary">${esc(p.role)}</span>` : ''}
                  ${p.department ? `<span class="erp-pill">${esc(p.department)}</span>` : ''}
                </div>
              </div>
              <div class="erp-card" style="padding:4px 14px;margin-bottom:0;">
                ${details.map((item) => `
                  <div class="erp-kv-row">
                    <span class="erp-kv-k">${esc(item.label)}</span>
                    <span class="erp-kv-v">${item.href ? `<a href="${esc(item.href)}" target="_blank" rel="noopener" style="color:var(--electric);font-weight:700;">${esc(item.value)}</a>` : esc(item.value)}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }
    if (m.type === 'share-app') {
      return `
        <div class="erp-modal-backdrop" data-close-backdrop>
          <div class="erp-modal">
            <div class="erp-modal-head">
              <h3 class="erp-card-title">${ERP.icon('share', 17)} Share App</h3>
              <button class="erp-icon-btn erp-icon-btn-light" data-close-modal aria-label="Close">${ERP.icon('close', 18)}</button>
            </div>
            <div class="erp-modal-body" data-zone="share-app-body">
              ${renderShareAppModalBody()}
            </div>
          </div>
        </div>
      `;
    }
    if (m.type === 'notifications') {
      return `
        <div class="erp-modal-backdrop" data-close-backdrop>
          <div class="erp-modal">
            <div class="erp-modal-head">
              <h3 class="erp-card-title">${ERP.icon('bell', 17)} Notifications &amp; Notices</h3>
              <button class="erp-icon-btn erp-icon-btn-light" data-close-modal aria-label="Close">${ERP.icon('close', 18)}</button>
            </div>
            <div class="erp-modal-body" data-zone="notifications-body">
              ${renderNotificationsModalBody()}
            </div>
          </div>
        </div>
      `;
    }
    if (m.type === 'edit-shortcuts') {
      return `
        <div class="erp-modal-backdrop" data-close-backdrop>
          <div class="erp-modal">
            <div class="erp-modal-head">
              <h3 class="erp-card-title">${ERP.icon('grid', 17)} Edit Dashboard Icons</h3>
              <button class="erp-icon-btn erp-icon-btn-light" data-close-modal aria-label="Close">${ERP.icon('close', 18)}</button>
            </div>
            <div class="erp-modal-body" data-zone="edit-shortcuts-body">
              ${renderEditShortcutsBody()}
            </div>
          </div>
        </div>
      `;
    }
    if (m.type === 'search') {
      const isSideRail = State.themePalette === 'anime' && State.animeStyle === 'manga' && !State.minimalMode;
      return `
        <div class="erp-modal-backdrop ${isSideRail ? 'is-side-rail' : ''}" data-close-backdrop>
          <div class="erp-modal ${isSideRail ? 'is-side-rail' : ''}">
            <div class="erp-modal-head">
              <div class="erp-input-wrap" style="flex:1;">
                ${ERP.icon('search', 16)}
                <input id="erp-cmd-input" class="erp-input" type="search" placeholder="${isSideRail ? 'Filter routes...' : 'Jump to any ERP module or action...'}" value="${esc(State.ui.cmdQ || '')}" data-bind-input="cmdQ" data-zone-target="cmd-results">
              </div>
              <button class="erp-icon-btn erp-icon-btn-light" data-close-modal aria-label="Close">${ERP.icon('close', 18)}</button>
            </div>
            <div class="erp-modal-body" data-zone="cmd-results">
              ${renderSearchModalBody()}
            </div>
          </div>
        </div>
      `;
    }

    if (m.type === 'media-preview') {
      const zoom = m.zoom || 1;
      const nextZoom = zoom >= 2.2 ? 1 : (zoom >= 1.5 ? 2.5 : 1.75);
      return `
        <div class="erp-modal-backdrop" data-close-backdrop>
          <div class="erp-modal is-enlarged">
            <div class="erp-modal-head">
              <h3 class="erp-card-title" style="min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${ERP.icon('image', 17)} ${esc(m.title || 'Image Preview')}</h3>
              <button class="erp-icon-btn erp-icon-btn-light" type="button" data-close-modal aria-label="Close">${ERP.icon('close', 18)}</button>
            </div>
            <div class="erp-modal-body" style="padding:8px;">
              <div class="erp-media-lightbox-stage">
                <img class="erp-media-lightbox-img" src="${esc(m.src)}" alt="${esc(m.title || 'Preview')}" style="${zoom > 1 ? `width:${Math.round(zoom * 100)}%;max-width:none;max-height:none;` : ''}">
                <button class="erp-enlarge-fab" type="button" data-media-zoom="${nextZoom}" aria-label="Toggle zoom">${ERP.icon(zoom > 1 ? 'minimize' : 'maximize', 13)} ${zoom > 1 ? `${zoom}x · Reset` : 'Zoom 1.75x'}</button>
              </div>
            </div>
            <div class="erp-modal-foot">
              <button class="erp-btn erp-btn-sm" type="button" data-media-zoom="${nextZoom}">${ERP.icon('search', 14)} ${zoom === 1 ? 'Zoom In' : (zoom < 2 ? 'Zoom More' : 'Fit Screen')}</button>
              <button class="erp-btn erp-btn-primary erp-btn-sm" style="margin-left:auto;" type="button" data-close-modal>Close</button>
            </div>
          </div>
        </div>
      `;
    }
    if (m.type === 'notice-detail') {
      return `
        <div class="erp-modal-backdrop" data-close-backdrop>
          <div class="erp-modal">
            <div class="erp-modal-head">
              <h3 class="erp-card-title" style="min-width:0;">${esc(m.title || 'Notice')}</h3>
              <button class="erp-icon-btn erp-icon-btn-light" data-close-modal aria-label="Close">${ERP.icon('close', 18)}</button>
            </div>
            <div class="erp-modal-body">
              ${m.date ? `<div style="margin-bottom:10px;"><span class="erp-pill primary">${esc(m.date)}</span></div>` : ''}
              ${m.loading ? `<div class="erp-empty">Loading notice details...</div>` : `
                ${(m.images || []).map((src) => `<div class="erp-media-wrap" style="margin-bottom:10px;"><img src="${esc(src)}" alt="Notice attachment" style="width:100%;height:auto;display:block;border-radius:12px;border:1px solid var(--border);"><button class="erp-enlarge-fab" type="button" data-open-media="${esc(src)}" data-media-title="${esc(m.title || 'Notice Image')}" aria-label="Enlarge image">${ERP.icon('maximize', 13)} Enlarge</button></div>`).join('')}
                ${m.text ? `<p style="font-size:13.5px;color:var(--text-muted);">${esc(m.text)}</p>` : ''}
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
                  ${m.pdfUrl ? `<button class="erp-btn erp-btn-primary erp-btn-sm" type="button" data-open-receipt="${esc(m.pdfUrl)}" data-receipt-title="${esc(m.title || 'Notice PDF')}">${ERP.icon('file', 14)} PDF Preview</button>` : ''}
                  ${m.url ? `<a class="erp-btn erp-btn-sm" href="${esc(m.url)}" target="_blank" rel="noopener">Open Official Page</a>` : ''}
                  ${m.noticeKey ? `<button class="erp-btn erp-btn-danger erp-btn-sm" type="button" data-delete-notice="${esc(m.noticeKey)}">${ERP.icon('trash', 14)} Delete</button>` : ''}
                </div>
              `}
            </div>
          </div>
        </div>
      `;
    }

    if (m.type === 'msg-detail') {
      return `
        <div class="erp-modal-backdrop" data-close-backdrop>
          <div class="erp-modal">
            <div class="erp-modal-head">
              <h3 class="erp-card-title">${esc(m.title || 'Message')}</h3>
              <button class="erp-icon-btn erp-icon-btn-light" data-close-modal aria-label="Close">${ERP.icon('close', 18)}</button>
            </div>
            <div class="erp-modal-body">
              ${m.loading ? `<div class="erp-empty">Loading message thread...</div>` : `
                <div class="erp-list">
                  ${(m.items || []).map((it) => `
                    <div class="erp-list-item">
                      <div class="erp-item-main">
                        <div class="erp-item-title">${esc(it.sender)} <span style="font-weight:400;font-size:12px;color:var(--text-subtle);">· ${esc(it.time)}</span></div>
                        <p style="margin:6px 0 0;font-size:13.5px;color:var(--text-muted);">${esc(it.body)}</p>
                        ${it.attachmentUrl ? `<a class="erp-btn erp-btn-primary erp-btn-sm" style="margin-top:8px;" href="${esc(it.attachmentUrl)}" target="_blank" rel="noopener">Open ${esc(it.attachmentName || 'Attachment')}</a>` : ''}
                      </div>
                    </div>
                  `).join('') || `<div class="erp-empty">Message preview is shown in Live Mode when signed in on erp.skit.ac.in.</div>`}
                </div>
              `}
            </div>
          </div>
        </div>
      `;
    }
    if (m.type === 'receipt') {
      const ready = !m.loading && !m.error && (m.kind === 'html' || m.kind === 'pdf' || m.kind === 'live-frame');
      const enlarged = !!m.enlarged;
      const pdfZoom = m.pdfZoom || 1;
      const hasAndroidPdfCard = m.kind === 'pdf' && !(m.pageImages && m.pageImages.length) && root.SKITAndroid;
      return `
        <div class="erp-modal-backdrop" data-close-backdrop>
          <div class="erp-modal ${enlarged ? 'is-enlarged' : ''}">
            <div class="erp-modal-head">
              <div style="min-width:0;flex:1;">
                <h3 class="erp-card-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(m.receiptNo ? `Receipt ${m.receiptNo}` : (m.title || 'Document Preview'))}</h3>
                ${m.receiptNo && (m.title || m.meta) ? `<div style="font-size:11.5px;color:var(--text-subtle);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc([m.title, m.meta].filter(Boolean).join(' · '))}</div>` : (m.meta ? `<div style="font-size:11.5px;color:var(--text-subtle);">${esc(m.meta)}</div>` : '')}
              </div>
              <button class="erp-icon-btn erp-icon-btn-light" type="button" data-close-modal aria-label="Close">${ERP.icon('close', 18)}</button>
            </div>
            <div class="erp-modal-body" style="padding:12px;">
              ${m.loading ? `<div class="erp-empty">Loading preview...</div>` : m.error ? `
                <div class="erp-card" style="text-align:center;">
                  <div style="color:var(--danger);font-weight:700;margin-bottom:8px;">Unable to load preview</div>
                  <div style="font-size:12.5px;color:var(--text-subtle);margin-bottom:12px;">${esc(m.error)}</div>
                  <button class="erp-btn erp-btn-primary erp-btn-sm" type="button" data-open-receipt="${esc(m.url)}" data-receipt-no="${esc(m.receiptNo)}" data-receipt-title="${esc(m.title)}" data-receipt-meta="${esc(m.meta)}">Retry Preview</button>
                </div>
              ` : `
                <div class="erp-receipt-stage">
                  ${m.kind === 'pdf' && m.pageImages && m.pageImages.length ? `
                    <div class="erp-receipt-pages">
                      ${m.pageImages.map((src, i) => `<img class="erp-receipt-page-img" src="${esc(src)}" alt="Page ${i + 1}" style="${pdfZoom > 1 ? `width:${Math.round(pdfZoom * 100)}%;max-width:none;` : ''}">`).join('')}
                    </div>
                  ` : hasAndroidPdfCard ? `
                    <div class="erp-empty" style="padding:36px 18px;">
                      <div style="font-weight:800;margin-bottom:6px;">PDF Document Ready</div>
                      <div style="font-size:12.5px;color:#475569;margin-bottom:12px;">Inline page preview was skipped by the system PDF renderer. Tap Download to open it directly.</div>
                      <button class="erp-btn erp-btn-primary erp-btn-sm" type="button" data-receipt-download>${ERP.icon('download', 14)} Download PDF</button>
                    </div>
                  ` : m.kind === 'pdf' && m.blobUrl ? `
                    <iframe class="erp-receipt-frame" title="PDF Preview" src="${esc(m.blobUrl)}"></iframe>
                  ` : m.kind === 'live-frame' && m.liveUrl ? `
                    <iframe class="erp-receipt-frame" title="Document Preview" data-live-receipt-frame src="${esc(m.liveUrl)}"></iframe>
                  ` : `
                    <iframe class="erp-receipt-frame" title="Document Preview" sandbox="allow-same-origin" srcdoc="${esc(m.htmlDoc || '')}"></iframe>
                  `}
                  <button class="erp-enlarge-fab" type="button" data-toggle-enlarge-modal aria-label="${enlarged ? 'Shrink preview' : 'Enlarge preview'}">${ERP.icon(enlarged ? 'minimize' : 'maximize', 13)} ${enlarged ? 'Shrink' : 'Enlarge'}</button>
                </div>
              `}
            </div>
            <div class="erp-modal-foot">
              <button class="erp-btn erp-btn-primary erp-btn-sm" style="flex:1;" type="button" data-receipt-download ${ready ? '' : 'disabled'}>${ERP.icon('download', 15)} Download</button>
              <button class="erp-btn erp-btn-sm" style="flex:1;" type="button" data-receipt-share ${ready ? '' : 'disabled'}>${ERP.icon('share', 15)} Share</button>
              <button class="erp-btn erp-btn-sm" type="button" data-close-modal>Close</button>
            </div>
          </div>
        </div>
      `;
    }
    return '';
  }

  function closeModal() {
    if (State.modal && State.modal.blobUrl) {
      try { URL.revokeObjectURL(State.modal.blobUrl); } catch (_) {}
    }
    if (State.modal && State.modal.returnModal) {
      State.modal = State.modal.returnModal;
      return;
    }
    State.modal = null;
  }

  function arrayBufferToBase64(buf) {
    const bytes = new Uint8Array(buf);
    const chunk = 0x8000;
    let binary = '';
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(binary);
  }

  function base64ToUint8Array(b64) {
    const bin = atob(b64);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr;
  }

  function detectEmbeddedReceiptTarget(rawHtml, baseUrl) {
    const str = String(rawHtml || '');
    const b64Match = str.match(/data:application\/pdf;base64,([A-Za-z0-9+/=]{80,})/i);
    if (b64Match) return { base64Pdf: b64Match[1] };

    try {
      const doc = new DOMParser().parseFromString(str, 'text/html');
      const frames = Array.from(doc.querySelectorAll('iframe[src], embed[src], object[data]'));
      for (const el of frames) {
        const raw = (el.getAttribute('src') || el.getAttribute('data') || '').trim();
        if (!raw || raw === '#' || /^about:blank/i.test(raw) || /^javascript:/i.test(raw)) continue;
        try {
          const abs = new URL(raw, baseUrl || 'https://erp.skit.ac.in/').href;
          if (abs !== baseUrl) return { url: abs };
        } catch (_) {}
      }
      const pdfLink = doc.querySelector('#subview a[href*=".pdf"], .content-wrapper a[href*=".pdf"], .invoice a[href*=".pdf"]');
      if (pdfLink) {
        const raw = (pdfLink.getAttribute('href') || '').trim();
        if (raw && raw !== '#') {
          try {
            const abs = new URL(raw, baseUrl || 'https://erp.skit.ac.in/').href;
            if (abs !== baseUrl) return { url: abs };
          } catch (_) {}
        }
      }
    } catch (_) {}

    const jsRedir = str.match(/(?:window\.location(?:\.href)?\s*=\s*|location\.replace\(\s*|window\.open\(\s*)['"]([^'"]+(?:\.pdf|printout|receipt)[^'"]*)['"]/i);
    if (jsRedir && jsRedir[1]) {
      try {
        const abs = new URL(jsRedir[1], baseUrl || 'https://erp.skit.ac.in/').href;
        if (abs !== baseUrl) return { url: abs };
      } catch (_) {}
    }
    return null;
  }

  function buildPrintableReceiptHtml(rawHtml) {
    return extractReceiptHtml(rawHtml).htmlDoc;
  }

  function extractReceiptHtml(rawHtml) {
    const raw = String(rawHtml || '');
    const injectHead = `<base href="https://erp.skit.ac.in/"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{background:#fff!important;color:#111!important;margin:0!important;padding:10px!important;width:100%!important;height:auto!important;min-height:0!important;overflow:auto!important;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;}.wrapper,.content-wrapper,.right-side,.content,.main-footer,#subview{margin:0!important;padding:0!important;min-height:0!important;width:100%!important;height:auto!important;position:static!important;transform:none!important;display:block!important;}header,.main-header,aside,.main-sidebar,.control-sidebar,.sidebar,nav,.navbar,.breadcrumb,#loader,.preloader,.pace{display:none!important;}img{max-width:100%;height:auto;}table{max-width:100%!important;width:100%!important;border-collapse:collapse;font-size:12px;}@media print{body{padding:0!important;}}</style>`;

    let headStyles = '';
    let bodyHtml = '';
    let hasContent = false;
    try {
      const doc = new DOMParser().parseFromString(raw, 'text/html');
      doc.querySelectorAll('header, .main-header, aside, .main-sidebar, .control-sidebar, .sidebar, nav, .navbar, .breadcrumb, #loader, .preloader, .pace, .pace-activity, #skit-erp-plus-root, script').forEach((el) => el.remove());

      const styleNodes = Array.from(doc.querySelectorAll('head style, head link[rel="stylesheet"]'))
        .filter((el) => !String(el.getAttribute && el.getAttribute('href') || '').includes('skit-erp'));
      headStyles = styleNodes.map((el) => el.outerHTML || '').join('\n');

      const candidates = ['#printableArea', '#printablediv', '#printDiv', '.invoice', '.receipt', '#subview', '.content-wrapper', 'section.content', 'main', 'body'];
      let target = null;
      for (const sel of candidates) {
        const el = doc.querySelector(sel);
        if (!el) continue;
        const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
        if (txt.length >= 25 || el.querySelector('table, img, canvas, svg')) {
          target = el;
          break;
        }
      }
      if (target) {
        hasContent = true;
        if (target.style && target.style.display === 'none') target.style.display = 'block';
        if (target.style && target.style.visibility === 'hidden') target.style.visibility = 'visible';
        bodyHtml = target.innerHTML || '';
      }
    } catch (_) {}

    if (!hasContent) {
      const cleaned = raw
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
        .replace(/\son(load|click|error)\s*=\s*(['"]).*?\2/gi, '');
      const htmlDoc = /<head[^>]*>/i.test(cleaned)
        ? cleaned.replace(/<head[^>]*>/i, (m) => `${m}${injectHead}`)
        : `<!DOCTYPE html><html><head>${injectHead}</head><body>${cleaned}</body></html>`;
      return { hasContent: false, htmlDoc };
    }
    return {
      hasContent: true,
      htmlDoc: `<!DOCTYPE html><html><head>${headStyles}${injectHead}</head><body>${bodyHtml}</body></html>`
    };
  }

  async function openReceiptPreview({ url, receiptNo = '', title = '', meta = '' }, _depth = 0) {
    if (!url) return toast('Receipt link not available for this entry.');
    const returnModal = State.modal && State.modal.type === 'notice-detail' ? State.modal : null;
    if (!returnModal) closeModal();
    State.modal = {
      type: 'receipt',
      url,
      receiptNo,
      title,
      meta,
      loading: true,
      kind: '',
      htmlDoc: '',
      liveUrl: '',
      pdfBase64: '',
      pageImages: [],
      blobUrl: '',
      enlarged: false,
      pdfZoom: 1,
      error: '',
      returnModal
    };
    render();

    const applyPdfBytes = (buf) => {
      const b64 = arrayBufferToBase64(buf);
      let pageImages = [];
      if (root.SKITAndroid && typeof root.SKITAndroid.renderPdfPagesJson === 'function') {
        try {
          pageImages = JSON.parse(root.SKITAndroid.renderPdfPagesJson(b64) || '[]');
        } catch (_) {
          pageImages = [];
        }
      }
      const blobUrl = (!pageImages.length && !root.SKITAndroid && typeof URL.createObjectURL === 'function')
        ? URL.createObjectURL(new Blob([buf], { type: 'application/pdf' }))
        : '';
      State.modal = { ...State.modal, loading: false, kind: 'pdf', pdfBase64: b64, pageImages, blobUrl };
    };

    try {
      const { contentType: ct, buffer: buf } = await ERP.Parser.fetchRaw(url);
      const head = new Uint8Array(buf.slice(0, 5));
      const isPdfMagic = head.length >= 4 && head[0] === 0x25 && head[1] === 0x50 && head[2] === 0x44 && head[3] === 0x46;
      const isPdf = ct.includes('application/pdf') || isPdfMagic;

      if (!State.modal || State.modal.type !== 'receipt' || State.modal.url !== url) return;

      if (isPdf) {
        applyPdfBytes(buf);
      } else {
        const text = new TextDecoder('utf-8').decode(buf);
        const embedded = detectEmbeddedReceiptTarget(text, url);
        if (embedded && embedded.base64Pdf) {
          applyPdfBytes(base64ToUint8Array(embedded.base64Pdf));
          render();
          return;
        }
        if (embedded && embedded.url && _depth < 2) {
          return openReceiptPreview({ url: embedded.url, receiptNo, title, meta }, _depth + 1);
        }
        const extracted = extractReceiptHtml(text);
        if (extracted.hasContent) {
          State.modal = { ...State.modal, loading: false, kind: 'html', htmlDoc: extracted.htmlDoc };
        } else {
          State.modal = { ...State.modal, loading: false, kind: 'live-frame', liveUrl: url, htmlDoc: extracted.htmlDoc };
        }
      }
    } catch (err) {
      if (!State.modal || State.modal.type !== 'receipt') return;
      State.modal = { ...State.modal, loading: false, error: err && err.message ? err.message : 'Network error' };
    }
    render();
  }

  function receiptFileBase(m) {
    const raw = (m && (m.receiptNo || m.title)) || 'fee';
    return `SKIT-Receipt-${String(raw).replace(/[^a-zA-Z0-9_-]+/g, '_').replace(/^_+|_+$/g, '') || 'fee'}`;
  }

  function getReceiptPrintableHtml(m) {
    if (m && m.kind === 'live-frame') {
      try {
        const fr = document.querySelector('iframe[data-live-receipt-frame]');
        if (fr && fr.contentDocument && fr.contentDocument.documentElement) {
          return extractReceiptHtml(fr.contentDocument.documentElement.outerHTML).htmlDoc;
        }
      } catch (_) {}
    }
    return (m && m.htmlDoc) || '';
  }

  function downloadReceiptToDevice(m) {
    if (!m || m.loading || m.error) return;
    const base = receiptFileBase(m);
    if (m.kind === 'pdf' && m.pdfBase64) {
      if (root.SKITAndroid && typeof root.SKITAndroid.saveBase64ToDownloads === 'function') {
        root.SKITAndroid.saveBase64ToDownloads(m.pdfBase64, `${base}.pdf`, 'application/pdf');
        return;
      }
      const href = m.blobUrl || `data:application/pdf;base64,${m.pdfBase64}`;
      const a = document.createElement('a');
      a.href = href;
      a.download = `${base}.pdf`;
      a.click();
      toast(`Downloading ${base}.pdf`);
      return;
    }
    const htmlDoc = getReceiptPrintableHtml(m);
    if ((m.kind === 'html' || m.kind === 'live-frame') && htmlDoc) {
      if (root.SKITAndroid && typeof root.SKITAndroid.saveHtmlAsPdfToDownloads === 'function') {
        root.SKITAndroid.saveHtmlAsPdfToDownloads(htmlDoc, `${base}.pdf`);
        return;
      }
      const url = URL.createObjectURL(new Blob([htmlDoc], { type: 'text/html' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = `${base}.html`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      toast(`Saved ${base}.html`);
    }
  }

  async function shareReceiptPreview(m) {
    if (!m || m.loading || m.error) return;
    const base = receiptFileBase(m);
    const shareTitle = `SKIT Fee Receipt ${m.receiptNo || ''}`.trim();
    if (m.kind === 'pdf' && m.pdfBase64) {
      if (root.SKITAndroid && typeof root.SKITAndroid.shareBase64File === 'function') {
        root.SKITAndroid.shareBase64File(m.pdfBase64, `${base}.pdf`, 'application/pdf', shareTitle);
        return;
      }
      try {
        const bin = atob(m.pdfBase64);
        const arr = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        const file = new File([arr], `${base}.pdf`, { type: 'application/pdf' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ title: shareTitle, files: [file] });
          return;
        }
      } catch (_) {}
    } else if (m.kind === 'html' || m.kind === 'live-frame') {
      const htmlDoc = getReceiptPrintableHtml(m);
      if (htmlDoc && root.SKITAndroid && typeof root.SKITAndroid.shareHtmlAsPdf === 'function') {
        root.SKITAndroid.shareHtmlAsPdf(htmlDoc, `${base}.pdf`, shareTitle);
        return;
      }
    }
    if (navigator.share && m.url) {
      try {
        await navigator.share({ title: shareTitle, text: m.meta || shareTitle, url: m.url });
        return;
      } catch (_) {}
    }
    if (m.url && navigator.clipboard) {
      navigator.clipboard.writeText(m.url).then(() => toast('Receipt link copied to share')).catch(() => toast('Share unavailable on this browser'));
    }
  }

  function renderThemeProfileAvatar(labelHtml) {
    const pal = State.themePalette || 'classic';
    const sub = pal === 'anime' ? (['rpg', 'space', 'manga'].includes(State.animeStyle) ? State.animeStyle : 'rpg') : pal;
    if (State.minimalMode) {
      return `<span class="erp-av-label">${labelHtml}</span>`;
    }
    let stageSvg = '';
    if (sub === 'rpg') {
      stageSvg = `
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle class="erp-av-sys-ring" cx="18" cy="18" r="15" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="10 4 3 4" opacity="0.9"/>
          <polygon class="erp-av-sys-core" points="18,4 29,18 18,32 7,18" stroke="#a855f7" stroke-width="1.2" fill="rgba(56,189,248,0.18)" opacity="0.92"/>
        </svg>`;
    } else if (sub === 'space') {
      stageSvg = `
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle class="erp-av-radar" cx="18" cy="18" r="14.5" stroke="#22d3ee" stroke-width="1.1" stroke-dasharray="6 3 2 3" opacity="0.82"/>
          <polygon class="erp-av-ship" points="18,7 24,25 18,21 12,25" stroke="#7dd3fc" stroke-width="1.15" fill="rgba(34,211,238,0.22)" stroke-linejoin="round"/>
        </svg>`;
    } else if (sub === 'manga') {
      stageSvg = `
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle class="erp-av-manga-ring" cx="18" cy="18" r="14.5" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2.5"/>
          <polygon class="erp-av-manga-star" points="18,5 20.5,14 29.5,14 22,19.5 24.5,28.5 18,23 11.5,28.5 14,19.5 6.5,14 15.5,14" stroke="#dc2626" stroke-width="1.1" fill="rgba(220,38,38,0.16)" opacity="0.9"/>
        </svg>`;
    } else if (sub === 'apple') {
      stageSvg = `
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle class="erp-av-apple-ring" cx="18" cy="18" r="15" stroke="url(#erpAvAppleGrad)" stroke-width="2" stroke-dasharray="28 14 10 12" stroke-linecap="round"/>
          <rect class="erp-av-apple-sheen" x="-8" y="4" width="10" height="32" rx="5" fill="#ffffff" opacity="0.45" transform="rotate(25 18 18)"/>
          <defs>
            <linearGradient id="erpAvAppleGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#38bdf8"/>
              <stop offset="50%" stop-color="#ffffff"/>
              <stop offset="100%" stop-color="#a855f7"/>
            </linearGradient>
          </defs>
        </svg>`;
    } else {
      stageSvg = `
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle class="erp-av-classic-ring" cx="18" cy="18" r="15" stroke="#93c5fd" stroke-width="1.8" stroke-dasharray="20 12 8 12" stroke-linecap="round"/>
          <circle class="erp-av-classic-pulse" cx="18" cy="18" r="12" stroke="#ffffff" stroke-width="1" opacity="0.45"/>
        </svg>`;
    }
    return `<span class="erp-av-stage" data-av-theme="${esc(sub)}" aria-hidden="true">${stageSvg}</span><span class="erp-av-label">${labelHtml}</span>`;
  }

  function renderLoginGate() {
    return `
      <header class="erp-topbar">
        <div class="erp-topbar-left">
          <div class="erp-top-avatar" data-av-theme="${esc((State.themePalette === 'anime') ? (State.animeStyle || 'swords') : (State.themePalette || 'classic'))}" aria-hidden="true">${renderThemeProfileAvatar(ERP.icon('lock', 15))}</div>
          <span class="erp-top-title">SKIT ERP++</span>
        </div>
        <div class="erp-topbar-actions">
          <button class="erp-icon-btn" data-toggle-theme aria-label="Toggle theme" title="Theme: ${esc(State.themeMode)}">
            ${ERP.icon(State.themeMode === 'auto' ? 'monitor' : (getResolvedTheme() === 'dark' ? 'moon' : 'sun'), 17)}
          </button>
        </div>
      </header>

      <main class="erp-main">
        <section class="erp-navy-hero" style="padding-top:18px;padding-bottom:46px;">
          <div style="width:62px;height:62px;margin:0 auto 12px;border-radius:18px;background:var(--electric);display:grid;place-items:center;color:#fff;box-shadow:0 10px 28px rgba(0,102,255,0.4);">
            ${ERP.icon('lock', 28)}
          </div>
          <h1 class="erp-navy-metric" style="font-size:24px;">Sign In Required</h1>
          <div class="erp-navy-sub" style="margin-bottom:0;">Log in with your SKIT College ERP account to load your live portal.</div>
        </section>

        <div class="erp-sheet">
          <div class="erp-card">
            <div class="erp-card-header">
              <h3 class="erp-card-title">${ERP.icon('sparkles', 17)} Android App Setup</h3>
            </div>
            <p class="erp-subtitle" style="margin:0 0 12px;line-height:1.5;">
              No student data is displayed until you sign in inside the SKIT ERP++ Android app (<code>android-wrapper</code>).
            </p>
            <div class="erp-list" style="margin-bottom:12px;">
              <div class="erp-list-item">
                <div class="erp-item-main">
                  <div class="erp-item-title">1. Build &amp; Install the Android APK</div>
                  <div class="erp-item-meta">Open <code>android-wrapper/</code> in Android Studio or build via the included GitHub Actions workflow.</div>
                </div>
              </div>
              <div class="erp-list-item">
                <div class="erp-item-main">
                  <div class="erp-item-title">2. Sign in on erp.skit.ac.in</div>
                  <div class="erp-item-meta">Pass Cloudflare verification and log in with your college Registration Number &amp; Password.</div>
                </div>
              </div>
              <div class="erp-list-item">
                <div class="erp-item-main">
                  <div class="erp-item-title">3. Automatic Live iOS UI &amp; Lock-Screen Alerts</div>
                  <div class="erp-item-meta">The app injects the redesigned UI, 4-min class venue alerts, charts, and OLED dark mode automatically.</div>
                </div>
              </div>
            </div>
            <a class="erp-btn erp-btn-primary erp-btn-block" href="https://erp.skit.ac.in/signin/index">
              ${ERP.icon('external', 16)} Open SKIT Login (erp.skit.ac.in)
            </a>
          </div>
        </div>
      </main>
    `;
  }

  function render() {
    applyTheme();
    const mount = document.getElementById('skit-erp-plus-root');
    if (!mount) return;

    // Never expose any portal info or default data unless signed in on erp.skit.ac.in
    if (!State.isLive) {
      mount.innerHTML = renderLoginGate();
      return;
    }

    // Preserve active input focus + cursor across re-renders
    const active = document.activeElement;
    const focusAttr = active && active.getAttribute ? active.getAttribute('data-bind-input') : null;
    const focusId = active ? active.id : '';
    const selStart = active && typeof active.selectionStart === 'number' ? active.selectionStart : null;

    const prevMain = mount.querySelector('.erp-main');
    const prevScroll = prevMain ? prevMain.scrollTop : 0;

    const meta = routeMeta(State.route);
    const viewFn = ERP.Views[State.route] || ERP.Views.dashboard;
    const isLoading = !!State.loading[State.route];
    const bottomRoutes = State.minimalMode
      ? ERP.ROUTES.filter((r) => r.id === 'dashboard')
      : (State.googleWorkspaceEnabled
          ? ERP.ROUTES.filter((r) => r.bottomNav)
          : ['dashboard', 'routine', 'notice', 'attendance'].map((id) => routeMeta(id)));
    const dashProf = (State.data.dashboard && State.data.dashboard.profileSummary) || State.data.profile || { name: State.shell.userName || '' };
    const topName = dashProf.name || State.shell.userName || 'SK';

    const nowTs = Date.now();
    const curTabKey = `${State.ui.attTab}|${State.ui.routineDay}|${State.ui.profTab}|${State.ui.feeTab}|${State.ui.noticeCat}|${State.ui.msgTab}`;
    const routeChanged = lastAnimRoute !== State.route;
    const tabChanged = !routeChanged && lastAnimTab !== null && lastAnimTab !== curTabKey;
    const animDisabled = !!State.minimalMode || !!State.lighterMode;
    if ((routeChanged || tabChanged) && !animDisabled) {
      routeAnimUntil = nowTs + 280;
      setTimeout(() => {
        const m = document.getElementById('skit-erp-plus-root');
        if (m && Date.now() >= routeAnimUntil) m.classList.remove('is-route-anim');
      }, 290);
    }
    const curModalType = State.modal ? State.modal.type : null;
    const modalChanged = !!curModalType && curModalType !== lastAnimModal;
    if (modalChanged && !animDisabled) {
      modalAnimUntil = nowTs + 250;
      setTimeout(() => {
        const m = document.getElementById('skit-erp-plus-root');
        if (m && Date.now() >= modalAnimUntil) m.classList.remove('is-modal-anim');
      }, 260);
    }
    if (!curModalType) modalAnimUntil = 0;
    lastAnimRoute = State.route;
    lastAnimTab = curTabKey;
    lastAnimModal = curModalType;
    mount.classList.toggle('is-route-anim', !animDisabled && nowTs < routeAnimUntil);
    mount.classList.toggle('is-modal-anim', !animDisabled && nowTs < modalAnimUntil);
    const showKatanaSlash = (routeChanged || tabChanged) && State.themePalette === 'anime' && !animDisabled;

    const activeNotifList = getActiveNotifications();
    const calloutsLen = getActiveCallouts().length;
    const attDropReport = computeAttendanceDropReport();
    const attDropBadge = attDropReport.isAlert ? 1 : 0;
    const updateBadge = (State.updateState && State.updateState.available) ? 1 : 0;
    const notifBadgeCount = (activeNotifList.length > 0 ? (activeNotifList.length + calloutsLen) : (State.shell.notifCount || 0)) + updateBadge + attDropBadge;
    const isGoogleRoute = State.route === 'gmail' || State.route === 'classroom';
    mount.classList.toggle('is-workspace', isGoogleRoute);

    mount.innerHTML = `
      <header class="erp-topbar">
        <div class="erp-topbar-left">
          <button class="erp-top-avatar" data-av-theme="${esc((State.themePalette === 'anime') ? (['rpg', 'space', 'manga'].includes(State.animeStyle) ? State.animeStyle : 'rpg') : (State.themePalette || 'classic'))}" data-route="profile" aria-label="Profile" title="Profile">
            ${renderThemeProfileAvatar(esc(ERP.UI.initials(topName)))}
          </button>
          <span class="erp-top-title">${esc(meta.title)}</span>
        </div>

        <div class="erp-topbar-actions">
          <button class="erp-mode-pill ${State.isOnline ? 'is-live' : 'is-offline'}" data-check-network title="Network status">
            <span class="erp-dot"></span>
            <span>${!State.isOnline ? 'Offline' : (isLoading ? 'Syncing' : 'Online')}</span>
          </button>
          <button class="erp-icon-btn erp-notif-btn ${(State.modal && State.modal.type === 'notifications') || State.route === 'notice' ? 'active' : ''}" data-open-modal="notifications" aria-label="Notifications" title="Notifications &amp; Notices">
            ${ERP.icon('bell', 17)}
            ${notifBadgeCount > 0 ? `<span class="erp-notif-badge">${notifBadgeCount > 9 ? '9+' : notifBadgeCount}</span>` : ''}
          </button>
          <button class="erp-icon-btn" data-toggle-theme aria-label="Toggle theme" title="Theme: ${esc(State.themeMode)}">
            ${ERP.icon(State.themeMode === 'auto' ? 'monitor' : (getResolvedTheme() === 'dark' ? 'moon' : 'sun'), 17)}
          </button>
        </div>
      </header>

      ${isLoading ? `<div class="erp-sync-bar" aria-label="Syncing"></div>` : ''}
      <main class="erp-main">
        ${viewFn({
          data: State.data,
          shell: State.shell,
          ui: State.ui,
          isLive: State.isLive,
          alertsEnabled: State.alertsEnabled,
          alertLeadMins: State.alertLeadMins,
          heroTiles: State.heroTiles,
          lighterMode: State.lighterMode,
          minimalMode: State.minimalMode,
          googleWorkspaceEnabled: State.googleWorkspaceEnabled,
          themeMode: State.themeMode,
          themePalette: State.themePalette,
          animeStyle: State.animeStyle,
          wallpaperId: State.wallpaperId,
          customWallpaper: State.customWallpaper,
          systemDark: isSystemDark(),
          deletedNotices: State.deletedNotices,
          loading: State.loading,
          usingOfflineCache: State.usingOfflineCache,
          attDropReport,
          hapticsEnabled: State.hapticsEnabled,
          attAlertsEnabled: State.attAlertsEnabled,
          attAlertThreshold: State.attAlertThreshold,
          appLockEnabled: State.appLockEnabled,
          savedWifi: State.savedWifi,
          rpgSave: State.rpgSave,
          spaceHi: State.spaceHi,
          updateRepo: State.updateRepo,
          updateState: State.updateState
        })}
      </main>

      <nav class="erp-bottomnav ${State.themePalette === 'anime' && !State.minimalMode ? `is-dock-${esc(State.animeStyle)}` : ''}" aria-label="Primary Mobile Navigation">
        ${(() => {
          const isRpgDock = State.themePalette === 'anime' && State.animeStyle === 'rpg' && !State.minimalMode;
          const isSpaceDock = State.themePalette === 'anime' && State.animeStyle === 'space' && !State.minimalMode;
          const isMangaDock = State.themePalette === 'anime' && State.animeStyle === 'manga' && !State.minimalMode;
          const appsBtn = `
            <button class="erp-bottom-btn erp-dock-apps ${State.modal && State.modal.type === 'search' ? 'active' : ''}" data-open-modal="search">
              <span class="erp-bottom-icon">${ERP.icon(isRpgDock ? 'sparkles' : (isMangaDock ? 'book' : 'grid'), 20)}</span>
              <span>${isRpgDock ? 'Skills' : (isMangaDock ? 'Chapters' : (isSpaceDock ? 'Sectors' : 'Apps'))}</span>
            </button>
          `;
          const routeBtns = bottomRoutes.map((r) => {
            const lbl = r.title === 'Fee Statement' ? 'Fees' : (isSpaceDock ? r.id.slice(0, 5).toUpperCase() : r.title);
            return `
              <button class="erp-bottom-btn ${State.route === r.id ? 'active' : ''}" data-route="${esc(r.id)}">
                <span class="erp-bottom-icon">${ERP.icon(r.icon, 20)}</span>
                <span>${esc(lbl)}</span>
              </button>
            `;
          });
          if (isRpgDock && routeBtns.length >= 2) {
            const mid = Math.floor(routeBtns.length / 2);
            return [...routeBtns.slice(0, mid), appsBtn, ...routeBtns.slice(mid)].join('');
          }
          return [...routeBtns, appsBtn].join('');
        })()}
      </nav>

      ${renderModal()}
    `;

    if (showKatanaSlash && document.body) {
      spawnAnimeTransitionFx(State.animeStyle || 'rpg');
    }
    syncSpaceGame();

    if (!routeChanged && prevScroll > 0) {
      const nextMain = mount.querySelector('.erp-main');
      if (nextMain) nextMain.scrollTop = prevScroll;
    }
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(syncNativeGoogleView);
      setTimeout(syncNativeGoogleView, 120);
    } else {
      syncNativeGoogleView();
    }

    // Restore focus if typing inside a bound input
    if (focusAttr || focusId) {
      const target = focusAttr
        ? mount.querySelector(`[data-bind-input="${focusAttr}"]`)
        : document.getElementById(focusId);
      if (target) {
        target.focus();
        if (selStart !== null && target.setSelectionRange) {
          try { target.setSelectionRange(selStart, selStart); } catch (_) {}
        }
      }
    }

    const activeTabs = mount.querySelectorAll('.erp-tabs .erp-tab.active');
    if (activeTabs.length) {
      requestAnimationFrame(() => {
        activeTabs.forEach((tabEl) => {
          const tabs = tabEl.parentElement;
          if (!tabs) return;
          tabs.scrollLeft = Math.max(0, tabEl.offsetLeft - (tabs.clientWidth - tabEl.offsetWidth) / 2);
        });
      });
    }
  }

  function bindGlobalEvents() {
    const mount = document.getElementById('skit-erp-plus-root');
    if (!mount || mount.dataset.bound === '1') return;
    mount.dataset.bound = '1';

    mount.addEventListener('error', (e) => {
      const img = e.target;
      if (img && img.tagName === 'IMG' && img.hasAttribute('data-fallback-init')) {
        const wrap = img.parentNode;
        const div = document.createElement('div');
        div.className = `erp-avatar ${img.getAttribute('data-fallback-cls') || ''}`;
        div.textContent = img.getAttribute('data-fallback-init') || 'S';
        img.replaceWith(div);
        const fab = wrap && wrap.querySelector ? wrap.querySelector('.erp-enlarge-fab') : null;
        if (fab && fab.remove) fab.remove();
      }
    }, true);

    mount.addEventListener('load', (e) => {
      const fr = e.target;
      if (fr && fr.tagName === 'IFRAME' && fr.hasAttribute('data-live-receipt-frame')) {
        try {
          const idoc = fr.contentDocument;
          if (!idoc || !idoc.head) return;
          const st = idoc.createElement('style');
          st.textContent = 'header,.main-header,aside,.main-sidebar,.control-sidebar,.sidebar,nav,.navbar,.breadcrumb,#skit-erp-plus-root{display:none!important;}body,.wrapper,.content-wrapper,.right-side,.content{margin:0!important;padding:8px!important;min-height:0!important;width:100%!important;background:#fff!important;color:#111!important;}';
          idoc.head.appendChild(st);
        } catch (_) {}
      }
    }, true);

    mount.addEventListener('click', async (e) => {
      if (e.target && e.target.hasAttribute && e.target.hasAttribute('data-close-backdrop')) {
        closeModal();
        return render();
      }
      const t = e.target.closest('[data-route],[data-google-nav],[data-check-update],[data-install-update],[data-download-latest],[data-share-app],[data-toggle-theme],[data-set-theme-mode],[data-set-palette],[data-set-anime-style],[data-set-wallpaper],[data-toggle-lighter],[data-toggle-minimal],[data-toggle-google-workspace],[data-toggle-haptics],[data-toggle-app-lock],[data-toggle-att-alerts],[data-set-att-threshold],[data-delete-notice],[data-restore-notices],[data-open-modal],[data-close-modal],[data-set-state],[data-toggle-state],[data-copy],[data-open-notice],[data-open-msg],[data-open-person],[data-open-media],[data-media-zoom],[data-toggle-enlarge-modal],[data-open-receipt],[data-receipt-download],[data-receipt-share],[data-load-folder],[data-classic-toggle],[data-toggle-alerts],[data-toggle-alert-min],[data-select-tile-slot],[data-assign-tile],[data-reset-tiles],[data-refresh-route],[data-calc-attendance],[data-clear-att-calc],[data-clear-att-sub],[data-toggle-calc],[data-check-network],[data-suggest-wifi-pw],[data-unlock-wifi-vault],[data-lock-wifi-vault],[data-share-wifi-creds],[data-copy-wifi-creds],[data-rpg-act],[data-space-toggle],[data-space-move],[data-space-fire]');
      if (!t) return;
      triggerHaptic('tap');

      if (t.hasAttribute('data-open-media')) {
        const src = t.getAttribute('data-open-media') || '';
        const title = t.getAttribute('data-media-title') || 'Image Preview';
        if (src) {
          State.modal = { type: 'media-preview', src, title, zoom: 1, returnModal: State.modal || null };
          return render();
        }
        return;
      }

      if (t.hasAttribute('data-media-zoom')) {
        if (State.modal && State.modal.type === 'media-preview') {
          State.modal = { ...State.modal, zoom: parseFloat(t.getAttribute('data-media-zoom')) || 1 };
          return render();
        }
        return;
      }

      if (t.hasAttribute('data-toggle-enlarge-modal')) {
        if (State.modal && State.modal.type === 'receipt') {
          State.modal = { ...State.modal, enlarged: !State.modal.enlarged };
          return render();
        }
        return;
      }

      if (t.hasAttribute('data-open-person')) {
        const [dirType, rawIdx] = String(t.getAttribute('data-open-person') || '').split(':');
        const idx = parseInt(rawIdx, 10);
        const ctx = { data: State.data, shell: State.shell, ui: State.ui };
        const entries = (ERP.Views && typeof ERP.Views.getDirectoryEntries === 'function')
          ? ERP.Views.getDirectoryEntries(ctx, dirType === 'staff')
          : [];
        const person = Number.isInteger(idx) ? entries[idx] : null;
        if (person) {
          State.modal = { type: 'person-detail', dirType, person };
          return render();
        }
        return;
      }

      if (t.hasAttribute('data-open-receipt')) {
        return openReceiptPreview({
          url: t.getAttribute('data-open-receipt'),
          receiptNo: t.getAttribute('data-receipt-no') || '',
          title: t.getAttribute('data-receipt-title') || '',
          meta: t.getAttribute('data-receipt-meta') || ''
        });
      }

      if (t.hasAttribute('data-receipt-download')) {
        return downloadReceiptToDevice(State.modal);
      }

      if (t.hasAttribute('data-receipt-share')) {
        return shareReceiptPreview(State.modal);
      }

      if (t.hasAttribute('data-toggle-calc')) {
        State.ui.attCalcOpen = !State.ui.attCalcOpen;
        if (State.ui.attCalcOpen) {
          const subs = getErpAttendanceSubjects();
          State.ui.attCalcResult = recomputeAttendanceCalc();
          if (!subs.length && State.isLive) {
            loadRouteData(State.ui.attTab === 'individual' ? 'attendance-all' : 'attendance', true);
            if (!State.data.attendanceAll) loadRouteData('attendance-all', true);
          }
        }
        return render();
      }

      if (t.hasAttribute('data-check-network')) {
        await checkConnectivity(true);
        return render();
      }

      if (t.hasAttribute('data-calc-attendance')) {
        const subs = getErpAttendanceSubjects();
        State.ui.attCalcResult = recomputeAttendanceCalc();
        if (!subs.length) {
          if (State.isLive) {
            loadRouteData(State.ui.attTab === 'individual' ? 'attendance-all' : 'attendance', true);
          } else {
            toast('No ERP attendance records loaded yet.');
          }
        }
        return render();
      }
      if (t.hasAttribute('data-clear-att-calc')) {
        State.ui.attSummarySim = {};
        State.ui.attSubjectSims = {};
        State.ui.attCalcResult = recomputeAttendanceCalc();
        toast('Cleared all calculator inputs');
        return render();
      }
      if (t.hasAttribute('data-clear-att-sub')) {
        const subId = t.getAttribute('data-clear-att-sub');
        if (subId && State.ui.attSubjectSims) {
          delete State.ui.attSubjectSims[subId];
        }
        State.ui.attCalcResult = recomputeAttendanceCalc();
        toast('Cleared subject inputs');
        return render();
      }

      if (t.hasAttribute('data-refresh-route')) {
        const rid = t.getAttribute('data-refresh-route');
        loadRouteData(rid, true);
        return;
      }

      if (t.hasAttribute('data-select-tile-slot')) {
        State.ui.editTileSlot = parseInt(t.getAttribute('data-select-tile-slot'), 10) || 0;
        return render();
      }
      if (t.hasAttribute('data-assign-tile')) {
        const idx = Number.isInteger(State.ui.editTileSlot) ? State.ui.editTileSlot : 0;
        const id = t.getAttribute('data-assign-tile');
        State.heroTiles[idx] = id;
        localStorage.setItem('skit_erp_hero_tiles', JSON.stringify(State.heroTiles));
        const meta = resolveShortcutMeta(id);
        toast(`Slot ${idx + 1} set to ${meta.title}`);
        return render();
      }
      if (t.hasAttribute('data-reset-tiles')) {
        State.heroTiles = (ERP.DEFAULT_HERO_TILES || ['routine', 'marks', 'event-qr', '__all_apps__']).slice();
        localStorage.setItem('skit_erp_hero_tiles', JSON.stringify(State.heroTiles));
        toast('Dashboard icons reset to default.');
        return render();
      }

      if (t.hasAttribute('data-toggle-alerts')) {
        if (!State.alertsEnabled) {
          const perm = await ERP.Schedule.requestAlertPermission();
          State.alertsEnabled = true;
          localStorage.setItem('skit_erp_alerts', '1');
          ERP.Schedule.syncAndroidNativeAlarms(State.data.routine, State.alertsEnabled, State.alertLeadMins);
          toast(perm === 'granted' ? 'Pre-class venue alerts enabled!' : 'In-app alerts ON (allow browser notifications for lock screen)');
        } else {
          State.alertsEnabled = false;
          localStorage.setItem('skit_erp_alerts', '0');
          toast('Class venue alerts paused.');
        }
        return render();
      }
      if (t.hasAttribute('data-toggle-alert-min')) {
        const min = parseInt(t.getAttribute('data-toggle-alert-min'), 10);
        if ([10, 5, 4, 2, 1].includes(min)) {
          const cur = Array.isArray(State.alertLeadMins) ? State.alertLeadMins.slice() : [4];
          const next = cur.includes(min) ? cur.filter((x) => x !== min) : [...cur, min];
          State.alertLeadMins = [10, 5, 4, 2, 1].filter((m) => next.includes(m));
          localStorage.setItem('skit_erp_alert_mins', JSON.stringify(State.alertLeadMins));
          ERP.Schedule.syncAndroidNativeAlarms(State.data.routine, State.alertsEnabled, State.alertLeadMins);
          toast(State.alertLeadMins.length ? `Alert times: ${State.alertLeadMins.map((m) => `${m}m`).join(', ')} before` : 'No alert times selected');
        }
        return render();
      }

      if (t.hasAttribute('data-toggle-drawer')) {
        State.drawerOpen = !State.drawerOpen;
        return render();
      }
      if (t.hasAttribute('data-close-drawer')) {
        State.drawerOpen = false;
        return render();
      }
      if (t.hasAttribute('data-toggle-theme')) {
        const order = ['light', 'dark', 'auto'];
        const next = order[(order.indexOf(State.themeMode) + 1) % order.length];
        State.themeMode = next;
        toast(next === 'auto' ? `Theme: Auto (System · ${isSystemDark() ? 'Dark' : 'Light'})` : `Theme: ${next === 'dark' ? 'Dark' : 'Light'}`);
        return render();
      }
      if (t.hasAttribute('data-set-theme-mode')) {
        const mode = t.getAttribute('data-set-theme-mode');
        if (mode === 'auto' || mode === 'light' || mode === 'dark') {
          State.themeMode = mode;
          toast(mode === 'auto' ? `Theme: Auto (System · ${isSystemDark() ? 'Dark' : 'Light'})` : `Theme: ${mode === 'dark' ? 'Dark' : 'Light'}`);
          return render();
        }
      }
      if (t.hasAttribute('data-set-palette')) {
        State.themePalette = t.getAttribute('data-set-palette') || 'classic';
        const th = (ERP.THEMES || []).find((x) => x.id === State.themePalette);
        if (th) toast(`Theme: ${th.name}`);
        return render();
      }
      if (t.hasAttribute('data-rpg-act')) {
        handleRpgAction(t.getAttribute('data-rpg-act'));
        return;
      }
      if (t.hasAttribute('data-space-toggle')) {
        State.ui.spaceActive = !State.ui.spaceActive;
        triggerHaptic('tick');
        return render();
      }
      if (t.hasAttribute('data-space-move')) {
        const dir = parseInt(t.getAttribute('data-space-move') || '0', 10);
        spaceSteer(dir);
        return;
      }
      if (t.hasAttribute('data-space-fire')) {
        spacePulseFire();
        return;
      }
      if (t.hasAttribute('data-set-anime-style')) {
        const styleId = t.getAttribute('data-set-anime-style') || 'rpg';
        State.animeStyle = styleId;
        State.wallpaperId = styleId;
        const st = (ERP.ANIME_STYLES || []).find((s) => s.id === styleId);
        toast(st ? `Anime: ${st.name} · ${st.fxName}` : 'Anime style updated');
        render();
        if (!State.minimalMode && !State.lighterMode && State.themePalette === 'anime') spawnAnimeTransitionFx(styleId);
        return;
      }
      if (t.hasAttribute('data-set-wallpaper')) {
        State.wallpaperId = t.getAttribute('data-set-wallpaper') || State.animeStyle || 'rpg';
        const wp = (ERP.ANIME_STYLES || []).find((w) => w.id === State.wallpaperId);
        toast(`Wallpaper: ${wp ? wp.name : 'Own'}`);
        return render();
      }
      if (t.hasAttribute('data-toggle-lighter')) {
        State.lighterMode = !State.lighterMode;
        toast(State.lighterMode ? 'Lighter mode enabled' : 'Lighter mode disabled');
        return render();
      }
      if (t.hasAttribute('data-toggle-minimal')) {
        State.minimalMode = !State.minimalMode;
        if (State.minimalMode && State.modal && State.modal.type === 'edit-shortcuts') closeModal();
        toast(State.minimalMode ? 'Minimal mode enabled' : 'Minimal mode disabled');
        return render();
      }
      if (t.hasAttribute('data-toggle-google-workspace')) {
        State.googleWorkspaceEnabled = !State.googleWorkspaceEnabled;
        localStorage.setItem('skit_erp_google_enabled', State.googleWorkspaceEnabled ? '1' : '0');
        if (!State.googleWorkspaceEnabled && (State.route === 'gmail' || State.route === 'classroom')) {
          State.route = 'dashboard';
          if (root.SKITAndroid && typeof root.SKITAndroid.hideGoogleView === 'function') {
            try { root.SKITAndroid.hideGoogleView(); } catch (_) {}
          }
        }
        toast(State.googleWorkspaceEnabled ? 'Gmail & Classroom added to dock' : 'Gmail & Classroom hidden (Notices shown)');
        return render();
      }
      if (t.hasAttribute('data-toggle-haptics')) {
        State.hapticsEnabled = !State.hapticsEnabled;
        localStorage.setItem('skit_erp_haptics', State.hapticsEnabled ? '1' : '0');
        if (State.hapticsEnabled) triggerHaptic('heavy');
        toast(State.hapticsEnabled ? 'Haptic feedback enabled' : 'Haptic feedback disabled');
        return render();
      }
      if (t.hasAttribute('data-toggle-att-alerts')) {
        State.attAlertsEnabled = !State.attAlertsEnabled;
        localStorage.setItem('skit_erp_att_alerts', State.attAlertsEnabled ? '1' : '0');
        if (State.attAlertsEnabled) checkAndNotifyAttendanceDrop();
        toast(State.attAlertsEnabled ? `Attendance drop alerts ON (below ${State.attAlertThreshold}%)` : 'Attendance drop alerts paused');
        syncAndroidWidgets();
        return render();
      }
      if (t.hasAttribute('data-set-att-threshold')) {
        const th = parseInt(t.getAttribute('data-set-att-threshold'), 10);
        if (th >= 50 && th <= 99) {
          State.attAlertThreshold = th;
          localStorage.setItem('skit_erp_att_threshold', String(th));
          localStorage.removeItem('skit_erp_att_notif_sig');
          checkAndNotifyAttendanceDrop();
          syncAndroidWidgets();
          toast(`Attendance warning threshold set to ${th}%`);
        }
        return render();
      }
      if (t.hasAttribute('data-toggle-app-lock')) {
        const nextLock = !State.appLockEnabled;
        if (nextLock && typeof root !== 'undefined' && root.SKITAndroid && typeof root.SKITAndroid.isDeviceLockSecure === 'function') {
          try {
            if (!root.SKITAndroid.isDeviceLockSecure()) {
              toast('Set a fingerprint, face unlock, or screen lock in Android Settings first');
              return render();
            }
          } catch (_) {}
        }
        State.appLockEnabled = nextLock;
        localStorage.setItem('skit_erp_app_lock', nextLock ? '1' : '0');
        if (typeof root !== 'undefined' && root.SKITAndroid && typeof root.SKITAndroid.setAppLockEnabled === 'function') {
          try { root.SKITAndroid.setAppLockEnabled(nextLock); } catch (_) {}
        }
        toast(nextLock ? 'App Lock enabled · Required next time you open SKIT ERP++' : 'App Lock turned off');
        return render();
      }
      if (t.hasAttribute('data-delete-notice')) {
        e.stopPropagation();
        const key = t.getAttribute('data-delete-notice');
        if (key && !State.deletedNotices.includes(key)) {
          State.deletedNotices = [...State.deletedNotices, key];
          localStorage.setItem('skit_erp_deleted_notices', JSON.stringify(State.deletedNotices));
        }
        if (State.modal && State.modal.type === 'notice-detail') closeModal();
        toast('Notice deleted');
        return render();
      }
      if (t.hasAttribute('data-restore-notices')) {
        State.deletedNotices = [];
        localStorage.setItem('skit_erp_deleted_notices', '[]');
        toast('Deleted notices restored');
        return render();
      }
      if (t.hasAttribute('data-close-modal')) {
        closeModal();
        return render();
      }
      if (t.hasAttribute('data-check-update')) {
        await checkForAppUpdate(true);
        return;
      }
      if (t.hasAttribute('data-install-update')) {
        startAppUpdateInstall();
        return;
      }
      if (t.hasAttribute('data-download-latest')) {
        const info = getShareAppDetails();
        if (root.SKITAndroid && typeof root.SKITAndroid.downloadAndInstallUpdate === 'function') {
          toast(`Downloading v${info.latestVer}...`);
          try { root.SKITAndroid.downloadAndInstallUpdate(info.apkUrl, info.latestVer); return; } catch (_) {}
        }
        window.open(info.apkUrl, '_blank', 'noopener');
        return;
      }
      if (t.hasAttribute('data-share-app')) {
        const info = getShareAppDetails();
        const shareMsg = `Download SKIT ERP++ (v${info.latestVer}) — Fast SKIT ERP app with live 5s attendance & calculator:\n${info.apkUrl}`;
        if (root.SKITAndroid && typeof root.SKITAndroid.shareText === 'function') {
          try {
            root.SKITAndroid.shareText(`SKIT ERP++ v${info.latestVer}`, shareMsg);
            return;
          } catch (_) {}
        }
        if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
          navigator.share({ title: `SKIT ERP++ v${info.latestVer}`, text: shareMsg, url: info.apkUrl }).catch(() => {});
          return;
        }
        navigator.clipboard?.writeText(shareMsg).then(() => toast('App link copied to share!')).catch(() => toast(info.apkUrl));
        return;
      }

      if (t.hasAttribute('data-google-nav')) {
        const act = t.getAttribute('data-google-nav');
        const m = routeMeta(State.route);
        if (root.SKITAndroid && typeof root.SKITAndroid.googleNavAction === 'function') {
          try {
            const res = root.SKITAndroid.googleNavAction(act, m.erpPath || '');
            if (act === 'back' && res === 'at_root') {
              navigate('dashboard');
            }
          } catch (_) {}
        } else if (act === 'back') {
          navigate('dashboard');
        }
        return;
      }

      if (t.hasAttribute('data-open-modal')) {
        const type = t.getAttribute('data-open-modal');
        if (type === 'edit-shortcuts' && State.minimalMode) return;
        if (type === 'search') State.ui.cmdQ = '';
        State.modal = { type };
        if (type === 'notifications' && State.isLive && !State.data.notices) {
          loadRouteData('notice');
        }
        if (type === 'share-app' && !(State.updateState && State.updateState.remote)) {
          checkForAppUpdate(false);
        }
        render();
        return;
      }
      if (t.hasAttribute('data-set-state')) {
        const [k, ...rest] = t.getAttribute('data-set-state').split(':');
        State.ui[k] = rest.join(':');
        if ((k === 'attCalcMode' || k === 'attTab') && State.ui.attCalcOpen) {
          State.ui.attCalcResult = recomputeAttendanceCalc();
        }
        if (!t.hasAttribute('data-route')) return render();
      }
      if (t.hasAttribute('data-toggle-state')) {
        const k = t.getAttribute('data-toggle-state');
        State.ui[k] = !State.ui[k];
        return render();
      }
      if (t.hasAttribute('data-copy')) {
        const val = t.getAttribute('data-copy');
        navigator.clipboard?.writeText(val).then(() => toast(`Copied: ${val}`)).catch(() => toast(val));
        return;
      }
      if (t.hasAttribute('data-suggest-wifi-pw')) {
        const pick = (pool) => {
          if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
            const buf = new Uint32Array(1);
            crypto.getRandomValues(buf);
            return pool[buf[0] % pool.length];
          }
          return pool[Math.floor(Math.random() * pool.length)];
        };
        const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
        const lower = 'abcdefghijkmnpqrstuvwxyz';
        const digits = '23456789';
        const symbols = '@$!%*?&';
        const all = upper + lower + digits + symbols;
        const chars = [
          pick(upper), pick(upper),
          pick(lower), pick(lower),
          pick(digits), pick(digits),
          pick(symbols), pick(symbols)
        ];
        while (chars.length < 12) chars.push(pick(all));
        for (let i = chars.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [chars[i], chars[j]] = [chars[j], chars[i]];
        }
        State.ui.wifiDraft = chars.join('');
        State.ui.wifiShowDraft = true;
        triggerHaptic('tick');
        toast('Strong Wi-Fi password suggested');
        return render();
      }
      if (t.hasAttribute('data-unlock-wifi-vault')) {
        if (!State.savedWifi || !State.savedWifi.password) return;
        if (!root.SKITAndroid || typeof root.SKITAndroid.requestSensitiveUnlock !== 'function') {
          toast('Device security lock is required to view saved Wi-Fi password');
          return;
        }
        try {
          if (typeof root.SKITAndroid.isDeviceLockSecure === 'function' && !root.SKITAndroid.isDeviceLockSecure()) {
            toast('Set a fingerprint, face unlock, or screen lock in Android Settings first');
            return;
          }
        } catch (_) {}
        root.__SKIT_SENSITIVE_AUTH_CB__ = (ok) => {
          try { delete root.__SKIT_SENSITIVE_AUTH_CB__; } catch (_) { root.__SKIT_SENSITIVE_AUTH_CB__ = null; }
          if (ok) {
            State.ui.wifiUnlocked = true;
            triggerHaptic('tap');
            toast('Wi-Fi password unlocked');
          } else {
            toast('Authentication cancelled');
          }
          render();
        };
        try {
          root.SKITAndroid.requestSensitiveUnlock();
        } catch (_) {
          toast('Unable to launch device lock');
        }
        return;
      }
      if (t.hasAttribute('data-lock-wifi-vault')) {
        State.ui.wifiUnlocked = false;
        return render();
      }
      if (t.hasAttribute('data-share-wifi-creds') || t.hasAttribute('data-copy-wifi-creds')) {
        if (!State.ui.wifiUnlocked || !State.savedWifi || !State.savedWifi.password) return;
        const prof = State.data.profile || { sections: [] };
        const fallbackUname = (State.data.wifiUser || ((prof.sections && prof.sections[0] && prof.sections[0].items.find((i) => /username/i.test(i.label))) || {}).value || 'student').toLowerCase();
        const uname = State.savedWifi.username || fallbackUname;
        const pw = State.savedWifi.password;
        const shareWithId = State.ui.wifiShareWithId !== false;
        const text = shareWithId
          ? `SKIT Campus Wi-Fi\nUsername: ${uname}\nPassword: ${pw}`
          : `SKIT Campus Wi-Fi Password: ${pw}`;
        if (t.hasAttribute('data-share-wifi-creds')) {
          if (root.SKITAndroid && typeof root.SKITAndroid.shareText === 'function') {
            try { root.SKITAndroid.shareText('SKIT Campus Wi-Fi', text); return; } catch (_) {}
          }
          if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
            navigator.share({ title: 'SKIT Campus Wi-Fi', text }).catch(() => {});
            return;
          }
        }
        navigator.clipboard?.writeText(text).then(() => toast(shareWithId ? 'Wi-Fi ID & Password copied!' : 'Wi-Fi Password copied!')).catch(() => toast(text));
        return;
      }
      if (t.hasAttribute('data-classic-toggle')) {
        sessionStorage.setItem('skit_erp_classic', '1');
        location.reload();
        return;
      }
      if (t.hasAttribute('data-load-folder')) {
        const [folder, path] = t.getAttribute('data-load-folder').split(':');
        State.ui.msgFolder = folder;
        if (State.isLive) {
          render();
          try {
            const { doc } = await ERP.Parser.fetchPage(path);
            State.data.conversations = ERP.Parser.parseConversations(doc);
          } catch (err) {
            toast(`Failed to load ${folder}`);
          }
        }
        return render();
      }
      if (t.hasAttribute('data-open-notice')) {
        const url = t.getAttribute('data-open-notice');
        const title = t.getAttribute('data-title');
        const date = t.getAttribute('data-date');
        const noticeKey = t.getAttribute('data-notice-key') || '';
        if (!State.isLive || !url || url === '#notice') {
          State.modal = { type: 'notice-detail', title, date, noticeKey, text: 'Open this notice in Live Mode on erp.skit.ac.in to view attached circular scans and PDF preview.', images: [] };
          return render();
        }
        State.modal = { type: 'notice-detail', title, date, noticeKey, loading: true };
        render();
        try {
          const { doc } = await ERP.Parser.fetchPage(url);
          const parsed = ERP.Parser.parseNoticeDetail(doc, url);
          State.modal = { type: 'notice-detail', ...parsed, title: parsed.title || title, date, noticeKey, loading: false };
        } catch (err) {
          State.modal = { type: 'notice-detail', title, date, noticeKey, text: 'Could not load notice details.', url, loading: false };
        }
        return render();
      }
      if (t.hasAttribute('data-open-msg')) {
        const url = t.getAttribute('data-open-msg');
        const title = t.getAttribute('data-title');
        if (!State.isLive || !url || url === '#conversation') {
          State.modal = { type: 'msg-detail', title, items: [] };
          return render();
        }
        State.modal = { type: 'msg-detail', title, loading: true };
        render();
        try {
          const { doc } = await ERP.Parser.fetchPage(url);
          const items = ERP.Parser.parseConversationDetail(doc);
          State.modal = { type: 'msg-detail', title, items, loading: false };
        } catch (_) {
          State.modal = { type: 'msg-detail', title, items: [], loading: false };
        }
        return render();
      }
      if (t.hasAttribute('data-route')) {
        const rid = t.getAttribute('data-route');
        if (rid === 'dashboard' && t.classList && t.classList.contains('erp-bottom-btn')) {
          const now = Date.now();
          if (now - dashLastTapAt > 2500) dashTapCount = 0;
          dashTapCount += 1;
          dashLastTapAt = now;
          if (dashTapCount >= 15) {
            dashTapCount = 0;
            openNyanEasterEgg();
            return;
          }
        } else {
          dashTapCount = 0;
        }
        navigate(rid, t.hasAttribute('data-set-state'));
      }
    });

    mount.addEventListener('input', (e) => {
      if (e.target.hasAttribute && e.target.hasAttribute('data-att-sum')) {
        const key = e.target.getAttribute('data-att-sum');
        State.ui.attSummarySim = State.ui.attSummarySim || {};
        State.ui.attSummarySim[key] = e.target.value;
        return;
      }
      if (e.target.hasAttribute && e.target.hasAttribute('data-att-sub')) {
        const [subId, field] = e.target.getAttribute('data-att-sub').split(':');
        State.ui.attSubjectSims = State.ui.attSubjectSims || {};
        State.ui.attSubjectSims[subId] = State.ui.attSubjectSims[subId] || {};
        State.ui.attSubjectSims[subId][field] = e.target.value;
        return;
      }
      const k = e.target.getAttribute && e.target.getAttribute('data-bind-input');
      if (!k) return;
      State.ui[k] = e.target.value;
      const zoneName = e.target.getAttribute('data-zone-target');
      const zoneEl = zoneName ? mount.querySelector(`[data-zone="${zoneName}"]`) : null;
      const ctx = {
        data: State.data,
        shell: State.shell,
        ui: State.ui,
        isLive: State.isLive,
        minimalMode: State.minimalMode,
        deletedNotices: State.deletedNotices
      };
      if (zoneEl) {
        if (zoneName === 'notices-list') zoneEl.innerHTML = ERP.Views.renderNoticesList(ctx);
        else if (zoneName === 'subjects-list') zoneEl.innerHTML = ERP.Views.renderSubjectsList(ctx);
        else if (zoneName === 'msg-list') zoneEl.innerHTML = ERP.Views.renderConversationsList(ctx);
        else if (zoneName === 'wifi-rules') zoneEl.innerHTML = ERP.Views.renderWifiRules(ctx);
        else if (zoneName === 'teacher-list') zoneEl.innerHTML = ERP.Views.renderDirectoryList(ctx, false);
        else if (zoneName === 'staff-list') zoneEl.innerHTML = ERP.Views.renderDirectoryList(ctx, true);
        else if (zoneName === 'cmd-results') zoneEl.innerHTML = renderSearchModalBody();
        else if (zoneName === 'shortcut-picker') {
          const bodyEl = mount.querySelector('[data-zone="edit-shortcuts-body"]');
          if (bodyEl) {
            const q = (State.ui.shortcutQ || '').toLowerCase();
            const slot = Number.isInteger(State.ui.editTileSlot) ? State.ui.editTileSlot : 0;
            const options = [
              { id: '__all_apps__', title: 'All Apps', category: 'Shortcut', icon: 'grid', keywords: 'apps drawer search' },
              ...ERP.ROUTES.filter((r) => !r.isActionModal)
            ].filter((r) => !q || `${r.title} ${r.category} ${r.keywords}`.toLowerCase().includes(q));
            zoneEl.innerHTML = options.map((r) => {
              const isSelected = State.heroTiles[slot] === r.id;
              return `<button class="erp-app-tile" style="${isSelected ? 'border-color:var(--electric);background:var(--electric-soft);' : ''}" data-assign-tile="${esc(r.id)}">
                ${ERP.icon(r.icon, 20)}
                <span>${esc(r.title)}</span>
              </button>`;
            }).join('');
          }
        }
        return;
      }
      if (k === 'attTarget') {
        if (State.ui.attCalcOpen) State.ui.attCalcResult = recomputeAttendanceCalc();
        return;
      }
      render();
    });

    mount.addEventListener('change', async (e) => {
      if (e.target.matches('[data-upload-wallpaper]')) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            try {
              const encodeImg = (maxSide, quality) => {
                const scale = Math.min(1, maxSide / Math.max(img.width || 1, img.height || 1));
                const w = Math.max(1, Math.round((img.width || 720) * scale));
                const h = Math.max(1, Math.round((img.height || 1280) * scale));
                const canvas = document.createElement('canvas');
                canvas.width = w;
                canvas.height = h;
                canvas.getContext('2d').drawImage(img, 0, 0, w, h);
                return canvas.toDataURL('image/jpeg', quality);
              };
              let dataUrl = encodeImg(1080, 0.82);
              try {
                localStorage.setItem('skit_erp_custom_bg', dataUrl);
              } catch (_) {
                dataUrl = encodeImg(720, 0.68);
                localStorage.setItem('skit_erp_custom_bg', dataUrl);
              }
              State.customWallpaper = dataUrl;
              State.wallpaperId = 'own';
              toast('Own wallpaper applied!');
              render();
            } catch (_) {
              toast('Image too large for storage — try a smaller image.');
            }
          };
          img.onerror = () => toast('Invalid image file.');
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
        return;
      }
      if (e.target.matches('[data-fee-session]') && State.isLive) {
        const sess = e.target.value;
        toast(`Loading session ${sess}...`);
        try {
          const body = new URLSearchParams({ acad_session: sess });
          const { doc } = await ERP.Parser.postPage('/fee/fee_statement', body);
          const parsed = ERP.Parser.parseFeeStatement(doc);
          if (parsed.sessions && parsed.sessions.length) {
            parsed.sessions.forEach((s) => { s.selected = (s.value === sess); });
          } else if (State.data.feeStatement && State.data.feeStatement.sessions) {
            parsed.sessions = State.data.feeStatement.sessions.map((s) => ({ ...s, selected: s.value === sess }));
          }
          State.data.feeStatement = parsed;
          render();
        } catch (_) {
          toast('Session filter reload failed.');
        }
      }
      if (e.target.matches('[data-gyan-subject]') && State.isLive && e.target.value) {
        const sub = encodeURIComponent(e.target.value);
        try {
          const { doc } = await ERP.Parser.fetchPage(`/vlectures/gyandan/${sub}`);
          State.data.gyandaan = ERP.Parser.parseGyandaan(doc);
          render();
        } catch (_) { toast('Could not load topics'); }
      }
      if (e.target.matches('[data-gyan-topic]') && State.isLive && e.target.value) {
        const subSel = mount.querySelector('[data-gyan-subject]');
        const sub = encodeURIComponent((subSel && subSel.value) || '');
        const topic = encodeURIComponent(e.target.value);
        try {
          const { doc } = await ERP.Parser.fetchPage(`/vlectures/gyandan/${sub}/${topic}`);
          State.data.gyandaan = ERP.Parser.parseGyandaan(doc);
          render();
        } catch (_) { toast('Could not load video'); }
      }
    });

    mount.addEventListener('submit', async (e) => {
      const form = e.target.closest('form[data-erp-form]');
      if (!form) return;
      e.preventDefault();

      if (form.hasAttribute('data-validate-password')) {
        const np = form.querySelector('[name="new_password"]').value;
        const rp = form.querySelector('[name="re_password"]').value;
        if (np !== rp) return toast('New password and confirmation do not match.');
      }

      const action = form.getAttribute('data-erp-form');
      if (action === '/wifi') {
        const pwVal = (form.querySelector('[name="password"]') || {}).value || '';
        const rulesOk = pwVal.length >= 10 && /[a-z]/.test(pwVal) && /[A-Z]/.test(pwVal) && /[0-9]/.test(pwVal) && /[@$!%*?&]/.test(pwVal);
        if (!rulesOk) {
          return toast('Password must meet all 5 Sophos rules (10+ chars, upper, lower, number, @$!%*?&).');
        }
      }

      if (!State.isLive) {
        toast('Preview Mode: Form validated! Enable Live Mode on erp.skit.ac.in to submit.');
        return;
      }

      const url = new URL(action, 'https://erp.skit.ac.in').href;
      try {
        const res = await fetch(url, {
          method: 'POST',
          credentials: 'include',
          body: new FormData(form)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        if (action === '/wifi') {
          const respHtml = await res.text().catch(() => '');
          if (/class="[^"]*alert-danger[^"]*"|password\s*(update|change|reset)\s*failed/i.test(respHtml)) {
            toast('Wi-Fi password reset failed on server.');
            return;
          }
          const unameVal = ((form.querySelector('[name="username"]') || {}).value || '').trim();
          const pwVal = (form.querySelector('[name="password"]') || {}).value || '';
          State.savedWifi = { username: unameVal, password: pwVal, updatedAt: new Date().toISOString() };
          try { localStorage.setItem('skit_erp_wifi_saved', JSON.stringify(State.savedWifi)); } catch (_) {}
          State.ui.wifiDraft = '';
          State.ui.wifiShowDraft = false;
          State.ui.wifiUnlocked = false;
          toast('Wi-Fi password updated & securely saved!');
        } else {
          toast('Submitted successfully!');
        }
        loadRouteData(State.route, true);
      } catch (err) {
        toast(`Submission failed: ${err.message}`);
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        State.modal = { type: 'search' };
        render();
        const inp = document.getElementById('erp-cmd-input');
        if (inp) inp.focus();
      } else if (e.key === 'Escape' && State.modal) {
        closeModal();
        render();
      }
    });
  }

  let dashTapCount = 0;
  let dashLastTapAt = 0;
  let nyanRafId = 0;
  let nyanTimers = [];

  function clearNyanTimers() {
    nyanTimers.forEach((id) => { try { clearTimeout(id); } catch (_) {} });
    nyanTimers = [];
  }

  function closeNyanEasterEgg(restoreBars = true) {
    clearNyanTimers();
    if (nyanRafId) {
      try { cancelAnimationFrame(nyanRafId); } catch (_) {}
      nyanRafId = 0;
    }
    const existing = document.getElementById('erp-nyan-overlay');
    if (existing) existing.remove();
    if (restoreBars) applyTheme();
  }

  function buildWavyRainbowSvg(offsetPhase) {
    const segs = 11;
    const segW = 20;
    const colors = ['#ff1e27', '#ff9900', '#ffff00', '#33ff00', '#0099ff', '#7b3fe4'];
    const stripeH = 10;
    let rects = '';
    for (let i = 0; i < segs; i++) {
      const waveY = Math.round(Math.sin(offsetPhase + i * 0.9) * 3.5);
      const x = i * segW;
      for (let c = 0; c < 6; c++) {
        const y = 8 + c * stripeH + waveY;
        rects += `<rect x="${x}" y="${y}" width="${segW + 1}" height="${stripeH}" fill="${colors[c]}"/>`;
      }
    }
    return rects;
  }

  function handleRpgAction(act) {
    const bosses = [
      { name: '8AM Lecture Imp', maxHp: 65, atk: 9 },
      { name: 'Crystal Cavern Wyvern', maxHp: 95, atk: 12 },
      { name: 'Pop-Quiz Mimic Lord', maxHp: 125, atk: 15 },
      { name: 'Viva Obsidian Dragon', maxHp: 165, atk: 18 },
      { name: 'End-Sem Void Lich', maxHp: 210, atk: 21 }
    ];
    const save = State.rpgSave || { stage: 1, xp: 0, gold: 50, wins: 0 };
    const stage = Math.max(1, save.stage || 1);
    const bossDef = bosses[(stage - 1) % bosses.length];
    const mult = 1 + Math.floor((stage - 1) / bosses.length) * 0.35;
    const bMaxHp = Math.round(bossDef.maxHp * mult);
    const bAtk = Math.round(bossDef.atk * mult);
    const attStr = ((State.data.attendance && State.data.attendance.banner) || '').match(/Aggregate\s*:\s*([\d.]+)/i);
    const attPct = attStr ? parseFloat(attStr[1]) : 75;
    const heroAtk = 14 + Math.round(Math.max(0, Math.min(100, attPct)) / 6);

    const cur = State.ui.rpgBattle || { stage, mHp: bMaxHp, pHp: 100, log: '' };
    let mHp = Math.max(0, Math.min(bMaxHp, Number.isFinite(cur.mHp) ? cur.mHp : bMaxHp));
    let pHp = Math.max(0, Math.min(100, Number.isFinite(cur.pHp) ? cur.pHp : 100));
    let log = cur.log || '';
    let flash = '';

    if (act === 'next' && mHp <= 0) {
      save.stage = stage + 1;
      save.xp = (save.xp || 0) + 35;
      save.gold = (save.gold || 0) + 25;
      save.wins = (save.wins || 0) + 1;
      State.rpgSave = { ...save };
      try { localStorage.setItem('skit_erp_rpg_save', JSON.stringify(State.rpgSave)); } catch (_) {}
      const nBoss = bosses[(save.stage - 1) % bosses.length];
      const nMult = 1 + Math.floor((save.stage - 1) / bosses.length) * 0.35;
      State.ui.rpgBattle = {
        stage: save.stage,
        mHp: Math.round(nBoss.maxHp * nMult),
        pHp: Math.min(100, pHp + 20),
        log: `Entered Floor ${save.stage}! ${nBoss.name} appeared!`,
        flash: 'win'
      };
      triggerHaptic('heavy');
      return render();
    }
    if (act === 'revive') {
      State.ui.rpgBattle = { stage, mHp: bMaxHp, pHp: 100, log: `Revived at Guild Shrine! Ready vs ${bossDef.name}.`, flash: 'heal' };
      return render();
    }
    if (mHp <= 0 || pHp <= 0) return;

    if (act === 'heal') {
      const healed = Math.min(100 - pHp, 34);
      pHp = Math.min(100, pHp + 34);
      const chip = Math.max(2, Math.round(bAtk * 0.55));
      pHp = Math.max(0, pHp - chip);
      log = `Potion +${healed} HP! ${bossDef.name} grazed you (-${chip} HP).`;
      flash = 'heal';
    } else {
      const isCrit = act === 'skill';
      const dmg = isCrit
        ? Math.round(heroAtk * 1.85) + Math.floor(Math.random() * 5)
        : Math.max(6, heroAtk + Math.floor(Math.random() * 7) - 3);
      mHp = Math.max(0, mHp - dmg);
      if (mHp <= 0) {
        log = `${isCrit ? 'Arcane Crit' : 'Strike'} dealt ${dmg} DMG! ${bossDef.name} defeated!`;
        flash = 'win';
        triggerHaptic('heavy');
      } else {
        const ret = Math.max(4, bAtk + Math.floor(Math.random() * 5) - 2);
        pHp = Math.max(0, pHp - ret);
        log = `${isCrit ? 'Arcane Crit' : 'Strike'} ${dmg} DMG · ${bossDef.name} hit -${ret} HP!`;
        flash = 'hit';
        triggerHaptic('tick');
      }
    }
    State.ui.rpgBattle = { stage, mHp, pHp, log, flash };
    render();
  }

  const SpaceGame = {
    rafId: 0,
    shipX: 180,
    bullets: [],
    enemies: [],
    stars: Array.from({ length: 34 }, (_, i) => ({
      x: (i * 53) % 360,
      y: (i * 37) % 176,
      sp: 0.4 + (i % 3) * 0.45,
      r: (i % 2) ? 1.4 : 0.9
    })),
    sparks: [],
    lastTick: 0,
    lastFire: 0,
    lastSpawn: 0
  };

  function spaceSteer(dir) {
    SpaceGame.shipX = Math.max(22, Math.min(338, SpaceGame.shipX + dir * 28));
    if (!State.ui.spaceActive) drawSpaceFrame(0);
  }

  function spacePulseFire() {
    if (!State.ui.spaceActive) {
      State.ui.spaceActive = true;
      render();
    }
    SpaceGame.bullets.push(
      { x: SpaceGame.shipX, y: 140, vx: 0, vy: -5.4, gold: true },
      { x: SpaceGame.shipX - 10, y: 146, vx: -1.1, vy: -5.1, gold: true },
      { x: SpaceGame.shipX + 10, y: 146, vx: 1.1, vy: -5.1, gold: true }
    );
    triggerHaptic('tick');
  }

  function drawSpaceFrame(nowMs) {
    const canvas = document.getElementById('erp-space-canvas');
    if (!canvas || typeof canvas.getContext !== 'function') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const W = 360, H = 176;

    ctx.fillStyle = '#030816';
    ctx.fillRect(0, 0, W, H);
    for (const s of SpaceGame.stars) {
      if (State.ui.spaceActive) {
        s.y += s.sp;
        if (s.y > H) { s.y = 0; s.x = (s.x + 73) % W; }
      }
      ctx.fillStyle = s.sp > 1 ? '#7dd3fc' : 'rgba(226,232,240,0.55)';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (State.ui.spaceActive) {
      if (!SpaceGame.lastFire || nowMs - SpaceGame.lastFire > 230) {
        SpaceGame.lastFire = nowMs;
        SpaceGame.bullets.push({ x: SpaceGame.shipX, y: 140, vx: 0, vy: -5.0, gold: false });
      }
      if (!SpaceGame.lastSpawn || nowMs - SpaceGame.lastSpawn > Math.max(460, 920 - Math.min(400, (State.ui.spaceScore || 0)))) {
        SpaceGame.lastSpawn = nowMs;
        SpaceGame.enemies.push({
          x: 24 + Math.random() * (W - 48),
          y: -14,
          r: 10 + Math.random() * 6,
          vy: 1.35 + Math.random() * 1.15
        });
      }

      SpaceGame.bullets = SpaceGame.bullets.filter((b) => {
        b.x += b.vx;
        b.y += b.vy;
        return b.y > -10 && b.x > -10 && b.x < W + 10;
      });

      const aliveEnemies = [];
      for (const en of SpaceGame.enemies) {
        en.y += en.vy;
        let hit = false;
        for (let bi = SpaceGame.bullets.length - 1; bi >= 0; bi--) {
          const b = SpaceGame.bullets[bi];
          const dx = b.x - en.x;
          const dy = b.y - en.y;
          if (dx * dx + dy * dy <= (en.r + 5) * (en.r + 5)) {
            SpaceGame.bullets.splice(bi, 1);
            hit = true;
            break;
          }
        }
        if (hit) {
          State.ui.spaceScore = (State.ui.spaceScore || 0) + 10;
          if (State.ui.spaceScore > (State.spaceHi || 0)) {
            State.spaceHi = State.ui.spaceScore;
            try { localStorage.setItem('skit_erp_space_hi', String(State.spaceHi)); } catch (_) {}
          }
          const sLbl = document.getElementById('erp-space-score-lbl');
          const hLbl = document.getElementById('erp-space-hi-lbl');
          if (sLbl) sLbl.textContent = `SCORE ${State.ui.spaceScore}`;
          if (hLbl) hLbl.textContent = `HI ${State.spaceHi}`;
          for (let k = 0; k < 6; k++) {
            SpaceGame.sparks.push({ x: en.x, y: en.y, vx: (Math.random() - 0.5) * 4, vy: (Math.random() - 0.5) * 4, life: 14 });
          }
        } else if (en.y < H + 18) {
          if (Math.abs(en.x - SpaceGame.shipX) < en.r + 12 && Math.abs(en.y - 150) < en.r + 12) {
            State.ui.spaceScore = Math.max(0, (State.ui.spaceScore || 0) - 20);
            const sLbl = document.getElementById('erp-space-score-lbl');
            if (sLbl) sLbl.textContent = `SCORE ${State.ui.spaceScore}`;
            for (let k = 0; k < 8; k++) {
              SpaceGame.sparks.push({ x: SpaceGame.shipX, y: 150, vx: (Math.random() - 0.5) * 5, vy: (Math.random() - 0.5) * 5, life: 16 });
            }
          } else {
            aliveEnemies.push(en);
          }
        }
      }
      SpaceGame.enemies = aliveEnemies;
      SpaceGame.sparks = SpaceGame.sparks.filter((p) => { p.x += p.vx; p.y += p.vy; p.life -= 1; return p.life > 0; });
    }

    // Draw bullets
    for (const b of SpaceGame.bullets) {
      ctx.fillStyle = b.gold ? '#facc15' : '#22d3ee';
      ctx.fillRect(b.x - 1.5, b.y - 6, 3, 10);
    }
    // Draw enemies (orbital drones/asteroids)
    for (const en of SpaceGame.enemies) {
      ctx.fillStyle = 'rgba(244, 63, 94, 0.25)';
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(en.x, en.y + en.r);
      ctx.lineTo(en.x - en.r, en.y - en.r * 0.5);
      ctx.lineTo(en.x, en.y - en.r);
      ctx.lineTo(en.x + en.r, en.y - en.r * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    // Draw sparks
    for (const p of SpaceGame.sparks) {
      ctx.fillStyle = '#fde047';
      ctx.fillRect(p.x, p.y, 2.5, 2.5);
    }
    // Draw player starfighter ship
    const sx = SpaceGame.shipX;
    ctx.fillStyle = '#22d3ee';
    ctx.beginPath();
    ctx.moveTo(sx - 5, 162);
    ctx.lineTo(sx, 173);
    ctx.lineTo(sx + 5, 162);
    ctx.fill();

    ctx.fillStyle = '#e0f2fe';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(sx, 134);
    ctx.lineTo(sx + 16, 158);
    ctx.lineTo(sx + 5, 155);
    ctx.lineTo(sx, 161);
    ctx.lineTo(sx - 5, 155);
    ctx.lineTo(sx - 16, 158);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!State.ui.spaceActive) {
      ctx.fillStyle = 'rgba(3, 8, 22, 0.56)';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#7dd3fc';
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('TAP LAUNCH OR DRAG SHIP TO FLY', W / 2, H / 2 - 4);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '11px sans-serif';
      ctx.fillText('Defend Orbit · Earn High Score', W / 2, H / 2 + 16);
    }
  }

  function syncSpaceGame() {
    if (SpaceGame.rafId) {
      try { cancelAnimationFrame(SpaceGame.rafId); } catch (_) {}
      SpaceGame.rafId = 0;
    }
    const canvas = document.getElementById('erp-space-canvas');
    if (!canvas || State.themePalette !== 'anime' || State.animeStyle !== 'space' || State.route !== 'dashboard' || State.minimalMode) {
      State.ui.spaceActive = false;
      return;
    }
    if (!canvas.dataset.spaceBound) {
      canvas.dataset.spaceBound = '1';
      const moveShip = (clientX) => {
        const rect = canvas.getBoundingClientRect();
        if (rect && rect.width > 0) {
          SpaceGame.shipX = Math.max(22, Math.min(338, ((clientX - rect.left) / rect.width) * 360));
          if (!State.ui.spaceActive) drawSpaceFrame(0);
        }
      };
      canvas.addEventListener('pointermove', (ev) => {
        if (ev.buttons > 0 || ev.pointerType === 'touch') moveShip(ev.clientX);
      });
      canvas.addEventListener('pointerdown', (ev) => moveShip(ev.clientX));
    }
    drawSpaceFrame(0);
    if (State.ui.spaceActive && typeof requestAnimationFrame === 'function') {
      const loop = (ts) => {
        if (!State.ui.spaceActive || !document.getElementById('erp-space-canvas')) {
          SpaceGame.rafId = 0;
          return;
        }
        drawSpaceFrame(ts);
        SpaceGame.rafId = requestAnimationFrame(loop);
      };
      SpaceGame.rafId = requestAnimationFrame(loop);
    }
  }

  function spawnAnimeTransitionFx(styleId) {
    if (typeof document === 'undefined' || !document.body) return;
    document.querySelectorAll('.erp-anime-fx').forEach((n) => { try { n.remove(); } catch (_) {} });
    const variant = Math.floor(Math.random() * 4);
    const el = document.createElement('div');
    el.className = 'erp-anime-fx';
    el.setAttribute('data-fx', styleId || 'rpg');
    el.setAttribute('data-variant', String(variant));
    el.setAttribute('aria-hidden', 'true');

    if (styleId === 'rpg') {
      el.innerHTML = `
        <div class="fx-sw-slash s1"></div>
        <div class="fx-sw-slash s2"></div>
        <div class="fx-sw-spark p1"></div>
        <div class="fx-sw-spark p2"></div>
        <div class="fx-sw-ring"></div>
      `;
    } else if (styleId === 'space') {
      el.innerHTML = `
        <div class="fx-mecha-scan"></div>
        <div class="fx-mecha-reticle"></div>
        <div class="fx-mecha-hex h1"></div>
        <div class="fx-mecha-hex h2"></div>
      `;
    } else {
      el.innerHTML = `
        <div class="fx-manga-speed s1"></div>
        <div class="fx-manga-speed s2"></div>
        <div class="fx-manga-speed s3"></div>
        <div class="fx-manga-flash"></div>
      `;
    }
    document.body.appendChild(el);
    setTimeout(() => { try { el.remove(); } catch (_) {} }, 380);
  }

  function openNyanEasterEgg() {
    closeNyanEasterEgg(false);
    if (root.SKITAndroid && typeof root.SKITAndroid.hideGoogleView === 'function') {
      try { root.SKITAndroid.hideGoogleView(); } catch (_) {}
    }
    if (!document.body) return;
    if (root.SKITAndroid && typeof root.SKITAndroid.setBarColors === 'function') {
      try { root.SKITAndroid.setBarColors('#02081c', '#02081c', false, false); } catch (_) {}
    }

    const overlay = document.createElement('div');
    overlay.id = 'erp-nyan-overlay';
    overlay.className = 'erp-nyan-overlay';

    const stars = Array.from({ length: 28 }, (_, idx) => ({
      x: (idx * 37) % 100,
      y: (idx * 53 + 7) % 94,
      size: (idx % 3) + 2,
      isCross: idx % 5 === 0,
      speed: 0.28 + (idx % 4) * 0.14
    }));

    overlay.innerHTML = `
      <div class="erp-nyan-stars">
        ${stars.map((s) => s.isCross
          ? `<span class="erp-nyan-cross" style="left:${s.x}%;top:${s.y}%;"></span>`
          : `<span class="erp-nyan-star" style="left:${s.x}%;top:${s.y}%;width:${s.size}px;height:${s.size}px;"></span>`
        ).join('')}
      </div>
      <div class="erp-nyan-warp" aria-hidden="true">
        <div class="erp-nyan-ring r1"></div>
        <div class="erp-nyan-ring r2"></div>
        <div class="erp-nyan-ring r3"></div>
        <div class="erp-nyan-flash-core"></div>
      </div>
      <div class="erp-nyan-stage">
        <div class="erp-nyan-runner" data-nyan-runner>
          <svg class="erp-nyan-rainbow-svg" data-nyan-rainbow viewBox="0 0 220 78" preserveAspectRatio="none" aria-hidden="true">
            ${buildWavyRainbowSvg(0)}
          </svg>
          <svg class="erp-nyan-cat" data-nyan-cat width="136" height="90" viewBox="0 0 48 32" aria-label="Nyan Cat">
            <!-- Pop-Tart Golden Toasted Biscuit Base -->
            <path d="M9 5h23l2 2v16l-2 2H9l-2-2V7z" fill="#e6b06b" stroke="#0f172a" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M9 6h22l1.5 1.5v15l-1.5 1.5H9.5l-1.5-1.5v-15z" fill="#f7cc8b"/>
            <!-- Strawberry Icing & Highlight -->
            <rect x="10" y="7" width="21" height="15" rx="3.2" fill="#ff73b9"/>
            <path d="M12 8.5h17a1.5 1.5 0 0 1 1.5 1.5v1.5c-5-1-12 1-19.5 0V10a1.5 1.5 0 0 1 1-1.5z" fill="#ff9ed0" opacity="0.75"/>
            <!-- Pixel Sprinkles -->
            <rect x="13" y="10" width="2.2" height="2.2" rx=".5" fill="#d81b60"/>
            <rect x="19" y="9.5" width="2.2" height="2.2" rx=".5" fill="#be185d"/>
            <rect x="25" y="12" width="2.2" height="2.2" rx=".5" fill="#d81b60"/>
            <rect x="15" y="15.5" width="2.2" height="2.2" rx=".5" fill="#be185d"/>
            <rect x="22" y="17.5" width="2.2" height="2.2" rx=".5" fill="#d81b60"/>
            <rect x="12.5" y="19" width="2" height="2" rx=".5" fill="#f43f5e"/>
            <!-- Tail -->
            <path d="M2 14h5.5v3.5H2.5a1.5 1.5 0 0 1-.5-3.5z" fill="#9ca3af" stroke="#0f172a" stroke-width="1.3"/>
            <!-- Animated Legs Frame A -->
            <g data-nyan-legs-a>
              <rect x="9" y="24.5" width="4" height="4.2" rx="1" fill="#9ca3af" stroke="#0f172a" stroke-width="1.3"/>
              <rect x="16" y="24.5" width="4" height="4.2" rx="1" fill="#9ca3af" stroke="#0f172a" stroke-width="1.3"/>
              <rect x="24" y="24.5" width="4" height="4.2" rx="1" fill="#9ca3af" stroke="#0f172a" stroke-width="1.3"/>
              <rect x="31" y="24.5" width="4" height="4.2" rx="1" fill="#9ca3af" stroke="#0f172a" stroke-width="1.3"/>
            </g>
            <!-- Animated Legs Frame B -->
            <g data-nyan-legs-b style="display:none;">
              <rect x="7.5" y="24" width="4" height="4.2" rx="1" fill="#9ca3af" stroke="#0f172a" stroke-width="1.3"/>
              <rect x="17.5" y="24" width="4" height="4.2" rx="1" fill="#9ca3af" stroke="#0f172a" stroke-width="1.3"/>
              <rect x="22.5" y="24" width="4" height="4.2" rx="1" fill="#9ca3af" stroke="#0f172a" stroke-width="1.3"/>
              <rect x="33" y="23.5" width="4" height="4.2" rx="1" fill="#9ca3af" stroke="#0f172a" stroke-width="1.3"/>
            </g>
            <!-- Cat Ears -->
            <polygon points="27,10 30.5,3.5 34.5,10" fill="#9ca3af" stroke="#0f172a" stroke-width="1.4" stroke-linejoin="round"/>
            <polygon points="29.2,9 30.8,5.8 32.8,9" fill="#f472b6" opacity="0.65"/>
            <polygon points="37.5,10 41.5,3.5 44.5,10" fill="#9ca3af" stroke="#0f172a" stroke-width="1.4" stroke-linejoin="round"/>
            <polygon points="39.2,9 41,5.8 42.8,9" fill="#f472b6" opacity="0.65"/>
            <!-- Cat Head -->
            <rect x="27" y="9" width="18.5" height="14.5" rx="5.5" fill="#9ca3af" stroke="#0f172a" stroke-width="1.5"/>
            <rect x="28.5" y="10.2" width="15.5" height="4" rx="2" fill="#b4bcc8" opacity="0.5"/>
            <!-- Sparkling Eyes -->
            <rect x="30.8" y="13.2" width="3" height="3.2" rx="1" fill="#0f172a"/>
            <rect x="31.2" y="13.5" width="1.2" height="1.2" fill="#ffffff"/>
            <rect x="39.5" y="13.2" width="3" height="3.2" rx="1" fill="#0f172a"/>
            <rect x="39.9" y="13.5" width="1.2" height="1.2" fill="#ffffff"/>
            <!-- Nose, :3 Smile & Rosy Cheeks -->
            <rect x="28.5" y="17" width="3.2" height="2" rx="1" fill="#fb7185"/>
            <rect x="41.5" y="17" width="3.2" height="2" rx="1" fill="#fb7185"/>
            <rect x="35.8" y="16" width="1.8" height="1.4" rx=".5" fill="#0f172a"/>
            <path d="M33.2 18.8 q1.8 1.8 3.5 0 q1.7 1.8 3.5 0" fill="none" stroke="#0f172a" stroke-width="1.4" stroke-linecap="round"/>
          </svg>
        </div>
        <div data-nyan-info style="display:none;width:100%;max-width:350px;"></div>
      </div>
    `;

    document.body.appendChild(overlay);

    const starEls = Array.from(overlay.querySelectorAll('.erp-nyan-star, .erp-nyan-cross'));
    const runnerEl = overlay.querySelector('[data-nyan-runner]');
    const catEl = overlay.querySelector('[data-nyan-cat]');
    const rainbowEl = overlay.querySelector('[data-nyan-rainbow]');
    const legsA = overlay.querySelector('[data-nyan-legs-a]');
    const legsB = overlay.querySelector('[data-nyan-legs-b]');
    const infoEl = overlay.querySelector('[data-nyan-info]');

    let holding = false;
    let holdStart = 0;
    let unlocked = false;
    let exiting = false;
    let flyX = 0;
    let phase = 0;
    let rainbowTick = 0;
    let lastTs = Date.now();

    const startHold = () => {
      if (unlocked || exiting) return;
      if (!holding) {
        holding = true;
        holdStart = Date.now();
      }
    };
    const endHold = () => {
      if (unlocked || exiting) return;
      holding = false;
      holdStart = 0;
    };

    overlay.addEventListener('touchstart', startHold, { passive: true });
    overlay.addEventListener('touchend', endHold);
    overlay.addEventListener('touchcancel', endHold);
    overlay.addEventListener('mousedown', startHold);
    overlay.addEventListener('mouseup', endHold);
    overlay.addEventListener('mouseleave', endHold);

    const triggerExitSequence = () => {
      if (exiting) return;
      exiting = true;
      if (infoEl) {
        infoEl.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
        infoEl.style.opacity = '0';
        infoEl.style.transform = 'scale(0.94)';
      }

      // 4.5-second heavy cosmic warp animation back to Dashboard
      nyanTimers.push(setTimeout(() => {
        if (!document.getElementById('erp-nyan-overlay')) return;
        overlay.classList.add('is-warping');
      }, 650));

      nyanTimers.push(setTimeout(() => {
        if (!document.getElementById('erp-nyan-overlay')) return;
        navigate('dashboard');
        const rootEl = document.getElementById('skit-erp-plus-root');
        if (rootEl) rootEl.classList.add('is-cosmic-return');
        overlay.classList.add('is-fading');
      }, 3350));

      nyanTimers.push(setTimeout(() => {
        const rootEl = document.getElementById('skit-erp-plus-root');
        if (rootEl) rootEl.classList.remove('is-cosmic-return');
        closeNyanEasterEgg(true);
      }, 4500));
    };

    const step = () => {
      if (!document.getElementById('erp-nyan-overlay')) return;
      const now = Date.now();
      const dt = Math.min(50, Math.max(8, now - lastTs));
      lastTs = now;

      let speed = 1;
      if (exiting) {
        speed = 9.5;
        flyX += (dt / 1000) * 680;
        if (runnerEl) runnerEl.style.transform = `translateX(${flyX.toFixed(0)}px) scale(${(1 + Math.min(0.35, flyX / 600)).toFixed(2)})`;
      } else if (unlocked) {
        speed = 6.5;
      } else if (holding && holdStart > 0) {
        const elapsed = now - holdStart;
        speed = 1 + Math.min(1, elapsed / 8000) * 6.0;
        if (elapsed >= 8000) {
          unlocked = true;
          holding = false;
          if (infoEl) {
            infoEl.style.display = 'block';
            infoEl.innerHTML = `
              <div class="erp-nyan-card">
                <div style="font-size:11px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:#f472b6;margin-bottom:6px;">Nyan Overdrive</div>
                <div style="font-size:20px;font-weight:800;color:#ffffff;margin-bottom:5px;">Made by Chander Kant</div>
                <div style="margin-bottom:10px;"><span class="erp-pill primary" style="background:rgba(56,189,248,0.22);color:#7dd3fc;">Branch: DS</span></div>
                <p style="margin:0;font-size:13.5px;line-height:1.5;color:#e2e8f0;">
                  "It was a side fun project — the default app lacks personality, so I made mine."
                </p>
              </div>
            `;
          }
          // Info card stays for 10 seconds, then cat blasts off screen & cosmic warp returns to Dashboard
          nyanTimers.push(setTimeout(triggerExitSequence, 10000));
        }
      }

      phase += (dt / 1000) * speed * 8;
      rainbowTick += dt * speed;
      const bounceY = Math.sin(phase) * (unlocked || exiting ? 9 : 5.5);
      const tilt = Math.cos(phase * 0.8) * (unlocked || exiting ? 5 : 2.2);
      if (catEl) catEl.style.transform = `translateY(${bounceY.toFixed(1)}px) rotate(${tilt.toFixed(1)}deg)`;
      const frameB = Math.floor(phase * 0.8) % 2 === 1;
      if (legsA && legsB) {
        legsA.style.display = frameB ? 'none' : '';
        legsB.style.display = frameB ? '' : 'none';
      }
      if (rainbowEl && rainbowTick > 60) {
        rainbowTick = 0;
        rainbowEl.innerHTML = buildWavyRainbowSvg(phase * 0.7);
      }

      const stretchW = speed > 2.2 ? Math.min(26, Math.round(speed * 3.5)) : 0;
      stars.forEach((s, idx) => {
        s.x -= s.speed * speed * (dt / 16);
        if (s.x < -6) s.x = 104;
        const el = starEls[idx];
        if (el) {
          el.style.left = `${s.x.toFixed(1)}%`;
          if (!s.isCross) el.style.width = `${s.size + stretchW}px`;
        }
      });

      nyanRafId = requestAnimationFrame(step);
    };

    nyanRafId = requestAnimationFrame(step);
  }

  ERP.openNyanEasterEgg = openNyanEasterEgg;
  ERP.closeNyanEasterEgg = closeNyanEasterEgg;

  ERP.handleBack = function () {
    if (document.getElementById('erp-nyan-overlay')) {
      closeNyanEasterEgg();
      return 'handled';
    }
    if (State.modal) {
      closeModal();
      render();
      return 'handled';
    }
    if ((State.route === 'gmail' || State.route === 'classroom') && root.SKITAndroid && typeof root.SKITAndroid.googleNavAction === 'function') {
      try {
        if (root.SKITAndroid.googleNavAction('back', '') === 'went_back') {
          return 'handled';
        }
      } catch (_) {}
    }
    if (State.isLive && State.route !== 'dashboard') {
      navigate('dashboard');
      return 'handled';
    }
    return 'exit';
  };

  ERP.mount = function (options = {}) {
    const isErp = ERP.Parser.isErpOrigin();
    if (isErp && ERP.Parser.isLoginOrBypassPath()) {
      // Never interfere with login/Turnstile, password reset, or payment gateway
      return;
    }

    if (isErp && sessionStorage.getItem('skit_erp_classic') === '1') {
      // Classic ERP fallback with a crisp one-tap return button
      const pill = document.createElement('button');
      pill.textContent = '✨ Switch to SKIT ERP++';
      pill.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:99999;padding:10px 15px;border-radius:999px;border:none;background:#0f766e;color:#fff;font-weight:700;font-size:13px;box-shadow:0 8px 24px rgba(0,0,0,.25);cursor:pointer;';
      pill.onclick = () => {
        sessionStorage.removeItem('skit_erp_classic');
        location.reload();
      };
      document.body.appendChild(pill);
      return;
    }

    State.isLive = isErp;

    // Inject styles if running inside erp.skit.ac.in (userscript / WebView)
    const cssText = typeof options.inlineCss === 'string'
      ? options.inlineCss
      : (options.inlineCss && typeof options.inlineCss.value === 'string' ? options.inlineCss.value : '');
    if (cssText && !document.getElementById('skit-erp-plus-styles')) {
      const st = document.createElement('style');
      st.id = 'skit-erp-plus-styles';
      st.textContent = cssText;
      (document.head || document.documentElement).appendChild(st);
    }

    if (isErp) {
      if (document.body) document.body.classList.add('skit-erp-plus-active');
      document.querySelectorAll('body > header, body > .wrapper, body > aside').forEach((el) => {
        el.style.display = 'none';
      });
      const normPath = location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
      const mapped = ERP.PATH_TO_ROUTE[normPath] || 'dashboard';
      State.route = mapped;
      try {
        ingestDocument(mapped, document, document.documentElement.innerHTML);
      } catch (_) {}
      hydrateOfflineSnapshot();
      syncAndroidWidgets();
    } else {
      const hashRoute = location.hash.replace(/^#\/?/, '').trim();
      if (hashRoute && ERP.Views[hashRoute]) State.route = hashRoute;
    }

    let rootEl = document.getElementById('skit-erp-plus-root');
    if (!rootEl) {
      rootEl = document.createElement('div');
      rootEl.id = 'skit-erp-plus-root';
      document.body.prepend(rootEl);
    }

    bindGlobalEvents();
    render();
    if (isErp && State.route === 'dashboard') {
      loadRouteData('routine');
    }

    // System theme auto-switch listener (supports native Android uiMode + browser matchMedia)
    if (!root.__SKIT_THEME_MQ_BOUND__) {
      root.__SKIT_THEME_MQ_BOUND__ = true;
      let lastSysDark = isSystemDark();
      const syncSysTheme = () => {
        const nextSysDark = isSystemDark();
        if (nextSysDark !== lastSysDark) {
          lastSysDark = nextSysDark;
          if (State.themeMode === 'auto') render();
        }
      };
      root.__SKIT_SYNC_SYSTEM_THEME__ = syncSysTheme;
      if (darkMq) {
        if (typeof darkMq.addEventListener === 'function') darkMq.addEventListener('change', syncSysTheme);
        else if (typeof darkMq.addListener === 'function') darkMq.addListener(syncSysTheme);
      }
      document.addEventListener('visibilitychange', () => { if (!document.hidden) syncSysTheme(); });
      window.addEventListener('focus', syncSysTheme);
      window.addEventListener('pageshow', syncSysTheme);
      root.__SKIT_THEME_TICKER__ = setInterval(() => {
        if (State.themeMode !== 'auto' || (typeof document !== 'undefined' && document.hidden)) return;
        syncSysTheme();
      }, 1500);
    }

    // Network online/offline listeners + active connectivity probe + session persistence
    if (!root.__SKIT_NET_BOUND__) {
      root.__SKIT_NET_BOUND__ = true;
      window.addEventListener('online', () => { checkConnectivity(); keepSessionAlive(true); });
      window.addEventListener('offline', () => { setOnlineState(false); });
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          if (ERP.Parser && typeof ERP.Parser.notifySessionAlive === 'function') ERP.Parser.notifySessionAlive(true);
        } else {
          checkConnectivity();
          keepSessionAlive(false);
        }
      });
      window.addEventListener('pagehide', () => {
        if (ERP.Parser && typeof ERP.Parser.notifySessionAlive === 'function') ERP.Parser.notifySessionAlive(true);
      });
      window.addEventListener('focus', () => { checkConnectivity(); keepSessionAlive(false); });
      window.addEventListener('resize', () => { if (State.route === 'gmail' || State.route === 'classroom') syncNativeGoogleView(); });
    }
    checkConnectivity();
    if (State.isLive && ERP.Parser && typeof ERP.Parser.notifySessionAlive === 'function') {
      ERP.Parser.notifySessionAlive(true);
    }
    if (!root.__SKIT_UPDATER_INIT__) {
      root.__SKIT_UPDATER_INIT__ = true;
      setTimeout(() => { checkForAppUpdate(false); }, 1800);
    }

    // Start 5s live auto-refresh while viewing the Attendance tab
    if (State.isLive && !root.__SKIT_ATT_TICKER__) {
      root.__SKIT_ATT_TICKER__ = setInterval(() => {
        if ((State.route !== 'attendance' && State.route !== 'attendance-all') || State.modal) return;
        if (typeof document !== 'undefined' && document.hidden) return;
        if (State.isOnline === false) return;
        const activeTag = typeof document !== 'undefined' && document.activeElement && document.activeElement.tagName;
        if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') return;
        refreshAttendanceSilently();
      }, 5000);
    }

    // Start 15s live ticker for Green/Yellow/Red class colors + 4-min lock-screen notifications + 2.5m session keep-alive
    if (State.isLive && !root.__SKIT_TICKER__) {
      let kaCounter = 0;
      let lastSchedKey = '';
      const computeScheduleKey = (routine) => {
        const todayName = ERP.Schedule.getRealTodayName();
        const row = (routine || []).find((r) => r.day && r.day.toUpperCase() === todayName);
        if (!row || !row.slots) return todayName + ':0';
        return todayName + ':' + row.slots.map((sl) => ERP.Schedule.evaluateSlot(sl, todayName, null).state).join(',');
      };
      const tick = () => {
        checkConnectivity();
        kaCounter += 1;
        if (kaCounter >= 10) {
          kaCounter = 0;
          keepSessionAlive(true);
        }
        const routine = State.data.routine || [];
        ERP.Schedule.checkPreClassNotifications(routine, State.alertsEnabled, (msg) => toast(msg), State.alertLeadMins);
        syncAndroidWidgets();
        const nextKey = computeScheduleKey(routine);
        if (nextKey !== lastSchedKey && (State.route === 'dashboard' || State.route === 'routine') && !State.modal) {
          lastSchedKey = nextKey;
          const activeTag = document.activeElement && document.activeElement.tagName;
          if (activeTag !== 'INPUT' && activeTag !== 'TEXTAREA' && activeTag !== 'SELECT') {
            render();
          }
        }
      };
      root.__SKIT_TICKER__ = setInterval(tick, 15000);
      tick();
    }
  };

  // Auto-boot when loaded in standalone index.html
  if (typeof document !== 'undefined' && !window.__SKIT_ERP_MANUAL_BOOT__) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => ERP.mount());
    } else {
      ERP.mount();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
