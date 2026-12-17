# SKIT ERP++

Enhanced Android client for `https://erp.skit.ac.in/` with integrated **Gmail**, **Google Classroom**, header **Notifications**, **Auto System Dark/Light**, **Apple Glass UI**, **Anime Manga themes** (`Swords`, `Cars`, `Mecha`, `Ninja` + custom wallpaper), **Minimal Mode**, **4-Min Class Venue Alerts**, and an **In-App GitHub Auto-Updater**.

## Repository Layout
- `src/styles.css` — Master UI stylesheet
- `src/assets/erp/` — Modular UI, parsers, charts, schedule & updater logic
- `src/smali_dex3/` — Android WebView bridge (`MainActivity`, Google workspace dual-WebView overlay, native dark mode, in-app APK downloader & installer)
- `scripts/build.js` — Reproducible single-command APK builder & verifier
- `scripts/bump_version.js` — Bumps `version.json` and `nav-config.js` before pushing a new update
- `version.json` — Live update manifest polled by installed apps
- `SKIT-ERP-Plus.apk` — Latest signed release APK (`v2/v3`)

## Building Locally
```powershell
node scripts/build.js
```

## Releasing an App Update
1. Bump version: `node scripts/bump_version.js 3 1.2.0 "What's new..."`
2. Rebuild APK: `node scripts/build.js`
3. Commit and push via **GitHub Desktop** (`E:\AI\repo`).
Installed apps automatically detect the new `versionCode` in `version.json`, notify users in the header bell, and download/install `SKIT-ERP-Plus.apk` directly.
