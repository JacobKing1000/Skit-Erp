const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const code = Number(process.argv[2]);
const name = String(process.argv[3] || '').trim();
const notes = String(process.argv[4] || 'Bug fixes and improvements.').trim();
const slug = process.argv[5] ? String(process.argv[5]).trim() : '';

if (!code || !name) {
  console.error('Usage: node scripts/bump_version.js <versionCode> <versionName> [notes] [owner/repo]');
  process.exit(1);
}

const vPath = path.join(repoRoot, 'version.json');
const v = JSON.parse(fs.readFileSync(vPath, 'utf8'));
v.versionCode = code;
v.versionName = name;
v.notes = notes;
v.publishedAt = new Date().toISOString().slice(0, 10);
if (slug) v.apkUrl = `https://raw.githubusercontent.com/${slug}/main/SKIT-ERP-Plus.apk`;
fs.writeFileSync(vPath, JSON.stringify(v, null, 2) + '\n', 'utf8');

const navPath = path.join(repoRoot, 'src', 'assets', 'erp', 'nav-config.js');
let nav = fs.readFileSync(navPath, 'utf8');
nav = nav
  .replace(/(ERP\.APP_UPDATE\s*=\s*\{[\s\S]*?versionCode:\s*)\d+/, `$1${code}`)
  .replace(/(ERP\.APP_UPDATE\s*=\s*\{[\s\S]*?versionName:\s*)'[^']*'/, `$1'${name}'`);
if (slug) {
  nav = nav.replace(/(ERP\.APP_UPDATE\s*=\s*\{[\s\S]*?defaultRepo:\s*)'[^']*'/, `$1'${slug}'`);
}
fs.writeFileSync(navPath, nav, 'utf8');
console.log(`Updated version.json and nav-config.js -> v${name} (${code})`);
