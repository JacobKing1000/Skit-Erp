(function (root) {
  const ERP = (root.SKIT_ERP = root.SKIT_ERP || {});

  const DAYS = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];

  function parseClockToMin(str) {
    const m = String(str || '').trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if (!m) return null;
    let h = parseInt(m[1], 10);
    const min = parseInt(m[2], 10);
    const mer = m[3].toUpperCase();
    if (mer === 'PM' && h !== 12) h += 12;
    if (mer === 'AM' && h === 12) h = 0;
    return h * 60 + min;
  }

  function parseTimeRange(rangeStr) {
    const parts = String(rangeStr || '').split('-').map((s) => s.trim());
    if (parts.length < 2) return null;
    const startMin = parseClockToMin(parts[0]);
    const endMin = parseClockToMin(parts[1]);
    if (startMin == null || endMin == null) return null;
    return { startMin, endMin };
  }

  function formatMins(mins) {
    if (mins < 60) return `${mins}m`;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return m ? `${h}h ${m}m` : `${h}h`;
  }

  function getRealTodayName() {
    return DAYS[new Date().getDay()];
  }

  function evaluateSlot(slot, dayName, nowMinOverride = null) {
    const realToday = getRealTodayName();
    const isToday = String(dayName || '').toUpperCase() === realToday;
    const range = parseTimeRange(slot.time);
    if (!isToday || !range) {
      return { state: 'scheduled', badge: slot.duration || '', pillClass: '', rowClass: '', diff: null, range };
    }

    const now = new Date();
    const nowMin = nowMinOverride != null ? nowMinOverride : (now.getHours() * 60 + now.getMinutes());
    const diff = range.startMin - nowMin;

    // Red: Class has started and is currently running
    if (nowMin >= range.startMin && nowMin < range.endMin) {
      const left = range.endMin - nowMin;
      return {
        state: 'red',
        badge: `Started · ${left}m left`,
        pillClass: 'danger',
        rowClass: 'is-class-red',
        diff,
        range
      };
    }

    // Yellow: 2 minutes or less before start
    if (diff >= 0 && diff <= 2) {
      return {
        state: 'yellow',
        badge: diff === 0 ? 'Starting now' : `In ${diff}m`,
        pillClass: 'warn',
        rowClass: 'is-class-yellow',
        diff,
        range
      };
    }

    // Green: 10 minutes before start (3 to 10 min window)
    if (diff > 2 && diff <= 10) {
      return {
        state: 'green',
        badge: `In ${diff}m`,
        pillClass: 'success',
        rowClass: 'is-class-green',
        diff,
        range
      };
    }

    // Upcoming later today
    if (diff > 10) {
      return {
        state: 'later',
        badge: `In ${formatMins(diff)}`,
        pillClass: 'primary',
        rowClass: '',
        diff,
        range
      };
    }

    // Already ended today
    return {
      state: 'ended',
      badge: 'Ended',
      pillClass: '',
      rowClass: 'is-class-ended',
      diff,
      range
    };
  }

  // Filter due fees to ONLY those with <= 7 days remaining
  function getUrgentFees(dueFees, maxDays = 7) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const out = [];
    (dueFees || []).forEach((f) => {
      if (!f.lastDate) return;
      const dt = new Date(`${f.lastDate}T00:00:00`);
      if (isNaN(dt.getTime())) return;
      const daysLeft = Math.round((dt.getTime() - today.getTime()) / 86400000);
      if (daysLeft <= maxDays) {
        let urgencyLabel = `${daysLeft}d left`;
        if (daysLeft < 0) urgencyLabel = `Overdue ${Math.abs(daysLeft)}d`;
        else if (daysLeft === 0) urgencyLabel = 'Due today';
        else if (daysLeft === 1) urgencyLabel = '1 day left';
        out.push({ ...f, daysLeft, urgencyLabel });
      }
    });
    return out;
  }

  async function fireSystemNotification(title, body, tag) {
    // Native Android WebView bridge (posts real Android lock-screen notification)
    if (root.SKITAndroid && typeof root.SKITAndroid.showClassAlert === 'function') {
      try {
        const id = Math.abs(String(tag || title).split('').reduce((a, c) => ((a << 5) - a + c.charCodeAt(0)) | 0, 0));
        root.SKITAndroid.showClassAlert(title, body, id);
        return true;
      } catch (_) {}
    }

    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return false;
    const opts = {
      body,
      tag: tag || 'skit-class-alert',
      renotify: true,
      icon: './assets/icon.svg',
      badge: './assets/icon.svg',
      requireInteraction: false
    };
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        const reg = await navigator.serviceWorker.ready;
        if (reg && typeof reg.showNotification === 'function') {
          await reg.showNotification(title, opts);
          return true;
        }
      }
    } catch (_) {}
    try {
      new Notification(title, opts);
      return true;
    } catch (_) {
      return false;
    }
  }

  const ALLOWED_ALERT_MINS = [10, 5, 4, 2, 1];

  function normalizeLeadMins(leadMins) {
    if (!Array.isArray(leadMins)) return [4];
    const valid = leadMins.map((n) => parseInt(n, 10)).filter((n) => ALLOWED_ALERT_MINS.includes(n));
    return Array.from(new Set(valid)).sort((a, b) => b - a);
  }

  function checkPreClassNotifications(routine, alertsEnabled, onInAppNotify, leadMins = [4]) {
    if (!alertsEnabled || !routine || !routine.length) return;
    const leads = normalizeLeadMins(leadMins);
    if (!leads.length) return;
    const todayName = getRealTodayName();
    const todayRow = routine.find((r) => r.day.toUpperCase() === todayName);
    if (!todayRow) return;

    const now = new Date();
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const dateStamp = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;

    todayRow.slots.forEach((slot) => {
      const range = parseTimeRange(slot.time);
      if (!range) return;
      const diff = range.startMin - nowMin;
      if (diff <= 0) return;

      for (let i = 0; i < leads.length; i++) {
        const lead = leads[i];
        const lowerBound = i + 1 < leads.length ? leads[i + 1] : 0;
        if (diff > lowerBound && diff <= lead) {
          const key = `skit_erp_notified_${dateStamp}_${slot.time}_${slot.subject}_m${lead}`;
          if (localStorage.getItem(key)) return;
          localStorage.setItem(key, '1');

          const title = `Next Class in ${diff} min: ${slot.subject}`;
          const body = `Venue: ${slot.room || 'Check Timetable'} · ${slot.time}${slot.faculty ? ` (${slot.faculty})` : ''}`;
          fireSystemNotification(title, body, key);
          if (typeof onInAppNotify === 'function') onInAppNotify(`${title} (${slot.room || 'Venue TBA'})`);
          break;
        }
      }
    });
  }

  function syncAndroidNativeAlarms(routine, alertsEnabled, leadMins = [4]) {
    if (!root.SKITAndroid || typeof root.SKITAndroid.scheduleClassAlert !== 'function') return;
    if (!alertsEnabled || !routine || !routine.length) return;
    const leads = normalizeLeadMins(leadMins);
    if (!leads.length) return;
    const todayName = getRealTodayName();
    const todayRow = routine.find((r) => r.day.toUpperCase() === todayName);
    if (!todayRow) return;

    const now = new Date();
    const nowMs = now.getTime();
    todayRow.slots.forEach((slot, idx) => {
      const range = parseTimeRange(slot.time);
      if (!range) return;
      const startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), Math.floor(range.startMin / 60), range.startMin % 60, 0, 0);
      leads.forEach((lead, mIdx) => {
        const triggerAtMs = startDate.getTime() - lead * 60 * 1000;
        if (triggerAtMs > nowMs) {
          const title = `Next Class in ${lead} min: ${slot.subject}`;
          const body = `Venue: ${slot.room || 'Check Timetable'} · ${slot.time}${slot.faculty ? ` (${slot.faculty})` : ''}`;
          try {
            root.SKITAndroid.scheduleClassAlert(title, body, triggerAtMs, 2000 + idx * 10 + mIdx);
          } catch (_) {}
        }
      });
    });
  }

  async function requestAlertPermission() {
    if (root.SKITAndroid) return 'granted';
    if (typeof Notification === 'undefined') return 'unsupported';
    if (Notification.permission === 'granted') return 'granted';
    return await Notification.requestPermission();
  }

  ERP.Schedule = {
    parseTimeRange,
    getRealTodayName,
    evaluateSlot,
    getUrgentFees,
    fireSystemNotification,
    checkPreClassNotifications,
    syncAndroidNativeAlarms,
    requestAlertPermission
  };
})(typeof window !== 'undefined' ? window : globalThis);
