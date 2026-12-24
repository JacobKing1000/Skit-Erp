const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const assert = require('assert');

const crcTable = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  crcTable[i] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

const apkPath = process.argv[2] || 'E:\\AI\\SKIT-ERP-Plus.apk';
const buf = fs.readFileSync(apkPath);

let eocdOffset = -1;
for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65558); i--) {
  if (buf.readUInt32LE(i) === 0x06054b50) { eocdOffset = i; break; }
}
assert(eocdOffset >= 0, 'EOCD present');

const cdCount = buf.readUInt16LE(eocdOffset + 10);
const cdOffset = buf.readUInt32LE(eocdOffset + 16);

let ptr = cdOffset;
let errors = 0;
let unalignedStored = 0;
let storedCount = 0;
let resInfo = null;
const files = new Map();

for (let i = 0; i < cdCount; i++) {
  if (buf.readUInt32LE(ptr) !== 0x02014b50) { errors++; break; }
  const method = buf.readUInt16LE(ptr + 10);
  const crc = buf.readUInt32LE(ptr + 16);
  const compSize = buf.readUInt32LE(ptr + 20);
  const uncompSize = buf.readUInt32LE(ptr + 24);
  const nameLen = buf.readUInt16LE(ptr + 28);
  const extraLen = buf.readUInt16LE(ptr + 30);
  const commentLen = buf.readUInt16LE(ptr + 32);
  const lfhOff = buf.readUInt32LE(ptr + 42);
  const name = buf.subarray(ptr + 46, ptr + 46 + nameLen).toString('utf8');
  ptr += 46 + nameLen + extraLen + commentLen;

  if (buf.readUInt32LE(lfhOff) !== 0x04034b50) { errors++; continue; }
  const lNameLen = buf.readUInt16LE(lfhOff + 26);
  const lExtraLen = buf.readUInt16LE(lfhOff + 28);
  const dataStart = lfhOff + 30 + lNameLen + lExtraLen;
  const compData = buf.subarray(dataStart, dataStart + compSize);

  let raw;
  try {
    raw = method === 0 ? compData : zlib.inflateRawSync(compData);
  } catch (err) {
    errors++;
    continue;
  }
  if (raw.length !== uncompSize || crc32(raw) !== crc) errors++;

  if (method === 0) {
    storedCount++;
    if (dataStart % 4 !== 0) unalignedStored++;
  }
  if (name === 'resources.arsc') {
    resInfo = { method, mod4: dataStart % 4, uncompSize };
    files.set(name, raw);
  }
  if (name.startsWith('assets/') || name.startsWith('res/') || name === 'classes3.dex' || name === 'AndroidManifest.xml') {
    files.set(name, raw);
  }
}

assert(resInfo && resInfo.method === 0 && resInfo.mod4 === 0, 'resources.arsc must be STORED (method=0) and 4-byte aligned (mod4=0)');
assert.strictEqual(errors, 0, 'Zero CRC/inflation errors');
assert.strictEqual(unalignedStored, 0, 'Zero unaligned STORED entries');

const bundleText = files.get('assets/skit-erp-plus.bundle.js').toString('utf8');
const appText = files.get('assets/erp/app.js').toString('utf8');
const dex3Buf = files.get('classes3.dex');
const manifestBuf = files.get('AndroidManifest.xml');
assert(manifestBuf && manifestBuf.readUInt16LE(0) === 0x0003 && manifestBuf.readUInt32LE(4) === manifestBuf.length, 'AndroidManifest.xml header length valid');
const spSz = manifestBuf.readUInt32LE(12);
let axOff = 8 + spSz;
while (axOff < manifestBuf.length) {
  const csz = manifestBuf.readUInt32LE(axOff + 4);
  assert(csz >= 8 && axOff + csz <= manifestBuf.length, 'Valid AXML chunk boundary');
  axOff += csz;
}
assert.strictEqual(axOff, manifestBuf.length, 'AXML chunks walk cleanly to EOF');
assert(manifestBuf.toString('utf16le').includes('android.permission.REQUEST_INSTALL_PACKAGES'), 'REQUEST_INSTALL_PACKAGES permission present for in-app installer');
assert(manifestBuf.toString('utf16le').includes('android.permission.USE_BIOMETRIC'), 'USE_BIOMETRIC permission present for App Lock');
assert(manifestBuf.toString('utf16le').includes('TimetableWidgetProvider') && manifestBuf.toString('utf16le').includes('NextClassWidgetProvider') && manifestBuf.toString('utf16le').includes('AttendanceWidgetProvider'), 'All 3 Home-Screen Widget receivers declared in manifest');
for (const wRes of ['res/xml/widget_timetable_info.xml', 'res/xml/widget_nextclass_info.xml', 'res/xml/widget_attendance_info.xml', 'res/layout/widget_timetable.xml', 'res/layout/widget_nextclass.xml', 'res/layout/widget_attendance.xml']) {
  assert(files.has(wRes), `Widget resource ${wRes} packaged in APK`);
}
const arscBuf = files.get('resources.arsc');
let arscOff = arscBuf.readUInt16LE(2);
while (arscOff < arscBuf.length) arscOff += arscBuf.readUInt32LE(arscOff + 4);
assert.strictEqual(arscOff, arscBuf.length, 'resources.arsc chunks walk cleanly to EOF');

const spHdr = manifestBuf.readUInt16LE(10);
const strCount = manifestBuf.readUInt32LE(16);
const strStart = manifestBuf.readUInt32LE(28);
const axStrings = [];
for (let i = 0; i < strCount; i++) {
  const off = 8 + strStart + manifestBuf.readUInt32LE(8 + spHdr + i * 4);
  const len = manifestBuf.readUInt16LE(off);
  axStrings.push(manifestBuf.subarray(off + 2, off + 2 + len * 2).toString('utf16le'));
}
let manVersionCode = null, manVersionName = null, appDebuggable = null, appCleartext = null;
let pAx = 8 + spSz;
while (pAx < manifestBuf.length) {
  const t = manifestBuf.readUInt16LE(pAx), csz = manifestBuf.readUInt32LE(pAx + 4);
  if (t === 0x0102) {
    const el = axStrings[manifestBuf.readUInt32LE(pAx + 20)];
    const cnt = manifestBuf.readUInt16LE(pAx + 28);
    for (let i = 0; i < cnt; i++) {
      const ao = pAx + 36 + i * 20;
      const attr = axStrings[manifestBuf.readUInt32LE(ao + 4)];
      const vd = manifestBuf.readInt32LE(ao + 16);
      if (el === 'manifest' && attr === 'versionCode') manVersionCode = vd;
      if (el === 'manifest' && attr === 'versionName') manVersionName = axStrings[vd];
      if (el === 'application' && attr === 'debuggable') appDebuggable = vd;
      if (el === 'application' && attr === 'usesCleartextTraffic') appCleartext = vd;
    }
  }
  pAx += csz;
}
const expectedVer = JSON.parse(fs.readFileSync(path.resolve(__dirname, '..', 'version.json'), 'utf8'));
assert.strictEqual(appDebuggable, 0, 'AndroidManifest <application> must have debuggable=false (0)');
assert.strictEqual(appCleartext, 0, 'AndroidManifest <application> must have usesCleartextTraffic=false (0)');
assert.strictEqual(manVersionCode, Number(expectedVer.versionCode), 'AndroidManifest versionCode matches version.json');
assert.strictEqual(manVersionName, expectedVer.versionName, 'AndroidManifest versionName matches version.json');

assert(appText.includes('root.SKITAndroid.isSystemDark'), 'Bundle/app.js uses SKITAndroid.isSystemDark()');
assert(appText.includes('data-open-modal="notifications"'), 'Header includes notification bell modal trigger');
assert(appText.includes('checkForAppUpdate'), 'Bundle includes GitHub repo update checker');
assert(appText.includes('buildGoogleWorkspaceThemeCss'), 'Bundle includes dynamic Gmail/Classroom theme generator');
assert(bundleText.includes('https://mail.google.com/'), 'Bundle includes Gmail integration');
assert(bundleText.includes('https://classroom.google.com/'), 'Bundle includes Google Classroom integration');
assert(bundleText.includes('erp-min-info-card'), 'Bundle includes minimal info card');
assert(bundleText.includes('grid-template-columns: repeat(2, 1fr)'), 'Bundle includes 2-col minimal dock');
assert(!appText.includes('1.0x NYAN'), '1.0x NYAN pill removed');
assert(dex3Buf.includes('isSystemDark'), 'classes3.dex contains native isSystemDark bridge method');
assert(dex3Buf.includes('showGoogleView'), 'classes3.dex contains native showGoogleView bridge method');
assert(dex3Buf.includes('downloadAndInstallUpdate'), 'classes3.dex contains native downloadAndInstallUpdate bridge method');
assert(dex3Buf.includes('shareText'), 'classes3.dex contains native shareText bridge method');
assert(dex3Buf.includes('UpdateTask'), 'classes3.dex contains in-app UpdateTask');
assert(dex3Buf.includes('persistErpSessionCookies'), 'classes3.dex contains persistErpSessionCookies');
assert(dex3Buf.includes('restoreErpSessionCookies'), 'classes3.dex contains restoreErpSessionCookies');
assert(dex3Buf.includes('gmailWebView'), 'classes3.dex contains separate gmailWebView field');
assert(dex3Buf.includes('classroomWebView'), 'classes3.dex contains separate classroomWebView field');
assert(dex3Buf.includes('setAlgorithmicDarkeningAllowed'), 'classes3.dex configures WebView native dark mode');
assert(dex3Buf.includes('GoogleWebViewClient'), 'classes3.dex contains GoogleWebViewClient');
assert(dex3Buf.includes('GoogleTask'), 'classes3.dex contains GoogleTask');
assert(dex3Buf.includes('setBarColors'), 'classes3.dex retains native setBarColors bridge method');
assert(dex3Buf.includes('triggerHaptic'), 'classes3.dex contains native triggerHaptic bridge method');
assert(dex3Buf.includes('setAppLockEnabled'), 'classes3.dex contains App Lock bridge methods');
assert(dex3Buf.includes('requestSensitiveUnlock'), 'classes3.dex contains Wi-Fi sensitive biometric unlock bridge');
assert(dex3Buf.includes('updateWidgetData'), 'classes3.dex contains Home-Screen Widget bridge');
assert(dex3Buf.includes('WidgetHelper'), 'classes3.dex contains WidgetHelper');
assert(dex3Buf.includes('WidgetChartRenderer'), 'classes3.dex contains graphical WidgetChartRenderer');
assert(dex3Buf.includes('setImageViewBitmap'), 'classes3.dex renders graphical Bitmap charts onto widgets');

console.log(JSON.stringify({
  apkPath,
  apkBytes: buf.length,
  entries: cdCount,
  storedCount,
  resourcesArsc: resInfo,
  errors,
  unalignedStored,
  versionCode: manVersionCode,
  versionName: manVersionName,
  debuggable: appDebuggable !== 0,
  usesCleartextTraffic: appCleartext !== 0,
  hasInstallPermission: manifestBuf.toString('utf16le').includes('REQUEST_INSTALL_PACKAGES'),
  hasIsSystemDarkInDex: dex3Buf.includes('isSystemDark'),
  hasGoogleBridgeInDex: dex3Buf.includes('showGoogleView'),
  hasInAppUpdaterBridge: dex3Buf.includes('downloadAndInstallUpdate'),
  hasSessionCookiePersistence: dex3Buf.includes('persistErpSessionCookies'),
  bundleSize: bundleText.length
}, null, 2));
