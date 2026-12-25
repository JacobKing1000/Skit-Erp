(function (root) {
  const ERP = (root.SKIT_ERP = root.SKIT_ERP || {});

  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function initials(name) {
    const parts = String(name || 'S').trim().split(/\s+/);
    return ((parts[0] ? parts[0][0] : '') + (parts[1] ? parts[1][0] : '')).toUpperCase() || 'S';
  }

  function avatarHtml(url, name, cls = '') {
    const init = esc(initials(name));
    if (!url) return `<div class="erp-avatar ${cls}">${init}</div>`;
    return `<img class="erp-avatar ${cls}" src="${esc(url)}" alt="${esc(name)}" data-fallback-init="${init}" data-fallback-cls="${esc(cls)}">`;
  }

  function fmtPct2(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return '0';
    return String(Number(n.toFixed(2)));
  }
  function fmtInlinePct(str) {
    return String(str == null ? '' : str).replace(/(\d+\.\d+)(\s*%)/g, (_, num, pct) => `${fmtPct2(parseFloat(num))}${pct}`);
  }
  function fmtAttCell(txt) {
    const raw = String(txt == null ? '' : txt).trim();
    const mPct = raw.match(/^(\d+(?:\.\d+)?)(\s*%)$/);
    if (mPct) return `${fmtPct2(parseFloat(mPct[1]))}${mPct[2]}`;
    const mLong = raw.match(/^(\d+\.\d+)$/);
    if (mLong) return fmtPct2(parseFloat(mLong[1]));
    return String(txt == null ? '' : txt);
  }

  function todayWeekdayName() {
    const map = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
    return map[new Date().getDay()];
  }

  function parseCurrencyTotal(str) {
    const m = String(str || '').match(/\d[\d,]*/g);
    if (!m) return 0;
    return m.reduce((sum, n) => sum + (parseInt(n.replace(/,/g, ''), 10) || 0), 0);
  }

  function parseFirstAmount(str) {
    const m = String(str || '').replace(/,/g, '').match(/\d+/);
    return m ? parseInt(m[0], 10) : 0;
  }

  function getSimNowMinutes(slots, simMode) {
    if (!simMode || simMode === 'live' || !slots || !slots.length) return null;
    const firstRange = ERP.Schedule.parseTimeRange(slots[0].time);
    if (!firstRange) return null;
    if (simMode === '10m') return firstRange.startMin - 8;
    if (simMode === '2m') return firstRange.startMin - 2;
    if (simMode === 'started') return firstRange.startMin + 10;
    return null;
  }

  function renderScheduleCards(slots, dayName, simMode = 'live') {
    if (!slots || !slots.length) {
      return `<div class="erp-empty">No classes scheduled.</div>`;
    }
    const simMin = getSimNowMinutes(slots, simMode);
    const evalDay = simMin != null ? ERP.Schedule.getRealTodayName() : dayName;
    return `
      <div class="erp-list">
        ${slots.map((s) => {
          const st = ERP.Schedule.evaluateSlot(s, evalDay, simMin);
          const statusPill = st.badge
            ? `<span class="erp-pill ${st.pillClass}">${esc(st.badge)}</span>`
            : '';
          return `
            <div class="erp-list-item ${st.rowClass}">
              <div class="erp-list-icon">${ERP.icon('clock', 16)}</div>
              <div class="erp-item-main">
                <p class="erp-item-title">${esc(s.subject)}</p>
                <div class="erp-item-meta">
                  <span class="erp-pill primary">${esc(s.time)}</span>
                  ${s.room ? `<span>Venue: <b>${esc(s.room)}</b></span>` : ''}
                  ${s.faculty ? `<span>· ${esc(s.faculty)}</span>` : ''}
                </div>
              </div>
              ${statusPill}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderClassLegendCard(ctx) {
    const perm = typeof Notification !== 'undefined' ? Notification.permission : 'unsupported';
    const alertsOn = !!ctx.alertsEnabled;
    const expanded = !!ctx.ui.routineAlertsExpanded;
    const menuOpen = !!ctx.ui.alertLeadMenuOpen;
    const options = [10, 5, 4, 2, 1];
    const selected = Array.isArray(ctx.alertLeadMins)
      ? options.filter((m) => ctx.alertLeadMins.includes(m))
      : [4];
    const leadSummary = selected.length
      ? `${selected.map((m) => `${m}m`).join(', ')} before`
      : 'None selected';

    return `
      <div class="erp-card" style="padding:12px 14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;">
            <span style="display:inline-flex;align-items:center;gap:4px;">
              <i class="erp-dot-color" style="background:#10b981"></i>
              <i class="erp-dot-color" style="background:#f59e0b"></i>
              <i class="erp-dot-color" style="background:#ef4444"></i>
            </span>
            <span style="font-size:12.5px;font-weight:700;color:var(--text);">Live Status &amp; Venue Alerts</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            <button class="erp-btn erp-btn-sm ${alertsOn ? 'erp-btn-primary' : ''}" data-toggle-alerts>
              ${alertsOn ? 'Alerts ON' : 'Enable Alerts'}
            </button>
            <button class="erp-btn erp-btn-sm" data-toggle-state="routineAlertsExpanded">
              ${expanded ? 'Hide' : 'Options'}
            </button>
          </div>
        </div>

        ${expanded ? `
          <div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);">
            <div class="erp-legend-pills">
              <span class="erp-legend-chip"><i class="erp-dot-color" style="background:#10b981"></i> Green: 10m before</span>
              <span class="erp-legend-chip"><i class="erp-dot-color" style="background:#f59e0b"></i> Yellow: ≤2m before</span>
              <span class="erp-legend-chip"><i class="erp-dot-color" style="background:#ef4444"></i> Red: Class started</span>
            </div>

            <p class="erp-subtitle" style="margin:0 0 10px;">
              Lock-screen notifications fire <b>${esc(leadSummary)}</b> every class with subject &amp; venue (${perm === 'granted' ? 'Notification permission granted' : perm === 'denied' ? 'Blocked in browser settings' : 'Tap Enable Alerts to allow'}).
            </p>

            <div class="erp-alert-dd-wrap">
              <button class="erp-alert-dd-btn ${menuOpen ? 'is-open' : ''}" type="button" data-toggle-state="alertLeadMenuOpen" aria-expanded="${menuOpen ? 'true' : 'false'}">
                <span class="erp-alert-dd-label">${ERP.icon('bell', 14)} Notify before class: <b>${esc(leadSummary)}</b></span>
                <span class="erp-alert-dd-chev">${ERP.icon('chevronRight', 15)}</span>
              </button>
              ${menuOpen ? `
                <div class="erp-alert-dd-menu" role="listbox" aria-label="Select reminder times before class" aria-multiselectable="true">
                  ${options.map((m) => {
                    const isOn = selected.includes(m);
                    return `
                      <button class="erp-alert-dd-opt ${isOn ? 'is-selected' : ''}" type="button" data-toggle-alert-min="${m}" aria-pressed="${isOn ? 'true' : 'false'}">
                        <span>${m} ${m === 1 ? 'minute' : 'minutes'} before</span>
                        <span class="erp-alert-dd-check">${isOn ? ERP.icon('check', 13) : ''}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
              ` : ''}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function noticeKey(n) {
    if (!n) return '';
    return `${n.id || ''}|${n.href || ''}|${n.title || ''}|${n.date || ''}`;
  }

  function calloutText(c) {
    if (!c) return '';
    if (typeof c === 'string') return c.trim();
    return String(c.text || c.title || c.message || '').trim();
  }

  function calloutKey(c) {
    const txt = calloutText(c);
    return txt ? `callout:${txt}` : '';
  }

  function renderGoogleWorkspaceView(ctx, serviceKey, title, url) {
    const canBack = !!ctx.ui.googleCanGoBack;
    const isAndroidBridge = typeof root !== 'undefined' && root.SKITAndroid && typeof root.SKITAndroid.showGoogleView === 'function';
    const palName = ((ERP.THEMES || []).find((t) => t.id === ctx.themePalette) || { name: 'SKIT Classic' }).name;
    const resolvedMode = ctx.themeMode === 'auto' ? (ctx.systemDark ? 'Dark' : 'Light') : (ctx.themeMode === 'dark' ? 'Dark' : 'Light');

    return `
      <div class="erp-gwrap-shell">
        <div class="erp-gwrap-bar">
          <div class="erp-gwrap-left">
            <button class="erp-btn erp-btn-sm ${canBack ? '' : 'is-dim'}" type="button" data-google-nav="back" aria-label="Back" ${canBack ? '' : 'disabled'}>&larr; Back</button>
            <span class="erp-gwrap-title">${ERP.icon(serviceKey, 15)} <span>${esc(title)}</span></span>
          </div>
          <div class="erp-gwrap-actions">
            <div class="erp-gwrap-zoom">
              <button class="erp-btn erp-btn-sm" type="button" data-google-nav="zoom_out" title="Zoom out" aria-label="Zoom out">A-</button>
              <button class="erp-btn erp-btn-sm" type="button" data-google-nav="zoom_in" title="Zoom in" aria-label="Zoom in">A+</button>
            </div>
            <button class="erp-btn erp-btn-sm" type="button" data-google-nav="home" title="Reset to Home">Home</button>
            <button class="erp-icon-btn erp-icon-btn-light" style="width:28px;height:28px;border-radius:9px;" type="button" data-google-nav="reload" aria-label="Refresh">${ERP.icon('refresh', 13)}</button>
          </div>
        </div>
        <div class="erp-gwrap-stage" data-google-stage="${esc(serviceKey)}" data-google-url="${esc(url)}">
          ${!isDeviceOffline(ctx) ? (isAndroidBridge ? `
            <div class="erp-card erp-empty" style="margin:auto;max-width:300px;">
              <div>Loading ${esc(title)}...</div>
            </div>
          ` : `
            <div class="erp-card erp-empty" style="margin:auto;max-width:310px;">
              <div style="font-weight:700;margin-bottom:6px;">${esc(title)} Workspace</div>
              <div class="erp-subtitle" style="margin-bottom:12px;">Integrated directly inside SKIT ERP++ on Android with active ${esc(palName)} ${esc(resolvedMode)} theming.</div>
              <a class="erp-btn erp-btn-primary erp-btn-sm" href="${esc(url)}" target="_blank" rel="noopener">${ERP.icon('external', 14)} Open ${esc(title)}</a>
            </div>
          `) : `
            <div class="erp-card erp-empty" style="margin:auto;max-width:300px;">
              <div style="font-weight:700;margin-bottom:6px;">No internet connection</div>
              <div class="erp-subtitle" style="margin-bottom:10px;">Turn on Wi-Fi or mobile data and tap Retry.</div>
              <button class="erp-btn erp-btn-primary erp-btn-sm" type="button" data-check-network>Check Network</button>
            </div>
          `}
        </div>
      </div>
    `;
  }

  function renderOfflineBadge(ctx, key) {
    const cache = ctx.usingOfflineCache;
    if (!cache || !cache[key]) return '';
    const d = cache.savedAt ? new Date(cache.savedAt) : null;
    const tStr = d && !Number.isNaN(d.getTime())
      ? `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
      : '';
    return `<div class="erp-cache-pill">${ERP.icon('clock', 12)} Offline Snapshot${tStr ? ` · ${tStr}` : ''}</div>`;
  }

  function renderAttDropCard(ctx, showActionBtn = true) {
    const rep = ctx.attDropReport;
    if (!rep || !rep.isAlert) return '';
    return `
      <div class="erp-att-drop-card">
        <div class="erp-att-drop-head">
          <span class="erp-att-drop-title">${ERP.icon('bell', 14)} ${esc(rep.title)}</span>
          <span class="erp-pill danger">Target ${esc(rep.threshold)}%</span>
        </div>
        <div class="erp-att-drop-body">${esc(rep.headline)}</div>
        ${rep.lowSubjects && rep.lowSubjects.length ? `
          <div class="erp-att-drop-chips">
            ${rep.lowSubjects.slice(0, 4).map((s) => `<span class="erp-att-drop-chip">${esc(s.name)}: ${fmtPct2(s.pct)}%${s.needClasses > 0 ? ` · take ${s.needClasses}` : ''}</span>`).join('')}
          </div>
        ` : ''}
        ${showActionBtn ? `<div style="margin-top:9px;"><button class="erp-btn erp-btn-sm erp-btn-danger" type="button" data-route="attendance">View Attendance Plan</button></div>` : ''}
      </div>
    `;
  }

  ERP.UI = { esc, initials, avatarHtml, fmtPct2, fmtAttCell, fmtInlinePct, todayWeekdayName, parseCurrencyTotal, parseFirstAmount, renderScheduleCards, renderAttDropCard, noticeKey, calloutText, calloutKey };

  const Views = (ERP.Views = ERP.Views || {});

  function isDeviceOffline() {
    return typeof navigator !== 'undefined' && navigator.onLine === false;
  }

  Views.gmail = function (ctx) {
    return renderGoogleWorkspaceView(ctx, 'gmail', 'Gmail', 'https://mail.google.com/mail/mu/');
  };

  Views.classroom = function (ctx) {
    return renderGoogleWorkspaceView(ctx, 'classroom', 'Classroom', 'https://classroom.google.com/');
  };

  // 1. DASHBOARD (Always uses actual current day; 7-day urgent fee filter; Live Timetable)
  Views.dashboard = function (ctx) {
    const d = ctx.data.dashboard || {
      callouts: [],
      dueFees: [],
      recentNotices: [],
      recentMessages: [],
      profileSummary: { name: '', subtitle: '', avatarUrl: '', fields: [] }
    };
    const routine = ctx.data.routine || [];
    const todayName = todayWeekdayName();
    const realToday = ERP.Schedule.getRealTodayName();
    const todayRow = routine.find((r) => r.day.toUpperCase() === todayName);
    const todaySlots = todayRow ? todayRow.slots : [];
    const simMode = ctx.ui.simClock || 'live';
    const simMin = getSimNowMinutes(todaySlots, simMode);

    // Find current live or next upcoming class for Hero Banner
    let heroTitle = todayName === 'SUNDAY' ? 'No Classes Today' : `${todaySlots.length} Classes Today`;
    let heroSub = todayName === 'SUNDAY' ? 'Sunday · Weekend break' : `${todayName} · Tap Schedule for full week`;
    for (const sl of todaySlots) {
      const st = ERP.Schedule.evaluateSlot(sl, simMin != null ? realToday : todayName, simMin);
      if (st.state === 'red' || st.state === 'yellow' || st.state === 'green' || st.state === 'later') {
        heroTitle = st.state === 'red' ? `Live: ${sl.subject}` : `${st.badge} · ${sl.subject}`;
        heroSub = `Venue: ${sl.room || 'TBA'} · ${sl.time}`;
        break;
      }
    }

    const weeklyBars = routine.map((r) => {
      const hrs = r.slots.reduce((s, sl) => s + (parseFloat(sl.duration) || 1), 0);
      return {
        label: r.day.slice(0, 3),
        value: hrs,
        display: `${hrs}h`,
        active: r.day.toUpperCase() === todayName
      };
    });

    const heroTileIds = (ctx.heroTiles && ctx.heroTiles.length === 4)
      ? ctx.heroTiles
      : (ERP.DEFAULT_HERO_TILES || ['routine', 'marks', 'event-qr', '__all_apps__']);

    const resolveTile = (id) => {
      if (id === '__all_apps__') {
        return { label: 'All Apps', icon: 'grid', attr: 'data-open-modal="search"' };
      }
      const r = ERP.ROUTES.find((x) => x.id === id && !x.isActionModal) || ERP.ROUTES[0];
      const shortLabel = r.title
        .replace('Time Table', 'Schedule')
        .replace('Mid Term Marks', 'Marks')
        .replace('My Event QR', 'Gate QR')
        .replace('Fee Statement', 'Fees')
        .replace('Laundry Coupons', 'Laundry')
        .replace('Wi-Fi Portal', 'Wi-Fi')
        .replace('Gyandaan e-Lectures', 'Lectures')
        .replace('View My Documents', 'Docs');
      return { label: shortLabel, icon: r.icon, attr: `data-route="${esc(r.id)}"` };
    };

    const mondayRow = routine.find((r) => r.day.toUpperCase() === 'MONDAY');

    const minimal = !!ctx.minimalMode;
    const deletedSet = new Set(ctx.deletedNotices || []);
    const activeNotices = (d.recentNotices || []).filter((n) => !deletedSet.has(noticeKey(n)));
    const activeCallouts = (d.callouts || []).filter((c) => {
      const k = calloutKey(c);
      return k && !deletedSet.has(k);
    });
    const attBanner = (ctx.data.attendance && ctx.data.attendance.banner) || '';
    const attMatch = attBanner.match(/Aggregate\s*:\s*([\d.]+)%?/i);
    const attVal = attMatch ? `${fmtPct2(parseFloat(attMatch[1]))}%` : '--';
    const attNum = attMatch ? Math.max(0, Math.min(100, parseFloat(attMatch[1]) || 0)) : 75;
    const dueTotal = (d.dueFees || []).reduce((sum, f) => sum + parseFirstAmount(f.amount || f.due || f.title || ''), 0);
    const dueText = (d.dueFees && d.dueFees.length) ? (dueTotal > 0 ? `Rs. ${dueTotal.toLocaleString('en-IN')}` : `${d.dueFees.length} due`) : 'Clear';
    const msgCount = (d.recentMessages || []).length;
    const eyebrowSub = d.profileSummary.subtitle ? ` · ${d.profileSummary.subtitle}` : '';
    const artFor = (id) => {
      if ((ctx.wallpaperId === 'own' || ctx.wallpaperId === 'custom') && ctx.customWallpaper) return ctx.customWallpaper;
      return (ERP.ANIME_ART && ERP.ANIME_ART[id]) || '';
    };
    const latestNotice = activeNotices[0] || null;
    const miniRingSvg = (pct, strokeHex) => {
      const r = 20, circ = 2 * Math.PI * r;
      const dash = (Math.max(0, Math.min(100, pct)) / 100) * circ;
      return `<svg class="erp-mini-ring" width="54" height="54" viewBox="0 0 54 54" aria-hidden="true">
        <circle cx="27" cy="27" r="${r}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="5"/>
        <circle cx="27" cy="27" r="${r}" fill="none" stroke="${strokeHex}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${dash.toFixed(1)} ${circ.toFixed(1)}" transform="rotate(-90 27 27)"/>
        <text x="27" y="31" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="800">${esc(attVal)}</text>
      </svg>`;
    };

    if (ctx.themePalette === 'anime' && !minimal) {
      const st = ['rpg', 'space', 'manga'].includes(ctx.animeStyle) ? ctx.animeStyle : 'rpg';
      const evalDay = simMin != null ? realToday : todayName;
      let endedCount = 0;
      for (const sl of todaySlots) {
        if (ERP.Schedule.evaluateSlot(sl, evalDay, simMin).state === 'ended') endedCount += 1;
      }
      const firstName = (d.profileSummary.name || 'Pilot').split(/\s+/)[0] || 'Student';
      const scheduleFeed = todaySlots.length
        ? renderScheduleCards(todaySlots, todayName, simMode)
        : `<div class="erp-empty" style="padding:14px 10px;"><div>No classes scheduled for <b>${esc(todayName)}</b>.</div>${mondayRow ? `<button class="erp-btn erp-btn-sm" style="margin-top:8px;" data-set-state="routineDay:MONDAY" data-route="routine">Preview Monday (${mondayRow.slots.length})</button>` : ''}</div>`;

      // ANIME 1: RPG — Arcane Quest (Playable Turn-Based Dungeon + Hero Stats from ERP)
      if (st === 'rpg') {
        const rpgArt = artFor('rpg');
        const bossArt = (ERP.ANIME_ART && ERP.ANIME_ART.rpgBoss) || rpgArt;
        const rpgSave = ctx.rpgSave || { stage: 1, xp: 0, gold: 50, wins: 0 };
        const bosses = [
          { name: '8AM Lecture Imp', maxHp: 65, atk: 9 },
          { name: 'Crystal Cavern Wyvern', maxHp: 95, atk: 12 },
          { name: 'Pop-Quiz Mimic Lord', maxHp: 125, atk: 15 },
          { name: 'Viva Obsidian Dragon', maxHp: 165, atk: 18 },
          { name: 'End-Sem Void Lich', maxHp: 210, atk: 21 }
        ];
        const stage = Math.max(1, rpgSave.stage || 1);
        const bossDef = bosses[(stage - 1) % bosses.length];
        const floorMult = 1 + Math.floor((stage - 1) / bosses.length) * 0.35;
        const bMaxHp = Math.round(bossDef.maxHp * floorMult);
        const bState = ctx.ui.rpgBattle || { stage, mHp: bMaxHp, pHp: 100, log: `${bossDef.name} blocks Floor ${stage}!` };
        const mHp = Math.max(0, Math.min(bMaxHp, Number.isFinite(bState.mHp) ? bState.mHp : bMaxHp));
        const pHp = Math.max(0, Math.min(100, Number.isFinite(bState.pHp) ? bState.pHp : 100));
        const lv = Math.max(1, 1 + Math.floor((rpgSave.xp || 0) / 100) + Math.floor(attNum / 15));
        const playerAtk = 14 + Math.round(attNum / 6);
        const hpWidth = Math.max(8, Math.min(100, attNum));
        const bossWon = mHp <= 0;
        const playerKO = pHp <= 0;
        const skills = [
          { id: 'routine', label: 'Quest Time Table', icon: 'clock' },
          { id: 'attendance', label: 'HP Attendance', icon: 'check' },
          { id: 'marks', label: 'Rank & Marks', icon: 'award' },
          { id: 'fees', label: 'Guild Treasury', icon: 'wallet' },
          { id: 'profile', label: 'Character Sheet', icon: 'user' }
        ];
        return `
          <section class="erp-rpg-stage">
            <div class="erp-rpg-banner">
              ${rpgArt ? `<img class="erp-rpg-banner-img" src="${rpgArt}" alt="Arcane Guild Portal"/>` : ''}
              <div class="erp-rpg-banner-scrim"></div>
              <div class="erp-rpg-head">
                <span class="erp-rpg-badge">GUILD // LV.${lv}</span>
                <span class="erp-rpg-gold">${(rpgSave.gold || 0)} G · ${rpgSave.xp || 0} XP</span>
                <span class="erp-rpg-day">${esc(todayName.slice(0, 3))}</span>
              </div>
              <div class="erp-rpg-hero-info">
                <div class="erp-rpg-player">${esc(d.profileSummary.name || 'ADVENTURER')}</div>
                <div class="erp-rpg-class">${esc(d.profileSummary.subtitle || 'SKIT Arcane Blade')} · ATK ${playerAtk}</div>
                <div class="erp-rpg-bars">
                  <div class="erp-rpg-bar-row">
                    <span>ATT HP <b>${esc(attVal)}</b></span>
                    <div class="erp-rpg-track"><div class="erp-rpg-fill is-hp" style="width:${hpWidth}%;"></div></div>
                  </div>
                  <div class="erp-rpg-bar-row">
                    <span>MP TODAY <b>${endedCount}/${todaySlots.length}</b></span>
                    <div class="erp-rpg-track"><div class="erp-rpg-fill is-mp" style="width:${todaySlots.length ? Math.round((endedCount / todaySlots.length) * 100) : 100}%;"></div></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Playable RPG Dungeon Arena -->
            <div class="erp-rpg-arena ${bState.flash ? `is-${esc(bState.flash)}` : ''}" id="erp-rpg-arena">
              <div class="erp-rpg-arena-top">
                <span class="erp-rpg-floor">FLOOR ${stage} · ${bossWon ? 'CLEARED!' : (playerKO ? 'FALLEN' : 'ENCOUNTER')}</span>
                <span class="erp-rpg-wins">${rpgSave.wins || 0} BOSSES SLAIN</span>
              </div>
              <div class="erp-rpg-battle-row">
                <div class="erp-rpg-boss-pic">
                  ${bossArt ? `<img src="${bossArt}" alt="${esc(bossDef.name)}"/>` : ''}
                </div>
                <div class="erp-rpg-battle-stats">
                  <div class="erp-rpg-boss-name">${esc(bossDef.name)}</div>
                  <div class="erp-rpg-hp-lbl"><span>BOSS HP</span><b>${mHp}/${bMaxHp}</b></div>
                  <div class="erp-rpg-track is-boss"><div class="erp-rpg-fill is-boss" style="width:${Math.round((mHp / bMaxHp) * 100)}%;"></div></div>
                  <div class="erp-rpg-hp-lbl" style="margin-top:6px;"><span>HERO HP</span><b>${pHp}/100</b></div>
                  <div class="erp-rpg-track"><div class="erp-rpg-fill is-hero" style="width:${pHp}%;"></div></div>
                </div>
              </div>
              <div class="erp-rpg-log">${esc(bState.log || 'Choose your combat action!')}</div>
              <div class="erp-rpg-controls">
                ${bossWon ? `
                  <button class="erp-rpg-cmd is-win" type="button" data-rpg-act="next">Next Floor → (+35 XP)</button>
                ` : (playerKO ? `
                  <button class="erp-rpg-cmd is-heal" type="button" data-rpg-act="revive">Revive at Shrine (Full HP)</button>
                ` : `
                  <button class="erp-rpg-cmd" type="button" data-rpg-act="strike">Strike</button>
                  <button class="erp-rpg-cmd is-crit" type="button" data-rpg-act="skill">Arcane Crit</button>
                  <button class="erp-rpg-cmd is-heal" type="button" data-rpg-act="heal">Heal Potion</button>
                `)}
              </div>
            </div>

            <div class="erp-rpg-split">
              <button class="erp-rpg-quest-box" type="button" data-route="routine">
                <span class="erp-rpg-qk">[ DAILY QUEST ]</span>
                <span class="erp-rpg-qv">${esc(heroTitle)}</span>
                <span class="erp-rpg-qs">${esc(heroSub)}</span>
              </button>
              <button class="erp-rpg-quest-box" type="button" ${latestNotice ? `data-open-notice="${esc(latestNotice.href || '#notice')}" data-title="${esc(latestNotice.title || 'Notice')}" data-date="${esc(latestNotice.date || '')}"` : 'data-route="notice"'}>
                <span class="erp-rpg-qk">[ GUILD SCROLL ]</span>
                <span class="erp-rpg-qv">${esc((latestNotice && latestNotice.title) || 'All Directives Clear')}</span>
                <span class="erp-rpg-qs">Fees: ${esc(dueText)} · ${activeNotices.length} notices</span>
              </button>
            </div>

            <div class="erp-rpg-skill-rail">
              ${skills.map((sk) => `
                <button class="erp-rpg-skill-pill" type="button" data-route="${esc(sk.id)}">
                  ${ERP.icon(sk.icon, 14)} <span>${esc(sk.label)}</span>
                </button>
              `).join('')}
              <button class="erp-rpg-skill-pill is-accent" type="button" data-open-modal="search">
                ${ERP.icon('grid', 14)} <span>Skill Tree</span>
              </button>
            </div>
          </section>

          <div class="erp-sheet erp-rpg-sheet">
            ${renderOfflineBadge(ctx, 'dashboard')}
            ${renderAttDropCard(ctx, true)}
            <div class="erp-card">
              <div class="erp-card-header">
                <h3 class="erp-card-title">${ERP.icon('sparkles', 16)} Active Quest Schedule</h3>
                <button class="erp-btn erp-btn-sm" data-route="routine">All Quests</button>
              </div>
              ${scheduleFeed}
            </div>
          </div>
        `;
      }

      // ANIME 2: SPACE — Starfighter Odyssey (Orbital Telemetry + Playable Shooter Game)
      if (st === 'space') {
        const spaceArt = artFor('space');
        const spActive = !!ctx.ui.spaceActive;
        const spHi = ctx.spaceHi || 0;
        const spScore = Number(ctx.ui.spaceScore) || 0;
        return `
          <section class="erp-space-bridge">
            <div class="erp-space-hero">
              ${spaceArt ? `<img class="erp-space-hero-img" src="${spaceArt}" alt="Interstellar Starfighter"/>` : ''}
              <div class="erp-space-hero-scrim"></div>
              <div class="erp-space-top">
                <span class="erp-space-tag">USS ${esc(firstName.toUpperCase())} // ORBITAL HUD</span>
                <span class="erp-space-pill">${esc(todayName.slice(0, 3))} SECTOR</span>
              </div>
              <div class="erp-space-hero-copy">
                <div class="erp-space-sub">${esc(d.profileSummary.name || 'Commander')} · Shields ${esc(attVal)}</div>
                <h1 class="erp-space-metric">${esc(heroTitle)}</h1>
                <div class="erp-space-meta">${esc(heroSub)}</div>
              </div>
            </div>

            <!-- Live Playable Starfighter Space Shooter Console -->
            <div class="erp-space-arcade">
              <div class="erp-space-arcade-bar">
                <span class="erp-space-mono">STARFIGHTER // <b id="erp-space-score-lbl">SCORE ${spScore}</b></span>
                <span class="erp-space-hi" id="erp-space-hi-lbl">HI ${spHi}</span>
              </div>
              <div class="erp-space-canvas-wrap">
                <canvas id="erp-space-canvas" width="360" height="176" aria-label="Space Starfighter Arcade"></canvas>
              </div>
              <div class="erp-space-ctrl-bar">
                <button class="erp-space-ctrl" type="button" data-space-move="-1" aria-label="Move Left">◀</button>
                <button class="erp-space-ctrl is-fire" type="button" data-space-fire>PULSE</button>
                <button class="erp-space-ctrl is-launch ${spActive ? 'is-on' : ''}" type="button" data-space-toggle>${spActive ? 'PAUSE' : 'LAUNCH'}</button>
                <button class="erp-space-ctrl" type="button" data-space-move="1" aria-label="Move Right">▶</button>
              </div>
            </div>

            <!-- Starship Telemetry Modules -->
            <div class="erp-space-grid">
              <button class="erp-space-pod" type="button" data-route="attendance">
                ${miniRingSvg(attNum, '#22d3ee')}
                <span class="erp-space-pod-copy">
                  <span class="erp-space-mono">SHIELD CORE</span>
                  <b>${esc(attVal)} Attendance</b>
                  <small>Goal ${ctx.attAlertThreshold || 75}%</small>
                </span>
              </button>
              <button class="erp-space-pod" type="button" data-route="fees">
                <span class="erp-space-pod-ico">${ERP.icon('wallet', 20)}</span>
                <span class="erp-space-pod-copy">
                  <span class="erp-space-mono">CREDITS / COMMS</span>
                  <b>${esc(dueText)}</b>
                  <small>${activeNotices.length} Signals · ${msgCount} Msg</small>
                </span>
              </button>
            </div>

            <div class="erp-space-deck">
              <button class="erp-space-op" type="button" data-route="routine">${ERP.icon('clock', 15)} Flight Plan (${todaySlots.length})</button>
              <button class="erp-space-op" type="button" data-route="marks">${ERP.icon('award', 15)} Marks</button>
              <button class="erp-space-op is-star" type="button" data-open-modal="search">${ERP.icon('grid', 15)} Star Map</button>
            </div>
          </section>

          <div class="erp-sheet erp-space-sheet">
            ${renderOfflineBadge(ctx, 'dashboard')}
            ${renderAttDropCard(ctx, true)}
            <div class="erp-card">
              <div class="erp-card-header">
                <h3 class="erp-card-title">${ERP.icon('sparkles', 16)} Orbital Flight Plan (${esc(todayName.slice(0, 3))})</h3>
                <button class="erp-btn erp-btn-sm" data-route="routine">Week</button>
              </div>
              ${scheduleFeed}
            </div>
          </div>
        `;
      }

      // ANIME 3: MANGA — Ink & Halftone Screentone Paper Spread
      const mangaArt = artFor('manga');
      const isAlertAtt = attMatch && attNum < (ctx.attAlertThreshold || 75);
      return `
        <section class="erp-manga-spread">
          <div class="erp-manga-masthead">
            <span class="erp-manga-vol">SKIT WEEKLY // VOL. 24</span>
            <span class="erp-manga-ch">${esc(todayName)} · ${todaySlots.length} CH</span>
          </div>

          <div class="erp-manga-splash">
            ${mangaArt ? `<img class="erp-manga-splash-img" src="${mangaArt}" alt="Manga Scholar Ink Art"/>` : ''}
            <div class="erp-manga-halftone"></div>
            <span class="erp-manga-sfx">${heroTitle.startsWith('Live:') ? 'LIVE!!' : 'NEXT!!'}</span>
            <button class="erp-manga-bubble" type="button" data-route="routine">
              <b>${esc(heroTitle)}</b>
              <span>${esc(heroSub)}</span>
            </button>
          </div>

          <div class="erp-manga-panels">
            <button class="erp-manga-panel is-att" type="button" data-route="attendance">
              <div class="erp-manga-panel-k">ATTENDANCE <span class="erp-manga-stamp ${isAlertAtt ? 'is-alert' : ''}">${isAlertAtt ? 'WARN!' : 'SAFE!'}</span></div>
              <div class="erp-manga-big">${esc(attVal)}</div>
              <div class="erp-manga-hatch-bar"><i style="width:${Math.max(4, Math.min(100, attNum))}%;"></i></div>
              <div class="erp-manga-panel-s">Target ${ctx.attAlertThreshold || 75}% · Tap details</div>
            </button>

            <button class="erp-manga-panel is-quote" type="button" ${latestNotice ? `data-open-notice="${esc(latestNotice.href || '#notice')}" data-title="${esc(latestNotice.title || 'Notice')}" data-date="${esc(latestNotice.date || '')}"` : 'data-route="notice"'}>
              <div class="erp-manga-panel-k">ISSUE #${activeNotices.length} · COMICS</div>
              <div class="erp-manga-quote">"${esc((latestNotice && latestNotice.title) || 'No urgent notices in this issue.')}"</div>
              <div class="erp-manga-panel-s">Fees: <b>${esc(dueText)}</b> · ${msgCount} Msg</div>
            </button>
          </div>

          <div class="erp-manga-actions">
            <button class="erp-manga-btn" type="button" data-route="routine">${ERP.icon('clock', 15)} Schedule</button>
            <button class="erp-manga-btn" type="button" data-route="attendance">${ERP.icon('check', 15)} Attendance</button>
            <button class="erp-manga-btn" type="button" data-route="marks">${ERP.icon('award', 15)} Marks</button>
            <button class="erp-manga-btn is-ink" type="button" data-open-modal="search">${ERP.icon('book', 15)} Chapters →</button>
          </div>
        </section>

        <div class="erp-sheet erp-manga-sheet">
          ${renderOfflineBadge(ctx, 'dashboard')}
          ${renderAttDropCard(ctx, true)}
          <div class="erp-card">
            <div class="erp-card-header">
              <h3 class="erp-card-title">${ERP.icon('clock', 16)} Today's Chapter (${esc(todayName.slice(0, 3))})</h3>
              <button class="erp-btn erp-btn-sm" data-route="routine">Full Vol</button>
            </div>
            ${scheduleFeed}
          </div>
        </div>
      `;
    }

    // APPLE THEME — Latest Apple Health Summary UI
    if (ctx.themePalette === 'apple' && !minimal) {
      const evalDay = simMin != null ? realToday : todayName;
      let endedCount = 0;
      let liveCount = 0;
      for (const sl of todaySlots) {
        const st = ERP.Schedule.evaluateSlot(sl, evalDay, simMin);
        if (st.state === 'ended') endedCount += 1;
        else if (st.state === 'red') liveCount += 1;
      }
      const classPct = todaySlots.length
        ? Math.max(0, Math.min(100, Math.round(((endedCount + liveCount * 0.5) / todaySlots.length) * 100)))
        : 0;
      const weeklyTotalHrs = weeklyBars.reduce((s, b) => s + (b.value || 0), 0);
      const weeklyPct = Math.max(0, Math.min(100, Math.round((weeklyTotalHrs / 32) * 100)));
      const nowD = new Date();
      const dateStr = nowD.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }).toUpperCase();
      const studentName = d.profileSummary.name || 'Student Portal';
      const firstName = studentName.split(/\s+/)[0] || 'Summary';
      const scheduleFeed = todaySlots.length
        ? `${ERP.Charts.dayStrip(todaySlots)}${renderScheduleCards(todaySlots, todayName, simMode)}`
        : `<div class="erp-empty" style="padding:16px 10px;"><div>No classes scheduled for <b>${esc(todayName)}</b>.</div>${mondayRow ? `<button class="erp-btn erp-btn-sm" style="margin-top:8px;" data-set-state="routineDay:MONDAY" data-route="routine">Preview Monday (${mondayRow.slots.length})</button>` : ''}</div>`;

      const ringCircle = (r, pct, color) => {
        const circ = 2 * Math.PI * r;
        const dash = (Math.max(0, Math.min(100, pct)) / 100) * circ;
        return `
          <circle cx="58" cy="58" r="${r}" fill="none" stroke="${color}" stroke-opacity="0.18" stroke-width="9.5"/>
          <circle cx="58" cy="58" r="${r}" fill="none" stroke="${color}" stroke-width="9.5" stroke-linecap="round" stroke-dasharray="${dash.toFixed(1)} ${circ.toFixed(1)}" transform="rotate(-90 58 58)"/>
        `;
      };

      const shortHeroTitle = heroTitle.replace(/^Live:\s*/i, '');
      const hasDue = d.dueFees && d.dueFees.length && dueTotal > 0;

      return `
        <section class="erp-ah-header">
          <div class="erp-ah-header-copy">
            <div class="erp-ah-kicker">${esc(dateStr)}${eyebrowSub ? ` · ${esc(d.profileSummary.subtitle)}` : ''}</div>
            <h1 class="erp-ah-title">Summary</h1>
            <div class="erp-ah-sub">${esc(studentName)}</div>
          </div>
          <div class="erp-ah-header-actions">
            <button class="erp-ah-pill-btn" type="button" data-open-modal="edit-shortcuts">Edit</button>
            <button class="erp-ah-pill-btn is-tint" type="button" data-open-modal="search">${ERP.icon('grid', 14)} Browse</button>
          </div>
        </section>

        <div class="erp-ah-wrap">
          ${renderOfflineBadge(ctx, 'dashboard')}
          ${renderAttDropCard(ctx, true)}

          <!-- Activity & Attendance Concentric Rings Showcase -->
          <button class="erp-ah-rings-card" type="button" data-route="attendance">
            <div class="erp-ah-rings-viz">
              <svg width="116" height="116" viewBox="0 0 116 116" aria-hidden="true">
                ${ringCircle(48, attMatch ? attNum : 0, '#ff2d55')}
                ${ringCircle(35, classPct, '#30d158')}
                ${ringCircle(22, weeklyPct, '#30b0c7')}
              </svg>
            </div>
            <div class="erp-ah-rings-stats">
              <div class="erp-ah-ring-row">
                <span class="erp-ah-ring-k" style="color:var(--ah-pink);">ATTENDANCE</span>
                <span class="erp-ah-ring-v">${esc(attVal)} <small>/ 75% goal</small></span>
              </div>
              <div class="erp-ah-ring-row">
                <span class="erp-ah-ring-k" style="color:var(--ah-green);">CLASSES TODAY</span>
                <span class="erp-ah-ring-v">${todaySlots.length ? `${endedCount}/${todaySlots.length} done` : 'Break'}</span>
              </div>
              <div class="erp-ah-ring-row">
                <span class="erp-ah-ring-k" style="color:var(--ah-teal);">WEEKLY HOURS</span>
                <span class="erp-ah-ring-v">${weeklyTotalHrs}h <small>scheduled</small></span>
              </div>
            </div>
            <span class="erp-ah-chev">${ERP.icon('chevronRight', 15)}</span>
          </button>

          <!-- Pinned 2x2 Health Metrics Grid -->
          <div class="erp-ah-sec-head">
            <h2>Pinned</h2>
            <button type="button" data-open-modal="search">Show All ${ERP.icon('chevronRight', 13)}</button>
          </div>
          <div class="erp-ah-pinned-grid">
            <button class="erp-ah-pin-card" type="button" data-route="attendance">
              <div class="erp-ah-pin-top">
                <span class="erp-ah-pin-cat" style="color:var(--ah-pink);">${ERP.icon('check', 14)} Attendance</span>
                <span class="erp-ah-pin-meta">${attMatch ? 'LIVE' : 'SYNC'} ${ERP.icon('chevronRight', 12)}</span>
              </div>
              <div class="erp-ah-pin-val">${esc(attVal)}</div>
              <div class="erp-ah-pin-sub">${attMatch ? (attNum >= ctx.attAlertThreshold ? 'On track' : `Below ${ctx.attAlertThreshold}%`) : 'Tap to load'}</div>
              <div class="erp-ah-mini-track" aria-hidden="true">
                <span class="erp-ah-mini-fill" style="width:${Math.max(4, Math.min(100, attNum))}%;background:var(--ah-pink);"></span>
                <i class="erp-ah-mini-mark" style="left:${Math.max(10, Math.min(95, ctx.attAlertThreshold || 75))}%;"></i>
              </div>
            </button>

            <button class="erp-ah-pin-card" type="button" data-route="routine">
              <div class="erp-ah-pin-top">
                <span class="erp-ah-pin-cat" style="color:var(--ah-blue);">${ERP.icon('clock', 14)} Schedule</span>
                <span class="erp-ah-pin-meta">${esc(todayName.slice(0, 3))} ${ERP.icon('chevronRight', 12)}</span>
              </div>
              <div class="erp-ah-pin-val is-compact">${esc(shortHeroTitle)}</div>
              <div class="erp-ah-pin-sub">${esc(heroSub)}</div>
              <div class="erp-ah-dot-track" aria-hidden="true">
                ${todaySlots.slice(0, 6).map((sl) => {
                  const st = ERP.Schedule.evaluateSlot(sl, evalDay, simMin);
                  const c = st.state === 'red' ? '#ff3b30' : (st.state === 'yellow' ? '#ff9500' : (st.state === 'green' ? '#34c759' : (st.state === 'ended' ? '#8e8e93' : '#007aff')));
                  return `<i style="background:${c};"></i>`;
                }).join('') || '<i style="background:#8e8e93;"></i>'}
              </div>
            </button>

            <button class="erp-ah-pin-card" type="button" data-route="fees">
              <div class="erp-ah-pin-top">
                <span class="erp-ah-pin-cat" style="color:var(--ah-green);">${ERP.icon('wallet', 14)} Fee Status</span>
                <span class="erp-ah-pin-meta">LEDGER ${ERP.icon('chevronRight', 12)}</span>
              </div>
              <div class="erp-ah-pin-val is-compact">${esc(dueText)}</div>
              <div class="erp-ah-pin-sub">${hasDue ? `${d.dueFees.length} pending item${d.dueFees.length > 1 ? 's' : ''}` : 'No pending dues'}</div>
            </button>

            <button class="erp-ah-pin-card" type="button" data-route="notice">
              <div class="erp-ah-pin-top">
                <span class="erp-ah-pin-cat" style="color:var(--ah-orange);">${ERP.icon('bell', 14)} Circulars</span>
                <span class="erp-ah-pin-meta">${msgCount} MSG ${ERP.icon('chevronRight', 12)}</span>
              </div>
              <div class="erp-ah-pin-val">${activeNotices.length}</div>
              <div class="erp-ah-pin-sub">${esc((latestNotice && latestNotice.title) || 'All caught up')}</div>
            </button>
          </div>

          <!-- Quick Access Custom Shortcuts Strip -->
          <div class="erp-ah-shortcuts-card">
            <div class="erp-ah-shortcuts-row">
              ${heroTileIds.map((tid) => {
                const tile = resolveTile(tid);
                return `<button class="erp-ah-shortcut" type="button" ${tile.attr}>
                  <span class="erp-ah-shortcut-ico">${ERP.icon(tile.icon, 19)}</span>
                  <span>${esc(tile.label)}</span>
                </button>`;
              }).join('')}
            </div>
          </div>

          <!-- Today's Schedule Log -->
          <div class="erp-ah-sec-head">
            <h2>Today's Classes</h2>
            <div style="display:flex;align-items:center;gap:8px;">
              <button type="button" data-toggle-state="dashLegendOpen" aria-label="Color legend">${ctx.ui.dashLegendOpen ? 'Hide Key' : 'Key'}</button>
              <button type="button" data-route="routine">Full Week ${ERP.icon('chevronRight', 13)}</button>
            </div>
          </div>
          <div class="erp-card">
            ${ctx.ui.dashLegendOpen ? `
              <div class="erp-legend-pills" style="padding:8px 10px;border-radius:12px;background:var(--bg-soft);margin-bottom:10px;">
                <span class="erp-legend-chip"><i class="erp-dot-color" style="background:#34c759"></i> 10m before</span>
                <span class="erp-legend-chip"><i class="erp-dot-color" style="background:#ff9500"></i> ≤2m before</span>
                <span class="erp-legend-chip"><i class="erp-dot-color" style="background:#ff3b30"></i> Started</span>
              </div>
            ` : ''}
            ${scheduleFeed}
          </div>

          <!-- Highlights: Weekly Hours + Latest Notice -->
          <div class="erp-ah-sec-head">
            <h2>Highlights</h2>
            <button type="button" data-route="marks">Marks &amp; Results ${ERP.icon('chevronRight', 13)}</button>
          </div>
          <div class="erp-card">
            <div class="erp-ah-hl-head">
              <div>
                <div class="erp-ah-hl-cat" style="color:var(--ah-indigo);">${ERP.icon('clock', 14)} Weekly Class Load</div>
                <div class="erp-ah-hl-metric">${weeklyTotalHrs} <span>hrs / week</span></div>
              </div>
              <button class="erp-btn erp-btn-sm" type="button" data-route="routine">Details</button>
            </div>
            ${ERP.Charts.verticalBars(weeklyBars, 108)}
            ${latestNotice ? `
              <div class="erp-ah-hl-divider"></div>
              <button class="erp-ah-notice-row" type="button" data-open-notice="${esc(latestNotice.href || '#notice')}" data-title="${esc(latestNotice.title || 'Notice')}" data-date="${esc(latestNotice.date || '')}">
                <span class="erp-ah-cat-badge" style="background:var(--ah-orange);">${ERP.icon('bell', 15)}</span>
                <span class="erp-ah-notice-copy">
                  <b>${esc(latestNotice.title)}</b>
                  <small>${esc(latestNotice.date || 'Latest circular')}</small>
                </span>
                ${ERP.icon('chevronRight', 15)}
              </button>
            ` : ''}
          </div>
        </div>
      `;
    }

    const isCarDash = ctx.themePalette === 'anime' && ctx.animeStyle === 'cars' && !minimal;

    return `
      <section class="erp-navy-hero">
        <div class="${isCarDash ? 'erp-car-dash-hood' : ''}">
          ${isCarDash ? `
            <div class="erp-car-hood-trim" aria-hidden="true">
              <span class="erp-car-hl left"></span>
              <span class="erp-car-grill">APEX GT // TELEMETRY</span>
              <span class="erp-car-hl right"></span>
            </div>
          ` : ''}
          <div class="erp-navy-eyebrow">${esc(d.profileSummary.name || 'Student Portal')} · ${esc(todayName)}${minimal ? esc(eyebrowSub) : ''}</div>
          <h1 class="erp-navy-metric" style="font-size:21px;line-height:1.25;">${esc(heroTitle)}</h1>
          ${!minimal && ERP.titleMotif ? ERP.titleMotif() : ''}
          <div class="erp-navy-sub" style="${isCarDash ? 'margin-bottom:4px;' : ''}">${esc(heroSub)}</div>
          ${isCarDash ? `<div class="erp-car-wheelbar" aria-hidden="true"><span class="erp-car-w"></span><span class="erp-car-rpm"></span><span class="erp-car-w"></span></div>` : ''}
        </div>

        ${!minimal ? `
          <div class="erp-action-tiles">
            ${heroTileIds.map((tid) => {
              const tile = resolveTile(tid);
              return `<button class="erp-action-tile" ${tile.attr}>
                <span class="erp-action-box">${ERP.icon(tile.icon, 21)}</span>
                <span>${esc(tile.label)}</span>
              </button>`;
            }).join('')}
          </div>
        ` : ''}
      </section>

      <div class="erp-sheet">
        ${renderOfflineBadge(ctx, 'dashboard')}
        ${renderAttDropCard(ctx, true)}
        ${minimal ? `
          <div class="erp-card erp-min-info-card">
            <div class="erp-min-stats">
              <div class="erp-min-stat">
                <span class="erp-min-k">Attendance</span>
                <span class="erp-min-v">${esc(attVal)}</span>
              </div>
              <div class="erp-min-stat">
                <span class="erp-min-k">Classes</span>
                <span class="erp-min-v">${todaySlots.length} today</span>
              </div>
              <div class="erp-min-stat">
                <span class="erp-min-k">Fees Due</span>
                <span class="erp-min-v">${esc(dueText)}</span>
              </div>
              <div class="erp-min-stat">
                <span class="erp-min-k">Notices / Msg</span>
                <span class="erp-min-v">${activeNotices.length} / ${msgCount}</span>
              </div>
            </div>
            ${activeCallouts.length ? `
              <div class="erp-min-note">${esc(calloutText(activeCallouts[0]))}</div>
            ` : ''}
            ${activeNotices.length ? `
              <div class="erp-min-notices">
                ${activeNotices.slice(0, 2).map((n) => `
                  <div class="erp-min-note">
                    <span class="erp-min-note-title">${esc(n.title || 'Notice')}</span>
                    ${n.date ? `<span class="erp-min-note-date">${esc(n.date)}</span>` : ''}
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>
        ` : ''}

        <div class="erp-card">
          <div class="erp-card-header">
            <h3 class="erp-card-title">${ERP.icon('clock', 16)} Today's Live Timetable (${esc(todayName.slice(0, 3))})</h3>
            ${!minimal ? `
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="erp-btn erp-btn-sm ${ctx.ui.dashLegendOpen ? 'erp-btn-primary' : ''}" style="width:26px;height:26px;padding:0;border-radius:999px;justify-content:center;" type="button" data-toggle-state="dashLegendOpen" aria-label="Color legend" title="What colors signify">${ERP.icon('info', 13)}</button>
                <button class="erp-btn erp-btn-sm" data-route="routine">Full Week</button>
              </div>
            ` : ''}
          </div>
          ${!minimal && ctx.ui.dashLegendOpen ? `
            <div class="erp-legend-pills" style="padding:8px 10px;border-radius:12px;background:var(--bg-soft);border:1px solid var(--border);margin-bottom:10px;">
              <span class="erp-legend-chip"><i class="erp-dot-color" style="background:#10b981"></i> 10m before</span>
              <span class="erp-legend-chip"><i class="erp-dot-color" style="background:#f59e0b"></i> 2m before</span>
              <span class="erp-legend-chip"><i class="erp-dot-color" style="background:#ef4444"></i> Started</span>
              <span class="erp-legend-chip" style="margin-left:auto;">4m alert: ${ctx.alertsEnabled ? 'ON' : 'OFF'}</span>
            </div>
          ` : ''}
          ${todaySlots.length ? `
            ${!minimal ? ERP.Charts.dayStrip(todaySlots) : ''}
            ${renderScheduleCards(todaySlots, todayName, simMode)}
          ` : `<div class="erp-empty" style="padding:18px 10px;">
            <div>No classes scheduled for <b>${esc(todayName)}</b>.</div>
            ${!minimal && mondayRow ? `<button class="erp-btn erp-btn-sm" style="margin-top:10px;" data-set-state="routineDay:MONDAY" data-route="routine">Preview Monday (${mondayRow.slots.length} classes)</button>` : ''}
          </div>`}
        </div>

        ${!minimal ? `
          <div class="erp-card">
            <div class="erp-card-header">
              <h3 class="erp-card-title">${ERP.icon('clock', 16)} Weekly Class Hours</h3>
              <button class="erp-btn erp-btn-sm" data-route="routine">Details</button>
            </div>
            ${ERP.Charts.verticalBars(weeklyBars, 108)}
          </div>
        ` : ''}
      </div>
    `;
  };

  // 2. TIME TABLE (Defaults to Today's actual weekday; includes SUN when today is Sunday)
  Views.routine = function (ctx) {
    const days = ctx.data.routine || [];
    const todayName = todayWeekdayName();
    const allDays = days.some((d) => d.day.toUpperCase() === 'SUNDAY')
      ? days
      : [...days, { day: 'SUNDAY', slots: [] }];
    const activeDay = ctx.ui.routineDay || todayName;
    const showAll = !!ctx.ui.routineAll;
    const simMode = ctx.ui.simClock || 'live';
    const selected = allDays.find((d) => d.day.toUpperCase() === activeDay.toUpperCase()) || allDays[0];
    const weeklyBars = days.map((d) => {
      const hrs = d.slots.reduce((s, x) => s + (parseFloat(x.duration) || 1), 0);
      return { label: d.day.slice(0, 3), value: hrs, display: `${hrs}h`, active: selected && d.day === selected.day };
    });

    return `
      <section class="erp-navy-hero" style="padding-bottom:38px;">
        <div class="erp-navy-eyebrow">Weekly Schedule &amp; Live Class Status</div>
        <h1 class="erp-navy-metric" style="font-size:24px;">${esc(showAll ? 'Full Week' : (selected ? selected.day : 'Timetable'))}</h1>
        ${!ctx.minimalMode && ERP.titleMotif ? ERP.titleMotif() : ''}
        <div class="erp-navy-sub" style="margin-bottom:10px;">${selected ? (selected.slots.length ? `${selected.slots.length} classes scheduled` : 'No classes scheduled') : ''}</div>
        ${!ctx.minimalMode ? `
          <button class="erp-btn erp-btn-sm" style="background:rgba(255,255,255,0.15);color:#fff;border-color:rgba(255,255,255,0.25)" data-toggle-state="routineAll">
            ${showAll ? 'Single Day View' : 'Full Week View'}
          </button>
        ` : ''}
      </section>

      <div class="erp-sheet">
        ${renderOfflineBadge(ctx, 'routine')}
        ${!showAll ? `
          <div class="erp-tabs">
            ${allDays.map((d) => `
              <button class="erp-tab ${selected && d.day === selected.day ? 'active' : ''}" data-set-state="routineDay:${esc(d.day)}">
                ${esc(d.day.slice(0, 3))}${d.day.toUpperCase() === todayName ? ' · Today' : ''}
              </button>
            `).join('')}
          </div>
        ` : ''}

        ${(showAll ? days : (selected ? [selected] : [])).map((d) => `
          <div class="erp-card">
            <div class="erp-card-header">
              <h3 class="erp-card-title">${esc(d.day)}</h3>
              <span class="erp-pill primary">${d.slots.length} classes</span>
            </div>
            ${!ctx.minimalMode && d.slots.length ? ERP.Charts.dayStrip(d.slots) : ''}
            ${renderScheduleCards(d.slots, d.day, simMode)}
          </div>
        `).join('')}

        ${!ctx.minimalMode ? `
          <div class="erp-card">
            <div class="erp-card-header"><h3 class="erp-card-title">Hours Per Day</h3></div>
            ${ERP.Charts.verticalBars(weeklyBars, 96)}
          </div>
          ${renderClassLegendCard(ctx)}
        ` : ''}
      </div>
    `;
  };

  // 3. ATTENDANCE + INTEGRATED SKIT ATTENDANCE CALCULATOR
  Views.attendance = function (ctx, forceTab) {
    const tab = forceTab || ctx.ui.attTab || 'aggregate';
    const data = tab === 'individual' ? ctx.data.attendanceAll : ctx.data.attendance;
    const banner = (data && data.banner) || '';
    const table = data && data.table ? data.table : { headers: [], rows: [] };
    const emptyMsg = (data && data.emptyMessage) || 'No student attendance records are available yet.';
    const aggMatch = banner.match(/Aggregate\s*:\s*([\d.]+)%?/i);
    const aggPct = aggMatch ? parseFloat(aggMatch[1]) : 0;

    // Pull structured subjects directly from live ERP attendance tables
    const primarySubjects = ERP.AttendanceCalc.extractFromErpTable(table);
    const secondaryData = tab === 'individual' ? ctx.data.attendance : ctx.data.attendanceAll;
    const secondaryTable = secondaryData && secondaryData.table ? secondaryData.table : null;
    const activeSubjects = primarySubjects.length
      ? primarySubjects
      : ERP.AttendanceCalc.extractFromErpTable(secondaryTable);
    const targetPct = ctx.ui.attTarget || '75';
    const isCalcOpen = !ctx.minimalMode && !!ctx.ui.attCalcOpen;
    const isSummaryMode = ctx.ui.attCalcMode === 'summary';
    const calcResult = isCalcOpen ? (ctx.ui.attCalcResult || null) : null;

    const heroPctText = calcResult && calcResult.summary.total > 0
      ? `${fmtPct2(calcResult.summary.percentage)}%`
      : (aggMatch ? `${fmtPct2(aggPct)}%` : 'N/A');
    const heroSubText = calcResult && calcResult.summary.total > 0
      ? `${calcResult.summary.action.label} · Target ${calcResult.targetPct}%`
      : `${targetPct}% target · ${banner ? fmtInlinePct(banner) : 'Tap Calculate to compute classes needed or safe to bunk'}`;

    return `
      <section class="erp-navy-hero" style="padding-bottom:38px;">
        <div class="erp-navy-eyebrow">Attendance &amp; Bunk Calculator</div>
        <h1 class="erp-navy-metric">${esc(heroPctText)}</h1>
        ${!ctx.minimalMode && ERP.titleMotif ? ERP.titleMotif() : ''}
        <div class="erp-navy-sub" style="margin-bottom:0;">${esc(heroSubText)}</div>
      </section>

      <div class="erp-sheet">
        ${renderAttDropCard(ctx, false)}
        <div class="erp-tabs" style="align-items:center;">
          <button class="erp-tab ${tab === 'aggregate' ? 'active' : ''}" data-set-state="attTab:aggregate" data-route="attendance">Aggregate</button>
          <button class="erp-tab ${tab === 'individual' ? 'active' : ''}" data-set-state="attTab:individual" data-route="attendance-all">Individual</button>
          ${!ctx.minimalMode ? `<button class="erp-tab ${isCalcOpen ? 'active' : ''}" style="margin-left:auto;" type="button" data-toggle-calc>Calculate</button>` : ''}
        </div>

        ${isCalcOpen ? `
          <div class="erp-card">
            <div class="erp-card-header">
              <h3 class="erp-card-title">${ERP.icon('check', 16)} Attendance Calculator</h3>
              <span class="erp-pill primary">${activeSubjects.length} subjects</span>
            </div>

            <div class="erp-calc-grid">
              <div class="erp-form-group" style="margin:0;min-width:0;">
                <label class="erp-label">Target %</label>
                <input class="erp-input erp-calc-input" type="number" min="1" max="100" value="${esc(targetPct)}" data-bind-input="attTarget">
              </div>
              <div class="erp-form-group" style="margin:0;min-width:0;">
                <label class="erp-label">Simulate</label>
                <div class="erp-seg-group">
                  <button class="erp-seg-btn ${!isSummaryMode ? 'active' : ''}" type="button" data-set-state="attCalcMode:subject">Per Subject</button>
                  <button class="erp-seg-btn ${isSummaryMode ? 'active' : ''}" type="button" data-set-state="attCalcMode:summary">Overall</button>
                </div>
              </div>
            </div>

            ${isSummaryMode ? `
              <div class="erp-grid erp-grid-2" style="margin-bottom:10px;">
                <div class="erp-form-group" style="margin:0;"><label class="erp-label">Will Attend</label><input class="erp-input" type="number" min="0" value="${esc((ctx.ui.attSummarySim && ctx.ui.attSummarySim.attend) || 0)}" data-att-sum="attend"></div>
                <div class="erp-form-group" style="margin:0;"><label class="erp-label">Will Miss</label><input class="erp-input" type="number" min="0" value="${esc((ctx.ui.attSummarySim && ctx.ui.attSummarySim.miss) || 0)}" data-att-sum="miss"></div>
                <div class="erp-form-group" style="margin:0;"><label class="erp-label">Makeup (Bonus)</label><input class="erp-input" type="number" min="0" value="${esc((ctx.ui.attSummarySim && ctx.ui.attSummarySim.makeup) || 0)}" data-att-sum="makeup"></div>
                <div class="erp-form-group" style="margin:0;"><label class="erp-label">Mark OD</label><input class="erp-input" type="number" min="0" value="${esc((ctx.ui.attSummarySim && ctx.ui.attSummarySim.od) || 0)}" data-att-sum="od"></div>
              </div>
            ` : ''}

            <div style="display:flex;gap:8px;align-items:center;">
              <button class="erp-btn erp-btn-primary" style="flex:1;" type="button" data-calc-attendance>Update Calculation</button>
              <button class="erp-btn" type="button" data-clear-att-calc>Clear All</button>
            </div>
          </div>
        ` : ''}

        ${isCalcOpen && calcResult ? `
          ${(calcResult.warnings || []).map((w) => `<div class="erp-callout">${esc(w)}</div>`).join('')}
          ${calcResult.summary.total > 0 ? `
            <div class="erp-card">
              <div class="erp-card-header">
                <h3 class="erp-card-title">Calculated Summary</h3>
                <span class="erp-pill ${calcResult.summary.action.actionType === 'TO_TAKE' ? 'danger' : 'success'}">${esc(calcResult.summary.action.label)}</span>
              </div>
              ${!ctx.minimalMode ? ERP.Charts.donut(
                [
                  { label: 'Present (+Makeup/OD)', value: calcResult.summary.present, display: `${calcResult.summary.present}`, color: calcResult.summary.percentage >= calcResult.targetPct ? '#10b981' : '#ef4444' },
                  { label: 'Absent', value: calcResult.summary.absent, display: `${calcResult.summary.absent}`, color: '#cbd5e1' }
                ],
                `${fmtPct2(calcResult.summary.percentage)}%`,
                `${calcResult.summary.present}/${calcResult.summary.total}`
              ) : `<div style="font-size:20px;font-weight:800;margin-bottom:4px;">${fmtPct2(calcResult.summary.percentage)}% <span style="font-size:12.5px;font-weight:600;color:var(--text-subtle);">(${calcResult.summary.present}/${calcResult.summary.total})</span></div>`}
              <div class="erp-calc-summary-foot">
                <span>Total Held: <b>${calcResult.summary.total}</b></span>
                <span>Makeup Bonus: <b>${calcResult.summary.makeup}</b></span>
              </div>
            </div>

            ${calcResult.subjects.length ? `
              ${!ctx.minimalMode ? `
                <div class="erp-card">
                  <div class="erp-card-header"><h3 class="erp-card-title">Subject Comparison</h3></div>
                  ${ERP.Charts.horizontalBars(
                    calcResult.subjects.map((s) => ({
                      label: s.name || s.code,
                      pct: s.percentage,
                      display: `${fmtPct2(s.percentage)}%`,
                      color: s.percentage >= calcResult.targetPct ? '#10b981' : '#ef4444'
                    })),
                    calcResult.targetPct
                  )}
                </div>
              ` : ''}

              <div class="erp-list">
                ${calcResult.subjects.map((s) => `
                  <div class="erp-card" style="margin-bottom:0;">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:8px;">
                      <div class="erp-item-main">
                        <div class="erp-item-title">${esc(s.name || s.code)} ${s.code ? `<span class="erp-pill">${esc(s.code)}</span>` : ''}</div>
                        <div class="erp-item-meta">Present: <b>${s.newPresent}</b> / ${s.newTotal} · Absent: <b>${s.newAbsent}</b>${s.newMakeup ? ` · Makeup: <b>${s.newMakeup}</b>` : ''}</div>
                      </div>
                      <span class="erp-pill ${s.action.actionType === 'TO_TAKE' ? 'danger' : 'success'}">${fmtPct2(s.percentage)}%</span>
                    </div>
                    <div class="erp-item-meta" style="margin-bottom:8px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <span style="font-weight:700;color:${s.action.actionType === 'TO_TAKE' ? 'var(--danger)' : 'var(--success)'}">${esc(s.action.label)}</span>
                      ${!isSummaryMode ? `<button class="erp-btn erp-btn-sm" type="button" data-clear-att-sub="${esc(s.id)}">Clear</button>` : ''}
                    </div>
                    ${!isSummaryMode ? `
                      <div class="erp-grid erp-grid-2" style="gap:6px;">
                        <input class="erp-input" style="padding:6px 8px;font-size:12px;" type="number" min="0" placeholder="+Attend" value="${esc(s.simAttend || '')}" data-att-sub="${esc(s.id)}:attend">
                        <input class="erp-input" style="padding:6px 8px;font-size:12px;" type="number" min="0" placeholder="+Miss" value="${esc(s.simMiss || '')}" data-att-sub="${esc(s.id)}:miss">
                        <input class="erp-input" style="padding:6px 8px;font-size:12px;" type="number" min="0" placeholder="+Makeup" value="${esc(s.simMakeup || '')}" data-att-sub="${esc(s.id)}:makeup">
                        <input class="erp-input" style="padding:6px 8px;font-size:12px;" type="number" min="0" placeholder="Mark OD" value="${esc(s.reqOd || '')}" data-att-sub="${esc(s.id)}:od">
                      </div>
                    ` : ''}
                  </div>
                `).join('')}
              </div>
            ` : ''}
          ` : `<div class="erp-card erp-empty">
            <div>No attendance records found in your ERP portal yet.</div>
            <button class="erp-btn erp-btn-sm" style="margin-top:10px;" type="button" data-refresh-route="${tab === 'individual' ? 'attendance-all' : 'attendance'}">Pull from ERP</button>
          </div>`}
        ` : `
          ${!ctx.minimalMode ? `
            <div class="erp-card">
              ${(() => {
                const aggRounded = Number(fmtPct2(aggPct));
                const remPct = Math.max(0, 100 - aggRounded);
                return ERP.Charts.donut(
                  [
                    { label: 'Present', value: aggRounded || 0, display: `${fmtPct2(aggRounded)}%`, color: aggRounded >= 75 ? '#10b981' : '#f59e0b' },
                    { label: 'Remaining', value: remPct, display: `${fmtPct2(remPct)}%`, color: '#cbd5e1' }
                  ],
                  aggMatch ? `${fmtPct2(aggRounded)}%` : '—',
                  'Target 75%'
                );
              })()}
            </div>
          ` : ''}
          <div class="erp-card">
            ${table.rows.length ? `
              <div class="erp-table-wrap"><table class="erp-table">
                <thead><tr>${table.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
                <tbody>${table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(fmtAttCell(c.text))}</td>`).join('')}</tr>`).join('')}</tbody>
              </table></div>
            ` : `<div class="erp-empty">${esc(emptyMsg)}</div>`}
          </div>
        `}
      </div>
    `;
  };
  Views['attendance-all'] = (ctx) => Views.attendance(ctx, 'individual');

  // 4. SUBJECTS
  Views.renderSubjectsList = function (ctx) {
    const all = ctx.data.subjects || [];
    const q = (ctx.ui.subjectQ || '').toLowerCase();
    const filter = ctx.ui.subjectType || 'All';
    const filtered = all.filter((s) => {
      const matchType = filter === 'All' || s.type.toLowerCase() === filter.toLowerCase();
      const matchQ = !q || `${s.name} ${s.code} ${s.type}`.toLowerCase().includes(q);
      return matchType && matchQ;
    });
    return filtered.map((s) => `
      <div class="erp-list-item">
        <div class="erp-list-icon">${ERP.icon('book', 17)}</div>
        <div class="erp-item-main">
          <div class="erp-item-title">${esc(s.name)}</div>
          <div class="erp-item-meta">Code: <b>${esc(s.code)}</b></div>
        </div>
        <span class="erp-pill ${s.type === 'Lab' ? 'accent' : 'primary'}">${esc(s.type)}</span>
      </div>
    `).join('') || `<div class="erp-card erp-empty">No matching subjects.</div>`;
  };

  Views.subject = function (ctx) {
    const all = ctx.data.subjects || [];
    const filter = ctx.ui.subjectType || 'All';
    const lecCount = all.filter((s) => /lec/i.test(s.type)).length;
    const labCount = all.length - lecCount;

    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header">
          <div><h1 class="erp-h1">Subjects</h1><p class="erp-subtitle">${all.length} enrolled courses</p>${!ctx.minimalMode && ERP.titleMotif ? ERP.titleMotif() : ''}</div>
        </div>

        ${!ctx.minimalMode ? `
          <div class="erp-card">
            ${ERP.Charts.donut(
              [
                { label: 'Lectures', value: lecCount, display: lecCount, color: '#0066ff' },
                { label: 'Labs / Practicals', value: labCount, display: labCount, color: '#0ea5e9' }
              ],
              String(all.length),
              'Subjects'
            )}
          </div>
        ` : ''}

        <div class="erp-toolbar">
          <div class="erp-input-wrap erp-toolbar-grow">
            ${ERP.icon('search', 16)}
            <input class="erp-input" type="search" placeholder="Search subject name or code..." value="${esc(ctx.ui.subjectQ || '')}" data-bind-input="subjectQ" data-zone-target="subjects-list">
          </div>
          ${!ctx.minimalMode ? `
            <div class="erp-tabs" style="margin:0;padding:0;">
              ${['All', 'Lecture', 'Lab'].map((t) => `
                <button class="erp-tab ${filter === t ? 'active' : ''}" data-set-state="subjectType:${t}">${t}</button>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <div class="erp-list" data-zone="subjects-list">
          ${Views.renderSubjectsList(ctx)}
        </div>
      </div>
    `;
  };

  // 5. MID TERM MARKS
  Views.marks = function (ctx) {
    const m = ctx.data.marks || { title: 'Mid Term Examination', rows: [] };
    const totalMax = m.rows.reduce((a, r) => a + r.max, 0);
    const totalObt = m.rows.reduce((a, r) => a + r.obtained, 0);
    const pct = totalMax ? Math.round((totalObt / totalMax) * 100) : 0;

    const bars = m.rows.map((r) => ({
      label: r.subject,
      pct: r.max ? Math.round((r.obtained / r.max) * 100) : 0,
      display: `${r.obtainedRaw} / ${r.max}`
    }));

    return `
      <section class="erp-navy-hero" style="padding-bottom:38px;">
        <div class="erp-navy-eyebrow">Mid Term Performance</div>
        <h1 class="erp-navy-metric">${totalObt} / ${totalMax}</h1>
        ${!ctx.minimalMode && ERP.titleMotif ? ERP.titleMotif() : ''}
        <div class="erp-navy-sub" style="margin-bottom:0;">${pct}% aggregate · ${esc(m.title)}</div>
      </section>

      <div class="erp-sheet">
        ${!ctx.minimalMode ? `
          <div class="erp-card">
            ${ERP.Charts.donut(
              [
                { label: 'Obtained', value: totalObt, display: `${totalObt} pts`, color: '#0066ff' },
                { label: 'Missed', value: Math.max(0, totalMax - totalObt), display: `${Math.max(0, totalMax - totalObt)} pts`, color: '#cbd5e1' }
              ],
              `${pct}%`,
              'Score'
            )}
          </div>
        ` : ''}

        <div class="erp-card">
          <div class="erp-card-header"><h3 class="erp-card-title">${ERP.icon('award', 16)} ${ctx.minimalMode ? 'Subject Scores' : 'Subject-Wise Score Chart'}</h3></div>
          ${bars.length ? (ctx.minimalMode ? `
            <div class="erp-list">
              ${m.rows.map((r) => `
                <div class="erp-list-item">
                  <div class="erp-item-main"><div class="erp-item-title">${esc(r.subject)}</div></div>
                  <span class="erp-pill primary">${esc(r.obtainedRaw)} / ${esc(r.max)}</span>
                </div>
              `).join('')}
            </div>
          ` : ERP.Charts.horizontalBars(bars, 60)) : `<div class="erp-empty">No mid-term marks uploaded yet.</div>`}
        </div>
      </div>
    `;
  };

  // 6. FEES HUB (All Fee Charts, Statements, Transactions live here cleanly!)
  Views.fees = function (ctx, forceTab) {
    const tab = forceTab || ctx.ui.feeTab || 'statement';
    const stmt = ctx.data.feeStatement || { sessions: [], meta: [], rows: [] };
    const txns = ctx.data.transactions || [];
    const dash = ctx.data.dashboard || { dueFees: [] };
    const caution = ctx.data.cautionMoney || 'No caution money data available.';
    const dueTotal = (dash.dueFees || []).reduce((acc, item) => acc + parseCurrencyTotal(item.actionLabel || item.title), 0);
    const paidTotal = (stmt.rows || []).reduce((acc, r) => acc + parseFirstAmount(r.receivedAmount), 0);

    const txnBars = txns.slice(0, 6).reverse().map((t) => {
      const amt = parseFirstAmount(t.receivedAmount || t.amount);
      return {
        label: (t.date || '').slice(5, 10) || t.trxnId,
        value: amt,
        display: `${Math.round(amt / 1000)}k`,
        active: true
      };
    });

    return `
      <section class="erp-navy-hero" style="padding-bottom:38px;">
        <div class="erp-navy-eyebrow">Fee Balance &amp; Ledger</div>
        <h1 class="erp-navy-metric">₹${dueTotal.toLocaleString('en-IN')}</h1>
        ${!ctx.minimalMode && ERP.titleMotif ? ERP.titleMotif() : ''}
        <div class="erp-navy-sub" style="margin-bottom:0;">Pending Due · ₹${paidTotal.toLocaleString('en-IN')} paid this session</div>
      </section>

      <div class="erp-sheet">
        <div class="erp-tabs">
          <button class="erp-tab ${tab === 'statement' ? 'active' : ''}" data-set-state="feeTab:statement" data-route="fees">Statement</button>
          <button class="erp-tab ${tab === 'due' ? 'active' : ''}" data-set-state="feeTab:due">Due (${(dash.dueFees || []).length})</button>
          <button class="erp-tab ${tab === 'transactions' ? 'active' : ''}" data-set-state="feeTab:transactions" data-route="transactions">History (${txns.length})</button>
          <button class="erp-tab ${tab === 'caution' ? 'active' : ''}" data-set-state="feeTab:caution" data-route="caution-money">Caution</button>
        </div>

        ${!ctx.minimalMode ? `
          <div class="erp-card">
            ${ERP.Charts.donut(
              [
                { label: 'Paid', value: paidTotal || 1, display: `₹${paidTotal.toLocaleString('en-IN')}`, color: '#0066ff' },
                { label: 'Due', value: dueTotal, display: `₹${dueTotal.toLocaleString('en-IN')}`, color: '#f59e0b' }
              ],
              dueTotal ? `${Math.round((paidTotal / Math.max(1, paidTotal + dueTotal)) * 100)}%` : '100%',
              'Cleared'
            )}
          </div>
        ` : ''}

        ${tab === 'due' ? `
          <div class="erp-list">
            ${(dash.dueFees || []).map((f, idx) => `
              <div class="erp-list-item ${idx === 0 ? 'is-featured' : ''}">
                <div class="erp-list-icon">${ERP.icon('wallet', 16)}</div>
                <div class="erp-item-main">
                  <p class="erp-item-title">${esc(f.title)}</p>
                  <div class="erp-item-meta">${f.lastDate ? `Due ${esc(f.lastDate)}` : ''}</div>
                </div>
                ${f.payUrl
                  ? `<a class="erp-btn erp-btn-primary erp-btn-sm" href="${esc(f.payUrl)}" target="_blank" rel="noopener">${esc(f.actionLabel || 'Pay')}</a>`
                  : `<span class="erp-pill">${esc(f.actionLabel || 'Due')}</span>`}
              </div>
            `).join('') || `<div class="erp-card erp-empty">No pending dues.</div>`}
          </div>
        ` : ''}

        ${tab === 'statement' ? `
          <div class="erp-card">
            <div class="erp-toolbar" style="margin-bottom:6px;">
              <label class="erp-label" style="margin:0;">Session</label>
              <select class="erp-select" style="width:auto;min-width:130px;" data-fee-session>
                ${(stmt.sessions || []).map((s) => `<option value="${esc(s.value)}" ${s.selected ? 'selected' : ''}>${esc(s.label)}</option>`).join('')}
              </select>
            </div>
            ${(stmt.meta || []).map((m) => `<div style="font-size:12px;color:var(--text-subtle);">${esc(m)}</div>`).join('')}
          </div>
          <div class="erp-list">
            ${stmt.rows.map((r) => `
              <div class="erp-card" style="margin-bottom:0;">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                  <div class="erp-item-main">
                    <div class="erp-item-title">${esc(r.feeType)}</div>
                    <div class="erp-item-meta"><span>Due: <b>${esc(r.dueAmount)}</b></span><span>Paid: <b>${esc(r.receivedAmount)}</b></span></div>
                  </div>
                  <span class="erp-pill ${/complete/i.test(r.status) ? 'success' : 'warn'}">${esc(r.status)}</span>
                </div>
                ${(r.receipt && r.receipt !== '—') || r.receiptUrl ? `
                  <div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-subtle);">
                    <span>${esc(r.receipt || 'Receipt')} · ${esc(r.date)}</span>
                    ${r.receiptUrl ? `<button class="erp-btn erp-btn-sm" type="button" data-open-receipt="${esc(r.receiptUrl)}" data-receipt-no="${esc(r.receipt)}" data-receipt-title="${esc(r.feeType)}" data-receipt-meta="${esc(`${r.receivedAmount ? 'Paid ' + r.receivedAmount : ''}${r.date ? ' · ' + r.date : ''}`)}">Receipt</button>` : ''}
                  </div>
                ` : ''}
              </div>
            `).join('') || `<div class="erp-card erp-empty">No fee records found.</div>`}
          </div>
        ` : ''}

        ${tab === 'transactions' ? `
          ${!ctx.minimalMode && txnBars.length ? `
            <div class="erp-card">
              <div class="erp-card-header"><h3 class="erp-card-title">Recent Payments</h3></div>
              ${ERP.Charts.verticalBars(txnBars, 100)}
            </div>
          ` : ''}
          <div class="erp-list">
            ${txns.map((t) => `
              <div class="erp-card" style="margin-bottom:0;">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                  <div class="erp-item-main">
                    <div class="erp-item-title">${esc(t.feeType)} · ₹${esc(t.receivedAmount || t.amount)}</div>
                    <div class="erp-item-meta"><span>${esc(t.date)}</span><span>${esc(t.mode)}</span></div>
                  </div>
                  <span class="erp-pill ${/succ/i.test(t.status) ? 'success' : 'danger'}">${esc(t.status)}</span>
                </div>
                ${t.receiptUrl ? `<div style="margin-top:8px;text-align:right;"><button class="erp-btn erp-btn-sm" type="button" data-open-receipt="${esc(t.receiptUrl)}" data-receipt-no="${esc(t.receipt || t.trxnId)}" data-receipt-title="${esc(t.feeType)}" data-receipt-meta="${esc(`₹${t.receivedAmount || t.amount} · ${t.date}`)}">Receipt ${esc(t.receipt)}</button></div>` : ''}
              </div>
            `).join('') || `<div class="erp-card erp-empty">No transactions found.</div>`}
          </div>
        ` : ''}

        ${tab === 'caution' ? `<div class="erp-card"><p style="margin:0;color:var(--text-muted)">${esc(caution)}</p></div>` : ''}
      </div>
    `;
  };
  Views.transactions = (ctx) => Views.fees(ctx, 'transactions');
  Views['caution-money'] = (ctx) => Views.fees(ctx, 'caution');

  // 7. NOTICES, HOLIDAYS, MESSAGES
  Views.renderNoticesList = function (ctx) {
    const items = ctx.data.notices || [];
    const deleted = new Set(ctx.deletedNotices || []);
    const q = (ctx.ui.noticeQ || '').toLowerCase();
    const filtered = items.filter((n) => {
      if (deleted.has(noticeKey(n))) return false;
      return !q || `${n.title} ${n.date}`.toLowerCase().includes(q);
    });
    return filtered.map((n, idx) => {
      const k = noticeKey(n);
      return `
        <div class="erp-list-item clickable ${idx === 0 && !q ? 'is-featured' : ''}" data-open-notice="${esc(n.href)}" data-title="${esc(n.title)}" data-date="${esc(n.date)}" data-notice-key="${esc(k)}">
          <div class="erp-list-icon">${ERP.icon('bell', 16)}</div>
          <div class="erp-item-main">
            <p class="erp-item-title">${esc(n.title)}</p>
            <div class="erp-item-meta"><span class="erp-pill primary">${esc(n.date)}</span></div>
          </div>
          <button class="erp-icon-del" type="button" data-delete-notice="${esc(k)}" aria-label="Delete notice" title="Delete notice">${ERP.icon('trash', 15)}</button>
          ${ERP.icon('chevronRight', 16)}
        </div>
      `;
    }).join('') || `<div class="erp-card erp-empty">No matching notices.</div>`;
  };

  Views.notice = function (ctx) {
    const dash = ctx.data.dashboard || { dueFees: [], callouts: [] };
    const urgentFees = ERP.Schedule.getUrgentFees(dash.dueFees || [], 7);
    const callouts = dash.callouts || [];
    const hasImportant = urgentFees.length > 0 || callouts.length > 0;
    const deletedSet = new Set(ctx.deletedNotices || []);
    const deletedCount = (ctx.data.notices || []).filter((n) => deletedSet.has(noticeKey(n))).length;

    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header">
          <div><h1 class="erp-h1">Notices</h1><p class="erp-subtitle">Important tasks, circulars &amp; exam timetables</p>${!ctx.minimalMode && ERP.titleMotif ? ERP.titleMotif() : ''}</div>
          <div style="display:flex;gap:6px;align-items:center;">
            ${deletedCount > 0 ? `<button class="erp-btn erp-btn-sm" type="button" data-restore-notices>Restore (${deletedCount})</button>` : ''}
            <button class="erp-btn erp-btn-sm" data-route="holiday">${ERP.icon('calendar', 14)} Holidays</button>
          </div>
        </div>

        ${hasImportant ? `
          <div class="erp-card" style="border-color:rgba(239,68,68,0.35);">
            <div class="erp-card-header" style="margin-bottom:10px;">
              <h3 class="erp-card-title" style="color:var(--danger);">${ERP.icon('shield', 16)} Important Tasks</h3>
              <span class="erp-pill danger">${urgentFees.length + callouts.length}</span>
            </div>

            ${urgentFees.length ? `
              <div class="erp-list" style="margin-bottom:${callouts.length ? '10px' : '0'};">
                ${urgentFees.map((f) => `
                  <div class="erp-list-item" style="background:var(--danger-soft);border-color:rgba(239,68,68,0.28);">
                    <div class="erp-item-main">
                      <p class="erp-item-title">${esc(f.title)}</p>
                      <div class="erp-item-meta"><span class="erp-pill danger">${esc(f.urgencyLabel)}</span><span>Last Date: ${esc(f.lastDate)}</span></div>
                    </div>
                    ${f.payUrl
                      ? `<a class="erp-btn erp-btn-primary erp-btn-sm" href="${esc(f.payUrl)}" target="_blank" rel="noopener">${esc(f.actionLabel || 'Pay')}</a>`
                      : `<span class="erp-pill warn">${esc(f.actionLabel || 'Due')}</span>`}
                  </div>
                `).join('')}
              </div>
            ` : ''}

            ${callouts.map((c) => {
              const target = c.href || '';
              let mappedRoute = '';
              if (target.startsWith('#/')) mappedRoute = target.slice(2);
              else if (target) {
                try { mappedRoute = ERP.PATH_TO_ROUTE[new URL(target, 'https://erp.skit.ac.in').pathname] || ''; } catch (_) {}
              }
              return `<div class="erp-callout" data-route="${esc(mappedRoute || 'abc-id')}">
                <span>${esc(c.text)}</span>
                ${ERP.icon('chevronRight', 15)}
              </div>`;
            }).join('')}
          </div>
        ` : ''}

        <div class="erp-toolbar">
          <div class="erp-input-wrap erp-toolbar-grow">
            ${ERP.icon('search', 16)}
            <input class="erp-input" type="search" placeholder="Search notices..." value="${esc(ctx.ui.noticeQ || '')}" data-bind-input="noticeQ" data-zone-target="notices-list">
          </div>
        </div>
        <div class="erp-list" data-zone="notices-list">${Views.renderNoticesList(ctx)}</div>
      </div>
    `;
  };

  Views.holiday = function (ctx) {
    const items = ctx.data.holidays || [];
    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header">
          <div><h1 class="erp-h1">Holidays</h1><p class="erp-subtitle">Official institute calendar</p></div>
          <button class="erp-btn erp-btn-sm" data-route="notice">${ERP.icon('bell', 14)} Notices</button>
        </div>
        <div class="erp-list">
          ${items.map((h) => `
            <div class="erp-list-item">
              <div class="erp-list-icon">${ERP.icon('calendar', 16)}</div>
              <div class="erp-item-main">
                <div class="erp-item-title">${esc(h.title)}</div>
                <div class="erp-item-meta"><span class="erp-pill primary">${esc(h.from)}${h.to && h.to !== h.from ? ` → ${esc(h.to)}` : ''}</span></div>
              </div>
            </div>
          `).join('') || `<div class="erp-card erp-empty">No holidays listed.</div>`}
        </div>
      </div>
    `;
  };

  Views.renderConversationsList = function (ctx) {
    const items = ctx.data.conversations || [];
    const q = (ctx.ui.msgQ || '').toLowerCase();
    const filtered = items.filter((m) => !q || `${m.sender} ${m.subject}`.toLowerCase().includes(q));
    return filtered.map((m) => `
      <div class="erp-list-item clickable" data-open-msg="${esc(m.href)}" data-title="${esc(m.subject)}">
        ${avatarHtml('', m.sender)}
        <div class="erp-item-main">
          <p class="erp-item-title">${esc(m.subject || '(No subject)')}</p>
          <div class="erp-item-meta"><span>From <b>${esc(m.sender)}</b></span><span>· ${esc(m.replies)} replies</span></div>
        </div>
        ${ERP.icon('chevronRight', 16)}
      </div>
    `).join('') || `<div class="erp-card erp-empty">No messages in this folder.</div>`;
  };

  Views.conversation = function (ctx) {
    const folder = ctx.ui.msgFolder || 'inbox';
    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header"><div><h1 class="erp-h1">Messages</h1><p class="erp-subtitle">Official college circulars & threads</p></div></div>
        <div class="erp-tabs">
          ${[['inbox', 'Inbox', '/conversation/index'], ['sent', 'Sent', '/conversation/sent'], ['trash', 'Trash', '/conversation/trash_msg']].map(([id, label, path]) => `
            <button class="erp-tab ${folder === id ? 'active' : ''}" data-load-folder="${id}:${path}">${label}</button>
          `).join('')}
        </div>
        <div class="erp-toolbar">
          <div class="erp-input-wrap erp-toolbar-grow">
            ${ERP.icon('search', 16)}
            <input class="erp-input" type="search" placeholder="Search sender or subject..." value="${esc(ctx.ui.msgQ || '')}" data-bind-input="msgQ" data-zone-target="msg-list">
          </div>
        </div>
        <div class="erp-list" data-zone="msg-list">${Views.renderConversationsList(ctx)}</div>
      </div>
    `;
  };
})(typeof window !== 'undefined' ? window : globalThis);
