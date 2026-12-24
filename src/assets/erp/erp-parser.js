(function (root) {
  const ERP = (root.SKIT_ERP = root.SKIT_ERP || {});

  function parseDoc(html) {
    return new DOMParser().parseFromString(html, 'text/html');
  }

  function cleanText(el) {
    return (el && el.textContent ? el.textContent : '').replace(/\s+/g, ' ').trim();
  }

  function absUrl(href) {
    if (!href) return '';
    try {
      return new URL(href, 'https://erp.skit.ac.in').href;
    } catch (_) {
      return href;
    }
  }

  function extractSelectOptions(selectEl) {
    if (!selectEl) return [];
    const options = [];
    const groups = selectEl.querySelectorAll('optgroup');
    if (groups.length) {
      groups.forEach((g) => {
        const groupLabel = g.getAttribute('label') || '';
        g.querySelectorAll('option').forEach((opt) => {
          if (opt.disabled && !opt.value) return;
          options.push({
            value: opt.value,
            label: cleanText(opt),
            group: groupLabel,
            selected: opt.selected
          });
        });
      });
    } else {
      selectEl.querySelectorAll('option').forEach((opt) => {
        if (opt.disabled && !opt.value) return;
        options.push({
          value: opt.value,
          label: cleanText(opt),
          group: '',
          selected: opt.selected
        });
      });
    }
    return options;
  }

  function parseGenericTable(table) {
    if (!table) return { headers: [], rows: [] };
    let headerEls = Array.from(table.querySelectorAll('thead th'));
    if (!headerEls.length) {
      headerEls = Array.from(table.querySelectorAll('tr:first-child th'));
    }
    const headers = headerEls.map(cleanText);
    const rows = Array.from(table.querySelectorAll('tbody tr, tr'))
      .filter((tr, idx, arr) => {
        const hasTd = !!tr.querySelector('td');
        return hasTd && (tr.closest('tbody') || idx > 0 || !headers.length || arr.length === 1);
      })
      .map((tr) => {
        const cells = Array.from(tr.querySelectorAll('td'));
        return cells.map((td) => {
          const link = td.querySelector('a[href]');
          return {
            text: cleanText(td),
            href: link ? absUrl(link.getAttribute('href')) : '',
            linkText: link ? cleanText(link) : ''
          };
        });
      });
    return { headers, rows };
  }

  let lastPersistAt = 0;
  function notifySessionAlive(force = false) {
    const now = Date.now();
    if (!force && now - lastPersistAt < 15000) return;
    lastPersistAt = now;
    if (typeof root !== 'undefined' && root.SKITAndroid && typeof root.SKITAndroid.persistSessionCookies === 'function') {
      try { root.SKITAndroid.persistSessionCookies(); } catch (_) {}
    }
  }

  function hasLoginHtml(html) {
    return typeof html === 'string' && (html.includes('id="login-box"') || html.includes('name="username"'));
  }

  async function confirmSessionExpired(originPath) {
    if (String(originPath || '').includes('/dashboard')) return true;
    try {
      const checkRes = await fetch(absUrl('/dashboard/index?_chk=' + Date.now()), {
        credentials: 'include',
        cache: 'no-store'
      });
      if (!checkRes || !checkRes.ok) return false;
      if (checkRes.url && checkRes.url.includes('/signin/index')) return true;
      const body = await checkRes.text();
      return hasLoginHtml(body);
    } catch (_) {
      return false;
    }
  }

  const Parser = {
    notifySessionAlive,

    isErpOrigin() {
      return typeof location !== 'undefined' && location.hostname === 'erp.skit.ac.in';
    },

    isLoginOrBypassPath(pathname = (typeof location !== 'undefined' ? location.pathname : '')) {
      const p = pathname.toLowerCase();
      const hasLoginDom = typeof document !== 'undefined' &&
        !!document.querySelector('#login-box, .cf-turnstile, form input[name="username"][placeholder*="Username"]');
      if (hasLoginDom) return true;
      if (p.startsWith('/signin/cpassword')) return false;
      return (
        p === '/signin' ||
        p.startsWith('/signin/') ||
        p.startsWith('/reset') ||
        p.startsWith('/payments') ||
        p.startsWith('/fee/printout') ||
        p.startsWith('/notice/print_preview') ||
        p.startsWith('/uploads/')
      );
    },

    async fetchPage(path) {
      const url = absUrl(path);
      let res;
      try {
        res = await fetch(url, { credentials: 'include', cache: 'no-store' });
      } catch (err) {
        if (typeof ERP.setOnline === 'function') ERP.setOnline(false);
        throw err;
      }
      if (typeof ERP.setOnline === 'function') ERP.setOnline(true);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const html = await res.text();
      if ((res.url && res.url.includes('/signin/index')) || hasLoginHtml(html)) {
        if (await confirmSessionExpired(path)) {
          throw new Error('SESSION_EXPIRED');
        }
        throw new Error('Page currently unavailable');
      }
      notifySessionAlive();
      return { doc: parseDoc(html), finalUrl: res.url || url, html };
    },

    async postPage(path, bodyParams) {
      const url = absUrl(path);
      let res;
      try {
        res = await fetch(url, { method: 'POST', credentials: 'include', body: bodyParams });
      } catch (err) {
        if (typeof ERP.setOnline === 'function') ERP.setOnline(false);
        throw err;
      }
      if (typeof ERP.setOnline === 'function') ERP.setOnline(true);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const html = await res.text();
      if ((res.url && res.url.includes('/signin/index')) || hasLoginHtml(html)) {
        if (await confirmSessionExpired(path)) {
          throw new Error('SESSION_EXPIRED');
        }
        throw new Error('Request rejected without session');
      }
      notifySessionAlive();
      return { doc: parseDoc(html), finalUrl: res.url || url, html };
    },

    async fetchRaw(urlOrPath) {
      const url = absUrl(urlOrPath);
      let res;
      try {
        res = await fetch(url, { credentials: 'include' });
      } catch (err) {
        if (typeof ERP.setOnline === 'function') ERP.setOnline(false);
        throw err;
      }
      if (typeof ERP.setOnline === 'function') ERP.setOnline(true);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      if (res.url && res.url.includes('/signin/index')) {
        if (await confirmSessionExpired(urlOrPath)) {
          throw new Error('SESSION_EXPIRED');
        }
        throw new Error('File unavailable');
      }
      notifySessionAlive();
      const contentType = (res.headers.get('content-type') || '').toLowerCase();
      const buffer = await res.arrayBuffer();
      return { contentType, buffer, finalUrl: res.url || url };
    },

    parseShell(doc) {
      const notifBadge = cleanText(doc.querySelector('li.dropdown.messages-menu:nth-of-type(2) .label'));
      const msgBadge = cleanText(doc.querySelector('li.dropdown.messages-menu:nth-of-type(1) .label'));
      const topNotices = Array.from(doc.querySelectorAll('ul.notice-topbar-menu > li > a')).map((a) => ({
        title: cleanText(a.querySelector('p')) || cleanText(a.querySelector('h4')),
        time: cleanText(a.querySelector('small')),
        href: absUrl(a.getAttribute('href'))
      }));
      const avatarEl = doc.querySelector('li.dropdown.user.user-menu img.user-logo');
      const userMenuLabel = cleanText(doc.querySelector('li.dropdown.user.user-menu > a.dropdown-toggle'));
      const sidebarLinks = [];
      doc.querySelectorAll('ul.sidebar-menu a[href]').forEach((a) => {
        const href = a.getAttribute('href');
        if (!href || href === '#') return;
        sidebarLinks.push({ label: cleanText(a), href: absUrl(href) });
      });
      return {
        notifCount: parseInt(notifBadge, 10) || 0,
        msgCount: parseInt(msgBadge, 10) || 0,
        topNotices,
        avatarUrl: avatarEl ? absUrl(avatarEl.getAttribute('src')) : '',
        userName: userMenuLabel,
        sidebarLinks
      };
    },

    parseDashboard(doc) {
      const rootEl = doc.querySelector('#subview') || doc.body;
      const callouts = Array.from(rootEl.querySelectorAll('.callout.callout-danger')).map((el) => {
        const a = el.querySelector('a[href]');
        return {
          text: cleanText(el),
          href: a ? absUrl(a.getAttribute('href')) : ''
        };
      });

      const dueFees = [];
      const feeBox = Array.from(rootEl.querySelectorAll('.box')).find((b) =>
        /due fees/i.test(cleanText(b.querySelector('.box-title')))
      );
      if (feeBox) {
        feeBox.querySelectorAll('.box-body > .row').forEach((row) => {
          const left = row.querySelector('.col-xs-8');
          const right = row.querySelector('.col-xs-4');
          if (!left) return;
          const fullText = cleanText(left);
          const dateMatch = fullText.match(/Last Date:\s*([0-9-]+)/i);
          const btn = right ? right.querySelector('a.btn[href]') : null;
          dueFees.push({
            title: fullText.replace(/Last Date:\s*[0-9-]+/i, '').trim(),
            lastDate: dateMatch ? dateMatch[1] : '',
            actionLabel: right ? cleanText(right) : '',
            payUrl: btn ? absUrl(btn.getAttribute('href')) : ''
          });
        });
      }
      const telEl = feeBox ? feeBox.querySelector('a[href^="tel:"]') : null;
      const accountsPhone = telEl ? cleanText(telEl) : '+91-141-3500309';
      const chargeNotes = feeBox ? cleanText(feeBox.querySelector('center')) : '';

      const panel = rootEl.querySelector('section.panel');
      const avatar = panel ? panel.querySelector('.profile-db-head img') : null;
      const name = panel ? cleanText(panel.querySelector('.profile-db-head h1')) : '';
      const sub = panel ? cleanText(panel.querySelector('.profile-db-head p')) : '';
      const quickFields = [];
      if (panel) {
        panel.querySelectorAll('table tr').forEach((tr) => {
          const tds = tr.querySelectorAll('td');
          if (tds.length >= 3) {
            quickFields.push({ label: cleanText(tds[1]), value: cleanText(tds[2]) });
          }
        });
      }

      const boxes = Array.from(rootEl.querySelectorAll('.box'));
      const noticeBox = boxes.find((b) => /^notice$/i.test(cleanText(b.querySelector('.box-title'))));
      const msgBox = boxes.find((b) => /^messages$/i.test(cleanText(b.querySelector('.box-title'))));

      const recentNotices = noticeBox
        ? Array.from(noticeBox.querySelectorAll('ul.list-unstyled > li')).map((li) => {
            const a = li.querySelector('a[href]');
            const date = li.querySelector('small');
            return {
              title: cleanText(a),
              href: a ? absUrl(a.getAttribute('href')) : '',
              date: cleanText(date)
            };
          })
        : [];

      const recentMessages = msgBox
        ? Array.from(msgBox.querySelectorAll('ul.list-unstyled > li')).map((li) => {
            const a = li.querySelector('a[href]');
            const date = li.querySelector('small');
            const unread = !!li.querySelector('.label-danger, strong');
            return {
              title: cleanText(a).replace(/\bUnread\b/i, '').trim(),
              href: a ? absUrl(a.getAttribute('href')) : '',
              date: cleanText(date),
              unread
            };
          })
        : [];

      return {
        callouts,
        dueFees,
        accountsPhone,
        chargeNotes,
        profileSummary: {
          name,
          subtitle: sub,
          avatarUrl: avatar ? absUrl(avatar.getAttribute('src')) : '',
          fields: quickFields
        },
        recentNotices,
        recentMessages
      };
    },

    parseRoutine(doc) {
      const days = [];
      doc.querySelectorAll('#table > tbody > tr').forEach((tr) => {
        const tds = tr.querySelectorAll('td');
        if (tds.length < 2) return;
        const day = cleanText(tds[0]);
        const slots = Array.from(tds[1].querySelectorAll('div.btn-group > span.btn')).map((span) => {
          const uTags = span.querySelectorAll('u');
          const textNodes = Array.from(span.childNodes)
            .filter((n) => n.nodeType === 3)
            .map((n) => n.textContent.trim())
            .filter(Boolean);
          const time = textNodes[0] || '';
          const room = textNodes[1] || '';
          const subjectRaw = uTags[0] ? cleanText(uTags[0]) : '';
          const durMatch = subjectRaw.match(/^(\d+(?:\.\d+)?\s*hours?)\s*(.*)$/i);
          return {
            time,
            duration: durMatch ? durMatch[1] : '',
            subject: durMatch ? durMatch[2] : subjectRaw,
            room,
            faculty: uTags.length > 1 ? Array.from(uTags).slice(1).map(cleanText).filter(Boolean).join(', ') : ''
          };
        });
        days.push({ day, slots });
      });
      return days;
    },

    parseProfile(doc) {
      const panel = doc.querySelector('#printablediv > section.panel') || doc.querySelector('section.panel');
      if (!panel) return { name: '', className: '', avatarUrl: '', sections: [] };
      const name = cleanText(panel.querySelector('.profile-view-head h1'));
      const className = cleanText(panel.querySelector('.profile-view-head p'));
      const img = panel.querySelector('.profile-view-head img');
      const sections = [];
      const body = panel.querySelector('.profile-view-dis');
      if (body) {
        let current = null;
        Array.from(body.children).forEach((child) => {
          if (child.tagName === 'H1') {
            current = { title: cleanText(child), items: [] };
            sections.push(current);
          } else if (child.classList.contains('row')) {
            if (!current) {
              current = { title: 'Information', items: [] };
              sections.push(current);
            }
            child.querySelectorAll('.profile-view-tab > p').forEach((p) => {
              const span = p.querySelector('span');
              const label = span ? cleanText(span) : '';
              const full = cleanText(p);
              const val = label ? full.slice(label.length).replace(/^\s*:\s*/, '').trim() : full;
              if (label) current.items.push({ label, value: val });
            });
          }
        });
      }
      return {
        name,
        className,
        avatarUrl: img ? absUrl(img.getAttribute('src')) : '',
        sections
      };
    },

    parseSubjects(doc) {
      const parsed = parseGenericTable(doc.querySelector('#example1, table.dataTable'));
      return parsed.rows.map((r) => ({
        index: r[0] ? r[0].text : '',
        name: r[1] ? r[1].text : '',
        code: r[2] ? r[2].text : '',
        type: r[3] ? r[3].text : ''
      }));
    },

    parseMarks(doc) {
      const tables = doc.querySelectorAll('#subview table, .box-body table');
      const metaText = tables[0] ? cleanText(tables[0]) : cleanText(doc.querySelector('.box-header'));
      const marksTable = tables[1] || tables[0];
      const rows = [];
      if (marksTable) {
        marksTable.querySelectorAll('tbody tr').forEach((tr) => {
          const tds = tr.querySelectorAll('td');
          if (tds.length >= 3) {
            rows.push({
              subject: cleanText(tds[0]),
              max: parseFloat(cleanText(tds[1])) || 0,
              obtained: parseFloat(cleanText(tds[2])) || 0,
              obtainedRaw: cleanText(tds[2])
            });
          }
        });
      }
      return { title: metaText, rows };
    },

    parseNotices(doc) {
      const parsed = parseGenericTable(doc.querySelector('#example1, table.dataTable'));
      return parsed.rows.map((r) => {
        const href = (r[3] && r[3].href) || (r[1] && r[1].href) || '';
        return {
          id: r[0] ? r[0].text : '',
          title: r[1] ? r[1].text : '',
          date: r[2] ? r[2].text : '',
          href
        };
      });
    },

    parseNoticeDetail(doc, url) {
      const area = doc.querySelector('#printablediv');
      const imgs = area ? Array.from(area.querySelectorAll('img')).map((i) => absUrl(i.getAttribute('src'))) : [];
      const pdfLink = doc.querySelector('a[href*="print_preview"]');
      const title = cleanText(doc.querySelector('#printablediv h3, #printablediv h4, .box-title'));
      const text = cleanText(area);
      return {
        title,
        text,
        images: imgs,
        pdfUrl: pdfLink ? absUrl(pdfLink.getAttribute('href')) : '',
        url
      };
    },

    parseHolidays(doc) {
      const parsed = parseGenericTable(doc.querySelector('#example1, table.dataTable'));
      return parsed.rows.map((r) => ({
        id: r[0] ? r[0].text : '',
        title: r[1] ? r[1].text : '',
        from: r[2] ? r[2].text : '',
        to: r[3] ? r[3].text : '',
        details: r[4] ? r[4].text : '',
        href: (r[5] && r[5].href) || ''
      }));
    },

    parseConversations(doc) {
      const parsed = parseGenericTable(doc.querySelector('#withoutBtn, table.dataTable'));
      return parsed.rows.map((r) => {
        const link = r.find((c) => c.href);
        return {
          id: r[0] ? r[0].text : '',
          sender: r[1] ? r[1].text : '',
          subject: r[2] ? r[2].text : '',
          replies: r[3] ? r[3].text : '0',
          href: link ? link.href : ''
        };
      });
    },

    parseConversationDetail(doc) {
      const items = Array.from(doc.querySelectorAll('#chat-box .item')).map((item) => {
        const attachBtn = item.querySelector('.attachment a[href]');
        return {
          sender: cleanText(item.querySelector('a.name')),
          time: cleanText(item.querySelector('small')),
          body: cleanText(item.querySelector('p.message')),
          attachmentName: cleanText(item.querySelector('.attachment .filename')),
          attachmentUrl: attachBtn ? absUrl(attachBtn.getAttribute('href')) : ''
        };
      });
      return items;
    },

    parseFeeStatement(doc) {
      const extractLinkUrl = (el) => {
        if (!el) return '';
        const href = (el.getAttribute('href') || '').trim();
        if (href && href !== '#' && !/^javascript:/i.test(href)) return absUrl(href);
        const onclick = el.getAttribute('onclick') || '';
        const m = onclick.match(/['"]((?:https?:\/\/|\/)[^'"]+)['"]/i);
        return m ? absUrl(m[1]) : '';
      };

      const sessionSelect = doc.querySelector('#acad_session, select[name="acad_session"]');
      const sessions = extractSelectOptions(sessionSelect);
      const tables = doc.querySelectorAll('section.panel table, #subview table, table');
      const metaRows = tables[0] && tables.length > 1
        ? Array.from(tables[0].querySelectorAll('tr')).map((tr) =>
            Array.from(tr.querySelectorAll('td,th')).map(cleanText).join(' ')
          )
        : [];
      const ledgerTable = tables[1] || tables[0];
      const rows = [];
      if (ledgerTable) {
        ledgerTable.querySelectorAll('tbody tr, tr').forEach((tr) => {
          const tds = tr.querySelectorAll('td');
          if (tds.length >= 6) {
            const receiptCell = tds[5] || tds[tds.length - 3];
            const linkEl =
              (receiptCell && receiptCell.querySelector('a, button[onclick]')) ||
              tr.querySelector('a[href*="printout"], a[href*="receipt"], a[href*="/fee/"], a[onclick*="printout"], button[onclick*="printout"]');
            const receiptUrl = extractLinkUrl(linkEl) || extractLinkUrl(tr.querySelector('a[href]'));
            rows.push({
              index: cleanText(tds[0]),
              feeType: cleanText(tds[1]),
              dueAmount: cleanText(tds[2]),
              lastDate: cleanText(tds[3]),
              receivedAmount: cleanText(tds[4]),
              receipt: cleanText(receiptCell) || (receiptUrl ? 'Receipt' : '—'),
              receiptUrl,
              date: cleanText(tds[6]),
              status: cleanText(tds[7])
            });
          }
        });
      }
      return { sessions, meta: metaRows.filter(Boolean), rows };
    },

    parseTransactions(doc) {
      const parsed = parseGenericTable(doc.querySelector('#scrollable, table.dataTable, table'));
      return parsed.rows.map((r) => ({
        trxnId: r[0] ? r[0].text : '',
        status: r[1] ? r[1].text : '',
        date: r[2] ? r[2].text : '',
        mode: r[3] ? r[3].text : '',
        feeType: r[4] ? r[4].text : '',
        amount: r[5] ? r[5].text : '',
        fine: r[6] ? r[6].text : '',
        receivedAmount: r[7] ? r[7].text : '',
        receivedFine: r[8] ? r[8].text : '',
        receipt: r[9] ? r[9].text : '',
        receiptUrl: r[9] ? r[9].href : (r.find((c) => c && /printout|receipt/i.test(c.href || '')) || {}).href || ''
      }));
    },

    parseAttendance(doc) {
      const banner = cleanText(doc.querySelector('.box-layout-fame'));
      const alert = cleanText(doc.querySelector('#printablediv .alert, .alert-info'));
      const candidates = Array.from(
        doc.querySelectorAll('#printablediv table, #example1, table.dataTable, #subview table, .box-body table, table.table, table')
      );
      const table = candidates.reduce((best, cur) => {
        const curRows = cur.querySelectorAll('tr').length;
        const bestRows = best ? best.querySelectorAll('tr').length : -1;
        return curRows > bestRows ? cur : best;
      }, null);
      const parsed = parseGenericTable(table);
      return { banner, emptyMessage: alert, table: parsed };
    },

    parseLaundry(doc) {
      const coupons = [];
      let nodes = Array.from(doc.querySelectorAll('#table span.btn, #hide-table-2 span.btn, .btn-group span.btn'));
      if (!nodes.length) {
        nodes = Array.from(doc.querySelectorAll('span')).filter((el) =>
          /validity:|code to give clothes|coupon expired|check-in:/i.test(el.textContent || '')
        );
      }

      nodes.forEach((span) => {
        const attrStyle = (span.getAttribute('style') || '').toLowerCase();
        const domBg = (span.style && span.style.backgroundColor ? span.style.backgroundColor : '').toLowerCase();
        const styleStr = `${attrStyle} ${domBg}`;
        const raw = (span.innerText || span.textContent || '').replace(/\s+/g, ' ').trim();
        const bTags = Array.from(span.querySelectorAll('b')).map(cleanText).filter(Boolean);

        // Classify reliably by text first, then hex/rgb background color
        let status = 'used';
        if (/code\s+to\s+give\s+clothes/i.test(raw) || styleStr.includes('00acac') || styleStr.includes('0, 172, 172')) {
          status = 'active';
        } else if (/coupon\s*expired/i.test(raw) || styleStr.includes('ff5b57') || styleStr.includes('255, 91, 87')) {
          status = 'expired';
        } else if (/check-?in:/i.test(raw) || styleStr.includes('0183f7') || styleStr.includes('1, 131, 247')) {
          status = 'used';
        }

        const validityMatch = raw.match(/Validity:\s*(\d{1,2}-[A-Za-z]{3}-\d{4}\s+to\s+\d{1,2}-[A-Za-z]{3}-\d{4})/i);
        const codeByLabel = raw.match(/Code(?:\s+to\s+give\s+clothes(?:\s+in\s+laundry)?)?\s*:\s*([A-Za-z0-9]+)/i);
        let code = '';
        if (codeByLabel) {
          code = codeByLabel[1];
        } else if (bTags.length >= 2) {
          const candidate = bTags.slice(1).reverse().find((b) => /^[A-Za-z0-9]{4,10}$/.test(b));
          code = candidate || bTags[bTags.length - 1];
        } else {
          const stripped = raw
            .replace(/College\s*ID:\s*[^\s]+/i, '')
            .replace(/Validity:\s*\d{1,2}-[A-Za-z]{3}-\d{4}\s+to\s+\d{1,2}-[A-Za-z]{3}-\d{4}/gi, '')
            .replace(/\d{1,2}[-/][A-Za-z0-9]{2,3}[-/]\d{2,4}/g, '')
            .replace(/\d{1,2}:\d{2}(?::\d{2})?/g, '');
          const m = stripped.match(/\b([0-9]{4,8})\b/);
          if (m) code = m[1];
        }

        // Format readable details without concatenated label collisions
        const checkIn = raw.match(/Check-in:\s*([0-9A-Za-z:\-\s]+?)(?=Check-out:|$)/i);
        const checkOut = raw.match(/Check-out:\s*([0-9A-Za-z:\-\s]+)$/i);
        let details = '';
        if (status === 'active') {
          details = bTags[0] ? `ID: ${bTags[0]}` : 'Active Coupon';
        } else if (status === 'used' && (checkIn || checkOut)) {
          details = [
            checkIn ? `In: ${checkIn[1].trim()}` : '',
            checkOut ? `Out: ${checkOut[1].trim()}` : ''
          ].filter(Boolean).join(' · ');
        } else if (status === 'expired') {
          details = 'Coupon Expired';
        } else {
          details = raw;
        }

        coupons.push({
          status,
          code,
          validity: validityMatch ? validityMatch[1] : '',
          rawText: details
        });
      });
      return coupons;
    },

    parseDirectory(doc) {
      const parseDirTable = (table) => {
        if (!table) return [];
        let headerEls = Array.from(table.querySelectorAll('thead th'));
        if (!headerEls.length) headerEls = Array.from(table.querySelectorAll('tr:first-child th'));
        const headers = headerEls.map(cleanText);
        const trs = Array.from(table.querySelectorAll('tbody tr, tr')).filter((tr, idx, arr) => {
          const hasTd = !!tr.querySelector('td');
          return hasTd && (tr.closest('tbody') || idx > 0 || !headers.length || arr.length === 1);
        });
        return trs.map((tr) => {
          const tds = Array.from(tr.querySelectorAll('td'));
          let avatarUrl = '';
          let fullImageUrl = '';
          let profileHref = '';
          const cells = tds.map((td, idx) => {
            const img = td.querySelector('img');
            if (img && !avatarUrl) {
              const rawSrc = img.getAttribute('src') || img.getAttribute('data-src') || img.getAttribute('data-original') || '';
              if (rawSrc && !/^data:image\/svg/i.test(rawSrc)) {
                avatarUrl = absUrl(rawSrc);
              }
            }
            const link = td.querySelector('a[href]');
            const rawHref = link ? (link.getAttribute('href') || '').trim() : '';
            const href = (rawHref && rawHref !== '#' && !/^javascript:/i.test(rawHref)) ? absUrl(rawHref) : '';
            if (href && !fullImageUrl && (/\.(jpe?g|png|webp|gif)(\?|$)/i.test(href) || /\/uploads\//i.test(href))) {
              fullImageUrl = href;
              if (!avatarUrl && img) avatarUrl = href;
            } else if (href && !profileHref) {
              profileHref = href;
            }
            return {
              label: headers[idx] || `Field ${idx + 1}`,
              text: cleanText(td),
              href
            };
          });

          const findByHdr = (re) => cells.find((c) => re.test(c.label) && c.text);
          const textCells = cells.filter((c) => c.text && !/^(active|inactive)$/i.test(c.text));
          const nameCell = findByHdr(/name|teacher|staff|faculty|employee/i)
            || (cells[2] && cells[2].text ? cells[2] : (cells[1] && cells[1].text ? cells[1] : textCells[0]));
          const deptCell = findByHdr(/dept|department|branch|section/i) || cells[3];
          const roleCell = findByHdr(/role|desig|post|position|title/i) || cells[4];
          const idCell = findByHdr(/emp|code|\bid\b/i) || cells[0];
          const emailCell = findByHdr(/mail/i) || cells.find((c) => /@/.test(c.text));
          const phoneCell = findByHdr(/phone|mobile|contact/i) || cells.find((c) => /\+?\d[\d\s-]{7,}/.test(c.text));

          const details = cells.filter((c) => {
            if (!c.text) return false;
            if (/^status$/i.test(c.label) && /^(active|inactive)$/i.test(c.text)) return false;
            if (/^(photo|image|pic|avatar|s\.?\s*no\.?|sr\.?\s*no\.?)$/i.test(c.label) && !c.text) return false;
            return true;
          }).map((c) => ({ label: c.label, value: c.text, href: c.href }));

          return {
            id: idCell ? idCell.text : '',
            name: (nameCell && nameCell.text) || 'Staff Member',
            department: deptCell ? deptCell.text : '',
            role: roleCell ? roleCell.text : '',
            email: emailCell ? emailCell.text : '',
            phone: phoneCell ? phoneCell.text : '',
            avatarUrl: avatarUrl || fullImageUrl || '',
            fullImageUrl: fullImageUrl || avatarUrl || '',
            profileHref,
            details
          };
        });
      };

      const mainTable = doc.querySelector('#example1') || doc.querySelector('table');
      const allTables = doc.querySelectorAll('table');
      const secondTable = (allTables[1] && allTables[1] !== mainTable) ? allTables[1] : null;
      return {
        active: parseDirTable(mainTable),
        inactive: parseDirTable(secondTable)
      };
    },

    parseOpenElective(doc) {
      const summary = cleanText(doc.querySelector('.oe-summary'));
      const selection = cleanText(doc.querySelector('.oe-selection'));
      const status = cleanText(doc.querySelector('.oe-page .alert-success, .oe-page .alert'));
      const syllabus = doc.querySelector('a[href*="SYLLABUS"], a[href*=".pdf"]');
      const courses = Array.from(doc.querySelectorAll('.oe-course')).map((card) => {
        const radio = card.querySelector('input[type="radio"]');
        return {
          title: cleanText(card.querySelector('h3, h4, .oe-course-title')) || cleanText(card),
          rawText: cleanText(card),
          value: radio ? radio.value : '',
          checked: radio ? radio.checked : false,
          disabled: radio ? radio.disabled : true
        };
      });
      return {
        summary,
        selection,
        status,
        syllabusUrl: syllabus ? absUrl(syllabus.getAttribute('href')) : '',
        courses
      };
    },

    parseDocs(doc) {
      const docs = [];
      doc.querySelectorAll('table tr, .row').forEach((row) => {
        const link = row.querySelector('a[href*="/uploads/docs/"]');
        if (!link) return;
        const label = cleanText(row).replace(cleanText(link), '').trim();
        docs.push({ label: label || 'Document', url: absUrl(link.getAttribute('href')) });
      });
      const form = doc.querySelector('form[action*="pending_doc_notes"]');
      return {
        docs,
        notesAction: form ? absUrl(form.getAttribute('action')) : '/admission/pending_doc_notes',
        notesVal: (doc.querySelector('#notes') && doc.querySelector('#notes').value) || ''
      };
    },

    parseMyQr(doc) {
      const img = doc.querySelector('#eventQr img');
      const text = cleanText(doc.querySelector('#subview'));
      return {
        qrSrc: img ? img.getAttribute('src') : '',
        infoText: text
      };
    },

    parseExamPdfPage(doc) {
      const link = doc.querySelector('a[href*=".pdf"], a[href*=".PDF"]');
      const contact = cleanText(doc.querySelector('#subview'));
      return {
        pdfUrl: link ? absUrl(link.getAttribute('href')) : '',
        linkText: link ? cleanText(link) : 'Download PDF',
        details: contact
      };
    },

    parseGyandaan(doc) {
      const subjectSelect = doc.querySelector('form[name="change"] select');
      const topicSelect = doc.querySelector('form[name="changel"] select');
      const iframe = doc.querySelector('iframe[src*="vimeo"], iframe');
      return {
        subjects: extractSelectOptions(subjectSelect),
        topics: extractSelectOptions(topicSelect),
        videoUrl: iframe ? iframe.getAttribute('src') : ''
      };
    },

    parseGenericFormPage(doc) {
      const selects = {};
      doc.querySelectorAll('select').forEach((sel) => {
        const key = sel.id || sel.name || 'select';
        selects[key] = extractSelectOptions(sel);
      });
      const alertText = cleanText(doc.querySelector('#subview .alert'));
      const form = doc.querySelector('#subview form');
      return {
        action: form ? absUrl(form.getAttribute('action') || '') : '',
        selects,
        alertText,
        bodyText: cleanText(doc.querySelector('#subview'))
      };
    },

    parseTablePage(doc, selector = '#example1, #scrollable, #xscrollable, #withoutBtn, #withoutBtnSearch, table.dataTable, table') {
      return parseGenericTable(doc.querySelector(selector));
    }
  };

  ERP.Parser = Parser;
})(typeof window !== 'undefined' ? window : globalThis);
