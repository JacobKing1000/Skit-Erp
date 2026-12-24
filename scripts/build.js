const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { execFileSync } = require('child_process');

const repoRoot = path.resolve(__dirname, '..');
const srcDir = path.join(repoRoot, 'src');
const buildDir = path.join(repoRoot, 'build');
const toolsDir = path.join(repoRoot, 'tools');
const baseApk = path.join(repoRoot, 'base', 'base.apk');

fs.mkdirSync(buildDir, { recursive: true });

// Locate java binary (PATH or portable JRE)
function findJava() {
  const candidates = [
    'java',
    path.join('C:', 'Users', 'chand', '.local', 'tools', 'jre17', 'jdk-17.0.21.1+2-jre', 'bin', 'java.exe')
  ];
  for (const c of candidates) {
    try {
      execFileSync(c, ['-version'], { stdio: 'ignore' });
      return c;
    } catch (_) {}
  }
  throw new Error('Java runtime not found');
}

const javaBin = findJava();

// 1. Compile CSS -> inject-styles.js & skit-erp-plus.bundle.js
const css = fs.readFileSync(path.join(srcDir, 'styles.css'), 'utf8');
const injectJs =
  '(function () {\n' +
  '  var css = ' + JSON.stringify(css) + ';\n' +
  "  var st = document.getElementById('skit-erp-plus-styles');\n" +
  '  if (!st) {\n' +
  "    st = document.createElement('style');\n" +
  "    st.id = 'skit-erp-plus-styles';\n" +
  '    (document.head || document.documentElement).appendChild(st);\n' +
  '  }\n' +
  '  st.textContent = css;\n' +
  '})();\n';
fs.writeFileSync(path.join(srcDir, 'assets', 'erp', 'inject-styles.js'), injectJs, 'utf8');

const mods = ['bg-art.js', 'nav-config.js', 'charts.js', 'schedule-engine.js', 'attendance-calc.js', 'erp-parser.js', 'views-core.js', 'views-more.js', 'app.js'];
const parts = ['(function () {\n  var INLINE_CSS = ' + JSON.stringify(css) + ';\n'];
for (const m of mods) {
  parts.push('// === ' + m + ' ===\n' + fs.readFileSync(path.join(srcDir, 'assets', 'erp', m), 'utf8') + '\n');
}
parts.push(
  "  if (window.SKIT_ERP && typeof window.SKIT_ERP.mount === 'function') {\n" +
  '    window.SKIT_ERP.mount({ inlineCss: INLINE_CSS });\n' +
  '  }\n})();\n'
);
fs.writeFileSync(path.join(srcDir, 'assets', 'skit-erp-plus.bundle.js'), parts.join('\n'), 'utf8');
console.log('1. Built JS bundle & styles');

// 2. Syntax check JS
for (const f of fs.readdirSync(path.join(srcDir, 'assets', 'erp'))) {
  if (f.endsWith('.js')) execFileSync(process.execPath, ['--check', path.join(srcDir, 'assets', 'erp', f)], { stdio: 'inherit' });
}
execFileSync(process.execPath, ['--check', path.join(srcDir, 'assets', 'skit-erp-plus.bundle.js')], { stdio: 'inherit' });
console.log('2. JS syntax checks passed');

// 3. Assemble classes3_patched.dex with smali.jar
const dexOut = path.join(buildDir, 'classes3_patched.dex');
execFileSync(javaBin, ['-jar', path.join(toolsDir, 'smali.jar'), 'a', '-a', '24', '-o', dexOut, path.join(srcDir, 'smali_dex3')], { stdio: 'inherit' });
console.log('3. Compiled classes3_patched.dex');

// 4. Binary ZIP repack + AndroidManifest.xml REQUEST_INSTALL_PACKAGES patch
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
function readZipEntries(buf) {
  let eocdOffset = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65558); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocdOffset = i; break; }
  }
  if (eocdOffset < 0) throw new Error('EOCD not found');
  const cdCount = buf.readUInt16LE(eocdOffset + 10);
  const cdOffset = buf.readUInt32LE(eocdOffset + 16);
  const entries = [];
  let ptr = cdOffset;
  for (let i = 0; i < cdCount; i++) {
    const method = buf.readUInt16LE(ptr + 10);
    const modTime = buf.readUInt16LE(ptr + 12);
    const modDate = buf.readUInt16LE(ptr + 14);
    const crc = buf.readUInt32LE(ptr + 16);
    const compSize = buf.readUInt32LE(ptr + 20);
    const uncompSize = buf.readUInt32LE(ptr + 24);
    const nameLen = buf.readUInt16LE(ptr + 28);
    const extraLen = buf.readUInt16LE(ptr + 30);
    const commentLen = buf.readUInt16LE(ptr + 32);
    const externalAttr = buf.readUInt32LE(ptr + 38);
    const localHeaderOffset = buf.readUInt32LE(ptr + 42);
    const name = buf.subarray(ptr + 46, ptr + 46 + nameLen).toString('utf8');
    ptr += 46 + nameLen + extraLen + commentLen;
    const lNameLen = buf.readUInt16LE(localHeaderOffset + 26);
    const lExtraLen = buf.readUInt16LE(localHeaderOffset + 28);
    const dataStart = localHeaderOffset + 30 + lNameLen + lExtraLen;
    entries.push({ name, method, modTime, modDate, crc, compSize, uncompSize, externalAttr, compData: buf.subarray(dataStart, dataStart + compSize) });
  }
  return entries;
}
function patchManifestForRelease(axml, versionMeta) {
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

  const permName = 'android.permission.REQUEST_INSTALL_PACKAGES';
  const hadInstallPerm = strings.includes(permName);
  const permIdx = hadInstallPerm ? strings.indexOf(permName) : strings.length;
  if (!hadInstallPerm) strings.push(permName);

  const vNameStr = versionMeta && versionMeta.versionName ? String(versionMeta.versionName) : '';
  const tail = Buffer.from(axml.subarray(8 + oldSpSize));
  const usesPermNameIdx = strings.indexOf('uses-permission');
  let p = 0, insertAt = -1, template80 = null;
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
              if (curVNameIdx >= 0 && curVNameIdx < strings.length) {
                strings[curVNameIdx] = vNameStr;
              }
            }
          } else if (elName === 'application') {
            if (attrName === 'debuggable' || attrName === 'usesCleartextTraffic') {
              tail.writeInt32LE(0, ao + 16);
            }
          }
        }
      }
      if (!hadInstallPerm && !template80 && tail.readUInt32LE(p + 20) === usesPermNameIdx && attrCount === 1 && csz === 56) {
        if (tail.readUInt16LE(p + 56) === 0x0103 && tail.readUInt32LE(p + 60) === 24) {
          template80 = Buffer.from(tail.subarray(p, p + 80));
          template80.writeUInt32LE(permIdx, 44);
          template80.writeUInt32LE(permIdx, 52);
          insertAt = p + 80;
        }
      }
    }
    p += csz;
  }
  if (!hadInstallPerm && (insertAt < 0 || !template80)) {
    throw new Error('Could not locate uses-permission chunk');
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

  const newTail = hadInstallPerm
    ? tail
    : Buffer.concat([tail.subarray(0, insertAt), template80, tail.subarray(insertAt)]);
  const totalLen = 8 + newSp.length + newTail.length;
  const out = Buffer.alloc(totalLen);
  axml.copy(out, 0, 0, 8);
  out.writeUInt32LE(totalLen, 4);
  newSp.copy(out, 8);
  newTail.copy(out, 8 + newSp.length);
  return out;
}

const { patchResourcesArsc, buildWidgetXmlAndLayouts, patchManifestFull } = require('./widgets_patch');

const versionMeta = JSON.parse(fs.readFileSync(path.join(repoRoot, 'version.json'), 'utf8'));
const replacements = new Map();
replacements.set('classes3.dex', fs.readFileSync(dexOut));
replacements.set('assets/skit-erp-plus.bundle.js', fs.readFileSync(path.join(srcDir, 'assets', 'skit-erp-plus.bundle.js')));
for (const f of fs.readdirSync(path.join(srcDir, 'assets', 'erp'))) {
  if (f.endsWith('.js')) replacements.set('assets/erp/' + f, fs.readFileSync(path.join(srcDir, 'assets', 'erp', f)));
}

const origEntries = readZipEntries(fs.readFileSync(baseApk));
const arscEntry = origEntries.find((x) => x.name === 'resources.arsc');
let widgetResMeta = null;
if (arscEntry) {
  const rawArsc = arscEntry.method === 0 ? arscEntry.compData : zlib.inflateRawSync(arscEntry.compData);
  widgetResMeta = patchResourcesArsc(rawArsc);
  replacements.set('resources.arsc', widgetResMeta.arsc);
  const wFiles = buildWidgetXmlAndLayouts(widgetResMeta);
  for (const [k, v] of wFiles.entries()) replacements.set(k, v);
}

const manifestEntry = origEntries.find((x) => x.name === 'AndroidManifest.xml');
if (manifestEntry) {
  const rawMan = manifestEntry.method === 0 ? manifestEntry.compData : zlib.inflateRawSync(manifestEntry.compData);
  replacements.set('AndroidManifest.xml', widgetResMeta ? patchManifestFull(rawMan, versionMeta, widgetResMeta) : patchManifestForRelease(rawMan, versionMeta));
}

const localParts = [], cdParts = [];
let offset = 0;
let defaultModTime = 0, defaultModDate = 0;
for (const e of origEntries) {
  if (!defaultModTime) { defaultModTime = e.modTime; defaultModDate = e.modDate; }
  if (/^META-INF\/.*\.(SF|RSA|DSA|EC)$/i.test(e.name) || e.name === 'META-INF/MANIFEST.MF') continue;
  let method = e.method, compData, uncompSize, crc;
  if (replacements.has(e.name)) {
    const raw = replacements.get(e.name);
    uncompSize = raw.length; crc = crc32(raw);
    if (e.name === 'resources.arsc') {
      method = 0;
      compData = raw;
    } else {
      method = 8;
      compData = zlib.deflateRawSync(raw, { level: 9 });
    }
    replacements.delete(e.name);
  } else {
    compData = e.compData; uncompSize = e.uncompSize; crc = e.crc;
  }
  const nameBuf = Buffer.from(e.name, 'utf8');
  let extraBuf = Buffer.alloc(0);
  if (method === 0) {
    const rem = (offset + 30 + nameBuf.length) % 4;
    if (rem !== 0) extraBuf = Buffer.alloc(4 - rem, 0);
  }
  const lfh = Buffer.alloc(30);
  lfh.writeUInt32LE(0x04034b50, 0); lfh.writeUInt16LE(20, 4); lfh.writeUInt16LE(method, 8);
  lfh.writeUInt16LE(e.modTime, 10); lfh.writeUInt16LE(e.modDate, 12);
  lfh.writeUInt32LE(crc, 14); lfh.writeUInt32LE(compData.length, 18); lfh.writeUInt32LE(uncompSize, 22);
  lfh.writeUInt16LE(nameBuf.length, 26); lfh.writeUInt16LE(extraBuf.length, 28);
  const localOffset = offset;
  localParts.push(lfh, nameBuf, extraBuf, compData);
  offset += lfh.length + nameBuf.length + extraBuf.length + compData.length;
  const cdh = Buffer.alloc(46);
  cdh.writeUInt32LE(0x02014b50, 0); cdh.writeUInt16LE(20, 4); cdh.writeUInt16LE(20, 6);
  cdh.writeUInt16LE(method, 10); cdh.writeUInt16LE(e.modTime, 12); cdh.writeUInt16LE(e.modDate, 14);
  cdh.writeUInt32LE(crc, 16); cdh.writeUInt32LE(compData.length, 20); cdh.writeUInt32LE(uncompSize, 24);
  cdh.writeUInt16LE(nameBuf.length, 28); cdh.writeUInt32LE(e.externalAttr, 38); cdh.writeUInt32LE(localOffset, 42);
  cdParts.push(cdh, nameBuf);
}
for (const [newName, raw] of replacements.entries()) {
  const uncompSize = raw.length, crc = crc32(raw), method = 8;
  const compData = zlib.deflateRawSync(raw, { level: 9 });
  const nameBuf = Buffer.from(newName, 'utf8');
  const lfh = Buffer.alloc(30);
  lfh.writeUInt32LE(0x04034b50, 0); lfh.writeUInt16LE(20, 4); lfh.writeUInt16LE(method, 8);
  lfh.writeUInt16LE(defaultModTime, 10); lfh.writeUInt16LE(defaultModDate, 12);
  lfh.writeUInt32LE(crc, 14); lfh.writeUInt32LE(compData.length, 18); lfh.writeUInt32LE(uncompSize, 22);
  lfh.writeUInt16LE(nameBuf.length, 26); lfh.writeUInt16LE(0, 28);
  const localOffset = offset;
  localParts.push(lfh, nameBuf, compData);
  offset += lfh.length + nameBuf.length + compData.length;
  const cdh = Buffer.alloc(46);
  cdh.writeUInt32LE(0x02014b50, 0); cdh.writeUInt16LE(20, 4); cdh.writeUInt16LE(20, 6);
  cdh.writeUInt16LE(method, 10); cdh.writeUInt16LE(defaultModTime, 12); cdh.writeUInt16LE(defaultModDate, 14);
  cdh.writeUInt32LE(crc, 16); cdh.writeUInt32LE(compData.length, 20); cdh.writeUInt32LE(uncompSize, 24);
  cdh.writeUInt16LE(nameBuf.length, 28); cdh.writeUInt32LE(0, 38); cdh.writeUInt32LE(localOffset, 42);
  cdParts.push(cdh, nameBuf);
}
const cdBuf = Buffer.concat(cdParts);
const eocd = Buffer.alloc(22);
eocd.writeUInt32LE(0x06054b50, 0);
eocd.writeUInt16LE(cdParts.length / 2, 8); eocd.writeUInt16LE(cdParts.length / 2, 10);
eocd.writeUInt32LE(cdBuf.length, 12); eocd.writeUInt32LE(offset, 16);

const unsignedApk = path.join(buildDir, 'unsigned.apk');
fs.writeFileSync(unsignedApk, Buffer.concat([...localParts, cdBuf, eocd]));

// 5. Sign APK via uber-apk-signer (dedicated release keystore when configured, else debug fallback)
const signedDir = path.join(buildDir, 'signed');
fs.rmSync(signedDir, { recursive: true, force: true });
fs.mkdirSync(signedDir, { recursive: true });
const localSigningCfgPath = 'E:\\AI\\personal\\keystore\\release-signing.json';
let signingCfg = null;
if (process.env.SKIT_KEYSTORE && fs.existsSync(process.env.SKIT_KEYSTORE)) {
  signingCfg = {
    keystorePath: process.env.SKIT_KEYSTORE,
    alias: process.env.SKIT_KEY_ALIAS || 'skitrelease',
    storePass: process.env.SKIT_STORE_PASS,
    keyPass: process.env.SKIT_KEY_PASS || process.env.SKIT_STORE_PASS
  };
} else if (fs.existsSync(localSigningCfgPath)) {
  signingCfg = JSON.parse(fs.readFileSync(localSigningCfgPath, 'utf8').replace(/^\uFEFF/, ''));
}
const signerArgs = ['-jar', path.join(toolsDir, 'uber-apk-signer-1.3.0.jar'), '--apks', unsignedApk, '--out', signedDir, '--allowResign'];
if (signingCfg && signingCfg.keystorePath && fs.existsSync(signingCfg.keystorePath)) {
  signerArgs.push('--ks', signingCfg.keystorePath, '--ksAlias', signingCfg.alias, '--ksPass', signingCfg.storePass, '--ksKeyPass', signingCfg.keyPass);
  console.log('Signing with release keystore:', signingCfg.keystorePath);
} else {
  console.log('WARNING: Release keystore not found; falling back to uber-apk-signer debug key');
}
execFileSync(javaBin, signerArgs, { stdio: 'inherit' });
const signedFile = fs.readdirSync(signedDir).find((f) => f.endsWith('.apk'));
const finalApk = path.join(repoRoot, 'SKIT-ERP-Plus.apk');
fs.copyFileSync(path.join(signedDir, signedFile), finalApk);
console.log('4. Signed APK written to', finalApk);

// 6. Audit final APK
execFileSync(process.execPath, [path.join(__dirname, 'audit_apk.js'), finalApk], { stdio: 'inherit' });
