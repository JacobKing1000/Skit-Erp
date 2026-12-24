(function (root) {
  const ERP = (root.SKIT_ERP = root.SKIT_ERP || {});

  function parseTargetAction(present, total, targetPct) {
    const t = Math.max(0.01, Math.min(1, (parseFloat(targetPct) || 75) / 100));
    if (total <= 0) {
      return { actionType: 'MET', hours: 0, label: 'No classes recorded yet' };
    }
    const pct = present / total;
    if (pct < t) {
      if (t >= 1) {
        return { actionType: 'TO_TAKE', hours: total - present, label: 'Need 100% (add makeup/OD)' };
      }
      const needed = Math.ceil((t * total - present) / (1 - t));
      return {
        actionType: 'TO_TAKE',
        hours: Math.max(1, needed),
        label: `Attend ${Math.max(1, needed)} more class${needed === 1 ? '' : 'es'}`
      };
    }
    const canLeave = Math.floor(present / t - total);
    if (canLeave <= 0) {
      return { actionType: 'MET', hours: 0, label: 'Requirement met — on target' };
    }
    return {
      actionType: 'CAN_LEAVE',
      hours: canLeave,
      label: `Safe to bunk ${canLeave} class${canLeave === 1 ? '' : 'es'}`
    };
  }

  // Matches Attendify's SKIT raw report parser:
  // "<idx?> <code> <subjectName> <type> <c2> <c3> <c4_makeup> <c5_absent> <pct>"
  function parseRawText(rawText) {
    const lines = String(rawText || '').split(/\r?\n/);
    const subjects = [];
    const reFull = /^(.*?)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+([0-9.]+)\s*%?$/;
    const reSimple = /^(.*?)\s+(\d+)\s+(\d+)\s+([0-9.]+)\s*%?$/;

    lines.forEach((rawLine) => {
      const line = rawLine.trim().replace(/\t+/g, ' ');
      if (!line) return;
      let m = line.match(reFull);
      if (m) {
        let head = m[1].replace(/^\d+\s+/, '').trim();
        const tokens = head.split(/\s+/);
        const code = tokens.length > 1 ? tokens[0] : '';
        const type = tokens.length > 2 ? tokens[tokens.length - 1] : '';
        const name = tokens.length > 2 ? tokens.slice(1, -1).join(' ') : head;
        const c2 = parseInt(m[2], 10);
        const c3 = parseInt(m[3], 10);
        const c4 = parseInt(m[4], 10); // makeup
        const c5 = parseInt(m[5], 10); // absent
        const present = c2 + c3 + c4;
        const absent = c5;
        const makeup = c4;
        const total = c2 + c3 + c5; // present - makeup + absent
        if (total > 0 || present > 0) {
          subjects.push({
            id: `${code || 'sub'}_${subjects.length}`,
            code,
            name: name || head,
            type,
            c2,
            c3,
            c4,
            c5,
            present,
            absent,
            makeup,
            total: Math.max(0, total)
          });
        }
        return;
      }

      // Fallback for "Subject Present Total Pct" lines
      m = line.match(reSimple);
      if (m) {
        const head = m[1].replace(/^\d+\s+/, '').trim();
        const a = parseInt(m[2], 10);
        const b = parseInt(m[3], 10);
        const present = Math.min(a, b);
        const total = Math.max(a, b);
        if (total > 0) {
          subjects.push({
            id: `sub_${subjects.length}`,
            code: '',
            name: head,
            type: '',
            c2: present,
            c3: 0,
            c4: 0,
            c5: total - present,
            present,
            absent: total - present,
            makeup: 0,
            total
          });
        }
      }
    });
    return subjects;
  }

  function extractFromErpTable(table) {
    if (!table || !table.rows || !table.rows.length) return [];
    const headers = (table.headers || []).map((h) => h.toLowerCase());
    const idxCode = headers.findIndex((h) => /code/.test(h));
    const idxName = headers.findIndex((h) => /subject|course/.test(h) && !/code|type/.test(h));
    const idxType = headers.findIndex((h) => /type/.test(h));
    const idxAbsent = headers.findIndex((h) => /absent/.test(h));
    const idxMakeup = headers.findIndex((h) => /makeup/.test(h));
    const idxTotal = headers.findIndex((h) => /total|held|conducted|delivered|classes/.test(h));
    const idxPresent = headers.findIndex((h) => /present|attend/.test(h));

    const out = [];
    table.rows.forEach((row, rIdx) => {
      const texts = row.map((c) => (c && c.text ? c.text.trim() : ''));
      const lineText = texts.join(' ');
      const parsedFromLine = parseRawText(lineText);
      if (parsedFromLine.length) {
        out.push(parsedFromLine[0]);
        return;
      }

      // Header-aware fallback (handles '-' or blank numeric cells cleanly)
      const nums = texts.map((t) => {
        if (/^\d+$/.test(t)) return parseInt(t, 10);
        if (t === '-' || t === '--') return 0;
        return null;
      });
      const pVal = idxPresent >= 0 && nums[idxPresent] != null ? nums[idxPresent] : null;
      const tVal = idxTotal >= 0 && nums[idxTotal] != null ? nums[idxTotal] : null;
      const aVal = idxAbsent >= 0 && nums[idxAbsent] != null ? nums[idxAbsent] : null;
      const mVal = idxMakeup >= 0 && nums[idxMakeup] != null ? nums[idxMakeup] : 0;

      if (pVal != null && (tVal != null || aVal != null)) {
        const absent = aVal != null ? aVal : Math.max(0, tVal - pVal);
        const total = tVal != null ? tVal : Math.max(0, pVal - mVal + absent);
        if (total > 0) {
          out.push({
            id: `erp_${rIdx}`,
            code: idxCode >= 0 ? texts[idxCode] : '',
            name: idxName >= 0 ? texts[idxName] : (texts[1] || texts[0] || `Subject ${rIdx + 1}`),
            type: idxType >= 0 ? texts[idxType] : '',
            c2: Math.max(0, pVal - mVal),
            c3: 0,
            c4: mVal,
            c5: absent,
            present: pVal,
            absent,
            makeup: mVal,
            total
          });
        }
      }
    });
    return out;
  }

  function calculate({ subjects = [], targetPct = 75, isSummaryCentric = false, summarySim = {}, subjectSims = {} }) {
    const cleanTarget = Math.max(1, Math.min(100, parseFloat(targetPct) || 75));
    const warnings = [];

    const computedSubjects = subjects.map((sub) => {
      const sim = subjectSims[sub.id] || {};
      const simAttend = Math.max(0, parseInt(sim.attend, 10) || 0);
      const simMiss = Math.max(0, parseInt(sim.miss, 10) || 0);
      const simMakeup = Math.max(0, parseInt(sim.makeup, 10) || 0);
      const reqOd = Math.max(0, parseInt(sim.od, 10) || 0);

      const maxOd = sub.absent + simMiss;
      if (reqOd > maxOd) {
        warnings.push(`${sub.name}: You only have ${maxOd} absence(s) to mark as OD.`);
      }
      const appliedOd = Math.min(reqOd, maxOd);

      const newPresent = sub.present + simAttend + simMakeup + appliedOd;
      const newAbsent = Math.max(0, sub.absent + simMiss - appliedOd);
      const newMakeup = sub.makeup + simMakeup;
      const newTotal = Math.max(0, newPresent - newMakeup + newAbsent);
      const rawPct = newTotal > 0 ? (newPresent / newTotal) * 100 : 0;
      const percentage = Number(rawPct.toFixed(2));
      const action = parseTargetAction(newPresent, newTotal, cleanTarget);

      return {
        ...sub,
        simAttend,
        simMiss,
        simMakeup,
        reqOd,
        appliedOd,
        newPresent,
        newAbsent,
        newMakeup,
        newTotal,
        percentage,
        action
      };
    });

    let aggPresent = computedSubjects.reduce((s, x) => s + x.newPresent, 0);
    let aggAbsent = computedSubjects.reduce((s, x) => s + x.newAbsent, 0);
    let aggMakeup = computedSubjects.reduce((s, x) => s + x.newMakeup, 0);

    if (isSummaryCentric) {
      const basePresent = subjects.reduce((s, x) => s + x.present, 0);
      const baseAbsent = subjects.reduce((s, x) => s + x.absent, 0);
      const baseMakeup = subjects.reduce((s, x) => s + x.makeup, 0);

      const pAttend = Math.max(0, parseInt(summarySim.attend, 10) || 0);
      const pMiss = Math.max(0, parseInt(summarySim.miss, 10) || 0);
      const pMakeup = Math.max(0, parseInt(summarySim.makeup, 10) || 0);
      const reqOd = Math.max(0, parseInt(summarySim.od, 10) || 0);

      const maxOd = baseAbsent + pMiss;
      if (reqOd > maxOd) {
        warnings.push(`You only have ${maxOd} absence(s) to mark as OD.`);
      }
      const appliedOd = Math.min(reqOd, maxOd);

      aggPresent = basePresent + pAttend + pMakeup + appliedOd;
      aggAbsent = Math.max(0, baseAbsent + pMiss - appliedOd);
      aggMakeup = baseMakeup + pMakeup;
    }

    const aggTotal = Math.max(0, aggPresent - aggMakeup + aggAbsent);
    const rawAggPct = aggTotal > 0 ? (aggPresent / aggTotal) * 100 : 0;
    const aggPct = Number(rawAggPct.toFixed(2));
    const aggAction = parseTargetAction(aggPresent, aggTotal, cleanTarget);

    return {
      targetPct: cleanTarget,
      isSummaryCentric,
      subjects: computedSubjects,
      summary: {
        present: aggPresent,
        absent: aggAbsent,
        makeup: aggMakeup,
        total: aggTotal,
        percentage: aggPct,
        action: aggAction
      },
      warnings
    };
  }

  ERP.AttendanceCalc = {
    parseRawText,
    extractFromErpTable,
    parseTargetAction,
    calculate
  };
})(typeof window !== 'undefined' ? window : globalThis);
