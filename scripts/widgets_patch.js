// Binary ARSC + AXML patcher for Android home-screen widgets & biometric permissions
const assert = require('assert');

const ID_NAMES = [
  'w_tt_root', 'w_tt_title', 'w_tt_sub', 'w_tt_body',
  'w_nc_root', 'w_nc_badge', 'w_nc_subject', 'w_nc_room', 'w_nc_time',
  'w_att_root', 'w_att_pct', 'w_att_status', 'w_att_sub'
];
const LAYOUT_NAMES = ['widget_timetable', 'widget_nextclass', 'widget_attendance'];
const XML_NAMES = ['widget_timetable_info', 'widget_nextclass_info', 'widget_attendance_info'];

function decodeSp(sp) {
  const hdr = sp.readUInt16LE(2);
  const cnt = sp.readUInt32LE(8);
  const flags = sp.readUInt32LE(16);
  const sstart = sp.readUInt32LE(20);
  const utf8 = (flags & 256) !== 0;
  const out = [];
  for (let i = 0; i < cnt; i++) {
    let o = sstart + sp.readUInt32LE(hdr + i * 4);
    if (utf8) {
      let c1 = sp[o++]; if (c1 & 0x80) o++;
      let bl = sp[o++]; if (bl & 0x80) bl = ((bl & 0x7f) << 8) | sp[o++];
      out.push(sp.subarray(o, o + bl).toString('utf8'));
    } else {
      const cl = sp.readUInt16LE(o);
      out.push(sp.subarray(o + 2, o + 2 + cl * 2).toString('utf16le'));
    }
  }
  return { utf8, flags, strs: out };
}

function encodeUtf8Sp(strs) {
  const hdrSz = 28;
  const offs = [];
  const parts = [];
  let cur = 0;
  for (const s of strs) {
    const sb = Buffer.from(s, 'utf8');
    const cLen = s.length;
    const bLen = sb.length;
    const h = [];
    if (cLen < 0x80) h.push(cLen); else h.push(0x80 | (cLen >> 8), cLen & 0xff);
    if (bLen < 0x80) h.push(bLen); else h.push(0x80 | (bLen >> 8), bLen & 0xff);
    const rec = Buffer.concat([Buffer.from(h), sb, Buffer.from([0])]);
    offs.push(cur);
    parts.push(rec);
    cur += rec.length;
  }
  const raw = Buffer.concat(parts);
  const pad = Buffer.alloc((4 - (raw.length % 4)) % 4, 0);
  const sstart = hdrSz + strs.length * 4;
  const total = sstart + raw.length + pad.length;
  const out = Buffer.alloc(total);
  out.writeUInt16LE(0x0001, 0);
  out.writeUInt16LE(hdrSz, 2);
  out.writeUInt32LE(total, 4);
  out.writeUInt32LE(strs.length, 8);
  out.writeUInt32LE(0, 12); // styleCount
  out.writeUInt32LE(256, 16); // UTF8_FLAG
  out.writeUInt32LE(sstart, 20);
  out.writeUInt32LE(0, 24);
  for (let i = 0; i < offs.length; i++) out.writeUInt32LE(offs[i], hdrSz + i * 4);
  raw.copy(out, sstart);
  pad.copy(out, sstart + raw.length);
  return out;
}

function patchResourcesArsc(arsc) {
  const spOff = arsc.readUInt16LE(2);
  const oldGlobalSpSz = arsc.readUInt32LE(spOff + 4);
  const globalSpInfo = decodeSp(arsc.subarray(spOff, spOff + oldGlobalSpSz));
  const globalStrs = globalSpInfo.strs.slice();

  const newLayoutPaths = LAYOUT_NAMES.map((n) => `res/layout/${n}.xml`);
  const newXmlPaths = XML_NAMES.map((n) => `res/xml/${n}.xml`);
  const globalIdxMap = new Map();
  for (const p of [...newLayoutPaths, ...newXmlPaths]) {
    let idx = globalStrs.indexOf(p);
    if (idx < 0) {
      idx = globalStrs.length;
      globalStrs.push(p);
    }
    globalIdxMap.set(p, idx);
  }
  const newGlobalSp = encodeUtf8Sp(globalStrs);

  const pkgOff = spOff + oldGlobalSpSz;
  const pkgHdr = arsc.readUInt16LE(pkgOff + 2);
  const oldPkgSz = arsc.readUInt32LE(pkgOff + 4);
  const tsOff = pkgOff + arsc.readUInt32LE(pkgOff + 268);
  const ksOff = pkgOff + arsc.readUInt32LE(pkgOff + 276);
  const oldKsSz = arsc.readUInt32LE(ksOff + 4);
  const ksInfo = decodeSp(arsc.subarray(ksOff, ksOff + oldKsSz));
  const keyStrs = ksInfo.strs.slice();

  const keyIdx = {};
  for (const k of [...ID_NAMES, ...LAYOUT_NAMES, ...XML_NAMES]) {
    let idx = keyStrs.indexOf(k);
    if (idx < 0) {
      idx = keyStrs.length;
      keyStrs.push(k);
    }
    keyIdx[k] = idx;
  }
  const newKs = encodeUtf8Sp(keyStrs);

  const ids = {};
  const layouts = {};
  const xmls = {};

  // Walk existing pkg chunks after keyStrings (actually from pkgHdr)
  const preTypeChunks = [];
  const typeChunks = [];
  let po = pkgOff + pkgHdr;
  while (po < pkgOff + oldPkgSz) {
    const ct = arsc.readUInt16LE(po);
    const ch = arsc.readUInt16LE(po + 2);
    const csz = arsc.readUInt32LE(po + 4);
    if (po === tsOff) {
      preTypeChunks.push(arsc.subarray(po, po + csz));
    } else if (po === ksOff) {
      preTypeChunks.push(newKs);
    } else if (ct === 0x0202) {
      const tid = arsc.readUInt8(po + 8);
      if (tid === 5 || tid === 7 || tid === 12) {
        const oldEc = arsc.readUInt32LE(po + 12);
        const addCnt = tid === 5 ? ID_NAMES.length : (tid === 7 ? LAYOUT_NAMES.length : XML_NAMES.length);
        const ext = Buffer.alloc(csz + addCnt * 4);
        arsc.copy(ext, 0, po, po + csz);
        ext.writeUInt32LE(csz + addCnt * 4, 4);
        ext.writeUInt32LE(oldEc + addCnt, 12);
        typeChunks.push(ext);
      } else {
        typeChunks.push(arsc.subarray(po, po + csz));
      }
    } else if (ct === 0x0201) {
      const tid = arsc.readUInt8(po + 8);
      if (tid === 5 || tid === 7 || tid === 12) {
        const oldEc = arsc.readUInt32LE(po + 12);
        const oldEs = arsc.readUInt32LE(po + 16);
        const addNames = tid === 5 ? ID_NAMES : (tid === 7 ? LAYOUT_NAMES : XML_NAMES);
        const newEc = oldEc + addNames.length;
        const newEs = ch + newEc * 4;
        const existingEntriesData = arsc.subarray(po + oldEs, po + csz);
        const newEntriesBufs = [];
        for (let i = 0; i < addNames.length; i++) {
          const nm = addNames[i];
          const resId = (0x7f << 24) | (tid << 16) | (oldEc + i);
          if (tid === 5) ids[nm] = resId;
          else if (tid === 7) layouts[nm] = resId;
          else xmls[nm] = resId;

          const rec = Buffer.alloc(16);
          rec.writeUInt16LE(8, 0); // size
          rec.writeUInt16LE(tid === 5 ? 4 : 0, 2); // flags (FLAG_PUBLIC for id matches existing)
          rec.writeUInt32LE(keyIdx[nm], 4);
          rec.writeUInt16LE(8, 8); // Res_value.size
          rec.writeUInt8(0, 10);
          if (tid === 5) {
            rec.writeUInt8(0x12, 11); // TYPE_INT_BOOLEAN false (same as existing id entries)
            rec.writeUInt32LE(0, 12);
          } else {
            const p = tid === 7 ? `res/layout/${nm}.xml` : `res/xml/${nm}.xml`;
            rec.writeUInt8(0x03, 11); // TYPE_STRING
            rec.writeUInt32LE(globalIdxMap.get(p), 12);
          }
          newEntriesBufs.push(rec);
        }
        const newData = Buffer.concat([existingEntriesData, ...newEntriesBufs]);
        const newSz = newEs + newData.length;
        const outType = Buffer.alloc(newSz);
        arsc.copy(outType, 0, po, po + ch);
        outType.writeUInt32LE(newSz, 4);
        outType.writeUInt32LE(newEc, 12);
        outType.writeUInt32LE(newEs, 16);
        for (let i = 0; i < oldEc; i++) {
          outType.writeInt32LE(arsc.readInt32LE(po + ch + i * 4), ch + i * 4);
        }
        let curOff = existingEntriesData.length;
        for (let i = 0; i < addNames.length; i++) {
          outType.writeInt32LE(curOff, ch + (oldEc + i) * 4);
          curOff += 16;
        }
        newData.copy(outType, newEs);
        typeChunks.push(outType);
      } else {
        typeChunks.push(arsc.subarray(po, po + csz));
      }
    } else {
      typeChunks.push(arsc.subarray(po, po + csz));
    }
    po += csz;
  }

  const pkgBody = Buffer.concat([...preTypeChunks, ...typeChunks]);
  const newPkgHdr = Buffer.from(arsc.subarray(pkgOff, pkgOff + pkgHdr));
  const newPkgSz = pkgHdr + pkgBody.length;
  newPkgHdr.writeUInt32LE(newPkgSz, 4);
  newPkgHdr.writeUInt32LE(keyStrs.length, 280); // lastPublicKey

  const tableHdr = Buffer.from(arsc.subarray(0, spOff));
  const totalSz = tableHdr.length + newGlobalSp.length + newPkgSz;
  tableHdr.writeUInt32LE(totalSz, 4);

  return {
    arsc: Buffer.concat([tableHdr, newGlobalSp, newPkgHdr, pkgBody]),
    ids,
    layouts,
    xmls
  };
}

function encodeUtf16AxmlSp(strs) {
  const hdrSz = 28;
  const offs = [];
  const bufs = [];
  let cur = 0;
  for (const s of strs) {
    const b = Buffer.alloc(2 + s.length * 2 + 2);
    b.writeUInt16LE(s.length, 0);
    b.write(s, 2, 'utf16le');
    offs.push(cur);
    bufs.push(b);
    cur += b.length;
  }
  const raw = Buffer.concat(bufs);
  const pad = Buffer.alloc((4 - (raw.length % 4)) % 4, 0);
  const sstart = hdrSz + strs.length * 4;
  const total = sstart + raw.length + pad.length;
  const out = Buffer.alloc(total);
  out.writeUInt16LE(0x0001, 0);
  out.writeUInt16LE(hdrSz, 2);
  out.writeUInt32LE(total, 4);
  out.writeUInt32LE(strs.length, 8);
  out.writeUInt32LE(0, 12);
  out.writeUInt32LE(0, 16); // UTF-16LE
  out.writeUInt32LE(sstart, 20);
  out.writeUInt32LE(0, 24);
  for (let i = 0; i < offs.length; i++) out.writeUInt32LE(offs[i], hdrSz + i * 4);
  raw.copy(out, sstart);
  return out;
}

// Compile simple UI / XML tree into Android binary AXML (UTF-16LE)
function compileAxml(rootNode, attrIds) {
  const sortedAttrEntries = Object.entries(attrIds).sort((a, b) => a[1] - b[1]);
  const strs = sortedAttrEntries.map(([k]) => k);
  const idxOf = (s) => {
    let i = strs.indexOf(s);
    if (i < 0) {
      i = strs.length;
      strs.push(s);
    }
    return i;
  };
  const nsPrefix = idxOf('android');
  const nsUri = idxOf('http://schemas.android.com/apk/res/android');

  const chunks = [];
  const startNs = Buffer.alloc(24);
  startNs.writeUInt16LE(0x0100, 0); startNs.writeUInt16LE(16, 2); startNs.writeUInt32LE(24, 4);
  startNs.writeUInt32LE(1, 8); startNs.writeInt32LE(-1, 12);
  startNs.writeUInt32LE(nsPrefix, 16); startNs.writeUInt32LE(nsUri, 20);
  chunks.push(startNs);

  let line = 2;
  function emitNode(node) {
    const tagIdx = idxOf(node.tag);
    const attrs = (node.attrs || []).map((a) => ({
      ...a,
      nameIdx: idxOf(a.name),
      resId: attrIds[a.name] || 0
    })).sort((a, b) => a.resId - b.resId);

    const sz = 36 + attrs.length * 20;
    const el = Buffer.alloc(sz);
    el.writeUInt16LE(0x0102, 0); el.writeUInt16LE(16, 2); el.writeUInt32LE(sz, 4);
    el.writeUInt32LE(line++, 8); el.writeInt32LE(-1, 12);
    el.writeInt32LE(-1, 16); // ns
    el.writeUInt32LE(tagIdx, 20);
    el.writeUInt16LE(20, 24); el.writeUInt16LE(20, 26);
    el.writeUInt16LE(attrs.length, 28);
    el.writeUInt16LE(0, 30); el.writeUInt16LE(0, 32); el.writeUInt16LE(0, 34);

    for (let i = 0; i < attrs.length; i++) {
      const a = attrs[i];
      const ao = 36 + i * 20;
      el.writeInt32LE(a.ns === false ? -1 : nsUri, ao);
      el.writeUInt32LE(a.nameIdx, ao + 4);
      const rawValIdx = a.type === 0x03 ? idxOf(String(a.val)) : -1;
      el.writeInt32LE(rawValIdx, ao + 8);
      el.writeUInt16LE(8, ao + 12);
      el.writeUInt8(0, ao + 14);
      el.writeUInt8(a.type, ao + 15);
      el.writeInt32LE(a.type === 0x03 ? rawValIdx : a.val, ao + 16);
    }
    chunks.push(el);
    for (const ch of (node.children || [])) emitNode(ch);
    const end = Buffer.alloc(24);
    end.writeUInt16LE(0x0103, 0); end.writeUInt16LE(16, 2); end.writeUInt32LE(24, 4);
    end.writeUInt32LE(line, 8); end.writeInt32LE(-1, 12);
    end.writeInt32LE(-1, 16); end.writeUInt32LE(tagIdx, 20);
    chunks.push(end);
  }
  emitNode(rootNode);

  const endNs = Buffer.alloc(24);
  endNs.writeUInt16LE(0x0101, 0); endNs.writeUInt16LE(16, 2); endNs.writeUInt32LE(24, 4);
  endNs.writeUInt32LE(line, 8); endNs.writeInt32LE(-1, 12);
  endNs.writeUInt32LE(nsPrefix, 16); endNs.writeUInt32LE(nsUri, 20);
  chunks.push(endNs);

  const sp = encodeUtf16AxmlSp(strs);
  const mapSz = 8 + sortedAttrEntries.length * 4;
  const mapChunk = Buffer.alloc(mapSz);
  mapChunk.writeUInt16LE(0x0180, 0); mapChunk.writeUInt16LE(8, 2); mapChunk.writeUInt32LE(mapSz, 4);
  for (let i = 0; i < sortedAttrEntries.length; i++) {
    mapChunk.writeUInt32LE(sortedAttrEntries[i][1], 8 + i * 4);
  }

  const body = Buffer.concat([sp, mapChunk, ...chunks]);
  const hdr = Buffer.alloc(8);
  hdr.writeUInt16LE(0x0003, 0); hdr.writeUInt16LE(8, 2); hdr.writeUInt32LE(8 + body.length, 4);
  return Buffer.concat([hdr, body]);
}

const dp = (v) => (v << 8) | 0x01; // TYPE_DIMENSION dp (complex unit=1, mantissa<<8)
const sp = (v) => (v << 8) | 0x02; // TYPE_DIMENSION sp (complex unit=2, mantissa<<8)

const LAYOUT_ATTRS = {
  textSize: 0x01010095,
  textStyle: 0x01010097,
  textColor: 0x01010098,
  ellipsize: 0x010100ab,
  orientation: 0x010100c4,
  id: 0x010100d0,
  background: 0x010100d4,
  padding: 0x010100d5,
  layout_width: 0x010100f4,
  layout_height: 0x010100f5,
  layout_marginTop: 0x010100f8,
  text: 0x0101014f,
  maxLines: 0x01010153
};

const WIDGET_INFO_ATTRS = {
  minWidth: 0x0101013f,
  minHeight: 0x01010140,
  updatePeriodMillis: 0x01010250,
  initialLayout: 0x01010251,
  widgetCategory: 0x010103c4
};

function buildWidgetXmlAndLayouts(resMeta) {
  const { ids, layouts } = resMeta;
  const files = new Map();

  // 3 widget provider XMLs
  files.set('res/xml/widget_timetable_info.xml', compileAxml({
    tag: 'appwidget-provider',
    attrs: [
      { name: 'minWidth', type: 0x05, val: dp(250) },
      { name: 'minHeight', type: 0x05, val: dp(110) },
      { name: 'updatePeriodMillis', type: 0x10, val: 1800000 },
      { name: 'initialLayout', type: 0x01, val: layouts.widget_timetable },
      { name: 'widgetCategory', type: 0x11, val: 1 }
    ]
  }, WIDGET_INFO_ATTRS));

  files.set('res/xml/widget_nextclass_info.xml', compileAxml({
    tag: 'appwidget-provider',
    attrs: [
      { name: 'minWidth', type: 0x05, val: dp(180) },
      { name: 'minHeight', type: 0x05, val: dp(110) },
      { name: 'updatePeriodMillis', type: 0x10, val: 1800000 },
      { name: 'initialLayout', type: 0x01, val: layouts.widget_nextclass },
      { name: 'widgetCategory', type: 0x11, val: 1 }
    ]
  }, WIDGET_INFO_ATTRS));

  files.set('res/xml/widget_attendance_info.xml', compileAxml({
    tag: 'appwidget-provider',
    attrs: [
      { name: 'minWidth', type: 0x05, val: dp(110) },
      { name: 'minHeight', type: 0x05, val: dp(110) },
      { name: 'updatePeriodMillis', type: 0x10, val: 1800000 },
      { name: 'initialLayout', type: 0x01, val: layouts.widget_attendance },
      { name: 'widgetCategory', type: 0x11, val: 1 }
    ]
  }, WIDGET_INFO_ATTRS));

  const tv = (idVal, textStr, szSp, colorHex, opts = {}) => ({
    tag: 'TextView',
    attrs: [
      { name: 'id', type: 0x01, val: idVal },
      { name: 'layout_width', type: 0x10, val: -1 },
      { name: 'layout_height', type: 0x10, val: -2 },
      ...(opts.marginTop ? [{ name: 'layout_marginTop', type: 0x05, val: dp(opts.marginTop) }] : []),
      { name: 'text', type: 0x03, val: textStr },
      { name: 'textSize', type: 0x05, val: sp(szSp) },
      ...(opts.bold ? [{ name: 'textStyle', type: 0x11, val: 1 }] : []),
      { name: 'textColor', type: 0x1c, val: colorHex | 0 },
      ...(opts.maxLines ? [{ name: 'maxLines', type: 0x10, val: opts.maxLines }, { name: 'ellipsize', type: 0x10, val: 3 }] : [])
    ]
  });

  files.set('res/layout/widget_timetable.xml', compileAxml({
    tag: 'LinearLayout',
    attrs: [
      { name: 'id', type: 0x01, val: ids.w_tt_root },
      { name: 'layout_width', type: 0x10, val: -1 },
      { name: 'layout_height', type: 0x10, val: -1 },
      { name: 'orientation', type: 0x10, val: 1 },
      { name: 'background', type: 0x1c, val: 0xff0b132b | 0 },
      { name: 'padding', type: 0x05, val: dp(12) }
    ],
    children: [
      tv(ids.w_tt_title, 'Today Timetable', 14, 0xffffffff, { bold: true, maxLines: 1 }),
      tv(ids.w_tt_sub, 'SKIT ERP++', 11, 0xff93c5fd, { marginTop: 2, maxLines: 1 }),
      tv(ids.w_tt_body, 'Open SKIT ERP++ to sync today classes', 12, 0xffe2e8f0, { marginTop: 6, maxLines: 6 })
    ]
  }, LAYOUT_ATTRS));

  files.set('res/layout/widget_nextclass.xml', compileAxml({
    tag: 'LinearLayout',
    attrs: [
      { name: 'id', type: 0x01, val: ids.w_nc_root },
      { name: 'layout_width', type: 0x10, val: -1 },
      { name: 'layout_height', type: 0x10, val: -1 },
      { name: 'orientation', type: 0x10, val: 1 },
      { name: 'background', type: 0x1c, val: 0xff0b132b | 0 },
      { name: 'padding', type: 0x05, val: dp(12) }
    ],
    children: [
      tv(ids.w_nc_badge, 'NEXT CLASSROOM', 11, 0xff38bdf8, { bold: true, maxLines: 1 }),
      tv(ids.w_nc_subject, 'No upcoming class', 15, 0xffffffff, { bold: true, marginTop: 4, maxLines: 2 }),
      tv(ids.w_nc_room, 'Venue: —', 12, 0xff10b981, { bold: true, marginTop: 4, maxLines: 1 }),
      tv(ids.w_nc_time, 'Open app to sync timetable', 11, 0xff94a3b8, { marginTop: 3, maxLines: 1 })
    ]
  }, LAYOUT_ATTRS));

  files.set('res/layout/widget_attendance.xml', compileAxml({
    tag: 'LinearLayout',
    attrs: [
      { name: 'id', type: 0x01, val: ids.w_att_root },
      { name: 'layout_width', type: 0x10, val: -1 },
      { name: 'layout_height', type: 0x10, val: -1 },
      { name: 'orientation', type: 0x10, val: 1 },
      { name: 'background', type: 0x1c, val: 0xff0b132b | 0 },
      { name: 'padding', type: 0x05, val: dp(12) }
    ],
    children: [
      tv(ids.w_att_pct, '--%', 24, 0xff10b981, { bold: true, maxLines: 1 }),
      tv(ids.w_att_status, 'Live Attendance', 12, 0xffffffff, { bold: true, marginTop: 3, maxLines: 1 }),
      tv(ids.w_att_sub, 'Open SKIT ERP++ to sync', 11, 0xff94a3b8, { marginTop: 4, maxLines: 3 })
    ]
  }, LAYOUT_ATTRS));

  return files;
}

function patchManifestFull(axml, versionMeta, resMeta) {
  const spHeaderSz = axml.readUInt16LE(10);
  const oldSpSize = axml.readUInt32LE(12);
  const strCount = axml.readUInt32LE(16);
  const oldStringsStart = axml.readUInt32LE(28);
  const strings = [];
  for (let i = 0; i < strCount; i++) {
    const off = 8 + oldStringsStart + axml.readUInt32LE(8 + spHeaderSz + i * 4);
    const len = axml.readUInt16LE(off);
    strings.push(axml.subarray(off + 2, off + 2 + len * 2).toString('utf16le'));
  }

  const intern = (s) => {
    let idx = strings.indexOf(s);
    if (idx < 0) {
      idx = strings.length;
      strings.push(s);
    }
    return idx;
  };

  const extraPerms = [
    'android.permission.REQUEST_INSTALL_PACKAGES',
    'android.permission.USE_BIOMETRIC',
    'android.permission.USE_FINGERPRINT'
  ];
  const permAddIdxs = extraPerms.filter((p) => !strings.includes(p)).map((p) => intern(p));

  const androidNsIdx = strings.indexOf('http://schemas.android.com/apk/res/android');
  const nameAttrIdx = strings.indexOf('name');
  const exportedAttrIdx = strings.indexOf('exported');
  const labelAttrIdx = strings.indexOf('label');
  const resourceAttrIdx = strings.indexOf('resource');
  const receiverTagIdx = strings.indexOf('receiver');
  const intentFilterTagIdx = strings.indexOf('intent-filter');
  const actionTagIdx = strings.indexOf('action');
  const metaDataTagIdx = strings.indexOf('meta-data');
  assert(androidNsIdx >= 0 && nameAttrIdx >= 0 && exportedAttrIdx >= 0 && labelAttrIdx >= 0 && resourceAttrIdx >= 0);

  const actionUpdateIdx = intern('android.appwidget.action.APPWIDGET_UPDATE');
  const providerMetaIdx = intern('android.appwidget.provider');

  const widgets = [
    { cls: 'in.ac.skit.erpplus.TimetableWidgetProvider', label: 'Timetable', xmlId: resMeta.xmls.widget_timetable_info },
    { cls: 'in.ac.skit.erpplus.NextClassWidgetProvider', label: 'Next Classroom', xmlId: resMeta.xmls.widget_nextclass_info },
    { cls: 'in.ac.skit.erpplus.AttendanceWidgetProvider', label: 'Live Attendance', xmlId: resMeta.xmls.widget_attendance_info }
  ];

  const vNameStr = versionMeta && versionMeta.versionName ? String(versionMeta.versionName) : '';
  const tail = Buffer.from(axml.subarray(8 + oldSpSize));
  const usesPermNameIdx = strings.indexOf('uses-permission');
  let p = 0, insertPermAt = -1, permTemplate80 = null, endAppAt = -1;
  while (p < tail.length) {
    const t = tail.readUInt16LE(p), csz = tail.readUInt32LE(p + 4);
    if (t === 0x0102) {
      const elName = strings[tail.readUInt32LE(p + 20)];
      const attrCount = tail.readUInt16LE(p + 28);
      if (elName === 'manifest' || elName === 'application') {
        for (let i = 0; i < attrCount; i++) {
          const ao = p + 36 + i * 20;
          const attrName = strings[tail.readUInt32LE(ao + 4)];
          if (elName === 'manifest') {
            if (attrName === 'versionCode' && versionMeta && versionMeta.versionCode) {
              tail.writeInt32LE(Number(versionMeta.versionCode), ao + 16);
            } else if (attrName === 'versionName' && vNameStr) {
              const curVNameIdx = tail.readInt32LE(ao + 16);
              if (curVNameIdx >= 0 && curVNameIdx < strings.length) strings[curVNameIdx] = vNameStr;
            }
          } else if (elName === 'application') {
            if (attrName === 'debuggable' || attrName === 'usesCleartextTraffic') tail.writeInt32LE(0, ao + 16);
          }
        }
      }
      if (!permTemplate80 && tail.readUInt32LE(p + 20) === usesPermNameIdx && attrCount === 1 && csz === 56) {
        if (tail.readUInt16LE(p + 56) === 0x0103 && tail.readUInt32LE(p + 60) === 24) {
          permTemplate80 = Buffer.from(tail.subarray(p, p + 80));
          insertPermAt = p + 80;
        }
      }
    } else if (t === 0x0103) {
      const elName = strings[tail.readUInt32LE(p + 20)];
      if (elName === 'application') endAppAt = p;
    }
    p += csz;
  }
  assert(insertPermAt >= 0 && permTemplate80 && endAppAt > insertPermAt);

  const permChunks = permAddIdxs.map((idx) => {
    const b = Buffer.from(permTemplate80);
    b.writeUInt32LE(idx, 44);
    b.writeUInt32LE(idx, 52);
    return b;
  });

  const makeStart = (tagIdx, attrs, ln) => {
    const sz = 36 + attrs.length * 20;
    const b = Buffer.alloc(sz);
    b.writeUInt16LE(0x0102, 0); b.writeUInt16LE(16, 2); b.writeUInt32LE(sz, 4);
    b.writeUInt32LE(ln, 8); b.writeInt32LE(-1, 12);
    b.writeInt32LE(-1, 16); b.writeUInt32LE(tagIdx, 20);
    b.writeUInt16LE(20, 24); b.writeUInt16LE(20, 26);
    b.writeUInt16LE(attrs.length, 28);
    for (let i = 0; i < attrs.length; i++) {
      const a = attrs[i];
      const ao = 36 + i * 20;
      b.writeInt32LE(androidNsIdx, ao);
      b.writeUInt32LE(a.nameIdx, ao + 4);
      b.writeInt32LE(a.type === 0x03 ? a.val : -1, ao + 8);
      b.writeUInt16LE(8, ao + 12); b.writeUInt8(0, ao + 14);
      b.writeUInt8(a.type, ao + 15);
      b.writeInt32LE(a.val, ao + 16);
    }
    return b;
  };
  const makeEnd = (tagIdx, ln) => {
    const b = Buffer.alloc(24);
    b.writeUInt16LE(0x0103, 0); b.writeUInt16LE(16, 2); b.writeUInt32LE(24, 4);
    b.writeUInt32LE(ln, 8); b.writeInt32LE(-1, 12);
    b.writeInt32LE(-1, 16); b.writeUInt32LE(tagIdx, 20);
    return b;
  };

  // NOTE: attribute indices order inside manifest RES_MAP: label (1) < name (3) < exported (8) < resource (12)
  const receiverChunks = [];
  let ln = 200;
  for (const w of widgets) {
    if (strings.indexOf(w.cls) >= 0) continue; // skip if already present
    const clsIdx = intern(w.cls);
    const lblIdx = intern(w.label);
    receiverChunks.push(
      makeStart(receiverTagIdx, [
        { nameIdx: labelAttrIdx, type: 0x03, val: lblIdx },
        { nameIdx: nameAttrIdx, type: 0x03, val: clsIdx },
        { nameIdx: exportedAttrIdx, type: 0x12, val: -1 }
      ], ln++),
      makeStart(intentFilterTagIdx, [], ln++),
      makeStart(actionTagIdx, [{ nameIdx: nameAttrIdx, type: 0x03, val: actionUpdateIdx }], ln++),
      makeEnd(actionTagIdx, ln++),
      makeEnd(intentFilterTagIdx, ln++),
      makeStart(metaDataTagIdx, [
        { nameIdx: nameAttrIdx, type: 0x03, val: providerMetaIdx },
        { nameIdx: resourceAttrIdx, type: 0x01, val: w.xmlId }
      ], ln++),
      makeEnd(metaDataTagIdx, ln++),
      makeEnd(receiverTagIdx, ln++)
    );
  }

  const strBufs = strings.map((s) => {
    const b = Buffer.alloc(2 + s.length * 2 + 2);
    b.writeUInt16LE(s.length, 0);
    b.write(s, 2, 'utf16le');
    return b;
  });
  const strDataRaw = Buffer.concat(strBufs);
  const strData = Buffer.concat([strDataRaw, Buffer.alloc((4 - (strDataRaw.length % 4)) % 4, 0)]);
  const newStringsStart = spHeaderSz + strings.length * 4;
  const newSpSize = newStringsStart + strData.length;
  const newSp = Buffer.alloc(newSpSize);
  axml.copy(newSp, 0, 8, 8 + spHeaderSz);
  newSp.writeUInt32LE(newSpSize, 4);
  newSp.writeUInt32LE(strings.length, 8);
  newSp.writeUInt32LE(newStringsStart, 20);
  let curOff = 0;
  for (let i = 0; i < strBufs.length; i++) {
    newSp.writeUInt32LE(curOff, spHeaderSz + i * 4);
    curOff += strBufs[i].length;
  }
  strData.copy(newSp, newStringsStart);

  const newTail = Buffer.concat([
    tail.subarray(0, insertPermAt),
    ...permChunks,
    tail.subarray(insertPermAt, endAppAt),
    ...receiverChunks,
    tail.subarray(endAppAt)
  ]);

  const totalLen = 8 + newSp.length + newTail.length;
  const out = Buffer.alloc(totalLen);
  axml.copy(out, 0, 0, 8);
  out.writeUInt32LE(totalLen, 4);
  newSp.copy(out, 8);
  newTail.copy(out, 8 + newSp.length);
  return out;
}

module.exports = { patchResourcesArsc, buildWidgetXmlAndLayouts, patchManifestFull };
