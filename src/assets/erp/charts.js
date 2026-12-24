(function (root) {
  const ERP = (root.SKIT_ERP = root.SKIT_ERP || {});

  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  ERP.Charts = {
    // Crisp SVG Donut Ring with center KPI and legend
    donut(segments, centerValue, centerLabel, size = 128) {
      const positiveSegs = segments.filter((s) => Math.max(0, s.value || 0) > 0);
      const total = positiveSegs.reduce((s, x) => s + Math.max(0, x.value || 0), 0) || 1;
      const r = 47;
      const cx = 60;
      const cy = 60;
      const sw = 10.5;
      const circ = 2 * Math.PI * r;
      let offset = 0;

      let arcs = '';
      if (positiveSegs.length === 1) {
        arcs = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${positiveSegs[0].color}" stroke-width="${sw}" />`;
      } else if (positiveSegs.length > 1) {
        arcs = positiveSegs.map((seg) => {
          const val = Math.max(0, seg.value || 0);
          const frac = val / total;
          const dash = frac * circ;
          const gap = Math.max(0, circ - dash);
          const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${seg.color}" stroke-width="${sw}"
            stroke-dasharray="${dash.toFixed(2)} ${gap.toFixed(2)}"
            stroke-dashoffset="${(-offset).toFixed(2)}"
            stroke-linecap="butt"
            transform="rotate(-90 ${cx} ${cy})" />`;
          offset += dash;
          return el;
        }).join('');
      }
      const valText = String(centerValue == null ? '' : centerValue);
      const valClass = valText.length >= 6 ? 'erp-donut-val is-compact' : 'erp-donut-val';

      return `
        <div class="erp-chart-donut-wrap">
          <svg width="${size}" height="${size}" viewBox="0 0 120 120" class="erp-donut-svg" aria-hidden="true">
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--border)" stroke-width="${sw}" opacity="0.45" />
            ${arcs}
            <text x="60" y="58" text-anchor="middle" class="${valClass}">${esc(centerValue)}</text>
            <text x="60" y="74" text-anchor="middle" class="erp-donut-lbl">${esc(centerLabel)}</text>
          </svg>
          <div class="erp-chart-legend">
            ${segments.map((s) => `
              <div class="erp-legend-row">
                <span class="erp-legend-dot" style="background:${s.color}"></span>
                <span class="erp-legend-name">${esc(s.label)}</span>
                <span class="erp-legend-val">${esc(s.display || s.value)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    },

    // Vertical Column Bar Chart (e.g. Mon-Sat hours, Transaction history, Marks)
    verticalBars(items, height = 112) {
      const max = Math.max(...items.map((i) => i.value || 0), 1);
      return `
        <div class="erp-vbar-chart" style="height:${height}px;">
          ${items.map((it) => {
            const pct = Math.max(8, Math.round(((it.value || 0) / max) * 100));
            return `
              <div class="erp-vbar-col ${it.active ? 'is-active' : ''}" title="${esc(it.label)}: ${esc(it.display || it.value)}">
                <span class="erp-vbar-num">${esc(it.display != null ? it.display : it.value)}</span>
                <div class="erp-vbar-track">
                  <div class="erp-vbar-fill" style="height:${pct}%;background:${it.active ? 'var(--electric)' : (it.color || 'var(--bar-muted)')}"></div>
                </div>
                <span class="erp-vbar-lbl">${esc(it.label)}</span>
              </div>
            `;
          }).join('')}
        </div>
      `;
    },

    // Horizontal Comparison Bars with optional target threshold line (e.g. 75% attendance)
    horizontalBars(items, thresholdPct = null) {
      return `
        <div class="erp-hbar-list">
          ${items.map((it) => {
            const pct = Math.max(0, Math.min(100, Math.round(it.pct || 0)));
            const barColor = it.color || (pct >= 75 ? '#10b981' : pct >= 50 ? '#0066ff' : '#f59e0b');
            return `
              <div class="erp-hbar-item">
                <div class="erp-hbar-top">
                  <span class="erp-hbar-name">${esc(it.label)}</span>
                  <span class="erp-hbar-val">${esc(it.display || `${pct}%`)}</span>
                </div>
                <div class="erp-hbar-track">
                  <div class="erp-hbar-fill" style="width:${pct}%;background:${barColor};"></div>
                  ${thresholdPct != null ? `<span class="erp-hbar-thresh" style="left:${thresholdPct}%;" title="${thresholdPct}% target"></span>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    },

    // Visual Day Schedule Load Strip (Lecture vs Lab hours)
    dayStrip(slots) {
      if (!slots || !slots.length) return '';
      const totalHrs = slots.reduce((s, x) => s + (parseFloat(x.duration) || 1), 0) || 1;
      return `
        <div class="erp-day-strip-wrap">
          <div class="erp-day-strip">
            ${slots.map((s) => {
              const hrs = parseFloat(s.duration) || 1;
              const w = Math.max(12, Math.round((hrs / totalHrs) * 100));
              const isLab = /lab|crt|project/i.test(s.subject);
              return `<div class="erp-day-seg" style="width:${w}%;background:${isLab ? '#0ea5e9' : '#0066ff'};" title="${esc(s.subject)} (${esc(s.time)})"></div>`;
            }).join('')}
          </div>
          <div class="erp-day-strip-meta">
            <span><i class="erp-dot-sm" style="background:#0066ff"></i> Lecture</span>
            <span><i class="erp-dot-sm" style="background:#0ea5e9"></i> Lab / CRT</span>
            <span style="margin-left:auto;font-weight:700;">${totalHrs.toFixed(1)} hrs total</span>
          </div>
        </div>
      `;
    },

    // Offline ISO/IEC 18004 Byte-mode QR Code (ECC-M, Versions 1..12) rendered as crisp SVG
    qrSvg(text, size = 136) {
      const str = String(text || '');
      let bytes;
      if (typeof TextEncoder !== 'undefined') {
        bytes = Array.from(new TextEncoder().encode(str));
      } else {
        bytes = [];
        const utf8 = unescape(encodeURIComponent(str));
        for (let i = 0; i < utf8.length; i++) bytes.push(utf8.charCodeAt(i));
      }

      // Versions 1..12 at ECC Level M: [maxBytes, [[blocks, dataCwPerBlock, ecCwPerBlock], ...]]
      const VER_TABLE = [
        null,
        [14, [[1, 16, 10]]],
        [26, [[1, 28, 16]]],
        [42, [[1, 44, 26]]],
        [62, [[2, 32, 18]]],
        [84, [[2, 43, 24]]],
        [106, [[4, 27, 16]]],
        [122, [[4, 31, 18]]],
        [152, [[2, 38, 22], [2, 39, 22]]],
        [180, [[3, 36, 22], [2, 37, 22]]],
        [213, [[4, 43, 26], [1, 44, 26]]],
        [251, [[1, 50, 30], [4, 51, 30]]],
        [287, [[6, 36, 22], [2, 37, 22]]]
      ];
      const ALIGN_COORDS = [
        null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34],
        [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50], [6, 30, 54], [6, 32, 58]
      ];

      let ver = -1;
      for (let v = 1; v < VER_TABLE.length; v++) {
        if (bytes.length <= VER_TABLE[v][0]) { ver = v; break; }
      }
      if (ver < 0) return '';

      const groups = VER_TABLE[ver][1];
      const totalDataCw = groups.reduce((s, g) => s + g[0] * g[1], 0);
      const lenBits = ver >= 10 ? 16 : 8;

      const bitBuf = [];
      const pushBits = (val, n) => {
        for (let i = n - 1; i >= 0; i--) bitBuf.push((val >>> i) & 1);
      };
      pushBits(4, 4); // Byte mode indicator 0100
      pushBits(bytes.length, lenBits);
      for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);
      const capBits = totalDataCw * 8;
      pushBits(0, Math.min(4, capBits - bitBuf.length));
      while (bitBuf.length % 8 !== 0) bitBuf.push(0);
      const dataCw = [];
      for (let i = 0; i < bitBuf.length; i += 8) {
        let b = 0;
        for (let j = 0; j < 8; j++) b = (b << 1) | bitBuf[i + j];
        dataCw.push(b);
      }
      let padIdx = 0;
      while (dataCw.length < totalDataCw) {
        dataCw.push((padIdx++ & 1) === 0 ? 0xec : 0x11);
      }

      // GF(256) Reed-Solomon generator & remainder (poly 0x11d)
      const gfMul = (x, y) => {
        let r = 0;
        for (let i = 7; i >= 0; i--) {
          r = (r << 1) ^ ((r >>> 7) * 0x11d);
          if ((y >>> i) & 1) r ^= x;
        }
        return r;
      };
      const rsGen = (degree) => {
        let res = new Array(degree).fill(0);
        res[degree - 1] = 1;
        let root = 1;
        for (let i = 0; i < degree; i++) {
          for (let j = 0; j < degree; j++) {
            res[j] = gfMul(res[j], root);
            if (j + 1 < degree) res[j] ^= res[j + 1];
          }
          root = gfMul(root, 0x02);
        }
        return res;
      };
      const rsRem = (data, gen) => {
        const rem = new Array(gen.length).fill(0);
        for (let i = 0; i < data.length; i++) {
          const factor = data[i] ^ rem.shift();
          rem.push(0);
          for (let j = 0; j < gen.length; j++) rem[j] ^= gfMul(gen[j], factor);
        }
        return rem;
      };

      const dataBlocks = [];
      const ecBlocks = [];
      let cwPtr = 0;
      let maxDataLen = 0;
      let maxEcLen = 0;
      for (const [cnt, dLen, eLen] of groups) {
        const gen = rsGen(eLen);
        if (dLen > maxDataLen) maxDataLen = dLen;
        if (eLen > maxEcLen) maxEcLen = eLen;
        for (let b = 0; b < cnt; b++) {
          const blk = dataCw.slice(cwPtr, cwPtr + dLen);
          cwPtr += dLen;
          dataBlocks.push(blk);
          ecBlocks.push(rsRem(blk, gen));
        }
      }

      const allCw = [];
      for (let i = 0; i < maxDataLen; i++) {
        for (let b = 0; b < dataBlocks.length; b++) {
          if (i < dataBlocks[b].length) allCw.push(dataBlocks[b][i]);
        }
      }
      for (let i = 0; i < maxEcLen; i++) {
        for (let b = 0; b < ecBlocks.length; b++) {
          if (i < ecBlocks[b].length) allCw.push(ecBlocks[b][i]);
        }
      }

      const dim = ver * 4 + 17;
      const modules = Array.from({ length: dim }, () => new Uint8Array(dim));
      const isFunc = Array.from({ length: dim }, () => new Uint8Array(dim));
      const setFunc = (r, c, dark) => {
        modules[r][c] = dark ? 1 : 0;
        isFunc[r][c] = 1;
      };

      const drawFinder = (tr, tc) => {
        for (let dr = -1; dr <= 7; dr++) {
          for (let dc = -1; dc <= 7; dc++) {
            const rr = tr + dr, cc = tc + dc;
            if (rr < 0 || rr >= dim || cc < 0 || cc >= dim) continue;
            const dist = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
            setFunc(rr, cc, dist !== 2 && dist !== 4);
          }
        }
      };
      drawFinder(0, 0);
      drawFinder(0, dim - 7);
      drawFinder(dim - 7, 0);

      for (let i = 8; i < dim - 8; i++) {
        setFunc(6, i, i % 2 === 0);
        setFunc(i, 6, i % 2 === 0);
      }

      const ac = ALIGN_COORDS[ver];
      for (let i = 0; i < ac.length; i++) {
        for (let j = 0; j < ac.length; j++) {
          const ar = ac[i], acCol = ac[j];
          if ((ar <= 8 && acCol <= 8) || (ar <= 8 && acCol >= dim - 9) || (ar >= dim - 9 && acCol <= 8)) continue;
          for (let dr = -2; dr <= 2; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
              setFunc(ar + dr, acCol + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
            }
          }
        }
      }

      setFunc(dim - 8, 8, true);

      // Reserve format strips
      for (let i = 0; i <= 8; i++) {
        if (i !== 6) {
          setFunc(8, i, false);
          setFunc(i, 8, false);
        }
      }
      for (let i = 0; i < 8; i++) setFunc(8, dim - 1 - i, false);
      for (let i = 0; i < 7; i++) setFunc(dim - 1 - i, 8, false);

      if (ver >= 7) {
        let vRem = ver;
        for (let i = 0; i < 12; i++) vRem = (vRem << 1) ^ ((vRem >>> 11) * 0x1f25);
        const vBits = (ver << 12) | vRem;
        for (let i = 0; i < 18; i++) {
          const bit = ((vBits >>> i) & 1) === 1;
          const a = dim - 11 + (i % 3);
          const b = Math.floor(i / 3);
          setFunc(a, b, bit);
          setFunc(b, a, bit);
        }
      }

      // Place interleaved codewords zig-zag right-to-left
      let bitIdx = 0;
      const totalBits = allCw.length * 8;
      for (let right = dim - 1; right >= 1; right -= 2) {
        if (right === 6) right = 5;
        for (let vert = 0; vert < dim; vert++) {
          for (let j = 0; j < 2; j++) {
            const c = right - j;
            const upward = ((right + 1) & 2) === 0;
            const r = upward ? dim - 1 - vert : vert;
            if (!isFunc[r][c] && bitIdx < totalBits) {
              modules[r][c] = ((allCw[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1);
              bitIdx++;
            }
          }
        }
      }

      const drawFormat = (grid, mask) => {
        const data = (0 << 3) | mask; // ECC Level M = 00
        let rem = data;
        for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
        const fBits = ((data << 10) | rem) ^ 0x5412;
        for (let i = 0; i <= 5; i++) grid[8][i] = (fBits >>> i) & 1;
        grid[8][7] = (fBits >>> 6) & 1;
        grid[8][8] = (fBits >>> 7) & 1;
        grid[7][8] = (fBits >>> 8) & 1;
        for (let i = 9; i < 15; i++) grid[14 - i][8] = (fBits >>> i) & 1;
        for (let i = 0; i < 8; i++) grid[8][dim - 1 - i] = (fBits >>> (14 - i)) & 1;
        for (let i = 0; i < 7; i++) grid[dim - 1 - i][8] = (fBits >>> i) & 1;
        grid[dim - 8][8] = 1;
      };

      const maskCond = (m, r, c) => {
        switch (m) {
          case 0: return (r + c) % 2 === 0;
          case 1: return r % 2 === 0;
          case 2: return c % 3 === 0;
          case 3: return (r + c) % 3 === 0;
          case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
          case 5: return ((r * c) % 2 + (r * c) % 3) === 0;
          case 6: return (((r * c) % 2 + (r * c) % 3) % 2) === 0;
          default: return (((r + c) % 2 + (r * c) % 3) % 2) === 0;
        }
      };

      const penaltyScore = (grid) => {
        let pen = 0;
        for (let r = 0; r < dim; r++) {
          let runColor = grid[r][0], runLen = 1;
          let hist = [0, 0, 0, 0, 0, 0, 0];
          for (let c = 0; c < dim; c++) {
            const v = grid[r][c];
            if (c > 0) {
              if (v === runColor) { runLen++; if (runLen === 5) pen += 3; else if (runLen > 5) pen += 1; }
              else { runColor = v; runLen = 1; }
            }
            if (v === 0) {
              if (hist[1] && !hist[2] && hist[3] === 3 && !hist[4] && hist[5] && hist[6]) pen += 40;
            }
            if (c === 0) hist = [0, 0, 0, 0, 0, 0, v ? 1 : 0];
            else if (v === grid[r][c - 1]) hist[6]++;
            else { hist.shift(); hist.push(1); }
          }
        }
        for (let c = 0; c < dim; c++) {
          let runColor = grid[0][c], runLen = 1;
          for (let r = 1; r < dim; r++) {
            if (grid[r][c] === runColor) { runLen++; if (runLen === 5) pen += 3; else if (runLen > 5) pen += 1; }
            else { runColor = grid[r][c]; runLen = 1; }
          }
        }
        let darkCount = 0;
        for (let r = 0; r < dim; r++) {
          for (let c = 0; c < dim; c++) {
            if (grid[r][c]) darkCount++;
            if (r + 1 < dim && c + 1 < dim) {
              const v = grid[r][c];
              if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) pen += 3;
            }
          }
        }
        const k = Math.floor(Math.abs(darkCount * 20 - dim * dim * 10) / (dim * dim));
        return pen + k * 10;
      };

      let bestGrid = null;
      let bestScore = Infinity;
      for (let m = 0; m < 8; m++) {
        const g = modules.map((row, r) => row.map((v, c) => (!isFunc[r][c] && maskCond(m, r, c)) ? (v ^ 1) : v));
        drawFormat(g, m);
        const sc = penaltyScore(g);
        if (sc < bestScore) { bestScore = sc; bestGrid = g; }
      }

      const quiet = 3;
      const vb = dim + quiet * 2;
      const parts = [];
      for (let r = 0; r < dim; r++) {
        for (let c = 0; c < dim; c++) {
          if (bestGrid[r][c]) parts.push(`M${c + quiet},${r + quiet}h1v1h-1z`);
        }
      }
      return `<svg width="${size}" height="${size}" viewBox="0 0 ${vb} ${vb}" shape-rendering="crispEdges" role="img" aria-label="Direct download QR code"><rect width="${vb}" height="${vb}" fill="#ffffff"/><path d="${parts.join('')}" fill="#0f172a"/></svg>`;
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
