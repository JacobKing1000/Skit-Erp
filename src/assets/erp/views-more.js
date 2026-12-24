(function (root) {
  const ERP = (root.SKIT_ERP = root.SKIT_ERP || {});
  const Views = (ERP.Views = ERP.Views || {});
  const { esc, avatarHtml } = ERP.UI;

  // 8. PROFILE + DOCS + PASSWORD
  Views.profile = function (ctx, forceTab) {
    const tab = forceTab || ctx.ui.profTab || 'personal';
    const prof = ctx.data.profile || { name: '', className: '', avatarUrl: '', sections: [] };
    const docsData = ctx.data.docs || { docs: [], notesVal: '' };
    const sections = prof.sections || [];
    const hiddenPersonalRe = /\b(10th|12th)\b|biometric|remark\s*\(left\)|date\s*of\s*tc/i;
    const personal = (sections[0] ? sections[0].items : []).filter(
      (item) => !hiddenPersonalRe.test(item.label || '')
    );
    const parents = sections[1] ? sections[1].items : [];

    return `
      <section class="erp-navy-hero" style="padding-bottom:38px;">
        <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
          ${avatarHtml(prof.avatarUrl, prof.name)}
          <h1 class="erp-navy-metric" style="font-size:22px;margin:0;">${esc(prof.name || 'Student Profile')}</h1>
          ${!ctx.minimalMode && ERP.titleMotif ? ERP.titleMotif() : ''}
          <div class="erp-navy-sub" style="margin:0;">${esc(prof.className || '')}</div>
        </div>
      </section>

      <div class="erp-sheet">
        <div class="erp-tabs">
          <button class="erp-tab ${tab === 'personal' ? 'active' : ''}" data-set-state="profTab:personal">Personal</button>
          <button class="erp-tab ${tab === 'parents' ? 'active' : ''}" data-set-state="profTab:parents">Parents</button>
          <button class="erp-tab ${tab === 'docs' ? 'active' : ''}" data-set-state="profTab:docs" data-route="docs">Documents</button>
          <button class="erp-tab ${tab === 'password' ? 'active' : ''}" data-set-state="profTab:password" data-route="password">Password</button>
        </div>

        ${tab === 'personal' ? `
          <div class="erp-kv-grid">
            ${personal.map((item) => `<div class="erp-kv"><div class="erp-kv-label">${esc(item.label)}</div><div class="erp-kv-val">${esc(item.value || '—')}</div></div>`).join('') || `<div class="erp-card erp-empty">Profile details load live on erp.skit.ac.in.</div>`}
          </div>
        ` : ''}

        ${tab === 'parents' ? `
          <div class="erp-kv-grid">
            ${parents.map((item) => `<div class="erp-kv"><div class="erp-kv-label">${esc(item.label)}</div><div class="erp-kv-val">${esc(item.value || '—')}</div></div>`).join('') || `<div class="erp-card erp-empty">Parent details load live on erp.skit.ac.in.</div>`}
          </div>
        ` : ''}

        ${tab === 'docs' ? `
          <div class="erp-list" style="margin-bottom:12px;">
            ${docsData.docs.map((d) => `
              <div class="erp-list-item">
                <div class="erp-list-icon">${ERP.icon('file', 16)}</div>
                <div class="erp-item-main"><div class="erp-item-title">${esc(d.label)}</div></div>
                <a class="erp-btn erp-btn-primary erp-btn-sm" href="${esc(d.url)}" target="_blank" rel="noopener">View</a>
              </div>
            `).join('') || `<div class="erp-card erp-empty">Admission documents appear here in Live Mode.</div>`}
          </div>
          <div class="erp-card">
            <form data-erp-form="${esc(docsData.notesAction || '/admission/pending_doc_notes')}">
              <div class="erp-form-group"><label class="erp-label">Pending Document Notes</label><textarea class="erp-textarea" name="notes" rows="3">${esc(docsData.notesVal || '')}</textarea></div>
              <button class="erp-btn erp-btn-primary erp-btn-block" type="submit">Submit Notes</button>
            </form>
          </div>
        ` : ''}

        ${tab === 'password' ? `
          <div class="erp-card">
            <form data-erp-form="/signin/cpassword" data-validate-password>
              <div class="erp-form-group"><label class="erp-label">Current Password</label><input class="erp-input" type="password" name="old_password" required></div>
              <div class="erp-form-group"><label class="erp-label">New Password</label><input class="erp-input" type="password" name="new_password" required></div>
              <div class="erp-form-group"><label class="erp-label">Confirm Password</label><input class="erp-input" type="password" name="re_password" required></div>
              <button class="erp-btn erp-btn-primary erp-btn-block" type="submit">Update Password</button>
            </form>
          </div>
        ` : ''}
      </div>
    `;
  };
  Views.docs = (ctx) => Views.profile(ctx, 'docs');
  Views.password = (ctx) => Views.profile(ctx, 'password');

  // 9. EXAMINATIONS & OPEN ELECTIVE & MOOCS
  Views.enrollment = function (ctx) {
    const d = ctx.data.enrollment || {};
    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header"><div><h1 class="erp-h1">RTU Enrollment Form</h1><p class="erp-subtitle">Official enrollment PDF & Exam Cell</p></div></div>
        <div class="erp-card">
          <div class="erp-item-title">Enrollment Form PDF</div>
          <p class="erp-subtitle" style="margin-bottom:12px;">${esc(d.details || 'Exam Cell: examination@skit.ac.in')}</p>
          ${d.pdfUrl ? `<button class="erp-btn erp-btn-primary erp-btn-block" type="button" data-open-receipt="${esc(d.pdfUrl)}" data-receipt-title="Enrollment Form PDF">${ERP.icon('download', 16)} ${esc(d.linkText || 'Preview / Download Form')}</button>` : `<span class="erp-pill">Available in Live Mode</span>`}
        </div>
      </div>
    `;
  };

  Views.marksheets = function (ctx) {
    const d = ctx.data.marksheets || {};
    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header"><div><h1 class="erp-h1">RTU Marksheets</h1><p class="erp-subtitle">Provisional end-semester results</p></div></div>
        <div class="erp-card">
          <div class="erp-item-title">${esc(d.linkText || 'Provisional Semester Marksheet')}</div>
          <p class="erp-subtitle" style="margin-bottom:12px;">${esc(d.details || 'Exam Cell: examination@skit.ac.in')}</p>
          ${d.pdfUrl ? `<button class="erp-btn erp-btn-primary erp-btn-block" type="button" data-open-receipt="${esc(d.pdfUrl)}" data-receipt-title="Marksheet PDF">${ERP.icon('download', 16)} Open Marksheet PDF</button>` : `<span class="erp-pill">Available in Live Mode</span>`}
        </div>
      </div>
    `;
  };

  Views['open-elective'] = function (ctx) {
    const oe = ctx.data['open-elective'] || { summary: '', selection: '', status: '', syllabusUrl: '', courses: [] };
    const seatBars = oe.courses.map((c) => {
      const m = c.rawText.match(/(\d+)\s*left/i);
      const left = m ? parseInt(m[1], 10) : (c.checked ? 100 : 0);
      return {
        label: c.title,
        pct: c.checked ? 100 : Math.min(100, left),
        display: c.checked ? 'Your seat' : (m ? `${left} left` : 'Full'),
        color: c.checked ? '#0066ff' : (left ? '#10b981' : '#94a3b8')
      };
    });

    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header">
          <div><h1 class="erp-h1">Open Elective</h1><p class="erp-subtitle">${esc(oe.summary)}</p></div>
          ${oe.syllabusUrl ? `<a class="erp-btn erp-btn-sm" href="${esc(oe.syllabusUrl)}" target="_blank" rel="noopener">Syllabus</a>` : ''}
        </div>
        ${oe.status ? `<div class="erp-callout info">${esc(oe.status)}</div>` : ''}
        <div class="erp-card">
          <div class="erp-card-header"><h3 class="erp-card-title">Seat Availability</h3></div>
          ${seatBars.length ? ERP.Charts.horizontalBars(seatBars) : `<div class="erp-empty">No courses listed.</div>`}
        </div>
      </div>
    `;
  };

  Views.moocs = function (ctx) {
    const tab = ctx.ui.moocTab || 'list';
    const opts = ctx.data.moocsOpts || { agencies: [], semesters: [], months: [], categories: [] };
    const table = (ctx.data.moocs && ctx.data.moocs.rows) ? ctx.data.moocs : { headers: [], rows: [] };
    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header">
          <div><h1 class="erp-h1">MOOCs Certificates</h1><p class="erp-subtitle">NPTEL / SWAYAM / mooKIT credits</p></div>
          <button class="erp-btn erp-btn-primary erp-btn-sm" data-set-state="moocTab:upload">+ Upload</button>
        </div>
        <div class="erp-tabs">
          <button class="erp-tab ${tab === 'list' ? 'active' : ''}" data-set-state="moocTab:list">Certificates</button>
          <button class="erp-tab ${tab === 'upload' ? 'active' : ''}" data-set-state="moocTab:upload">Upload Form</button>
        </div>
        ${tab === 'list' ? `
          <div class="erp-card">
            ${table.rows.length ? `<div class="erp-table-wrap"><table class="erp-table">
              <thead><tr>${table.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
              <tbody>${table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c.text)}</td>`).join('')}</tr>`).join('')}</tbody>
            </table></div>` : `<div class="erp-empty">No MOOCs certificates submitted yet.</div>`}
          </div>
        ` : `
          <div class="erp-card">
            <form data-erp-form="/moocs/add" enctype="multipart/form-data">
              <div class="erp-form-group"><label class="erp-label">Initiative Agency</label><select class="erp-select" name="initiative_agency" required><option value="">Select</option>${(opts.agencies || []).map((o) => `<option value="${esc(o.value || o)}">${esc(o.label || o)}</option>`).join('')}</select></div>
              <div class="erp-grid erp-grid-2">
                <div class="erp-form-group"><label class="erp-label">Semester</label><select class="erp-select" name="semester" required><option value="">Select</option>${(opts.semesters || []).map((o) => `<option value="${esc(o.value || o)}">${esc(o.label || o)}</option>`).join('')}</select></div>
                <div class="erp-form-group"><label class="erp-label">Month</label><select class="erp-select" name="month" required><option value="">Select</option>${(opts.months || []).map((o) => `<option value="${esc(o.value || o)}">${esc(o.label || o)}</option>`).join('')}</select></div>
                <div class="erp-form-group"><label class="erp-label">Category</label><select class="erp-select" name="category" required><option value="">Select</option>${(opts.categories || []).map((o) => `<option value="${esc(o.value || o)}">${esc(o.label || o)}</option>`).join('')}</select></div>
                <div class="erp-form-group"><label class="erp-label">Year</label><input class="erp-input" type="number" name="year" placeholder="2026" required></div>
              </div>
              <div class="erp-form-group"><label class="erp-label">Issue Date</label><input class="erp-input" type="text" name="issue_date" placeholder="DD-MM-YYYY" required></div>
              <div class="erp-form-group"><label class="erp-label">Course Title</label><input class="erp-input" type="text" name="title" required></div>
              <div class="erp-form-group"><label class="erp-label">Max Credit Earned</label><input class="erp-input" type="number" name="credit_earned" required></div>
              <div class="erp-form-group"><label class="erp-label">Certificate (JPG/PNG &lt; 2MB)</label><input class="erp-input" type="file" name="attachment" accept=".jpg,.jpeg,.png" required></div>
              <button class="erp-btn erp-btn-primary erp-btn-block" type="submit">Submit Certificate</button>
            </form>
          </div>
        `}
      </div>
    `;
  };

  // 10. CAMPUS SERVICES: LAUNDRY, WIFI, EVENT QR (Reference Screen 3!), EVENT ACCESS, CONVEYANCE, PARKING
  function parseCouponStartMs(c) {
    const m = String((c && c.validity) || '').match(/^(\d{1,2})-([A-Za-z]{3})-(\d{4})/);
    if (!m) return 0;
    const t = Date.parse(`${m[1]} ${m[2]} ${m[3]}`);
    return isNaN(t) ? 0 : t;
  }

  function getPreviousTwoCoupons(coupons, active) {
    const nonActive = coupons.filter((c) => c !== active);
    if (!nonActive.length) return new Set();
    const activeIdx = active ? coupons.indexOf(active) : -1;
    let prevList = [];
    if (activeIdx === 0) {
      prevList = nonActive.slice(0, 2);
    } else if (activeIdx > 0 && activeIdx === coupons.length - 1) {
      prevList = coupons.slice(Math.max(0, activeIdx - 2), activeIdx).reverse();
    } else if (activeIdx > 0) {
      const firstDate = parseCouponStartMs(nonActive[0]);
      const lastDate = parseCouponStartMs(nonActive[nonActive.length - 1]);
      if (lastDate > firstDate) {
        prevList = coupons.slice(Math.max(0, activeIdx - 2), activeIdx).reverse();
      } else {
        prevList = nonActive.slice(0, 2);
      }
    } else {
      const firstDate = parseCouponStartMs(nonActive[0]);
      const lastDate = parseCouponStartMs(nonActive[nonActive.length - 1]);
      prevList = lastDate > firstDate ? nonActive.slice(-2).reverse() : nonActive.slice(0, 2);
    }
    return new Set(prevList);
  }

  Views.laundry = function (ctx) {
    const coupons = ctx.data.laundry || [];
    const active = coupons.find((c) => c.status === 'active');
    const prevTwoSet = getPreviousTwoCoupons(coupons, active);
    const filter = ctx.ui.laundryFilter || 'all';
    const history = coupons.filter((c) => c !== active && (filter === 'all' || c.status === filter));

    return `
      <section class="erp-navy-hero" style="padding-bottom:38px;">
        <div class="erp-navy-eyebrow">${ctx.isLive ? 'Active Laundry Coupon' : 'Laundry Coupon (Preview Mode)'}</div>
        <h1 class="erp-navy-metric" style="letter-spacing:0.12em;">${esc((active && active.code) || '------')}</h1>
        ${!ctx.minimalMode && ERP.titleMotif ? ERP.titleMotif() : ''}
        <div class="erp-navy-sub" style="margin-bottom:10px;">${esc((active && (active.validity || active.rawText)) || 'No active coupon')}</div>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
          ${active && active.code ? `<button class="erp-btn erp-btn-sm erp-btn-primary" data-copy="${esc(active.code)}">${ERP.icon('copy', 14)} Copy Code</button>` : ''}
          ${ctx.isLive
            ? `<button class="erp-btn erp-btn-sm" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.25);" data-refresh-route="laundry">${ERP.icon('refresh', 14)} Refresh</button>`
            : `<button class="erp-btn erp-btn-sm" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.25);" data-route="install">Connect Live ERP</button>`}
        </div>
      </section>

      <div class="erp-sheet">
        <div class="erp-tabs">
          ${['all', 'used', 'expired'].map((f) => `
            <button class="erp-tab ${filter === f ? 'active' : ''}" data-set-state="laundryFilter:${f}">${f === 'all' ? 'All' : f === 'used' ? 'Used' : 'Expired'}</button>
          `).join('')}
        </div>

        <div class="erp-list">
          ${history.map((c) => {
            const showPrevCode = filter === 'all' && prevTwoSet.has(c);
            return `
              <div class="erp-list-item ${showPrevCode ? 'is-featured' : ''}">
                <div class="erp-list-icon">${ERP.icon('shirt', 16)}</div>
                <div class="erp-item-main">
                  <div class="erp-item-title">${esc(c.validity || 'Coupon')}</div>
                  <div class="erp-item-meta">${esc(c.rawText)}</div>
                  ${showPrevCode ? `
                    <div style="margin-top:6px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      <span style="font-size:11px;font-weight:700;color:var(--text-subtle);">Token Code:</span>
                      ${c.code
                        ? `<button class="erp-token-code" type="button" data-copy="${esc(c.code)}" title="Copy token code">${ERP.icon('copy', 12)} ${esc(c.code)}</button>`
                        : `<span class="erp-pill">Unavailable</span>`}
                    </div>
                  ` : ''}
                </div>
                <span class="erp-pill ${c.status === 'used' ? 'primary' : 'danger'}">${c.status === 'used' ? 'Used' : 'Expired'}</span>
              </div>
            `;
          }).join('') || `<div class="erp-card erp-empty">No coupon records.</div>`}
        </div>
      </div>
    `;
  };

  Views.renderWifiRules = function (ctx) {
    const val = ctx.ui.wifiDraft || '';
    const rules = [
      ['Minimum 10 characters', val.length >= 10],
      ['At least 1 lowercase (a-z)', /[a-z]/.test(val)],
      ['At least 1 uppercase (A-Z)', /[A-Z]/.test(val)],
      ['At least 1 number (0-9)', /[0-9]/.test(val)],
      ['At least 1 symbol (@$!%*?&)', /[@$!%*?&]/.test(val)]
    ];
    return rules.map(([label, ok]) => `
      <div class="erp-list-item" style="padding:9px 12px;">
        <span style="font-size:12.5px;font-weight:700;color:${ok ? 'var(--success)' : 'var(--text-muted)'}">${ok ? '✓' : '○'} ${esc(label)}</span>
      </div>
    `).join('');
  };

  Views.wifi = function (ctx) {
    const prof = ctx.data.profile || { sections: [] };
    const uname = (ctx.data.wifiUser || ((prof.sections && prof.sections[0] && prof.sections[0].items.find((i) => /username/i.test(i.label))) || {}).value || 'student').toLowerCase();
    const val = ctx.ui.wifiDraft || '';
    const showDraft = !!ctx.ui.wifiShowDraft;
    const saved = ctx.savedWifi && ctx.savedWifi.password ? ctx.savedWifi : null;
    const unlocked = !!ctx.ui.wifiUnlocked && !!saved;
    const shareWithId = ctx.ui.wifiShareWithId !== false;
    const savedUname = (saved && saved.username) ? saved.username : uname;
    const pwQr = unlocked && ERP.Charts && typeof ERP.Charts.qrSvg === 'function'
      ? ERP.Charts.qrSvg(saved.password, 132)
      : '';
    const idPwPayload = unlocked ? `Username: ${savedUname}\nPassword: ${saved.password}` : '';
    const idPwQr = unlocked && ERP.Charts && typeof ERP.Charts.qrSvg === 'function'
      ? ERP.Charts.qrSvg(idPwPayload, 132)
      : '';
    const updatedLabel = saved && saved.updatedAt
      ? (() => { try { return new Date(saved.updatedAt).toLocaleDateString(); } catch (_) { return ''; } })()
      : '';

    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header">
          <div><h1 class="erp-h1">Campus Wi-Fi</h1><p class="erp-subtitle">Sophos password reset &amp; saved vault</p></div>
          <a class="erp-btn erp-btn-primary erp-btn-sm" href="http://192.168.1.1:8090/" target="_blank" rel="noopener">LAN Login</a>
        </div>
        <div class="erp-card">
          <form data-erp-form="/wifi">
            <div class="erp-form-group"><label class="erp-label">Wi-Fi Username</label><input class="erp-input" type="text" name="username" value="${esc(uname)}" readonly></div>
            <div class="erp-form-group">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
                <label class="erp-label" style="margin:0;">New Password</label>
                <div style="display:flex;align-items:center;gap:6px;">
                  <button class="erp-btn erp-btn-ghost erp-btn-sm" type="button" data-suggest-wifi-pw>Suggest Password</button>
                  <button class="erp-btn erp-btn-ghost erp-btn-sm" type="button" data-toggle-state="wifiShowDraft">${showDraft ? 'Hide' : 'Show'}</button>
                </div>
              </div>
              <input class="erp-input" type="${showDraft ? 'text' : 'password'}" name="password" value="${esc(val)}" data-bind-input="wifiDraft" data-zone-target="wifi-rules" required placeholder="Enter or suggest Sophos password">
            </div>
            <button class="erp-btn erp-btn-primary erp-btn-block" type="submit">Reset Password</button>
          </form>
        </div>

        <div class="erp-card" data-wifi-vault>
          <div class="erp-card-header">
            <div>
              <h3 class="erp-card-title">Saved Wi-Fi Password</h3>
              <p class="erp-card-subtitle">${saved ? `Protected by device security lock${updatedLabel ? ` · Updated ${esc(updatedLabel)}` : ''}` : 'Update your password above to save it securely here'}</p>
            </div>
            ${unlocked ? `<button class="erp-btn erp-btn-ghost erp-btn-sm" type="button" data-lock-wifi-vault>Lock</button>` : ''}
          </div>
          ${!saved ? `
            <p style="margin:0;font-size:12.5px;color:var(--text-muted);">No updated Wi-Fi password saved yet. After resetting your password, it will be stored here behind fingerprint/device lock with QR sharing.</p>
          ` : (!unlocked ? `
            <button class="erp-btn erp-btn-primary erp-btn-block" type="button" data-unlock-wifi-vault>View Current Password</button>
          ` : `
            <div class="erp-wifi-pw-box">
              <div class="erp-wifi-pw-row">
                <div>
                  <div style="font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.4px;">Wi-Fi ID</div>
                  <div style="font-size:13.5px;font-weight:800;">${esc(savedUname)}</div>
                </div>
                <button class="erp-btn erp-btn-ghost erp-btn-sm" type="button" data-copy="${esc(savedUname)}">Copy ID</button>
              </div>
              <div class="erp-wifi-pw-row">
                <div style="min-width:0;flex:1;">
                  <div style="font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.4px;">Current Password</div>
                  <div class="erp-wifi-pw-val" data-wifi-revealed-pw>${esc(saved.password)}</div>
                </div>
                <button class="erp-btn erp-btn-ghost erp-btn-sm" type="button" data-copy="${esc(saved.password)}">Copy</button>
              </div>
            </div>
            <div class="erp-wifi-qr-grid">
              <div class="erp-wifi-qr-card" data-wifi-qr="password">
                <div class="erp-qr-box erp-wifi-qr-box">${pwQr}</div>
                <div class="erp-wifi-qr-caption">Password QR</div>
              </div>
              <div class="erp-wifi-qr-card" data-wifi-qr="credentials">
                <div class="erp-qr-box erp-wifi-qr-box">${idPwQr}</div>
                <div class="erp-wifi-qr-caption">Username + Password QR</div>
              </div>
            </div>
            <div class="erp-wifi-share-row">
              <div>
                <div style="font-size:13px;font-weight:700;">Share ID &amp; Password</div>
                <div style="font-size:11.5px;color:var(--text-muted);">${shareWithId ? 'Includes Username (ID) and Password' : 'Password only (Username excluded)'}</div>
              </div>
              <button type="button" class="erp-toggle ${shareWithId ? 'on' : ''}" data-toggle-state="wifiShareWithId" aria-pressed="${shareWithId ? 'true' : 'false'}" aria-label="Toggle include Username ID when sharing"></button>
            </div>
            <div style="display:flex;gap:8px;margin-top:10px;">
              <button class="erp-btn erp-btn-primary" style="flex:1;" type="button" data-share-wifi-creds>Share ${shareWithId ? 'ID &amp; Password' : 'Password'}</button>
              <button class="erp-btn erp-btn-ghost" type="button" data-copy-wifi-creds>Copy</button>
            </div>
          `)}
        </div>

        <div class="erp-card">
          <div class="erp-card-header"><h3 class="erp-card-title">Password Checklist</h3></div>
          <div class="erp-list" data-zone="wifi-rules">${Views.renderWifiRules(ctx)}</div>
        </div>
      </div>
    `;
  };

  // Modeled directly after Screen 3 in the reference screenshot!
  Views['event-qr'] = function (ctx) {
    const q = ctx.data['event-qr'] || {};
    return `
      <div class="erp-qr-screen" style="margin:6px 14px 20px;">
        <h2 style="margin:0 0 6px;font-size:20px;font-weight:800;">Gate Pass QR Code</h2>
        <p style="margin:0;font-size:12.5px;color:rgba(255,255,255,0.7);">Show this QR at campus gate if physical ID card is unavailable</p>

        <div class="erp-qr-viewfinder">
          <span class="erp-qr-corner tl"></span>
          <span class="erp-qr-corner tr"></span>
          <span class="erp-qr-corner bl"></span>
          <span class="erp-qr-corner br"></span>
          <div class="erp-qr-inner erp-media-wrap is-inline">
            ${q.qrSrc
              ? `<img src="${esc(q.qrSrc)}" alt="Gate QR"><button class="erp-enlarge-fab" type="button" data-open-media="${esc(q.qrSrc)}" data-media-title="Gate Pass QR Code" aria-label="Enlarge QR">${ERP.icon('maximize', 13)} Enlarge</button>`
              : `<div style="width:190px;height:190px;display:grid;place-items:center;color:#475569;font-size:12.5px;padding:12px;">Live student QR renders here after signing in at erp.skit.ac.in</div>`}
          </div>
        </div>

        <div style="display:flex;flex-direction:column;align-items:center;gap:6px;margin-top:6px;">
          <span style="width:28px;height:28px;border-radius:50%;border:1.5px solid rgba(255,255,255,0.45);display:grid;place-items:center;">✓</span>
          <span style="font-size:12.5px;color:rgba(255,255,255,0.85);font-weight:600;">${esc(q.infoText || 'Digital Gate Pass Ready')}</span>
        </div>
      </div>
    `;
  };

  Views['event-access'] = function (ctx) {
    const tbl = ctx.data['event-access'] || { headers: ['Sr', 'Event', 'Status', 'Actions'], rows: [] };
    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header">
          <div><h1 class="erp-h1">Event Access</h1><p class="erp-subtitle">Event passes & permissions</p></div>
          <button class="erp-btn erp-btn-primary erp-btn-sm" data-route="event-qr">My QR</button>
        </div>
        <div class="erp-card">
          ${tbl.rows.length ? `<div class="erp-table-wrap"><table class="erp-table">
            <thead><tr>${tbl.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
            <tbody>${tbl.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c.text)}</td>`).join('')}</tr>`).join('')}</tbody>
          </table></div>` : `<div class="erp-empty">No active event passes found.</div>`}
        </div>
      </div>
    `;
  };

  Views.conveyance = function (ctx) {
    const routes = ctx.data.conveyanceRoutes || [];
    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header"><div><h1 class="erp-h1">Conveyance / Bus</h1><p class="erp-subtitle">Choose route & pickup point</p></div></div>
        <div class="erp-card">
          <form data-erp-form="/fee/conveyance_apply">
            <div class="erp-form-group"><label class="erp-label">Select Route</label><select class="erp-select" name="route" required><option value="">Choose route...</option>${routes.map((r) => `<option value="${esc(r.value || r)}">${esc(r.label || r)}</option>`).join('')}</select></div>
            <div class="erp-form-group"><label class="erp-label">Pickup Point</label><input class="erp-input" type="text" name="pickuppoint" maxlength="50" required placeholder="Nearest landmark"></div>
            <button class="erp-btn erp-btn-primary erp-btn-block" type="submit">Submit Application</button>
          </form>
        </div>
      </div>
    `;
  };

  Views.parking = function (ctx) {
    const tbl = ctx.data.parking || { headers: ['Vehicle', 'Type', 'Model', 'Owner', 'Status'], rows: [] };
    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header">
          <div><h1 class="erp-h1">Parking Pass</h1><p class="erp-subtitle">One 2-Wheeler pass per student</p></div>
          <a class="erp-btn erp-btn-sm" href="https://erp.skit.ac.in/uploads/parkingpass_notice20210201.pdf" target="_blank">Notice</a>
        </div>
        <div class="erp-card">
          <form data-erp-form="/parkingpass">
            <div class="erp-form-group"><label class="erp-label">Vehicle Number</label><input class="erp-input" type="text" name="vehiclenumber" required placeholder="RJ14XX0000"></div>
            <div class="erp-form-group"><label class="erp-label">Type</label><select class="erp-select" name="vehicletype"><option value="2-Wheeler">2-Wheeler</option></select></div>
            <div class="erp-form-group"><label class="erp-label">Model</label><input class="erp-input" type="text" name="vehiclemodel" required></div>
            <div class="erp-form-group"><label class="erp-label">Owner Name</label><input class="erp-input" type="text" name="vehicleowner" required></div>
            <div class="erp-form-group"><label class="erp-label">Phone</label><input class="erp-input" type="tel" name="phone" required></div>
            <button class="erp-btn erp-btn-primary erp-btn-block" type="submit">Request Pass</button>
          </form>
        </div>
        <div class="erp-card">
          ${tbl.rows.length ? `<div class="erp-table-wrap"><table class="erp-table">
            <thead><tr>${tbl.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
            <tbody>${tbl.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c.text)}</td>`).join('')}</tr>`).join('')}</tbody>
          </table></div>` : `<div class="erp-empty">No passes requested yet.</div>`}
        </div>
      </div>
    `;
  };

  // 11. FEEDBACK, GRIEVANCES, OD, ANTI-RAGGING, ABC ID
  Views.feedback = function (ctx) {
    const recips = ctx.data.feedbackRecipients || [
      { value: 'Canteen', label: 'Miscellaneous - Canteen' },
      { value: 'Hostel', label: 'Miscellaneous - Hostel' },
      { value: 'Library', label: 'Miscellaneous - Library' },
      { value: 'Mess', label: 'Miscellaneous - Mess' },
      { value: 'Infrastructure', label: 'Miscellaneous - Infrastructure' },
      { value: 'ERP', label: 'Miscellaneous - ERP' }
    ];
    const q = (ctx.ui.fbSearch || '').toLowerCase();
    const filtered = recips.filter((r) => !q || r.label.toLowerCase().includes(q));
    const rating = ctx.ui.fbRating || '';

    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header">
          <div><h1 class="erp-h1">Feedback</h1><p class="erp-subtitle">Anonymous faculty & facility rating</p></div>
          <button class="erp-btn erp-btn-sm" data-route="feedback-sem">Sem End</button>
        </div>
        <div class="erp-card">
          <form data-erp-form="/feedback/index">
            <div class="erp-form-group"><label class="erp-label">Search Recipient</label><input class="erp-input" type="search" placeholder="Filter faculty or facility..." value="${esc(ctx.ui.fbSearch || '')}" data-bind-input="fbSearch"></div>
            <div class="erp-form-group"><label class="erp-label">Recipient (${filtered.length})</label><select class="erp-select" name="teacher" required><option value="">Select...</option>${filtered.slice(0, 120).map((r) => `<option value="${esc(r.value)}">${esc(r.label)}</option>`).join('')}</select></div>
            <div class="erp-form-group">
              <label class="erp-label">Rating (0–5)</label>
              <input type="hidden" name="rating" value="${esc(rating)}">
              <div class="erp-rating-row">
                ${[['0', '0'], ['1', '1'], ['2', '2'], ['3', '3'], ['4', '4'], ['5', '5']].map(([v, lbl]) => `
                  <button type="button" class="erp-rate-btn ${rating === v ? 'active' : ''}" data-set-state="fbRating:${v}">${lbl}</button>
                `).join('')}
              </div>
            </div>
            <div class="erp-form-group"><label class="erp-label">Comments (Optional)</label><textarea class="erp-textarea" name="message" rows="3"></textarea></div>
            <button class="erp-btn erp-btn-primary erp-btn-block" type="submit" name="submit" value="send">Send Feedback</button>
          </form>
        </div>
      </div>
    `;
  };

  Views['feedback-sem'] = function (ctx) {
    const semTab = ctx.ui.semFbTab || 'theory';
    const d = ctx.data.feedbackSem || { theory: [], lab: [], theoryCriteria: [], labCriteria: [] };
    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header">
          <div><h1 class="erp-h1">Semester Feedback</h1><p class="erp-subtitle">Phone-friendly rating cards</p></div>
        </div>
        <div class="erp-tabs">
          ${[['theory', 'Theory'], ['lab', 'Labs'], ['curriculum', 'Curriculum'], ['institute', 'Institute']].map(([id, lbl]) => `
            <button class="erp-tab ${semTab === id ? 'active' : ''}" data-set-state="semFbTab:${id}">${lbl}</button>
          `).join('')}
        </div>
        ${(semTab === 'lab' ? d.lab : d.theory).map((c) => `
          <div class="erp-card">
            <div class="erp-card-header"><div><div class="erp-item-title">${esc(c.course)}</div><div class="erp-subtitle">${esc(c.faculty)}</div></div><span class="erp-pill primary">Avg 4/5</span></div>
            <div class="erp-list">
              ${(semTab === 'lab' ? d.labCriteria : d.theoryCriteria).map((crit, idx) => `
                <div class="erp-list-item"><span style="font-size:12.5px;flex:1;">${idx + 1}. ${esc(crit)}</span><span class="erp-pill success">${c.ratings[idx] || 4}/5</span></div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  };

  Views.grievance = function (ctx) {
    const tab = ctx.ui.grievTab || 'list';
    const cats = ctx.data.grievanceCategories || [];
    const tbl = ctx.data.grievance || { headers: ['#', 'Category', 'Grievance', 'Reply', 'Status'], rows: [] };
    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header">
          <div><h1 class="erp-h1">Grievances</h1><p class="erp-subtitle">Submit & track complaints</p></div>
          <button class="erp-btn erp-btn-primary erp-btn-sm" data-set-state="grievTab:add">+ New</button>
        </div>
        <div class="erp-tabs">
          <button class="erp-tab ${tab === 'list' ? 'active' : ''}" data-set-state="grievTab:list">History</button>
          <button class="erp-tab ${tab === 'add' ? 'active' : ''}" data-set-state="grievTab:add">Submit</button>
        </div>
        ${tab === 'list' ? `<div class="erp-card">${tbl.rows.length ? `<div class="erp-table-wrap"><table class="erp-table"><thead><tr>${tbl.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${tbl.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c.text)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : `<div class="erp-empty">No grievances filed.</div>`}</div>`
          : `<div class="erp-card"><form data-erp-form="/grievance/add">
              <div class="erp-form-group"><label class="erp-label">Grievance Category *</label><select class="erp-select" name="category" required><option value="">Select category</option>${cats.map((c) => `<option value="${esc(c.value || c)}">${esc(c.label || c)}</option>`).join('')}</select></div>
              <div class="erp-form-group"><label class="erp-label">Details *</label><textarea class="erp-textarea" name="content" rows="4" required></textarea></div>
              <button class="erp-btn erp-btn-primary erp-btn-block" type="submit">Submit Grievance</button>
            </form></div>`}
      </div>
    `;
  };

  Views.od = function (ctx) {
    const tbl = ctx.data.od || { headers: ['Sr', 'Event', 'From', 'To', 'Status'], rows: [] };
    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header"><div><h1 class="erp-h1">OD Leave</h1><p class="erp-subtitle">On-Duty leave status</p></div><a class="erp-btn erp-btn-primary erp-btn-sm" href="https://erp.skit.ac.in/od/apply" target="_blank">Apply</a></div>
        <div class="erp-card">${tbl.rows.length ? `<div class="erp-table-wrap"><table class="erp-table"><thead><tr>${tbl.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${tbl.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c.text)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : `<div class="erp-empty">No OD applications submitted yet.</div>`}</div>
      </div>
    `;
  };

  Views.antiragging = function (ctx) {
    const ar = ctx.data.antiragging || {};
    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header"><div><h1 class="erp-h1">Anti-Ragging</h1><p class="erp-subtitle">UGC Undertaking Reference</p></div></div>
        <div class="erp-card">
          <p style="margin-top:0;font-weight:700;">${esc(ar.alertText || 'Submit or verify your UGC Anti-Ragging Reference Number.')}</p>
          <form data-erp-form="/student/antiragging_upload">
            <div class="erp-form-group"><label class="erp-label">Reference Number</label><input class="erp-input" type="text" name="nad_id" value="${esc(ar.nadId || '')}"></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="erp-btn erp-btn-primary" type="submit">Save</button>
              ${ar.pdfUrl ? `<a class="erp-btn" href="${esc(ar.pdfUrl)}" target="_blank">View PDF</a>` : ''}
            </div>
          </form>
        </div>
      </div>
    `;
  };

  Views['abc-id'] = function (ctx) {
    const abc = ctx.data['abc-id'] || {};
    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header"><div><h1 class="erp-h1">Submit ABC ID</h1><p class="erp-subtitle">Academic Bank of Credits</p></div></div>
        <div class="erp-card">
          <p class="erp-subtitle" style="margin-top:0;margin-bottom:12px;">${esc(abc.bodyText || 'Enter your 12-digit ABC ID issued via DigiLocker.')}</p>
          <form data-erp-form="/student/add_abc_id">
            <div class="erp-form-group"><label class="erp-label">ABC ID *</label><input class="erp-input" type="number" name="nad_id" required placeholder="12-digit ABC ID"></div>
            <button class="erp-btn erp-btn-primary erp-btn-block" type="submit">Submit ABC ID</button>
          </form>
        </div>
      </div>
    `;
  };

  // 12. RESOURCES & DIRECTORY
  Views.gyandaan = function (ctx) {
    const g = ctx.data.gyandaan || { subjects: [], topics: [], videoUrl: '' };
    const q = (ctx.ui.gyanQ || '').toLowerCase();
    const subjects = (g.subjects || []).filter((s) => !q || s.label.toLowerCase().includes(q));
    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header"><div><h1 class="erp-h1">Gyandaan e-Lectures</h1><p class="erp-subtitle">Video lectures & library links</p></div></div>
        <div class="erp-list" style="margin-bottom:12px;">
          ${ERP.EXTERNAL_LINKS.slice(0, 2).map((l) => `
            <a class="erp-list-item clickable" style="text-decoration:none;color:inherit;" href="${esc(l.url)}" target="_blank" rel="noopener">
              <div class="erp-list-icon">${ERP.icon(l.icon, 16)}</div>
              <div class="erp-item-main"><div class="erp-item-title">${esc(l.title)}</div><div class="erp-item-meta">${esc(l.note)}</div></div>
              ${ERP.icon('external', 15)}
            </a>
          `).join('')}
        </div>
        <div class="erp-card">
          <div class="erp-form-group"><label class="erp-label">Filter Subject</label><input class="erp-input" type="search" placeholder="Search subject..." value="${esc(ctx.ui.gyanQ || '')}" data-bind-input="gyanQ"></div>
          <div class="erp-form-group"><label class="erp-label">Subject</label><select class="erp-select" data-gyan-subject><option value="">Select a Subject</option>${subjects.map((s) => `<option value="${esc(s.value)}" ${s.selected ? 'selected' : ''}>${esc(s.label)}</option>`).join('')}</select></div>
          <div class="erp-form-group"><label class="erp-label">Topic</label><select class="erp-select" data-gyan-topic><option value="">Select a Topic</option>${(g.topics || []).map((t) => `<option value="${esc(t.value)}" ${t.selected ? 'selected' : ''}>${esc(t.label)}</option>`).join('')}</select></div>
          ${g.videoUrl ? `<div class="erp-video-box"><iframe src="${esc(g.videoUrl)}" allowfullscreen></iframe></div>` : `<div class="erp-empty">Pick a Subject & Topic to watch at 16:9.</div>`}
        </div>
      </div>
    `;
  };

  Views.tpcell = function (ctx) {
    const tbl = ctx.data.tpcell || { headers: ['ID', 'Company', 'Address', 'Status', 'Action'], rows: [] };
    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header"><div><h1 class="erp-h1">TP Cell Letters</h1><p class="erp-subtitle">Summer training & internship letters</p></div></div>
        <div class="erp-card">${tbl.rows.length ? `<div class="erp-table-wrap"><table class="erp-table"><thead><tr>${tbl.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${tbl.rows.map((r) => `<tr>${r.map((c) => c.href ? `<td><a class="erp-btn erp-btn-primary erp-btn-sm" href="${esc(c.href)}" target="_blank">${esc(c.text || 'PDF')}</a></td>` : `<td>${esc(c.text)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : `<div class="erp-empty">No letters requested yet.</div>`}</div>
      </div>
    `;
  };

  function normPersonName(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/\b(dr|mr|mrs|ms|miss|prof|professor|shri|smt|er|engr)\.?\b/g, ' ')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function findStrictDirectoryMatch(facName, collegePool) {
    const nf = normPersonName(facName);
    if (!nf) return null;
    const exact = collegePool.filter((p) => normPersonName(p.name) === nf);
    if (exact.length === 1) return exact[0];
    if (exact.length > 1) return exact[0];

    const fToks = nf.split(' ');
    if (fToks.length < 2) return null;
    const hasOrderedFullTokens = (shorter, longer) => {
      let li = 0;
      for (const tok of shorter) {
        if (tok.length < 2) return false;
        while (li < longer.length && longer[li] !== tok) li++;
        if (li >= longer.length) return false;
        li++;
      }
      return true;
    };
    const tokenHits = collegePool.filter((p) => {
      const pToks = normPersonName(p.name).split(' ');
      if (pToks.length < 2) return false;
      return fToks.length <= pToks.length
        ? hasOrderedFullTokens(fToks, pToks)
        : hasOrderedFullTokens(pToks, fToks);
    });
    return tokenHits.length === 1 ? tokenHits[0] : null;
  }

  function getDirPool(dir) {
    if (!dir) return [];
    const active = Array.isArray(dir.active) ? dir.active : [];
    const inactive = Array.isArray(dir.inactive) ? dir.inactive : [];
    return active.length ? active : inactive;
  }

  function mergeCollegeDirectory(ctx) {
    const merged = [];
    const seen = new Set();
    const pushAll = (arr) => {
      for (const p of arr) {
        if (!p || !p.name) continue;
        const nKey = `n:${normPersonName(p.name)}`;
        const idKey = p.id ? `id:${String(p.id).toLowerCase()}|${nKey}` : nKey;
        if (seen.has(nKey) || seen.has(idKey)) continue;
        seen.add(nKey);
        seen.add(idKey);
        merged.push(p);
      }
    };
    pushAll(getDirPool(ctx.data && ctx.data.teacher));
    pushAll(getDirPool(ctx.data && ctx.data.staff));
    return merged;
  }

  function extractRoutineFacultyMap(routine) {
    const map = new Map();
    for (const day of (routine || [])) {
      const dayShort = String(day.day || '').trim().slice(0, 3);
      for (const sl of (day.slots || [])) {
        const rawFac = String(sl.faculty || '').trim();
        if (!rawFac) continue;
        const parts = rawFac.split(/[,/&;]|\band\b/i).map((x) => x.trim()).filter(Boolean);
        for (const fac of parts) {
          const k = normPersonName(fac);
          if (!k) continue;
          if (!map.has(k)) map.set(k, { raw: fac, subjects: [], slots: [] });
          const rec = map.get(k);
          const sub = String(sl.subject || '').trim();
          if (sub && !rec.subjects.includes(sub)) rec.subjects.push(sub);
          const slotLabel = [dayShort, sl.time, sl.room ? `(${sl.room})` : ''].filter(Boolean).join(' ');
          if (slotLabel && !rec.slots.includes(slotLabel)) rec.slots.push(slotLabel);
        }
      }
    }
    return map;
  }

  function getDirectoryEntries(ctx, isStaff) {
    const collegePool = mergeCollegeDirectory(ctx);
    if (isStaff) return collegePool;

    const facMap = extractRoutineFacultyMap(ctx.data && ctx.data.routine);
    if (!facMap.size) return [];

    const out = [];
    for (const info of facMap.values()) {
      const dirMatch = findStrictDirectoryMatch(info.raw, collegePool);
      const subLine = info.subjects.join(', ');
      const schedLine = info.slots.slice(0, 6).join(' · ');
      const baseDetails = dirMatch && Array.isArray(dirMatch.details)
        ? dirMatch.details.filter((d) => !/^name$/i.test(d.label) && !/^classes & labs$/i.test(d.label))
        : [];
      const details = [];
      if (subLine) details.push({ label: 'Classes & Labs', value: subLine, href: '' });
      if (schedLine) details.push({ label: 'Timetable Slots', value: schedLine, href: '' });
      for (const d of baseDetails) details.push(d);

      out.push({
        id: (dirMatch && dirMatch.id) || '',
        name: (dirMatch && dirMatch.name) || info.raw,
        department: (dirMatch && dirMatch.department) || '',
        role: (dirMatch && dirMatch.role) || 'Timetable Faculty',
        email: (dirMatch && dirMatch.email) || '',
        phone: (dirMatch && dirMatch.phone) || '',
        avatarUrl: (dirMatch && (dirMatch.avatarUrl || dirMatch.fullImageUrl)) || '',
        fullImageUrl: (dirMatch && (dirMatch.fullImageUrl || dirMatch.avatarUrl)) || '',
        profileHref: (dirMatch && dirMatch.profileHref) || '',
        assignedSubjects: subLine,
        details
      });
    }
    return out;
  }

  Views.getDirectoryEntries = getDirectoryEntries;

  Views.renderDirectoryList = function (ctx, isStaff) {
    const dirType = isStaff ? 'staff' : 'teacher';
    const q = (ctx.ui.dirQ || '').toLowerCase();
    const list = getDirectoryEntries(ctx, isStaff);
    const isRoutineLoading = !isStaff && ctx.loading && ctx.loading.routine;
    if (!isStaff && !list.length) {
      return `
        <div class="erp-card erp-empty">
          <div style="font-weight:700;margin-bottom:6px;">${isRoutineLoading ? 'Loading your timetable teachers...' : 'No timetable teachers synced yet'}</div>
          <div class="erp-subtitle" style="margin-bottom:10px;">${isRoutineLoading ? 'Matching your individual classes and labs.' : 'Sync your Time Table so your current class & lab teachers appear here.'}</div>
          ${!isRoutineLoading ? `<button class="erp-btn erp-btn-primary erp-btn-sm" type="button" data-refresh-route="routine">${ERP.icon('refresh', 14)} Sync Time Table</button>` : ''}
        </div>
      `;
    }
    const indexed = list.map((p, idx) => ({ p, idx }));
    const filtered = indexed.filter(({ p }) => !q || `${p.name} ${p.department} ${p.role} ${p.assignedSubjects || ''} ${p.email || ''} ${p.phone || ''}`.toLowerCase().includes(q));
    return `
      <div class="erp-list">
        ${filtered.slice(0, 120).map(({ p, idx }) => `
          <div class="erp-list-item clickable" role="button" tabindex="0" data-open-person="${dirType}:${idx}">
            ${avatarHtml(p.avatarUrl || p.fullImageUrl || '', p.name)}
            <div class="erp-item-main">
              <div class="erp-item-title">${esc(p.name)}</div>
              <div class="erp-item-meta">${esc([p.assignedSubjects || '', p.department, p.role].filter(Boolean).join(' · ') || 'Tap to view profile')}</div>
            </div>
            <span class="erp-row-chev">${ERP.icon('chevronRight', 16)}</span>
          </div>
        `).join('') || `<div class="erp-card erp-empty">No matching ${isStaff ? 'college staff or teachers' : 'timetable teachers'} found.</div>`}
      </div>
      ${filtered.length > 120 ? `<p class="erp-subtitle" style="text-align:center;margin-top:8px;">Showing 120 of ${filtered.length}</p>` : ''}
    `;
  };

  Views.teacher = function (ctx, isStaff) {
    const list = getDirectoryEntries(ctx, isStaff);
    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header">
          <div>
            <h1 class="erp-h1">${isStaff ? 'Staff Directory' : 'Teachers'}</h1>
            <p class="erp-subtitle">${isStaff ? `${list.length} college teachers &amp; staff · Tap to view` : `${list.length} current session teachers · Tap to view`}</p>
          </div>
          <button class="erp-btn erp-btn-sm" data-route="${isStaff ? 'teacher' : 'staff'}">${isStaff ? 'Teachers' : 'All Staff'}</button>
        </div>
        ${!isStaff ? `
          <div class="erp-dir-info-card">
            <span class="erp-dir-info-ico">${ERP.icon('users', 16)}</span>
            <div class="erp-dir-info-copy">
              <div class="erp-dir-info-title">Current Session Teachers</div>
              <div class="erp-dir-info-sub">Only shows your current teachers assigned to you in your labs and classes.</div>
            </div>
          </div>
        ` : ''}
        <div class="erp-toolbar">
          <div class="erp-input-wrap erp-toolbar-grow">
            ${ERP.icon('search', 16)}
            <input class="erp-input" type="search" placeholder="${isStaff ? 'Search all teachers & staff...' : 'Search your teachers, subject, dept...'}" value="${esc(ctx.ui.dirQ || '')}" data-bind-input="dirQ" data-zone-target="${isStaff ? 'staff-list' : 'teacher-list'}">
          </div>
        </div>
        <div data-zone="${isStaff ? 'staff-list' : 'teacher-list'}">${Views.renderDirectoryList(ctx, isStaff)}</div>
      </div>
    `;
  };
  Views.staff = (ctx) => Views.teacher(ctx, true);

  // 13. SETTINGS & APPEARANCE
  Views.settings = function (ctx) {
    const mode = ctx.themeMode || 'auto';
    const palette = ctx.themePalette || 'classic';
    const minimal = !!ctx.minimalMode;
    const sysDark = !!ctx.systemDark;
    const themes = ERP.THEMES || [];
    const activeThemeMeta = themes.find((x) => x.id === palette) || themes[0];
    const animeStyles = ERP.ANIME_STYLES || [];
    const activeStyle = ctx.animeStyle || 'swords';
    const activeWp = ctx.wallpaperId || activeStyle;
    const hasCustomWp = !!ctx.customWallpaper;

    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header">
          <div><h1 class="erp-h1">Settings</h1><p class="erp-subtitle">Themes, backgrounds, auto dark &amp; minimal UI</p>${!minimal && ERP.titleMotif ? ERP.titleMotif() : ''}</div>
          <button class="erp-btn erp-btn-sm" data-open-modal="search">${ERP.icon('grid', 14)} Apps</button>
        </div>

        <div class="erp-card">
          <div class="erp-card-header">
            <h3 class="erp-card-title">${ERP.icon('moon', 16)} Theme Mode</h3>
            <span class="erp-pill primary">${mode === 'auto' ? `System · ${sysDark ? 'Dark' : 'Light'}` : (mode === 'dark' ? 'Dark' : 'Light')}</span>
          </div>
          <div class="erp-tabs" style="margin-bottom:6px;">
            <button class="erp-tab ${mode === 'auto' ? 'active' : ''}" style="flex:1;text-align:center;" type="button" data-set-theme-mode="auto">${ERP.icon('monitor', 13)} Auto (System)</button>
            <button class="erp-tab ${mode === 'light' ? 'active' : ''}" style="flex:1;text-align:center;" type="button" data-set-theme-mode="light">${ERP.icon('sun', 13)} Light</button>
            <button class="erp-tab ${mode === 'dark' ? 'active' : ''}" style="flex:1;text-align:center;" type="button" data-set-theme-mode="dark">${ERP.icon('moon', 13)} Dark</button>
          </div>
          <p class="erp-subtitle" style="margin:6px 0 0;">
            ${mode === 'auto'
              ? `Automatically switches between Light and Dark to match your device (${sysDark ? 'Dark' : 'Light'} active right now).`
              : `Locked to ${mode === 'dark' ? 'Dark' : 'Light'} mode regardless of device setting.`}
          </p>
        </div>

        <div class="erp-card">
          <div class="erp-card-header">
            <h3 class="erp-card-title">${ERP.icon('palette', 16)} Themes</h3>
            <span class="erp-pill">${themes.length} themes</span>
          </div>
          <div class="erp-theme-grid">
            ${themes.map((th) => `
              <button class="erp-theme-card ${palette === th.id ? 'active' : ''}" type="button" data-set-palette="${esc(th.id)}">
                <span class="erp-theme-swatch" style="background:${esc(th.swatch)};">
                  <span class="erp-theme-dot" style="background:${esc(th.accent)};"></span>
                </span>
                <span style="min-width:0;flex:1;">
                  <div style="font-size:12.5px;font-weight:700;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(th.name)}</div>
                  <div style="font-size:11px;color:var(--text-subtle);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(th.desc)}</div>
                </span>
              </button>
            `).join('')}
          </div>
        </div>

        ${activeThemeMeta && activeThemeMeta.supportsWallpaper ? `
          <div class="erp-card">
            <div class="erp-card-header">
              <h3 class="erp-card-title">${ERP.icon('image', 16)} Default Options</h3>
              <span class="erp-pill primary">${esc((animeStyles.find((s) => s.id === activeStyle) || animeStyles[0]).name)}</span>
            </div>
            <div class="erp-wp-grid">
              ${animeStyles.map((st) => {
                const isActive = activeWp !== 'own' ? activeStyle === st.id : activeStyle === st.id;
                const isWpSelected = activeWp === st.id;
                return `
                  <button class="erp-wp-card ${isWpSelected || (activeWp === 'own' && activeStyle === st.id) ? 'active' : ''}" type="button" data-set-anime-style="${esc(st.id)}">
                    <span class="erp-wp-thumb" style="background-image:${st.css};">
                      <span class="erp-wp-icon" style="background:${esc(st.accent)};">${ERP.icon(st.icon, 14)}</span>
                    </span>
                    <span class="erp-wp-name">${esc(st.name)}</span>
                    <span class="erp-wp-sub">${esc(st.fxName)}</span>
                  </button>
                `;
              }).join('')}
            </div>

            <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
              <div>
                <div class="erp-item-title" style="font-size:13px;">Own</div>
                <div class="erp-item-meta" style="font-size:11.5px;">Pair your custom wallpaper with the active studio UI</div>
              </div>
              <div style="display:flex;align-items:center;gap:6px;">
                ${hasCustomWp ? `<button class="erp-btn erp-btn-sm ${activeWp === 'own' ? 'erp-btn-primary' : ''}" type="button" data-set-wallpaper="own">${ERP.icon('image', 13)} Use Own</button>` : ''}
                <label class="erp-btn erp-btn-primary erp-btn-sm" style="cursor:pointer;">
                  ${ERP.icon('upload', 13)} ${hasCustomWp ? 'Change' : 'Upload Own'}
                  <input type="file" accept="image/*" data-upload-wallpaper style="display:none;">
                </label>
              </div>
            </div>
          </div>
        ` : ''}

        <div class="erp-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div style="min-width:0;flex:1;">
              <div class="erp-item-title">Make App Lighter</div>
              <div class="erp-item-meta">Reduces animations, shadows, and blur effects for smoother performance on lighter phones</div>
            </div>
            <button class="erp-switch ${ctx.lighterMode ? 'is-on' : ''}" type="button" data-toggle-lighter aria-pressed="${ctx.lighterMode ? 'true' : 'false'}" aria-label="Toggle Lighter Mode"></button>
          </div>
        </div>

        <div class="erp-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div style="min-width:0;flex:1;">
              <div class="erp-item-title">Minimal Mode</div>
              <div class="erp-item-meta">Simpler, flatter UI without charts, timeline strips, or extra decorations</div>
            </div>
            <button class="erp-switch ${minimal ? 'is-on' : ''}" type="button" data-toggle-minimal aria-pressed="${minimal ? 'true' : 'false'}" aria-label="Toggle Minimal Mode"></button>
          </div>
        </div>

        <div class="erp-card">
          <div class="erp-card-header"><h3 class="erp-card-title">${ERP.icon('lock', 16)} Security, Alerts &amp; Haptics</h3></div>
          <div class="erp-list">
            <div class="erp-list-item">
              <div class="erp-item-main">
                <div class="erp-item-title">App Lock</div>
                <div class="erp-item-meta">${ctx.appLockEnabled ? 'Enabled · Fingerprint, face, or device lock required to open' : 'Off · Require device fingerprint, face unlock, or PIN to open app'}</div>
              </div>
              <button class="erp-switch ${ctx.appLockEnabled ? 'is-on' : ''}" type="button" data-toggle-app-lock aria-pressed="${ctx.appLockEnabled ? 'true' : 'false'}" aria-label="Toggle App Lock"></button>
            </div>
            <div class="erp-list-item">
              <div class="erp-item-main">
                <div class="erp-item-title">Haptic Feedback</div>
                <div class="erp-item-meta">${ctx.hapticsEnabled ? 'Touch feedback &amp; subtle vibration on taps' : 'Off · Disabled'}</div>
              </div>
              <button class="erp-switch ${ctx.hapticsEnabled ? 'is-on' : ''}" type="button" data-toggle-haptics aria-pressed="${ctx.hapticsEnabled ? 'true' : 'false'}" aria-label="Toggle Haptic Feedback"></button>
            </div>
            <div class="erp-list-item" style="flex-direction:column;align-items:stretch;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
                <div class="erp-item-main">
                  <div class="erp-item-title">Attendance Drop Alert</div>
                  <div class="erp-item-meta">${ctx.attAlertsEnabled ? `Notify on ERP &amp; phone when below ${esc(ctx.attAlertThreshold || 75)}%` : 'Off · Tap switch to alert on low attendance'}</div>
                </div>
                <button class="erp-switch ${ctx.attAlertsEnabled ? 'is-on' : ''}" type="button" data-toggle-att-alerts aria-pressed="${ctx.attAlertsEnabled ? 'true' : 'false'}" aria-label="Toggle Attendance Drop Alert"></button>
              </div>
              ${ctx.attAlertsEnabled ? `
                <div class="erp-thresh-pills">
                  ${[70, 75, 80, 85].map((th) => `<button class="erp-tab ${Number(ctx.attAlertThreshold || 75) === th ? 'active' : ''}" style="padding:5px 10px;font-size:11.5px;" type="button" data-set-att-threshold="${th}">${th}%</button>`).join('')}
                </div>
              ` : ''}
            </div>
          </div>
        </div>

        ${!minimal ? `
          <div class="erp-card">
            <div class="erp-card-header"><h3 class="erp-card-title">Preferences</h3></div>
            <div class="erp-list">
              <div class="erp-list-item">
                <div class="erp-item-main">
                  <div class="erp-item-title">Gmail &amp; Classroom Integration</div>
                  <div class="erp-item-meta">${ctx.googleWorkspaceEnabled ? 'Enabled · Shown in bottom dock &amp; Apps' : 'Off by default · Shows Notices in bottom dock'}</div>
                </div>
                <button class="erp-switch ${ctx.googleWorkspaceEnabled ? 'is-on' : ''}" type="button" data-toggle-google-workspace aria-pressed="${ctx.googleWorkspaceEnabled ? 'true' : 'false'}" aria-label="Toggle Gmail and Classroom Integration"></button>
              </div>
              <div class="erp-list-item">
                <div class="erp-item-main">
                  <div class="erp-item-title">Class Venue Alerts</div>
                  <div class="erp-item-meta">Lock-screen reminders before each class (${Array.isArray(ctx.alertLeadMins) && ctx.alertLeadMins.length ? ctx.alertLeadMins.map((m) => `${m}m`).join(', ') : 'None'})</div>
                </div>
                <button class="erp-switch ${ctx.alertsEnabled ? 'is-on' : ''}" type="button" data-toggle-alerts aria-pressed="${ctx.alertsEnabled ? 'true' : 'false'}" aria-label="Toggle Class Alerts"></button>
              </div>
              <button class="erp-list-item clickable" type="button" data-open-modal="edit-shortcuts">
                <div class="erp-item-main">
                  <div class="erp-item-title">Edit Dashboard Icons</div>
                  <div class="erp-item-meta">Customize the 4 quick-action shortcuts on Dashboard</div>
                </div>
                ${ERP.icon('chevronRight', 16)}
              </button>
              ${ctx.isLive ? `
                <button class="erp-list-item clickable" type="button" data-classic-toggle>
                  <div class="erp-item-main">
                    <div class="erp-item-title">Switch to Classic ERP</div>
                    <div class="erp-item-meta">Temporarily view the original SKIT ERP web interface</div>
                  </div>
                  ${ERP.icon('external', 16)}
                </button>
              ` : ''}
            </div>
          </div>
        ` : ''}

        ${(() => {
          const upMeta = ERP.APP_UPDATE || { versionCode: 2, versionName: '1.1.0' };
          const u = ctx.updateState || {};
          const rem = u.remote || null;
          const pct = Math.max(0, Math.min(100, Number(u.progress) || 0));
          return `
            <div class="erp-card">
              <div class="erp-card-header">
                <h3 class="erp-card-title">${ERP.icon('download', 16)} App Updates</h3>
                <span class="erp-pill ${u.available ? 'primary' : ''}">v${esc(upMeta.versionName)}${u.available && rem ? ` → v${esc(rem.versionName)}` : ''}</span>
              </div>
              <div class="erp-list" style="margin-bottom:${u.available ? '10px' : '0'};">
                <div class="erp-list-item">
                  <div class="erp-item-main">
                    <div class="erp-item-title">${u.available && rem ? `Update Available: v${esc(rem.versionName)}` : (u.checking ? 'Checking for updates...' : 'Check for Updates')}</div>
                    <div class="erp-item-meta">${esc(u.statusText || (rem && rem.notes) || 'Tap Check Now to see if a new version is available')}</div>
                  </div>
                  <button class="erp-btn erp-btn-sm ${u.checking ? '' : 'erp-btn-primary'}" type="button" data-check-update ${u.checking ? 'disabled' : ''}>${u.checking ? 'Checking...' : 'Check Now'}</button>
                </div>
              </div>
              ${u.status === 'downloading' || u.status === 'installing' ? `
                <div style="margin-bottom:10px;">
                  <div class="erp-progress-track" style="height:8px;border-radius:999px;background:var(--bg-muted);overflow:hidden;">
                    <div style="height:100%;width:${pct}%;background:var(--electric);transition:width 0.2s ease;"></div>
                  </div>
                  <div style="font-size:11.5px;color:var(--text-subtle);margin-top:4px;">${pct}% · ${esc(u.statusText || 'Downloading update...')}</div>
                </div>
              ` : ''}
              ${u.available ? `
                <button class="erp-btn erp-btn-primary erp-btn-block" type="button" data-install-update>
                  ${ERP.icon('download', 15)} ${u.status === 'permission' ? 'Allow &amp; Install Update' : (u.status === 'downloading' ? 'Downloading...' : `Update Now · v${esc((rem && rem.versionName) || '')}`)}
                </button>
              ` : ''}
            </div>
          `;
        })()}
      </div>
    `;
  };

  // 14. LIVE MODE & INSTALL
  Views.install = function (ctx) {
    return `
      <section class="erp-navy-hero" style="padding-bottom:38px;">
        <div class="erp-navy-eyebrow">Universal SKIT ERP App</div>
        <h1 class="erp-navy-metric" style="font-size:22px;">${ctx.isLive ? 'Live Mode Active' : 'Connect Any Account'}</h1>
        <div class="erp-navy-sub" style="margin-bottom:0;">Works for every student after normal sign-in on erp.skit.ac.in</div>
      </section>
      <div class="erp-sheet">
        <div class="erp-card">
          <div class="erp-card-header"><h3 class="erp-card-title">How It Works For All Users</h3></div>
          <p style="font-size:13px;color:var(--text-muted);margin-top:0;">
            Sign in normally at <code>erp.skit.ac.in</code> (passing Cloudflare Turnstile). Once logged in, SKIT ERP++ mounts automatically and parses <b>your own</b> timetable, marks, fees, notices, and QR pass live.
          </p>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <a class="erp-btn erp-btn-primary" href="https://erp.skit.ac.in/signin/index" target="_blank" rel="noopener">${ERP.icon('external', 15)} Open Official Login</a>
            ${ctx.isLive ? `<button class="erp-btn erp-btn-danger" data-classic-toggle>Switch to Classic ERP</button>` : ''}
          </div>
        </div>
      </div>
    `;
  };
})(typeof window !== 'undefined' ? window : globalThis);
