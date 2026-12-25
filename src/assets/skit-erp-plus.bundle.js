(function () {
  var INLINE_CSS = ":root {\n  --studio-bg: #e2e8f0;\n  --navy: #040d2e;\n  --navy-2: #091747;\n  --navy-tile: rgba(255, 255, 255, 0.11);\n  --navy-border: rgba(255, 255, 255, 0.14);\n  --electric: #0066ff;\n  --electric-hover: #0052cc;\n  --electric-soft: #eaf2ff;\n  --bar-muted: #cbd5e1;\n\n  --bg: #f4f7fc;\n  --bg-elev: #ffffff;\n  --bg-soft: #f8fafd;\n  --bg-muted: #e6ecf5;\n  --text: #0b132b;\n  --text-muted: #475569;\n  --text-subtle: #64748b;\n  --border: #e5eaf3;\n\n  --primary: #0066ff;\n  --primary-hover: #0052cc;\n  --primary-soft: rgba(0, 102, 255, 0.1);\n  --accent: #0ea5e9;\n  --accent-soft: rgba(14, 165, 233, 0.12);\n  --danger: #ef4444;\n  --danger-soft: rgba(239, 68, 68, 0.12);\n  --warn: #f59e0b;\n  --warn-soft: rgba(245, 158, 11, 0.13);\n  --success: #10b981;\n  --success-soft: rgba(16, 185, 129, 0.13);\n\n  --shadow-phone: 0 24px 64px rgba(4, 13, 46, 0.22);\n  --shadow-sm: 0 2px 8px rgba(11, 19, 43, 0.05);\n  --shadow-md: 0 12px 28px rgba(11, 19, 43, 0.12);\n  --radius: 20px;\n  --radius-sm: 12px;\n  --bottombar-h: 72px;\n}\n\n[data-theme=\"dark\"] {\n  --studio-bg: #000000;\n  --navy: #000000;\n  --navy-2: #09090b;\n  --navy-tile: rgba(255, 255, 255, 0.08);\n  --navy-border: rgba(255, 255, 255, 0.13);\n  --bg: #000000;\n  --bg-elev: #0b0b0e;\n  --bg-soft: #141418;\n  --bg-muted: #1e1e24;\n  --text: #ffffff;\n  --text-muted: #d4d4d8;\n  --text-subtle: #a1a1aa;\n  --border: rgba(255, 255, 255, 0.11);\n  --electric-soft: rgba(0, 102, 255, 0.2);\n  --bar-muted: #27272a;\n  --shadow-phone: 0 24px 64px rgba(0, 0, 0, 0.85);\n  --shadow-sm: 0 2px 10px rgba(0, 0, 0, 0.45);\n  --shadow-md: 0 14px 32px rgba(0, 0, 0, 0.7);\n}\n\n[data-theme=\"dark\"] #skit-erp-plus-root {\n  border-color: #1c1c21;\n}\n\n[data-theme=\"dark\"] .erp-sheet {\n  border-top: 1px solid rgba(255, 255, 255, 0.11);\n}\n\n[data-theme=\"dark\"] .erp-card-dark {\n  background: linear-gradient(155deg, #0b0b0e, #000000);\n}\n\n[data-theme=\"dark\"] .erp-toast {\n  background: #141418;\n  border: 1px solid rgba(255, 255, 255, 0.14);\n}\n\nbody.skit-erp-plus-active > :not(#skit-erp-plus-root):not(.erp-toast-wrap):not(.erp-anime-slash):not(.erp-nyan-overlay) {\n  display: none !important;\n}\n\n.erp-sync-bar {\n  height: 2.5px;\n  width: 100%;\n  background: linear-gradient(90deg, transparent, var(--electric), #38bdf8, transparent);\n  background-size: 200% 100%;\n  animation: erpSyncSlide 1.1s linear infinite;\n}\n\n@keyframes erpSyncSlide {\n  0% { background-position: 200% 0; }\n  100% { background-position: -200% 0; }\n}\n\n#skit-erp-plus-root,\n#skit-erp-plus-root * {\n  box-sizing: border-box;\n  -webkit-tap-highlight-color: transparent;\n  scrollbar-width: none;\n  -ms-overflow-style: none;\n}\n\n#skit-erp-plus-root::-webkit-scrollbar,\n#skit-erp-plus-root *::-webkit-scrollbar,\nhtml::-webkit-scrollbar,\nbody::-webkit-scrollbar {\n  display: none;\n  width: 0;\n  height: 0;\n}\n\nhtml, body {\n  margin: 0;\n  padding: 0;\n  height: 100%;\n  background: var(--studio-bg);\n  color: var(--text);\n  font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Display\", \"Segoe UI\", Roboto, \"Inter\", sans-serif;\n  line-height: 1.4;\n  overflow: hidden;\n  overscroll-behavior: none;\n}\n\n/* Phone-sized mobile app shell centered on larger viewports */\n#skit-erp-plus-root {\n  height: 100dvh;\n  width: 100%;\n  max-width: 440px;\n  margin: 0 auto;\n  background: var(--bg);\n  color: var(--text);\n  display: flex;\n  flex-direction: column;\n  position: relative;\n  overflow: hidden;\n  box-shadow: var(--shadow-phone);\n}\n\n#skit-erp-plus-root.is-wide {\n  max-width: 1020px;\n}\n\n@media (min-width: 520px) and (pointer: fine) and (min-height: 580px) {\n  body {\n    padding: 14px 0;\n  }\n  #skit-erp-plus-root {\n    height: calc(100dvh - 28px);\n    border-radius: 34px;\n    overflow: hidden;\n    border: 6px solid #0f172a;\n  }\n}\n\n/* Full-bleed responsive layout on touch devices & phone landscape */\n@media (pointer: coarse), (max-height: 580px) {\n  html, body {\n    height: 100% !important;\n    max-height: 100% !important;\n    overflow: hidden !important;\n    overscroll-behavior: none !important;\n    padding: 0 !important;\n  }\n  #skit-erp-plus-root {\n    position: fixed;\n    inset: 0;\n    width: 100%;\n    height: 100%;\n    max-width: 100%;\n    border: none;\n    border-radius: 0;\n    box-shadow: none;\n  }\n}\n\n.erp-ico {\n  flex-shrink: 0;\n  display: inline-block;\n  vertical-align: middle;\n}\n\n/* Midnight Navy Top App Header (inspired by reference screenshot) */\n.erp-topbar {\n  background: var(--navy);\n  color: #ffffff;\n  padding: 14px 16px 10px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  flex-shrink: 0;\n}\n\n.erp-topbar-left {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n  flex: 1;\n}\n\n.erp-top-avatar {\n  position: relative;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  background: linear-gradient(135deg, #1d72ff, #0ea5e9);\n  color: #fff;\n  font-weight: 800;\n  font-size: 13px;\n  display: grid;\n  place-items: center;\n  border: 2px solid rgba(255, 255, 255, 0.25);\n  cursor: pointer;\n  flex-shrink: 0;\n  overflow: hidden;\n  padding: 0;\n}\n\n.erp-av-stage {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  z-index: 1;\n}\n\n.erp-av-stage svg {\n  width: 100%;\n  height: 100%;\n  display: block;\n}\n\n.erp-av-label {\n  position: relative;\n  z-index: 2;\n  font-size: 11px;\n  font-weight: 900;\n  letter-spacing: 0.02em;\n  line-height: 1;\n  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.92), 0 0 8px rgba(0, 0, 0, 0.78);\n  padding: 2px 4px;\n  border-radius: 6px;\n  background: rgba(8, 10, 18, 0.34);\n}\n\n.erp-top-avatar img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n\n.erp-top-title {\n  font-size: 16px;\n  font-weight: 700;\n  color: #ffffff;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.erp-topbar-actions {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-shrink: 0;\n}\n\n.erp-icon-btn {\n  position: relative;\n  width: 36px;\n  height: 36px;\n  border-radius: 12px;\n  border: 1px solid var(--navy-border);\n  background: var(--navy-tile);\n  color: #ffffff;\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n\n.erp-icon-btn:hover {\n  background: rgba(255, 255, 255, 0.2);\n}\n\n.erp-icon-btn-light {\n  border: 1px solid var(--border);\n  background: var(--bg-soft);\n  color: var(--text);\n}\n\n.erp-badge-count {\n  position: absolute;\n  top: -4px;\n  right: -4px;\n  min-width: 17px;\n  height: 17px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background: #ef4444;\n  color: #fff;\n  font-size: 10px;\n  font-weight: 800;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border: 2px solid var(--navy);\n}\n.erp-notif-btn.active {\n  background: var(--electric);\n  border-color: transparent;\n  color: #ffffff;\n}\n.erp-notif-badge {\n  position: absolute;\n  top: -4px;\n  right: -4px;\n  min-width: 16px;\n  height: 16px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background: #ef4444;\n  color: #ffffff;\n  font-size: 9.5px;\n  font-weight: 800;\n  line-height: 16px;\n  text-align: center;\n  border: 1.5px solid var(--navy);\n  pointer-events: none;\n}\n\n#skit-erp-plus-root.is-workspace .erp-main {\n  padding: 0 !important;\n  overflow: hidden !important;\n  display: flex;\n  flex-direction: column;\n}\n.erp-gwrap-shell {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  background: var(--bg);\n}\n.erp-gwrap-bar {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  padding: 5px 10px;\n  background: var(--bg-elev);\n  border-bottom: 1px solid var(--border);\n}\n.erp-gwrap-left {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  flex: 1;\n  overflow: hidden;\n}\n.erp-gwrap-title {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.erp-gwrap-zoom {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n}\n.erp-gwrap-zoom .erp-btn-sm {\n  padding: 4px 7px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.erp-gwrap-actions {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  flex-shrink: 0;\n}\n.erp-gwrap-bar .is-dim {\n  opacity: 0.45;\n  pointer-events: none;\n}\n.erp-gwrap-stage {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--bg);\n}\n[data-palette=\"apple\"] .erp-gwrap-bar {\n  background: rgba(255, 255, 255, 0.84);\n  backdrop-filter: blur(8px) saturate(140%);\n  -webkit-backdrop-filter: blur(8px) saturate(140%);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-gwrap-bar {\n  background: rgba(15, 23, 42, 0.76);\n}\n[data-palette=\"anime\"] .erp-gwrap-bar {\n  border-bottom: 1px solid var(--border);\n}\n@media (max-width: 480px) {\n  .erp-gwrap-actions .erp-pill {\n    display: none;\n  }\n}\n\n.erp-mode-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 9px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 700;\n  background: var(--navy-tile);\n  color: #dbeafe;\n  border: 1px solid var(--navy-border);\n  cursor: pointer;\n  white-space: nowrap;\n}\n\n.erp-mode-pill.is-live {\n  background: rgba(16, 185, 129, 0.22);\n  color: #6ee7b7;\n  border-color: rgba(16, 185, 129, 0.4);\n}\n\n.erp-mode-pill.is-offline {\n  background: rgba(239, 68, 68, 0.2);\n  color: #fca5a5;\n  border-color: rgba(239, 68, 68, 0.4);\n}\n\n.erp-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n}\n\n/* Main Scrollable Phone Stage */\n.erp-main {\n  flex: 1 1 0%;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  overflow-y: auto;\n  overflow-x: hidden;\n  overscroll-behavior-y: contain;\n  -webkit-overflow-scrolling: touch;\n  background: var(--bg);\n  scrollbar-width: none;\n}\n\n/* Midnight Navy Hero Section above the curved sheet */\n.erp-navy-hero {\n  background: var(--navy);\n  color: #ffffff;\n  padding: 8px 18px 42px;\n  margin-bottom: -24px;\n  text-align: center;\n  flex-shrink: 0;\n}\n\n.erp-navy-eyebrow {\n  font-size: 12px;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.65);\n  margin-bottom: 4px;\n}\n\n.erp-navy-metric {\n  font-size: 30px;\n  font-weight: 800;\n  letter-spacing: -0.03em;\n  color: #ffffff;\n  margin: 0 0 4px;\n  font-variant-numeric: tabular-nums;\n}\n\n.erp-navy-sub {\n  font-size: 12.5px;\n  color: rgba(255, 255, 255, 0.72);\n  margin-bottom: 18px;\n}\n\n/* Reference-style 3-4 Square Translucent Quick Action Tiles */\n.erp-action-tiles {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 10px;\n  max-width: 360px;\n  margin: 0 auto;\n}\n\n.erp-action-tile {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  background: transparent;\n  border: none;\n  color: #ffffff;\n  font-size: 11.5px;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 0;\n}\n\n.erp-action-tile > span:last-child {\n  color: rgba(255, 255, 255, 0.92);\n}\n\n.erp-action-box {\n  width: 54px;\n  height: 54px;\n  border-radius: 16px;\n  background: var(--navy-tile);\n  border: 1px solid var(--navy-border);\n  display: grid;\n  place-items: center;\n  color: #ffffff;\n  transition: transform 0.12s ease, background 0.15s ease;\n}\n\n.erp-action-tile:hover .erp-action-box {\n  background: rgba(255, 255, 255, 0.2);\n  transform: translateY(-1px);\n}\n\n/* Curved Elevated White/Dark Sheet */\n.erp-sheet {\n  flex: 1;\n  position: relative;\n  z-index: 2;\n  background: var(--bg);\n  color: var(--text);\n  border-radius: 28px 28px 0 0;\n  padding: 18px 16px 24px;\n  min-width: 0;\n  box-shadow: none;\n  contain: layout style;\n}\n\n.erp-navy-hero + .erp-sheet {\n  box-shadow: none;\n}\n\n/* Inner Page Header (for subpages inside sheet) */\n.erp-page-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-bottom: 14px;\n}\n\n.erp-h1 {\n  margin: 0;\n  font-size: 20px;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n}\n\n.erp-subtitle {\n  margin: 2px 0 0;\n  font-size: 12.5px;\n  color: var(--text-subtle);\n}\n\n/* Cards & Lists */\n.erp-card {\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  padding: 15px;\n  box-shadow: var(--shadow-sm);\n  margin-bottom: 12px;\n  min-width: 0;\n  contain: layout style;\n}\n\n.erp-card-dark {\n  background: linear-gradient(155deg, #091747, #040d2e);\n  color: #ffffff;\n  border: 1px solid var(--navy-border);\n  border-radius: var(--radius);\n  padding: 16px;\n  margin-bottom: 12px;\n}\n\n.erp-card-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 12px;\n}\n\n.erp-card-title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  gap: 7px;\n}\n\n.erp-list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.erp-list-item {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 11px;\n  padding: 12px 13px;\n  border-radius: 15px;\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n  min-width: 0;\n  font-family: inherit;\n  text-align: left;\n  color: var(--text);\n}\n\n.erp-list-item.is-featured {\n  background: var(--electric-soft);\n  border-color: rgba(0, 102, 255, 0.25);\n}\n\n/* Live Timetable Status Colors (Green = 10m before, Yellow = 2m before, Red = Started) */\n.erp-list-item.is-class-green {\n  background: rgba(16, 185, 129, 0.12);\n  border-color: rgba(16, 185, 129, 0.45);\n  box-shadow: inset 4px 0 0 #10b981;\n}\n.erp-list-item.is-class-yellow {\n  background: rgba(245, 158, 11, 0.14);\n  border-color: rgba(245, 158, 11, 0.5);\n  box-shadow: inset 4px 0 0 #f59e0b;\n}\n.erp-list-item.is-class-red {\n  background: rgba(239, 68, 68, 0.13);\n  border-color: rgba(239, 68, 68, 0.5);\n  box-shadow: inset 4px 0 0 #ef4444;\n}\n.erp-list-item.is-class-ended {\n  opacity: 0.62;\n}\n\n.erp-legend-pills {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-bottom: 10px;\n}\n\n.erp-legend-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 9px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 700;\n  background: var(--bg-soft);\n  border: 1px solid var(--border);\n  color: var(--text-muted);\n}\n\n.erp-dot-color {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  display: inline-block;\n}\n\n.erp-alert-dd-wrap {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.erp-alert-dd-btn {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 10px 12px;\n  border-radius: 12px;\n  border: 1px solid var(--border);\n  background: var(--bg-soft);\n  color: var(--text);\n  font-family: inherit;\n  font-size: 12.5px;\n  font-weight: 600;\n  cursor: pointer;\n  text-align: left;\n}\n.erp-alert-dd-label {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  min-width: 0;\n  flex-wrap: wrap;\n}\n.erp-alert-dd-chev {\n  display: inline-flex;\n  color: var(--text-subtle);\n  transition: transform 0.16s ease;\n}\n.erp-alert-dd-btn.is-open .erp-alert-dd-chev {\n  transform: rotate(90deg);\n}\n.erp-alert-dd-menu {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  max-height: 185px;\n  overflow-y: auto;\n  padding: 6px;\n  border-radius: 12px;\n  border: 1px solid var(--border);\n  background: var(--bg-soft);\n  animation: erpCardIn 0.16s ease-out both;\n}\n.erp-alert-dd-opt {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 9px 11px;\n  border-radius: 9px;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--text-muted);\n  font-family: inherit;\n  font-size: 12.5px;\n  font-weight: 600;\n  cursor: pointer;\n  text-align: left;\n}\n.erp-alert-dd-opt.is-selected {\n  background: var(--electric-soft);\n  border-color: var(--electric);\n  color: var(--text);\n  font-weight: 700;\n}\n.erp-alert-dd-check {\n  width: 18px;\n  height: 18px;\n  border-radius: 6px;\n  border: 1.5px solid var(--border);\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n  color: #ffffff;\n}\n.erp-alert-dd-opt.is-selected .erp-alert-dd-check {\n  background: var(--electric);\n  border-color: var(--electric);\n}\n\n.erp-list-item.clickable {\n  cursor: pointer;\n}\n\n.erp-list-icon {\n  width: 38px;\n  height: 38px;\n  border-radius: 12px;\n  background: var(--bg-soft);\n  color: var(--electric);\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n  border: 1px solid var(--border);\n}\n\n.erp-item-main {\n  min-width: 0;\n  flex: 1;\n}\n\n.erp-item-title {\n  font-size: 13.5px;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0 0 2px;\n  word-break: break-word;\n}\n\n.erp-item-meta {\n  font-size: 12px;\n  color: var(--text-subtle);\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  align-items: center;\n  word-break: break-word;\n}\n\n/* Grids (phone-friendly 1-col or 2-col compact) */\n.erp-grid {\n  display: grid;\n  gap: 10px;\n}\n.erp-grid-2 {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.erp-grid-3 {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n@media (max-width: 400px) {\n  .erp-grid-3 {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n\n/* Signature Bottom Navigation Bar (like reference screenshot!) */\n.erp-bottomnav {\n  flex-shrink: 0;\n  z-index: 42;\n  height: calc(var(--bottombar-h) + env(safe-area-inset-bottom, 0px));\n  padding-bottom: env(safe-area-inset-bottom, 0px);\n  background: var(--bg-elev);\n  border-top: 1px solid var(--border);\n  display: grid;\n  grid-template-columns: repeat(5, 1fr);\n  align-items: center;\n  padding-inline: 8px;\n}\n\n.erp-bottom-btn {\n  border: none;\n  background: transparent;\n  color: var(--text-subtle);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 3px;\n  font-size: 10.5px;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 4px 0;\n}\n\n.erp-bottom-icon {\n  width: 40px;\n  height: 40px;\n  border-radius: 13px;\n  display: grid;\n  place-items: center;\n  transition: background 0.15s ease, color 0.15s ease, transform 0.12s ease;\n}\n\n.erp-bottom-btn.active .erp-bottom-icon {\n  background: var(--electric);\n  color: #ffffff;\n  box-shadow: 0 6px 16px rgba(0, 102, 255, 0.35);\n}\n\n.erp-bottom-btn.active {\n  color: var(--electric);\n}\n\n/* Overlay Slide-Over App Drawer */\n.erp-sidebar-backdrop {\n  display: none;\n}\n.erp-sidebar-backdrop.open {\n  display: block;\n  position: fixed;\n  inset: 0;\n  background: rgba(4, 10, 32, 0.72);\n  z-index: 80;\n}\n\n.erp-sidebar {\n  position: fixed;\n  top: 0;\n  left: 0;\n  bottom: 0;\n  width: min(86vw, 315px);\n  background: var(--bg-elev);\n  border-right: 1px solid var(--border);\n  z-index: 85;\n  display: flex;\n  flex-direction: column;\n  transform: translateX(-105%);\n  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);\n  box-shadow: var(--shadow-md);\n}\n\n.erp-sidebar.open {\n  transform: translateX(0);\n}\n\n.erp-sidebar-header {\n  padding: 14px;\n  background: var(--navy);\n  color: #fff;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.erp-sidebar-top-mobile {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n\n.erp-sidebar-nav {\n  flex: 1;\n  overflow-y: auto;\n  padding: 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n\n.erp-nav-group-label {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  color: var(--text-subtle);\n  padding: 0 8px 4px;\n}\n\n.erp-nav-item {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 9px 11px;\n  border-radius: 11px;\n  border: none;\n  background: transparent;\n  color: var(--text-muted);\n  font-size: 13.5px;\n  font-weight: 600;\n  text-align: left;\n  cursor: pointer;\n}\n\n.erp-nav-item:hover {\n  background: var(--bg-soft);\n  color: var(--text);\n}\n\n.erp-nav-item.active {\n  background: var(--electric-soft);\n  color: var(--electric);\n}\n\n.erp-sidebar-footer {\n  padding: 12px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n/* Charts & Graphic Components */\n.erp-chart-donut-wrap {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  flex-wrap: wrap;\n}\n\n.erp-donut-svg {\n  flex-shrink: 0;\n}\n\n.erp-donut-val {\n  font-size: 16px;\n  font-weight: 800;\n  font-variant-numeric: tabular-nums;\n  fill: var(--text);\n}\n\n.erp-donut-val.is-compact {\n  font-size: 13.5px;\n}\n\n.erp-donut-lbl {\n  font-size: 10px;\n  font-weight: 600;\n  fill: var(--text-subtle);\n}\n\n.erp-chart-legend {\n  flex: 1;\n  min-width: 150px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.erp-legend-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12.5px;\n}\n\n.erp-legend-dot {\n  width: 10px;\n  height: 10px;\n  border-radius: 4px;\n  flex-shrink: 0;\n}\n\n.erp-legend-name {\n  color: var(--text-muted);\n  font-size: 12px;\n  line-height: 1.25;\n  flex: 1;\n}\n\n.erp-legend-val {\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  color: var(--text);\n}\n\n/* Attendance Calculator & Share QR UI */\n.erp-calc-grid {\n  display: grid;\n  grid-template-columns: 0.9fr 1.1fr;\n  gap: 10px;\n  align-items: end;\n  margin-bottom: 12px;\n}\n.erp-calc-input {\n  height: 40px;\n  padding: 8px 12px;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n}\n.erp-seg-group {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 4px;\n  height: 40px;\n  padding: 3px;\n  border-radius: 12px;\n  border: 1px solid var(--border);\n  background: var(--bg-soft);\n}\n.erp-seg-btn {\n  border: none;\n  border-radius: 9px;\n  background: transparent;\n  color: var(--text-muted);\n  font-family: inherit;\n  font-size: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  padding: 0 6px;\n  white-space: nowrap;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.erp-seg-btn.active {\n  background: var(--electric);\n  color: #ffffff;\n  box-shadow: 0 2px 8px rgba(0, 102, 255, 0.22);\n}\n.erp-calc-summary-foot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-top: 12px;\n  padding-top: 10px;\n  border-top: 1px solid var(--border);\n  font-size: 12.5px;\n  color: var(--text-subtle);\n}\n.erp-calc-summary-foot b {\n  color: var(--text);\n}\n\n.erp-qr-panel {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 7px;\n  padding: 12px;\n  margin-bottom: 10px;\n  border-radius: 14px;\n  background: var(--bg-soft);\n  border: 1px solid var(--border);\n}\n.erp-qr-box {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 8px;\n  border-radius: 12px;\n  background: #ffffff;\n  border: 1px solid rgba(15, 23, 42, 0.08);\n  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.08);\n}\n.erp-qr-box svg {\n  display: block;\n}\n.erp-qr-caption {\n  font-size: 11.5px;\n  font-weight: 700;\n  color: var(--text-muted);\n  text-align: center;\n}\n\n.erp-person-hero {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  gap: 8px;\n  padding: 6px 0 14px;\n}\n.erp-person-photo {\n  width: 148px;\n  height: 148px;\n  border-radius: 22px;\n  object-fit: cover;\n  border: 2px solid var(--border);\n  background: var(--bg-soft);\n  box-shadow: var(--shadow-md);\n}\n.erp-person-name {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text);\n  line-height: 1.25;\n}\n.erp-person-badges {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 6px;\n}\n\n.erp-dir-info-card {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 12px;\n  margin-bottom: 10px;\n  border-radius: 14px;\n  background: var(--primary-soft);\n  border: 1px solid var(--electric-soft);\n}\n.erp-dir-info-ico {\n  width: 32px;\n  height: 32px;\n  border-radius: 10px;\n  background: var(--electric);\n  color: #ffffff;\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n}\n.erp-dir-info-copy {\n  min-width: 0;\n  flex: 1;\n}\n.erp-dir-info-title {\n  font-size: 12.5px;\n  font-weight: 800;\n  color: var(--text);\n}\n.erp-dir-info-sub {\n  font-size: 11.5px;\n  color: var(--text-muted);\n  line-height: 1.35;\n}\n\n.erp-cache-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 10px;\n  border-radius: 999px;\n  background: var(--warn-soft);\n  color: var(--warn);\n  font-size: 11px;\n  font-weight: 700;\n  margin-bottom: 8px;\n}\n\n.erp-att-drop-card {\n  border-radius: 16px;\n  padding: 12px 13px;\n  margin-bottom: 12px;\n  background: var(--danger-soft);\n  border: 1px solid rgba(239, 68, 68, 0.35);\n}\n.erp-att-drop-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 6px;\n}\n.erp-att-drop-title {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--danger);\n}\n.erp-att-drop-body {\n  font-size: 12px;\n  color: var(--text);\n  line-height: 1.4;\n}\n.erp-att-drop-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-top: 8px;\n}\n.erp-att-drop-chip {\n  font-size: 11px;\n  font-weight: 700;\n  padding: 4px 8px;\n  border-radius: 999px;\n  background: var(--bg-elev);\n  color: var(--danger);\n  border: 1px solid rgba(239, 68, 68, 0.3);\n}\n\n.erp-thresh-pills {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n  margin-top: 8px;\n}\n\n/* Vertical Column Chart */\n.erp-vbar-chart {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 8px;\n  padding-top: 16px;\n}\n\n.erp-vbar-col {\n  flex: 1;\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 5px;\n  min-width: 0;\n}\n\n.erp-vbar-num {\n  font-size: 10.5px;\n  font-weight: 700;\n  color: var(--text-subtle);\n}\n\n.erp-vbar-col.is-active .erp-vbar-num {\n  color: var(--electric);\n}\n\n.erp-vbar-track {\n  flex: 1;\n  width: 100%;\n  max-width: 26px;\n  border-radius: 8px;\n  background: var(--bg-soft);\n  display: flex;\n  align-items: flex-end;\n  overflow: hidden;\n}\n\n.erp-vbar-fill {\n  width: 100%;\n  border-radius: 8px;\n  transition: height 0.3s ease;\n}\n\n.erp-vbar-lbl {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-subtle);\n}\n\n.erp-vbar-col.is-active .erp-vbar-lbl {\n  color: var(--electric);\n}\n\n/* Horizontal Comparison Bars */\n.erp-hbar-list {\n  display: flex;\n  flex-direction: column;\n  gap: 11px;\n}\n\n.erp-hbar-top {\n  display: flex;\n  justify-content: space-between;\n  gap: 8px;\n  font-size: 12.5px;\n  margin-bottom: 5px;\n}\n\n.erp-hbar-name {\n  font-weight: 600;\n  color: var(--text);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.erp-hbar-val {\n  font-weight: 800;\n  color: var(--text);\n  flex-shrink: 0;\n}\n\n.erp-hbar-track {\n  position: relative;\n  width: 100%;\n  height: 9px;\n  border-radius: 999px;\n  background: var(--bg-muted);\n  overflow: visible;\n}\n\n.erp-hbar-fill {\n  height: 100%;\n  border-radius: 999px;\n}\n\n.erp-hbar-thresh {\n  position: absolute;\n  top: -3px;\n  bottom: -3px;\n  width: 2px;\n  background: var(--danger);\n  border-radius: 2px;\n}\n\n/* Day Timeline Strip */\n.erp-day-strip-wrap {\n  margin-bottom: 12px;\n}\n.erp-day-strip {\n  display: flex;\n  gap: 3px;\n  height: 10px;\n  border-radius: 999px;\n  overflow: hidden;\n  background: var(--bg-muted);\n}\n.erp-day-seg {\n  height: 100%;\n  border-radius: 4px;\n}\n.erp-day-strip-meta {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-top: 6px;\n  font-size: 11.5px;\n  color: var(--text-subtle);\n}\n.erp-dot-sm {\n  display: inline-block;\n  width: 8px;\n  height: 8px;\n  border-radius: 3px;\n  margin-right: 4px;\n}\n\n/* Buttons, Pills, Inputs, Tabs */\n.erp-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 10px 15px;\n  border-radius: 13px;\n  border: 1px solid var(--border);\n  background: var(--bg-elev);\n  color: var(--text);\n  font-size: 13px;\n  font-weight: 700;\n  font-family: inherit;\n  cursor: pointer;\n  text-decoration: none;\n  white-space: nowrap;\n}\n\n.erp-btn-primary {\n  background: var(--electric);\n  border-color: var(--electric);\n  color: #ffffff;\n  box-shadow: 0 6px 16px rgba(0, 102, 255, 0.25);\n}\n\n.erp-btn-danger {\n  background: var(--danger-soft);\n  border-color: transparent;\n  color: var(--danger);\n}\n\n.erp-btn-sm {\n  padding: 6px 11px;\n  font-size: 12px;\n  border-radius: 10px;\n}\n\n.erp-btn-block {\n  width: 100%;\n}\n\n.erp-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 9px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 700;\n  background: var(--bg-muted);\n  color: var(--text-muted);\n  white-space: nowrap;\n}\n.erp-pill.primary { background: var(--primary-soft); color: var(--primary); }\n.erp-pill.accent { background: var(--accent-soft); color: var(--accent); }\n.erp-pill.danger { background: var(--danger-soft); color: var(--danger); }\n.erp-pill.warn { background: var(--warn-soft); color: var(--warn); }\n.erp-pill.success { background: var(--success-soft); color: var(--success); }\n\n.erp-input-wrap {\n  position: relative;\n  display: flex;\n  align-items: center;\n}\n.erp-input-wrap .erp-ico {\n  position: absolute;\n  left: 11px;\n  color: var(--text-subtle);\n  pointer-events: none;\n}\n\n.erp-input,\n.erp-select,\n.erp-textarea {\n  width: 100%;\n  border: 1px solid var(--border);\n  background: var(--bg-soft);\n  color: var(--text);\n  border-radius: 12px;\n  padding: 10px 12px;\n  font-size: 14px;\n  font-family: inherit;\n  outline: none;\n}\n.erp-input-wrap .erp-input { padding-left: 34px; }\n.erp-input:focus, .erp-select:focus, .erp-textarea:focus {\n  border-color: var(--electric);\n  box-shadow: 0 0 0 3px var(--primary-soft);\n}\n\n.erp-tabs {\n  display: flex;\n  gap: 6px;\n  overflow-x: auto;\n  padding-bottom: 4px;\n  margin-bottom: 12px;\n  scrollbar-width: none;\n}\n.erp-tabs::-webkit-scrollbar { display: none; }\n\n.erp-tab {\n  padding: 7px 13px;\n  border-radius: 999px;\n  border: 1px solid var(--border);\n  background: var(--bg-elev);\n  color: var(--text-muted);\n  font-size: 12.5px;\n  font-weight: 700;\n  cursor: pointer;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.erp-tab.active {\n  background: var(--electric);\n  border-color: var(--electric);\n  color: #fff;\n}\n\n.erp-callout {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 11px 13px;\n  border-radius: 14px;\n  background: var(--danger-soft);\n  color: var(--danger);\n  font-size: 12.5px;\n  font-weight: 700;\n  cursor: pointer;\n  margin-bottom: 8px;\n}\n.erp-callout.info {\n  background: var(--electric-soft);\n  color: var(--electric);\n}\n\n/* Reference Screen 3: Midnight Navy QR Scanner / Gate Pass */\n.erp-qr-screen {\n  background: var(--navy);\n  color: #ffffff;\n  border-radius: 24px;\n  padding: 24px 18px;\n  text-align: center;\n}\n\n.erp-qr-viewfinder {\n  position: relative;\n  display: inline-block;\n  padding: 16px;\n  margin: 14px 0;\n}\n\n.erp-qr-corner {\n  position: absolute;\n  width: 24px;\n  height: 24px;\n  border-color: rgba(255, 255, 255, 0.75);\n  border-style: solid;\n}\n.erp-qr-corner.tl { top: 0; left: 0; border-width: 2.5px 0 0 2.5px; border-radius: 8px 0 0 0; }\n.erp-qr-corner.tr { top: 0; right: 0; border-width: 2.5px 2.5px 0 0; border-radius: 0 8px 0 0; }\n.erp-qr-corner.bl { bottom: 0; left: 0; border-width: 0 0 2.5px 2.5px; border-radius: 0 0 0 8px; }\n.erp-qr-corner.br { bottom: 0; right: 0; border-width: 0 2.5px 2.5px 0; border-radius: 0 0 8px 0; }\n\n.erp-qr-inner {\n  background: #ffffff;\n  color: #0b132b;\n  padding: 12px;\n  border-radius: 14px;\n  display: inline-block;\n}\n.erp-qr-inner img {\n  width: 190px;\n  height: 190px;\n  display: block;\n}\n\n/* Key-value & Forms & Tables */\n.erp-kv-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n@media (max-width: 380px) {\n  .erp-kv-grid { grid-template-columns: 1fr; }\n}\n.erp-kv {\n  padding: 10px 12px;\n  border-radius: 12px;\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n}\n.erp-kv-label { font-size: 10.5px; font-weight: 700; color: var(--text-subtle); text-transform: uppercase; }\n.erp-kv-val { font-size: 13px; font-weight: 700; color: var(--text); word-break: break-word; margin-top: 2px; }\n\n.erp-form-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px; }\n.erp-label { font-size: 12.5px; font-weight: 700; color: var(--text-muted); }\n\n.erp-table-wrap { width: 100%; overflow-x: auto; border-radius: 12px; border: 1px solid var(--border); }\n.erp-table { width: 100%; border-collapse: collapse; font-size: 12.5px; }\n.erp-table th, .erp-table td { padding: 9px 10px; text-align: left; border-bottom: 1px solid var(--border); }\n.erp-table th { background: var(--bg-soft); font-size: 11px; font-weight: 700; color: var(--text-subtle); }\n\n.erp-toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 12px; }\n.erp-toolbar-grow { flex: 1; min-width: 180px; }\n\n.erp-app-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 9px;\n}\n.erp-app-tile {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  gap: 7px;\n  padding: 13px 6px;\n  border-radius: 15px;\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n  color: var(--text);\n  font-size: 11.5px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.erp-app-tile:hover {\n  border-color: var(--electric);\n  background: var(--electric-soft);\n}\n\n.erp-avatar {\n  width: 42px;\n  height: 42px;\n  border-radius: 13px;\n  object-fit: cover;\n  background: var(--electric-soft);\n  color: var(--electric);\n  display: grid;\n  place-items: center;\n  font-weight: 800;\n  font-size: 14px;\n  flex-shrink: 0;\n}\n\n.erp-rating-row { display: flex; gap: 6px; flex-wrap: wrap; }\n.erp-rate-btn {\n  min-width: 38px; height: 34px; padding: 0 9px; border-radius: 9px;\n  border: 1px solid var(--border); background: var(--bg-soft); color: var(--text-muted);\n  font-weight: 700; font-size: 12.5px; cursor: pointer;\n}\n.erp-rate-btn.active { background: var(--electric); border-color: var(--electric); color: #fff; }\n\n.erp-video-box {\n  position: relative; width: 100%; padding-top: 56.25%; border-radius: 14px; overflow: hidden; background: #020617;\n}\n.erp-video-box iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }\n\n/* Modals & Toasts */\n.erp-modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(4, 13, 46, 0.56);\n  z-index: 100;\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n}\n\n.erp-modal {\n  background: var(--bg-elev);\n  border-top: 1px solid var(--border);\n  border-radius: 26px 26px 0 0;\n  width: min(440px, 100%);\n  max-height: 88dvh;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  box-shadow: var(--shadow-md);\n}\n\n.erp-modal-head {\n  padding: 14px 16px;\n  border-bottom: 1px solid var(--border);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n\n.erp-modal-body {\n  padding: 16px;\n  overflow-y: auto;\n  flex: 1;\n}\n\n.erp-modal-foot {\n  padding: 12px 16px calc(12px + env(safe-area-inset-bottom, 0px));\n  border-top: 1px solid var(--border);\n  background: var(--bg-elev);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.erp-receipt-stage {\n  position: relative;\n  background: #ffffff;\n  color: #0f172a;\n  border: 1px solid var(--border);\n  border-radius: 14px;\n  overflow: hidden;\n  min-height: 240px;\n}\n\n.erp-receipt-frame {\n  width: 100%;\n  height: 54dvh;\n  border: 0;\n  display: block;\n  background: #ffffff;\n}\n\n.erp-receipt-pages {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 8px;\n  background: #f1f5f9;\n  max-height: 58dvh;\n  overflow: auto;\n}\n\n.erp-receipt-page-img {\n  width: 100%;\n  height: auto;\n  display: block;\n  border-radius: 8px;\n  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.08);\n  background: #ffffff;\n  transform-origin: top left;\n}\n\n.erp-modal.is-enlarged {\n  width: 100%;\n  height: 100dvh;\n  max-height: 100dvh;\n  border-radius: 0;\n  border-top: none;\n}\n.erp-modal.is-enlarged .erp-modal-body {\n  display: flex;\n  flex-direction: column;\n  padding: 8px;\n}\n.erp-modal.is-enlarged .erp-receipt-stage {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n}\n.erp-modal.is-enlarged .erp-receipt-frame {\n  flex: 1;\n  height: 100% !important;\n}\n.erp-modal.is-enlarged .erp-receipt-pages {\n  flex: 1;\n  max-height: none;\n}\n\n.erp-media-wrap {\n  position: relative;\n  display: block;\n  width: 100%;\n}\n.erp-media-wrap.is-inline {\n  display: inline-block;\n  width: auto;\n}\n\n.erp-enlarge-fab {\n  position: absolute;\n  right: 10px;\n  bottom: 10px;\n  z-index: 6;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 6px 10px;\n  border-radius: 999px;\n  border: 1px solid rgba(255, 255, 255, 0.28);\n  background: rgba(15, 23, 42, 0.84);\n  color: #ffffff;\n  font-family: inherit;\n  font-size: 11.5px;\n  font-weight: 700;\n  cursor: pointer;\n  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28);\n  backdrop-filter: blur(8px);\n}\n.erp-enlarge-fab:active {\n  transform: scale(0.96);\n}\n\n.erp-media-lightbox-stage {\n  flex: 1;\n  min-height: 0;\n  overflow: auto;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #0b1120;\n  border-radius: 14px;\n  position: relative;\n  padding: 10px;\n}\n.erp-media-lightbox-img {\n  max-width: 100%;\n  max-height: 100%;\n  object-fit: contain;\n  border-radius: 8px;\n  transition: width 0.18s ease;\n}\n\n.erp-toast-wrap {\n  position: fixed;\n  bottom: 84px;\n  left: 50%;\n  transform: translateX(-50%);\n  z-index: 120;\n  width: min(90vw, 380px);\n}\n.erp-toast {\n  background: var(--navy);\n  color: #fff;\n  padding: 11px 16px;\n  border-radius: 14px;\n  font-size: 13px;\n  font-weight: 700;\n  text-align: center;\n  box-shadow: var(--shadow-md);\n}\n.erp-empty { text-align: center; padding: 28px 14px; color: var(--text-subtle); font-size: 13.5px; }\n\n/* Settings, Theme Swatches, Switch, Notice Delete & Laundry Token Badges */\n.erp-theme-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n.erp-theme-card {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 11px;\n  border-radius: 14px;\n  border: 1.5px solid var(--border);\n  background: var(--bg-soft);\n  color: var(--text);\n  font-family: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.erp-theme-card.active {\n  border-color: var(--electric);\n  background: var(--electric-soft);\n}\n.erp-theme-swatch {\n  width: 28px;\n  height: 28px;\n  border-radius: 9px;\n  flex-shrink: 0;\n  border: 1px solid rgba(128, 128, 128, 0.25);\n  display: grid;\n  place-items: center;\n}\n.erp-theme-dot {\n  width: 11px;\n  height: 11px;\n  border-radius: 999px;\n  border: 1.5px solid rgba(255, 255, 255, 0.85);\n}\n.erp-switch {\n  position: relative;\n  width: 44px;\n  height: 26px;\n  border-radius: 999px;\n  border: none;\n  background: var(--bg-muted);\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: background 0.18s ease;\n  padding: 0;\n}\n.erp-switch::after {\n  content: \"\";\n  position: absolute;\n  top: 3px;\n  left: 3px;\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  background: #ffffff;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);\n  transition: transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n.erp-switch.is-on {\n  background: var(--electric);\n}\n.erp-switch.is-on::after {\n  transform: translateX(18px);\n}\n.erp-icon-del {\n  width: 32px;\n  height: 32px;\n  border-radius: 10px;\n  border: 1px solid transparent;\n  background: var(--danger-soft);\n  color: var(--danger);\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.erp-token-code {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 8px;\n  border-radius: 8px;\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 0.06em;\n  background: var(--electric-soft);\n  color: var(--electric);\n  border: 1px solid var(--primary-soft);\n  cursor: pointer;\n}\n\n/* Anime Signature Theme Picker Cards */\n.erp-wp-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 9px;\n}\n.erp-wp-card {\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  padding: 6px;\n  background: var(--bg-soft);\n  color: var(--text);\n  font-family: inherit;\n  cursor: pointer;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  text-align: left;\n  transition: border-color 0.2s ease, transform 0.16s ease, box-shadow 0.2s ease;\n}\n.erp-wp-card.active {\n  border-color: var(--electric);\n  background: var(--electric-soft);\n  box-shadow: 0 0 0 1px var(--electric), 0 8px 18px rgba(0, 0, 0, 0.14);\n}\n.erp-wp-thumb {\n  position: relative;\n  width: 100%;\n  height: 54px;\n  border-radius: 8px;\n  background-size: cover;\n  background-position: center;\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  overflow: hidden;\n}\n.erp-wp-icon {\n  position: absolute;\n  right: 6px;\n  bottom: 6px;\n  width: 24px;\n  height: 24px;\n  border-radius: 8px;\n  background: rgba(0, 0, 0, 0.62);\n  color: #ffffff;\n  display: grid;\n  place-items: center;\n  border: 1px solid rgba(255, 255, 255, 0.28);\n}\n.erp-wp-name {\n  font-size: 12px;\n  font-weight: 800;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  padding: 0 2px;\n}\n.erp-wp-sub {\n  font-size: 10.5px;\n  color: var(--text-subtle);\n  padding: 0 2px 2px;\n}\n.erp-anime-motif {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--electric);\n  margin: 4px auto 6px;\n  opacity: 0.92;\n}\n.erp-page-header .erp-anime-motif {\n  justify-content: flex-start;\n  margin: 4px 0 0;\n}\n\n/* =========================================================\n   APPLE THEME — iOS APPLE HEALTH SUMMARY + LIQUID GLASS UI\n   ========================================================= */\n[data-palette=\"apple\"] {\n  --studio-bg: #f2f2f7;\n  --navy: #ffffff;\n  --navy-2: #f2f2f7;\n  --navy-tile: #ffffff;\n  --navy-border: rgba(60, 60, 67, 0.14);\n  --electric: #007aff;\n  --electric-hover: #0062cc;\n  --electric-soft: rgba(0, 122, 255, 0.12);\n  --bg: #f2f2f7;\n  --bg-elev: #ffffff;\n  --bg-soft: #e5e5ea;\n  --bg-muted: rgba(118, 118, 128, 0.12);\n  --text: #000000;\n  --text-muted: #3c3c43;\n  --text-subtle: #6c6c70;\n  --border: rgba(60, 60, 67, 0.13);\n  --primary: #007aff;\n  --primary-hover: #0062cc;\n  --primary-soft: rgba(0, 122, 255, 0.12);\n  --success: #34c759;\n  --success-soft: rgba(52, 199, 89, 0.15);\n  --danger: #ff3b30;\n  --danger-soft: rgba(255, 59, 48, 0.14);\n  --warn: #ff9500;\n  --warn-soft: rgba(255, 149, 0, 0.15);\n  --ah-pink: #ff2d55;\n  --ah-red: #ff3b30;\n  --ah-orange: #ff9500;\n  --ah-green: #34c759;\n  --ah-teal: #30b0c7;\n  --ah-blue: #007aff;\n  --ah-indigo: #5856d6;\n  --ah-purple: #af52de;\n  --shadow-sm: 0 2px 10px rgba(0, 0, 0, 0.04);\n  --shadow-md: 0 12px 32px rgba(0, 0, 0, 0.12);\n  --radius: 20px;\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] {\n  --studio-bg: #000000;\n  --navy: #1c1c1e;\n  --navy-2: #2c2c2e;\n  --navy-tile: #2c2c2e;\n  --navy-border: rgba(255, 255, 255, 0.14);\n  --electric: #0a84ff;\n  --electric-hover: #409cff;\n  --electric-soft: rgba(10, 132, 255, 0.22);\n  --bg: #000000;\n  --bg-elev: #1c1c1e;\n  --bg-soft: #2c2c2e;\n  --bg-muted: rgba(118, 118, 128, 0.24);\n  --text: #ffffff;\n  --text-muted: #ebebf5;\n  --text-subtle: #98989f;\n  --border: rgba(255, 255, 255, 0.13);\n  --primary: #0a84ff;\n  --primary-soft: rgba(10, 132, 255, 0.22);\n  --success: #30d158;\n  --danger: #ff453a;\n  --warn: #ff9f0a;\n  --ah-pink: #ff375f;\n  --ah-red: #ff453a;\n  --ah-orange: #ff9f0a;\n  --ah-green: #30d158;\n  --ah-teal: #40cbe0;\n  --ah-blue: #0a84ff;\n  --ah-indigo: #5e5ce6;\n  --ah-purple: #bf5af2;\n  --shadow-sm: 0 2px 12px rgba(0, 0, 0, 0.35);\n  --shadow-md: 0 16px 36px rgba(0, 0, 0, 0.55);\n}\n[data-palette=\"apple\"] #skit-erp-plus-root {\n  font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Display\", \"SF Pro Text\", \"Helvetica Neue\", sans-serif;\n  background: var(--bg);\n}\n[data-palette=\"apple\"] .erp-topbar {\n  background: rgba(242, 242, 247, 0.88);\n  backdrop-filter: blur(12px) saturate(160%);\n  -webkit-backdrop-filter: blur(12px) saturate(160%);\n  color: var(--text);\n  border-bottom: 1px solid var(--border);\n  padding: 11px 16px 10px;\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-topbar {\n  background: rgba(14, 14, 16, 0.86);\n}\n[data-palette=\"apple\"] .erp-top-title {\n  color: var(--text);\n  font-weight: 700;\n  letter-spacing: -0.02em;\n}\n[data-palette=\"apple\"] .erp-icon-btn {\n  background: var(--bg-muted);\n  border: 1px solid var(--border);\n  color: var(--electric);\n  border-radius: 999px;\n}\n[data-palette=\"apple\"] .erp-mode-pill {\n  background: var(--bg-muted);\n  border: 1px solid var(--border);\n  color: var(--text-muted);\n}\n[data-palette=\"apple\"] .erp-mode-pill.is-live {\n  background: var(--success-soft);\n  color: var(--success);\n  border-color: rgba(52, 199, 89, 0.3);\n}\n[data-palette=\"apple\"] .erp-mode-pill.is-offline {\n  background: var(--danger-soft);\n  color: var(--danger);\n  border-color: rgba(255, 59, 48, 0.3);\n}\n[data-palette=\"apple\"] .erp-main {\n  background: var(--bg);\n}\n\n/* Apple Health Summary Header */\n.erp-ah-header {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 14px 16px 10px;\n}\n.erp-ah-kicker {\n  font-size: 11.5px;\n  font-weight: 700;\n  letter-spacing: 0.04em;\n  color: var(--text-subtle);\n  text-transform: uppercase;\n  margin-bottom: 2px;\n}\n.erp-ah-title {\n  margin: 0;\n  font-size: 32px;\n  line-height: 1.08;\n  font-weight: 800;\n  letter-spacing: -0.03em;\n  color: var(--text);\n}\n.erp-ah-sub {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-subtle);\n  margin-top: 2px;\n}\n.erp-ah-header-actions {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-shrink: 0;\n}\n.erp-ah-pill-btn {\n  border: none;\n  background: var(--bg-muted);\n  color: var(--electric);\n  border-radius: 999px;\n  padding: 7px 13px;\n  font-size: 13px;\n  font-weight: 600;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  cursor: pointer;\n}\n.erp-ah-pill-btn.is-tint {\n  background: var(--electric-soft);\n}\n.erp-ah-wrap {\n  padding: 4px 16px 26px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n\n/* Activity & Attendance Rings Showcase Card */\n.erp-ah-rings-card {\n  width: 100%;\n  border: 1px solid var(--border);\n  border-radius: 22px;\n  background: var(--bg-elev);\n  box-shadow: var(--shadow-sm);\n  padding: 16px;\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  text-align: left;\n  cursor: pointer;\n  color: var(--text);\n}\n.erp-ah-rings-card:active {\n  transform: scale(0.985);\n}\n.erp-ah-rings-viz {\n  flex-shrink: 0;\n  width: 116px;\n  height: 116px;\n  display: grid;\n  place-items: center;\n}\n.erp-ah-rings-stats {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n}\n.erp-ah-ring-row {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n.erp-ah-ring-k {\n  font-size: 10.5px;\n  font-weight: 800;\n  letter-spacing: 0.05em;\n}\n.erp-ah-ring-v {\n  font-size: 17px;\n  font-weight: 800;\n  font-variant-numeric: tabular-nums;\n  color: var(--text);\n  line-height: 1.15;\n}\n.erp-ah-ring-v small {\n  font-size: 11.5px;\n  font-weight: 600;\n  color: var(--text-subtle);\n}\n.erp-ah-chev {\n  color: var(--text-subtle);\n  flex-shrink: 0;\n}\n\n/* Section Headers */\n.erp-ah-sec-head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 8px;\n  margin-top: 2px;\n  padding: 0 2px;\n}\n.erp-ah-sec-head h2 {\n  margin: 0;\n  font-size: 20px;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n  color: var(--text);\n}\n.erp-ah-sec-head button {\n  border: none;\n  background: transparent;\n  color: var(--electric);\n  font-size: 14px;\n  font-weight: 600;\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  cursor: pointer;\n  padding: 2px 0;\n}\n\n/* Pinned 2x2 Apple Health Cards */\n.erp-ah-pinned-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n}\n.erp-ah-pin-card {\n  border: 1px solid var(--border);\n  border-radius: 20px;\n  background: var(--bg-elev);\n  box-shadow: var(--shadow-sm);\n  padding: 13px 13px 12px;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  text-align: left;\n  min-width: 0;\n  cursor: pointer;\n  color: var(--text);\n}\n.erp-ah-pin-card:active {\n  transform: scale(0.98);\n}\n.erp-ah-pin-top {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  margin-bottom: 10px;\n}\n.erp-ah-pin-cat {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 13px;\n  font-weight: 700;\n}\n.erp-ah-pin-meta {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  font-size: 10.5px;\n  font-weight: 700;\n  color: var(--text-subtle);\n}\n.erp-ah-pin-val {\n  font-size: 25px;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n  font-variant-numeric: tabular-nums;\n  color: var(--text);\n  line-height: 1.15;\n  max-width: 100%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.erp-ah-pin-val.is-compact {\n  font-size: 17px;\n  white-space: nowrap;\n}\n.erp-ah-pin-sub {\n  margin-top: 3px;\n  font-size: 11.5px;\n  font-weight: 500;\n  color: var(--text-subtle);\n  max-width: 100%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.erp-ah-mini-track {\n  position: relative;\n  width: 100%;\n  height: 6px;\n  border-radius: 999px;\n  background: var(--bg-muted);\n  margin-top: 10px;\n  overflow: visible;\n}\n.erp-ah-mini-fill {\n  display: block;\n  height: 100%;\n  border-radius: 999px;\n}\n.erp-ah-mini-mark {\n  position: absolute;\n  top: -2px;\n  width: 2px;\n  height: 10px;\n  border-radius: 2px;\n  background: var(--text-muted);\n}\n.erp-ah-dot-track {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  margin-top: 10px;\n}\n.erp-ah-dot-track i {\n  display: block;\n  width: 8px;\n  height: 8px;\n  border-radius: 999px;\n}\n\n/* Custom Shortcuts Row inside Apple Health Summary */\n.erp-ah-shortcuts-card {\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n  border-radius: 18px;\n  box-shadow: var(--shadow-sm);\n  padding: 10px 8px;\n}\n.erp-ah-shortcuts-row {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 6px;\n}\n.erp-ah-shortcut {\n  border: none;\n  background: transparent;\n  color: var(--text);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 2px;\n  cursor: pointer;\n  font-size: 11px;\n  font-weight: 600;\n}\n.erp-ah-shortcut-ico {\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  background: var(--electric-soft);\n  color: var(--electric);\n  display: grid;\n  place-items: center;\n}\n.erp-ah-shortcut > span:last-child {\n  max-width: 100%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  color: var(--text-muted);\n}\n\n/* Highlights Footer Card */\n.erp-ah-hl-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 10px;\n}\n.erp-ah-hl-cat {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 13px;\n  font-weight: 700;\n}\n.erp-ah-hl-metric {\n  font-size: 26px;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n  color: var(--text);\n  margin-top: 2px;\n}\n.erp-ah-hl-metric span {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-subtle);\n}\n.erp-ah-hl-divider {\n  height: 1px;\n  background: var(--border);\n  margin: 12px 0 8px;\n}\n.erp-ah-notice-row {\n  width: 100%;\n  border: none;\n  background: transparent;\n  padding: 6px 2px 2px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  text-align: left;\n  cursor: pointer;\n  color: var(--text);\n}\n.erp-ah-notice-copy {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n.erp-ah-notice-copy b {\n  font-size: 13.5px;\n  font-weight: 700;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.erp-ah-notice-copy small {\n  font-size: 11.5px;\n  color: var(--text-subtle);\n}\n\n/* Apple Health Browse Modal (Inset Grouped Categories) */\n.erp-ah-cat-badge {\n  width: 32px;\n  height: 32px;\n  border-radius: 9px;\n  color: #ffffff;\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n}\n.erp-ah-browse {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.erp-ah-browse-cat {\n  font-size: 12px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--text-subtle);\n  padding: 0 4px 6px;\n}\n.erp-ah-browse-group {\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n  border-radius: 16px;\n  overflow: hidden;\n}\n[data-palette=\"apple\"] .erp-app-tile.is-ah-row {\n  width: 100%;\n  flex-direction: row;\n  justify-content: flex-start;\n  text-align: left;\n  padding: 10px 12px;\n  border: none;\n  border-radius: 0;\n  box-shadow: none;\n  background: transparent;\n  gap: 11px;\n}\n[data-palette=\"apple\"] .erp-app-tile.is-ah-row + .erp-app-tile.is-ah-row {\n  border-top: 1px solid var(--border);\n}\n[data-palette=\"apple\"] .erp-app-tile.is-ah-row:active {\n  background: var(--bg-muted);\n}\n.erp-ah-row-copy {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n.erp-ah-row-copy b {\n  font-size: 14.5px;\n  font-weight: 600;\n  color: var(--text);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.erp-ah-row-copy small {\n  font-size: 11.5px;\n  color: var(--text-subtle);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.erp-ah-row-chev {\n  color: var(--text-subtle);\n  flex-shrink: 0;\n}\n\n/* Shared Apple Cards, Inputs, Tabs, Modals & Dock */\n[data-palette=\"apple\"] .erp-navy-hero {\n  background: var(--bg-elev);\n  color: var(--text);\n  margin: 12px 16px 10px;\n  padding: 18px 16px !important;\n  border-radius: 22px;\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n  text-align: left;\n}\n[data-palette=\"apple\"] .erp-navy-eyebrow {\n  color: var(--text-subtle);\n  text-transform: uppercase;\n  font-size: 11px;\n  letter-spacing: 0.06em;\n}\n[data-palette=\"apple\"] .erp-navy-metric {\n  color: var(--text);\n  font-size: 24px;\n  letter-spacing: -0.03em;\n}\n[data-palette=\"apple\"] .erp-navy-sub {\n  color: var(--text-subtle);\n  margin-bottom: 12px;\n}\n[data-palette=\"apple\"] .erp-navy-hero .erp-btn:not(.erp-btn-primary) {\n  background: var(--bg-soft) !important;\n  color: var(--electric) !important;\n  border-color: var(--border) !important;\n}\n[data-palette=\"apple\"] .erp-action-box {\n  background: var(--electric-soft);\n  color: var(--electric);\n  border: 1px solid transparent;\n  border-radius: 15px;\n  box-shadow: none;\n}\n[data-palette=\"apple\"] .erp-sheet {\n  background: var(--bg);\n  border-radius: 0 !important;\n  box-shadow: none;\n  border-top: none;\n  padding: 10px 16px 24px;\n}\n[data-palette=\"apple\"] .erp-card,\n[data-palette=\"apple\"] .erp-list-item,\n[data-palette=\"apple\"] .erp-app-tile,\n[data-palette=\"apple\"] .erp-kv {\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n  border-radius: 18px;\n}\n[data-palette=\"apple\"] .erp-tabs {\n  background: var(--bg-muted);\n  border-radius: 12px;\n  padding: 3px;\n}\n[data-palette=\"apple\"] .erp-tab {\n  background: transparent;\n  border: none;\n  border-radius: 9px;\n  color: var(--text-muted);\n  box-shadow: none;\n}\n[data-palette=\"apple\"] .erp-tab.active {\n  background: var(--bg-elev);\n  color: var(--text);\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.12);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-tab.active {\n  background: #636366;\n  color: #ffffff;\n}\n[data-palette=\"apple\"] .erp-modal {\n  background: var(--bg);\n  border-top: 1px solid var(--border);\n  box-shadow: 0 -10px 36px rgba(0, 0, 0, 0.18);\n}\n[data-palette=\"apple\"] .erp-modal-head {\n  background: var(--bg-elev);\n}\n[data-palette=\"apple\"] .erp-card-dark,\n[data-palette=\"apple\"] .erp-qr-screen {\n  background: linear-gradient(160deg, #1c1c1e, #0a0a0c);\n  border-radius: 22px;\n}\n[data-palette=\"apple\"] .erp-switch.is-on {\n  background: var(--success);\n}\n[data-palette=\"apple\"] .erp-bottomnav {\n  margin: 0 14px calc(10px + env(safe-area-inset-bottom, 0px));\n  padding: 0 8px;\n  height: 60px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.88);\n  backdrop-filter: blur(12px) saturate(160%);\n  -webkit-backdrop-filter: blur(12px) saturate(160%);\n  border: 1px solid var(--border);\n  box-shadow: 0 8px 26px rgba(0, 0, 0, 0.10);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-bottomnav {\n  background: rgba(28, 28, 30, 0.88);\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);\n}\n[data-palette=\"apple\"] .erp-bottom-icon {\n  width: 48px;\n  height: 30px;\n  border-radius: 999px;\n}\n[data-palette=\"apple\"] .erp-bottom-btn.active .erp-bottom-icon {\n  background: var(--electric-soft);\n  color: var(--electric);\n  box-shadow: none;\n}\n[data-palette=\"apple\"] .erp-toast {\n  background: rgba(28, 28, 30, 0.94);\n  border-radius: 999px;\n  padding: 10px 18px;\n}\n@media (orientation: landscape) and (max-height: 560px) {\n  [data-palette=\"apple\"] .erp-ah-header {\n    padding: 8px 16px 6px;\n  }\n  [data-palette=\"apple\"] .erp-ah-title {\n    font-size: 24px;\n  }\n  [data-palette=\"apple\"] .erp-ah-pinned-grid {\n    grid-template-columns: repeat(4, minmax(0, 1fr));\n  }\n  [data-palette=\"apple\"] .erp-bottomnav {\n    height: 50px;\n    margin: 0 16px calc(6px + env(safe-area-inset-bottom, 0px));\n  }\n}\n\n/* =========================================================\n   ANIME STUDIO COLLECTION — 3 DISTINCT INTERACTIVE WORLDS\n   1. RPG    -> Arcane Quest · Playable Dungeon & Guild HUD\n   2. Space  -> Starfighter  · Orbital Bridge & Arcade Shooter\n   3. Manga  -> Ink & Tone   · Monochrome Papered Comic Spread\n   ========================================================= */\n\n/* Shared structural wallpaper & transition baseline */\n[data-palette=\"anime\"] #skit-erp-plus-root {\n  background-color: #06070c;\n  background-image: var(--erp-wallpaper);\n  background-size: cover;\n  background-position: center bottom;\n}\n[data-palette=\"anime\"] .erp-main {\n  background: transparent;\n}\n[data-palette=\"anime\"] .erp-navy-hero {\n  background: linear-gradient(180deg, rgba(5, 6, 12, 0.62) 0%, rgba(5, 6, 12, 0.16) 100%);\n  border-bottom: none;\n}\n[data-palette=\"anime\"] .erp-navy-metric,\n[data-palette=\"anime\"] .erp-navy-eyebrow,\n[data-palette=\"anime\"] .erp-navy-sub {\n  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.88);\n}\n[data-palette=\"anime\"] .erp-btn,\n[data-palette=\"anime\"] .erp-tab,\n[data-palette=\"anime\"] .erp-pill,\n[data-palette=\"anime\"] .erp-mode-pill {\n  font-weight: 600;\n  letter-spacing: 0.01em;\n}\n[data-palette=\"anime\"] .erp-card,\n[data-palette=\"anime\"] .erp-list-item,\n[data-palette=\"anime\"] .erp-app-tile,\n[data-palette=\"anime\"] .erp-kv,\n[data-palette=\"anime\"] .erp-modal {\n  border-radius: 14px;\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n  transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.16s ease;\n}\n[data-palette=\"anime\"] .erp-app-tile {\n  background: var(--bg-elev);\n  color: var(--text);\n}\n[data-palette=\"anime\"] .erp-app-tile .erp-ico {\n  display: block;\n  flex-shrink: 0;\n  color: var(--text);\n  stroke: currentColor;\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-card,\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-list-item,\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-app-tile,\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-kv {\n  background: rgba(10, 13, 24, 0.88);\n  box-shadow: none;\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-modal {\n  background: rgba(11, 13, 21, 0.96);\n  box-shadow: 0 -10px 32px rgba(0, 0, 0, 0.72), 0 0 18px var(--electric-soft);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-tabs {\n  background: rgba(11, 13, 21, 0.88);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 999px;\n  padding: 3px;\n}\n[data-palette=\"anime\"] .erp-list-item.clickable:active,\n[data-palette=\"anime\"] .erp-app-tile:active,\n[data-palette=\"anime\"] .erp-btn:active {\n  transform: scale3d(0.97, 0.97, 1);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-donut-svg circle[stroke-dasharray] {\n  filter: drop-shadow(0 0 6px var(--electric));\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-avatar,\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-avatar-lg {\n  border: 2px solid var(--electric);\n  box-shadow: 0 0 18px var(--electric-soft), 0 0 0 3px rgba(255, 255, 255, 0.08);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-tab.active {\n  background: linear-gradient(135deg, var(--electric), var(--electric-hover));\n  color: #ffffff;\n  border-color: var(--electric);\n  box-shadow: 0 2px 12px var(--electric-soft);\n}\n\n/* ---------------------------------------------------------\n   1. RPG — ARCANE QUEST PLAYABLE DUNGEON & GUILD UI\n   --------------------------------------------------------- */\n[data-palette=\"anime\"],\n[data-palette=\"anime\"][data-anime-style=\"rpg\"] {\n  --studio-bg: #05060e;\n  --navy: rgba(8, 12, 26, 0.82);\n  --navy-2: rgba(14, 20, 42, 0.88);\n  --navy-tile: rgba(56, 189, 248, 0.14);\n  --navy-border: rgba(56, 189, 248, 0.42);\n  --electric: #0284c7;\n  --electric-hover: #6366f1;\n  --electric-soft: rgba(56, 189, 248, 0.28);\n  --primary: #0284c7;\n  --primary-hover: #4f46e5;\n  --primary-soft: rgba(56, 189, 248, 0.24);\n  --accent: #a855f7;\n  --bg: transparent;\n  --bg-elev: rgba(244, 248, 255, 0.92);\n  --bg-soft: rgba(235, 243, 255, 0.86);\n  --bg-muted: rgba(219, 234, 254, 0.78);\n  --border: rgba(56, 189, 248, 0.34);\n  --text: #0b132b;\n  --text-muted: #334155;\n  --text-subtle: #64748b;\n  --shadow-sm: 0 4px 16px rgba(15, 23, 42, 0.12);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"],\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"rpg\"] {\n  --studio-bg: #04050c;\n  --navy: rgba(7, 10, 24, 0.84);\n  --navy-2: rgba(12, 16, 36, 0.9);\n  --electric: #38bdf8;\n  --electric-hover: #818cf8;\n  --electric-soft: rgba(56, 189, 248, 0.32);\n  --primary: #38bdf8;\n  --primary-soft: rgba(56, 189, 248, 0.28);\n  --accent: #a855f7;\n  --bg-elev: rgba(9, 13, 28, 0.9);\n  --bg-soft: rgba(13, 18, 38, 0.86);\n  --bg-muted: rgba(24, 30, 60, 0.8);\n  --border: rgba(56, 189, 248, 0.44);\n  --text: #f0f9ff;\n  --text-muted: #bae6fd;\n  --text-subtle: #94a3b8;\n  --shadow-sm: 0 8px 24px rgba(0, 0, 0, 0.56), 0 0 18px rgba(56, 189, 248, 0.16);\n}\n[data-palette=\"anime\"][data-anime-style=\"rpg\"] .erp-topbar {\n  background: linear-gradient(180deg, rgba(5, 7, 16, 0.94), rgba(5, 7, 16, 0.74));\n  backdrop-filter: blur(8px);\n  border-bottom: 1px solid rgba(56, 189, 248, 0.35);\n}\n[data-palette=\"anime\"][data-anime-style=\"rpg\"] .erp-sheet {\n  background: rgba(240, 247, 255, 0.54);\n  border-radius: 18px 18px 0 0 !important;\n  border-top: 1px solid rgba(56, 189, 248, 0.38);\n  box-shadow: none;\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"rpg\"] .erp-sheet {\n  background: rgba(6, 10, 22, 0.44);\n  border-top: 1px solid rgba(56, 189, 248, 0.4);\n}\n[data-palette=\"anime\"][data-anime-style=\"rpg\"] .erp-bottomnav.is-dock-rpg {\n  margin: 0 12px calc(10px + env(safe-area-inset-bottom, 0px));\n  height: 60px;\n  border-radius: 18px;\n  background: rgba(8, 12, 26, 0.94);\n  backdrop-filter: blur(8px);\n  border: 1px solid rgba(56, 189, 248, 0.45);\n  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55), 0 0 18px rgba(56, 189, 248, 0.22);\n  overflow: visible;\n}\n[data-palette=\"anime\"][data-anime-style=\"rpg\"] .erp-bottomnav .erp-bottom-btn { color: #94a3b8; }\n[data-palette=\"anime\"][data-anime-style=\"rpg\"] .erp-bottomnav .erp-bottom-btn.active { color: #38bdf8; }\n[data-palette=\"anime\"][data-anime-style=\"rpg\"] .erp-bottomnav.is-dock-rpg .erp-dock-apps .erp-bottom-icon {\n  width: 44px;\n  height: 44px;\n  margin-top: -16px;\n  border-radius: 14px;\n  transform: rotate(45deg);\n  background: linear-gradient(135deg, #0284c7, #7c3aed);\n  color: #ffffff;\n  border: 1.5px solid #bae6fd;\n  box-shadow: 0 0 18px rgba(56, 189, 248, 0.55);\n}\n[data-palette=\"anime\"][data-anime-style=\"rpg\"] .erp-bottomnav.is-dock-rpg .erp-dock-apps .erp-bottom-icon svg {\n  transform: rotate(-45deg);\n}\n/* RPG Dashboard & Playable Arena */\n.erp-rpg-stage { padding: 10px 14px 12px; display: flex; flex-direction: column; gap: 10px; }\n.erp-rpg-banner {\n  position: relative;\n  border-radius: 16px;\n  overflow: hidden;\n  border: 1px solid rgba(56, 189, 248, 0.48);\n  background: #070a18;\n  padding: 12px;\n  color: #f8fafc;\n  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.5), 0 0 18px rgba(56, 189, 248, 0.16);\n}\n.erp-rpg-banner-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 42%; }\n.erp-rpg-banner-scrim { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(6, 9, 22, 0.92) 0%, rgba(6, 9, 22, 0.65) 56%, rgba(6, 9, 22, 0.28) 100%); }\n.erp-rpg-head, .erp-rpg-hero-info { position: relative; z-index: 2; }\n.erp-rpg-head { display: flex; align-items: center; gap: 6px; margin-bottom: 10px; }\n.erp-rpg-badge { font-size: 9.5px; font-weight: 900; letter-spacing: 0.1em; padding: 3px 8px; border-radius: 6px; background: rgba(56, 189, 248, 0.22); border: 1px solid #38bdf8; color: #e0f2fe; }\n.erp-rpg-gold { font-size: 10.5px; font-weight: 800; color: #facc15; padding: 2px 8px; border-radius: 6px; background: rgba(250, 204, 21, 0.14); border: 1px solid rgba(250, 204, 21, 0.36); }\n.erp-rpg-day { margin-left: auto; font-size: 10px; font-weight: 800; color: #c4b5fd; }\n.erp-rpg-player { font-size: 17px; font-weight: 900; color: #ffffff; }\n.erp-rpg-class { font-size: 11px; color: #93c5fd; margin: 2px 0 8px; }\n.erp-rpg-bars { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; max-width: 78%; }\n.erp-rpg-bar-row span { display: flex; justify-content: space-between; font-size: 9.5px; color: #cbd5e1; margin-bottom: 3px; }\n.erp-rpg-bar-row b { color: #38bdf8; }\n.erp-rpg-track { height: 7px; border-radius: 999px; background: rgba(255, 255, 255, 0.12); overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.14); }\n.erp-rpg-fill { height: 100%; border-radius: 999px; transition: width 0.22s ease; }\n.erp-rpg-fill.is-hp { background: linear-gradient(90deg, #0ea5e9, #38bdf8); }\n.erp-rpg-fill.is-mp { background: linear-gradient(90deg, #7c3aed, #a855f7); }\n.erp-rpg-fill.is-boss { background: linear-gradient(90deg, #dc2626, #f43f5e); }\n.erp-rpg-fill.is-hero { background: linear-gradient(90deg, #10b981, #34d399); }\n\n.erp-rpg-arena {\n  border-radius: 14px;\n  background: rgba(8, 11, 24, 0.92);\n  border: 1px solid rgba(168, 85, 247, 0.45);\n  padding: 10px 12px;\n  color: #f8fafc;\n  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45);\n}\n.erp-rpg-arena.is-hit { border-color: #f43f5e; box-shadow: 0 0 18px rgba(244, 63, 94, 0.35); }\n.erp-rpg-arena.is-win { border-color: #facc15; box-shadow: 0 0 20px rgba(250, 204, 21, 0.35); }\n.erp-rpg-arena.is-heal { border-color: #34d399; box-shadow: 0 0 18px rgba(52, 211, 153, 0.32); }\n.erp-rpg-arena-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; font-size: 9.5px; font-weight: 800; letter-spacing: 0.08em; }\n.erp-rpg-floor { color: #38bdf8; }\n.erp-rpg-wins { color: #facc15; }\n.erp-rpg-battle-row { display: grid; grid-template-columns: 76px 1fr; gap: 10px; align-items: center; }\n.erp-rpg-boss-pic { width: 76px; height: 76px; border-radius: 12px; overflow: hidden; border: 1.5px solid rgba(168, 85, 247, 0.6); background: #04050c; }\n.erp-rpg-boss-pic img { width: 100%; height: 100%; object-fit: cover; display: block; }\n.erp-rpg-boss-name { font-size: 13.5px; font-weight: 900; color: #ffffff; margin-bottom: 4px; }\n.erp-rpg-hp-lbl { display: flex; justify-content: space-between; font-size: 9.5px; color: #cbd5e1; margin-bottom: 2px; }\n.erp-rpg-log { font-size: 11px; color: #bae6fd; margin: 8px 0; padding: 6px 8px; border-radius: 8px; background: rgba(56, 189, 248, 0.1); border-left: 3px solid #38bdf8; }\n.erp-rpg-controls { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; }\n.erp-rpg-cmd {\n  border-radius: 9px;\n  border: 1px solid rgba(56, 189, 248, 0.45);\n  background: rgba(56, 189, 248, 0.16);\n  color: #e0f2fe;\n  padding: 8px 6px;\n  font-size: 11px;\n  font-weight: 800;\n  cursor: pointer;\n}\n.erp-rpg-cmd.is-crit { border-color: rgba(168, 85, 247, 0.65); background: rgba(139, 92, 246, 0.24); color: #ede9fe; }\n.erp-rpg-cmd.is-heal { border-color: rgba(52, 211, 153, 0.55); background: rgba(16, 185, 129, 0.22); color: #d1fae5; grid-column: span 1; }\n.erp-rpg-cmd.is-win { grid-column: 1 / -1; border-color: #facc15; background: linear-gradient(135deg, #ca8a04, #eab308); color: #0b0d14; }\n.erp-rpg-split { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }\n.erp-rpg-quest-box {\n  border-radius: 12px;\n  padding: 9px 10px;\n  background: rgba(9, 13, 28, 0.88);\n  border: 1px solid rgba(129, 140, 248, 0.4);\n  color: #f8fafc;\n  text-align: left;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  cursor: pointer;\n}\n.erp-rpg-qk { font-size: 9.5px; font-weight: 800; color: #38bdf8; }\n.erp-rpg-qv { font-size: 12px; font-weight: 800; color: #ffffff; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }\n.erp-rpg-qs { font-size: 10px; color: #94a3b8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.erp-rpg-skill-rail { display: flex; gap: 7px; overflow-x: auto; padding-bottom: 2px; }\n.erp-rpg-skill-pill {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 7px 11px;\n  border-radius: 999px;\n  background: rgba(9, 13, 28, 0.88);\n  border: 1px solid rgba(56, 189, 248, 0.36);\n  color: #e0f2fe;\n  font-size: 11.5px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.erp-rpg-skill-pill.is-accent { background: linear-gradient(135deg, #0284c7, #7c3aed); border-color: #7dd3fc; color: #ffffff; }\n.erp-menu-skill-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }\n.erp-app-tile.is-skill-orb { border-radius: 16px; background: rgba(9, 13, 28, 0.9); border: 1px solid rgba(56, 189, 248, 0.34); padding: 12px 6px; }\n.erp-skill-orb-ring {\n  width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center;\n  background: radial-gradient(circle, rgba(56, 189, 248, 0.24), rgba(168, 85, 247, 0.16));\n  border: 1.5px solid rgba(56, 189, 248, 0.58); color: #bae6fd;\n}\n\n/* ---------------------------------------------------------\n   2. SPACE — STARFIGHTER ORBITAL COMMAND & PLAYABLE SHOOTER\n   --------------------------------------------------------- */\n[data-palette=\"anime\"][data-anime-style=\"space\"] {\n  --studio-bg: #030712;\n  --navy: rgba(6, 14, 30, 0.82);\n  --navy-2: rgba(11, 24, 48, 0.88);\n  --navy-tile: rgba(34, 211, 238, 0.12);\n  --navy-border: rgba(34, 211, 238, 0.38);\n  --electric: #0284c7;\n  --electric-hover: #0369a1;\n  --electric-soft: rgba(34, 211, 238, 0.24);\n  --primary: #0284c7;\n  --primary-hover: #0369a1;\n  --primary-soft: rgba(34, 211, 238, 0.22);\n  --accent: #f59e0b;\n  --bg: transparent;\n  --bg-elev: rgba(244, 250, 255, 0.92);\n  --bg-soft: rgba(235, 245, 254, 0.86);\n  --bg-muted: rgba(224, 242, 254, 0.76);\n  --border: rgba(2, 132, 199, 0.3);\n  --text: #0b1726;\n  --text-muted: #334e68;\n  --text-subtle: #627d98;\n  --shadow-sm: 0 4px 16px rgba(6, 24, 44, 0.1);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"space\"] {\n  --studio-bg: #02050d;\n  --navy: rgba(5, 11, 24, 0.84);\n  --navy-2: rgba(9, 20, 42, 0.9);\n  --electric: #22d3ee;\n  --electric-hover: #0891b2;\n  --electric-soft: rgba(34, 211, 238, 0.28);\n  --primary: #22d3ee;\n  --primary-soft: rgba(34, 211, 238, 0.24);\n  --accent: #f59e0b;\n  --bg-elev: rgba(7, 14, 29, 0.9);\n  --bg-soft: rgba(11, 20, 38, 0.86);\n  --bg-muted: rgba(17, 32, 58, 0.8);\n  --border: rgba(34, 211, 238, 0.38);\n  --text: #ecfeff;\n  --text-muted: #a5f3fc;\n  --text-subtle: #67e8f9;\n  --shadow-sm: 0 6px 22px rgba(0, 0, 0, 0.54), 0 0 14px rgba(34, 211, 238, 0.16);\n}\n[data-palette=\"anime\"][data-anime-style=\"space\"] .erp-topbar {\n  background: linear-gradient(180deg, rgba(3, 8, 22, 0.94), rgba(3, 8, 22, 0.72));\n  backdrop-filter: blur(8px);\n  border-bottom: 1px solid rgba(34, 211, 238, 0.35);\n}\n[data-palette=\"anime\"][data-anime-style=\"space\"] .erp-sheet {\n  background: rgba(236, 246, 255, 0.52);\n  border-radius: 12px 12px 0 0 !important;\n  border-top: 1px solid rgba(34, 211, 238, 0.38);\n  box-shadow: none;\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"space\"] .erp-sheet {\n  background: rgba(3, 8, 20, 0.46);\n  border-top: 1px solid rgba(34, 211, 238, 0.42);\n}\n[data-palette=\"anime\"][data-anime-style=\"space\"] .erp-bottomnav.is-dock-space {\n  background: rgba(4, 10, 24, 0.95);\n  backdrop-filter: blur(8px);\n  border-top: 1.5px solid rgba(34, 211, 238, 0.42);\n  color: #a5f3fc;\n}\n[data-palette=\"anime\"][data-anime-style=\"space\"] .erp-bottomnav .erp-bottom-btn { color: #67e8f9; font-size: 9.5px; letter-spacing: 0.08em; }\n[data-palette=\"anime\"][data-anime-style=\"space\"] .erp-bottomnav .erp-bottom-btn.active { color: #22d3ee; }\n[data-palette=\"anime\"][data-anime-style=\"space\"] .erp-bottomnav.is-dock-space .erp-bottom-btn.active .erp-bottom-icon {\n  border-radius: 8px;\n  border: 1.5px solid #22d3ee;\n  background: rgba(34, 211, 238, 0.16);\n  box-shadow: 0 0 12px rgba(34, 211, 238, 0.35);\n}\n/* Space Bridge & Playable Arcade Canvas */\n.erp-space-bridge { padding: 10px 14px 10px; display: flex; flex-direction: column; gap: 9px; }\n.erp-space-hero {\n  position: relative;\n  height: 158px;\n  border-radius: 14px;\n  overflow: hidden;\n  padding: 11px 13px;\n  background: #030712;\n  border: 1px solid rgba(34, 211, 238, 0.46);\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n}\n.erp-space-hero-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 45%; }\n.erp-space-hero-scrim { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(2, 6, 18, 0.9) 0%, rgba(2, 6, 18, 0.48) 54%, rgba(2, 6, 18, 0.16) 100%); }\n.erp-space-top, .erp-space-hero-copy { position: relative; z-index: 2; }\n.erp-space-top { display: flex; align-items: center; justify-content: space-between; }\n.erp-space-tag { font-size: 9px; font-weight: 900; letter-spacing: 0.12em; color: #22d3ee; padding: 3px 8px; border-radius: 4px; background: rgba(34, 211, 238, 0.16); border: 1px solid rgba(34, 211, 238, 0.4); }\n.erp-space-pill { font-size: 9.5px; font-weight: 800; color: #fde68a; background: rgba(245, 158, 11, 0.2); border: 1px solid rgba(245, 158, 11, 0.42); padding: 2px 8px; border-radius: 4px; }\n.erp-space-sub { font-size: 11px; color: #a5f3fc; font-weight: 700; }\n.erp-space-metric { margin: 2px 0; font-size: 18px; font-weight: 900; color: #ffffff; max-width: 72%; }\n.erp-space-meta { font-size: 11px; color: #cbd5e1; max-width: 75%; }\n\n.erp-space-arcade {\n  border-radius: 14px;\n  background: rgba(4, 10, 24, 0.94);\n  border: 1.5px solid rgba(34, 211, 238, 0.48);\n  padding: 9px 10px;\n  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.5), inset 0 0 18px rgba(34, 211, 238, 0.12);\n}\n.erp-space-arcade-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }\n.erp-space-mono { font-size: 10px; font-weight: 800; letter-spacing: 0.08em; color: #22d3ee; }\n.erp-space-mono b { color: #ffffff; }\n.erp-space-hi { font-size: 10.5px; font-weight: 900; color: #facc15; padding: 2px 7px; border-radius: 999px; background: rgba(250, 204, 21, 0.14); border: 1px solid rgba(250, 204, 21, 0.4); }\n.erp-space-canvas-wrap { border-radius: 10px; overflow: hidden; border: 1px solid rgba(34, 211, 238, 0.34); background: #030816; touch-action: none; }\n#erp-space-canvas { width: 100%; height: auto; display: block; }\n.erp-space-ctrl-bar { display: grid; grid-template-columns: 0.9fr 1fr 1.2fr 0.9fr; gap: 6px; margin-top: 7px; }\n.erp-space-ctrl {\n  border-radius: 8px;\n  border: 1px solid rgba(34, 211, 238, 0.4);\n  background: rgba(34, 211, 238, 0.12);\n  color: #cffafe;\n  padding: 8px 4px;\n  font-size: 11px;\n  font-weight: 800;\n  cursor: pointer;\n}\n.erp-space-ctrl.is-fire { border-color: rgba(250, 204, 21, 0.55); background: rgba(250, 204, 21, 0.18); color: #fef08a; }\n.erp-space-ctrl.is-launch { border-color: #22d3ee; background: linear-gradient(135deg, #0284c7, #06b6d4); color: #ffffff; }\n.erp-space-ctrl.is-launch.is-on { background: linear-gradient(135deg, #be123c, #e11d48); border-color: #fda4af; }\n\n.erp-space-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }\n.erp-space-pod {\n  border-radius: 12px;\n  background: rgba(6, 13, 28, 0.9);\n  border: 1px solid rgba(34, 211, 238, 0.34);\n  padding: 9px 10px;\n  color: #f8fafc;\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  text-align: left;\n  cursor: pointer;\n}\n.erp-space-pod-ico { width: 42px; height: 42px; border-radius: 10px; display: grid; place-items: center; background: rgba(34, 211, 238, 0.14); border: 1px solid rgba(34, 211, 238, 0.4); color: #22d3ee; flex-shrink: 0; }\n.erp-space-pod-copy { min-width: 0; display: flex; flex-direction: column; gap: 1px; }\n.erp-space-pod-copy b { font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.erp-space-pod-copy small { font-size: 10px; color: #94a3b8; }\n.erp-space-deck { display: grid; grid-template-columns: 1.5fr 1fr 1fr; gap: 7px; }\n.erp-space-op {\n  border-radius: 8px; background: rgba(7, 15, 30, 0.9); border: 1px solid rgba(34, 211, 238, 0.36);\n  color: #cffafe; padding: 9px 6px; font-size: 11px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; gap: 5px; cursor: pointer;\n}\n.erp-space-op.is-star { background: linear-gradient(135deg, #0284c7, #22d3ee); color: #031525; border-color: #67e8f9; }\n.erp-menu-ops-wrap { display: flex; flex-direction: column; gap: 14px; }\n.erp-menu-ops-list { display: flex; flex-direction: column; gap: 6px; }\n.erp-app-tile.is-ops-row { flex-direction: row; justify-content: flex-start; gap: 10px; padding: 10px 12px; border-radius: 8px; background: rgba(7, 15, 28, 0.92); border: 1px solid rgba(34, 211, 238, 0.32); text-align: left; }\n.erp-ops-code { font-size: 10px; font-weight: 800; color: #f59e0b; padding: 2px 6px; border: 1px solid rgba(245, 158, 11, 0.45); border-radius: 4px; }\n.erp-ops-name { flex: 1; font-size: 12.5px; font-weight: 700; color: #ecfeff; }\n\n/* ---------------------------------------------------------\n   3. MANGA — INK & HALFTONE PAPERED COMIC EDITION (FULL OVERHAUL)\n   --------------------------------------------------------- */\n[data-palette=\"anime\"][data-anime-style=\"manga\"] {\n  --studio-bg: #f7f3e8;\n  --navy: #111111;\n  --navy-2: #1f1f23;\n  --navy-tile: #ffffff;\n  --navy-border: #111111;\n  --electric: #111111;\n  --electric-hover: #27272a;\n  --electric-soft: rgba(17, 17, 17, 0.10);\n  --primary: #111111;\n  --primary-hover: #27272a;\n  --primary-soft: rgba(17, 17, 17, 0.10);\n  --accent: #dc2626;\n  --bg: #f7f3e8;\n  --bg-elev: #fffdf7;\n  --bg-soft: #efeadd;\n  --bg-muted: #e5dfd0;\n  --border: #111111;\n  --text: #111111;\n  --text-muted: #27272a;\n  --text-subtle: #52525b;\n  --shadow-sm: 3px 3px 0 #111111;\n  --shadow-md: 4px 4px 0 #111111;\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"manga\"] {\n  --studio-bg: #0e0e11;\n  --navy: #0e0e11;\n  --navy-2: #1c1c21;\n  --electric: #f5f0e4;\n  --electric-hover: #e5dfd0;\n  --electric-soft: rgba(245, 240, 228, 0.16);\n  --primary: #f5f0e4;\n  --primary-hover: #e5dfd0;\n  --primary-soft: rgba(245, 240, 228, 0.16);\n  --accent: #ef4444;\n  --bg: #0e0e11;\n  --bg-elev: #16161a;\n  --bg-soft: #202026;\n  --bg-muted: #2a2a32;\n  --border: #f5f0e4;\n  --text: #faf7f0;\n  --text-muted: #e5e0d4;\n  --text-subtle: #a1a1aa;\n  --shadow-sm: 3px 3px 0 #f5f0e4;\n  --shadow-md: 4px 4px 0 #f5f0e4;\n}\n/* Papered Halftone Screentone Canvas across entire app when Manga active */\n[data-palette=\"anime\"][data-anime-style=\"manga\"] #skit-erp-plus-root {\n  background-color: var(--bg);\n  background-image: radial-gradient(rgba(17, 17, 17, 0.11) 1px, transparent 1px);\n  background-size: 7px 7px;\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"manga\"] #skit-erp-plus-root {\n  background-color: var(--bg);\n  background-image: radial-gradient(rgba(245, 240, 228, 0.09) 1px, transparent 1px);\n  background-size: 7px 7px;\n}\n[data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-topbar {\n  background: var(--bg-elev);\n  color: var(--text);\n  border-bottom: 2.5px solid var(--border);\n  backdrop-filter: none;\n}\n[data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-top-title { color: var(--text); font-weight: 900; letter-spacing: -0.02em; text-transform: uppercase; }\n[data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-icon-btn { background: var(--bg-soft); color: var(--text); border: 2px solid var(--border); border-radius: 3px; }\n[data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-mode-pill { background: var(--bg-soft); color: var(--text); border: 2px solid var(--border); border-radius: 3px; }\n[data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-sheet {\n  background: transparent;\n  border-radius: 0 !important;\n  border-top: none;\n  box-shadow: none;\n  padding: 6px 14px 20px;\n}\n[data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-card,\n[data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-list-item,\n[data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-app-tile,\n[data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-kv,\n[data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-input,\n[data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-btn,\n[data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-pill {\n  border-radius: 3px;\n  border: 2px solid var(--border);\n  background: var(--bg-elev);\n  color: var(--text);\n  box-shadow: var(--shadow-sm);\n}\n[data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-btn-primary,\n[data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-tab.active {\n  background: var(--text);\n  color: var(--bg);\n}\n[data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-tabs {\n  background: var(--bg-soft);\n  border: 2px solid var(--border);\n  border-radius: 3px;\n  padding: 3px;\n}\n[data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-tab { border-radius: 2px; border: none; box-shadow: none; color: var(--text); }\n[data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-modal {\n  background: var(--bg);\n  border-top: 3px solid var(--border);\n  border-radius: 4px 4px 0 0;\n  box-shadow: none;\n}\n[data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-bottomnav.is-dock-manga {\n  margin: 0 10px calc(10px + env(safe-area-inset-bottom, 0px));\n  height: 58px;\n  border-radius: 3px;\n  background: var(--bg-elev);\n  border: 2.5px solid var(--border);\n  box-shadow: var(--shadow-sm);\n}\n[data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-bottomnav .erp-bottom-btn { color: var(--text-subtle); font-weight: 800; }\n[data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-bottomnav .erp-bottom-btn.active { color: var(--text); }\n[data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-bottomnav .erp-bottom-btn.active .erp-bottom-icon {\n  background: var(--text);\n  color: var(--bg);\n  border-radius: 3px;\n  box-shadow: none;\n}\n\n/* Manga Dashboard Comic Page Panels */\n.erp-manga-spread { padding: 8px 14px 4px; display: flex; flex-direction: column; gap: 9px; }\n.erp-manga-masthead {\n  display: flex; justify-content: space-between; align-items: center;\n  padding: 5px 10px; background: var(--text); color: var(--bg);\n  font-size: 10px; font-weight: 900; letter-spacing: 0.12em; border-radius: 2px;\n}\n.erp-manga-splash {\n  position: relative;\n  height: 176px;\n  border: 2.5px solid var(--border);\n  box-shadow: var(--shadow-md);\n  background: var(--bg-elev);\n  overflow: hidden;\n  border-radius: 3px;\n}\n.erp-manga-splash-img {\n  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 25%;\n  filter: grayscale(100%) contrast(1.18);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"manga\"] .erp-manga-splash-img {\n  filter: grayscale(100%) invert(1) contrast(1.15);\n}\n.erp-manga-halftone {\n  position: absolute; inset: 0;\n  background: linear-gradient(180deg, transparent 35%, rgba(17, 17, 17, 0.25) 100%);\n  pointer-events: none;\n}\n.erp-manga-sfx {\n  position: absolute; top: 8px; left: 10px; z-index: 2;\n  padding: 3px 8px; background: #dc2626; color: #ffffff;\n  border: 2px solid #111111; box-shadow: 2px 2px 0 #111111;\n  font-size: 11px; font-weight: 900; letter-spacing: 0.08em; transform: rotate(-4deg);\n}\n.erp-manga-bubble {\n  position: absolute; left: 10px; bottom: 10px; max-width: 72%; z-index: 2;\n  background: #fffdf7; color: #111111;\n  border: 2.5px solid #111111; box-shadow: 3px 3px 0 #111111;\n  border-radius: 14px 14px 14px 2px;\n  padding: 7px 11px; text-align: left; cursor: pointer;\n  display: flex; flex-direction: column; gap: 2px;\n}\n.erp-manga-bubble b { font-size: 13px; font-weight: 900; line-height: 1.2; }\n.erp-manga-bubble span { font-size: 10.5px; font-weight: 700; color: #3f3f46; }\n.erp-manga-panels { display: grid; grid-template-columns: 0.92fr 1.15fr; gap: 9px; }\n.erp-manga-panel {\n  border: 2.5px solid var(--border); box-shadow: var(--shadow-sm); border-radius: 3px;\n  background: var(--bg-elev); color: var(--text); padding: 10px 11px; text-align: left;\n  display: flex; flex-direction: column; justify-content: space-between; gap: 5px; cursor: pointer;\n}\n.erp-manga-panel-k { font-size: 9.5px; font-weight: 900; letter-spacing: 0.08em; display: flex; justify-content: space-between; align-items: center; }\n.erp-manga-stamp { padding: 1px 5px; border: 1.5px solid var(--border); font-size: 8.5px; font-weight: 900; }\n.erp-manga-stamp.is-alert { background: #dc2626; color: #ffffff; border-color: #111111; }\n.erp-manga-big { font-size: 26px; font-weight: 900; line-height: 1.05; letter-spacing: -0.02em; }\n.erp-manga-hatch-bar { height: 8px; border: 1.5px solid var(--border); background: var(--bg-soft); }\n.erp-manga-hatch-bar i { display: block; height: 100%; background: repeating-linear-gradient(-45deg, var(--text), var(--text) 3px, transparent 3px, transparent 5px); }\n.erp-manga-quote { font-size: 12px; font-weight: 800; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }\n.erp-manga-panel-s { font-size: 10px; color: var(--text-subtle); font-weight: 700; }\n.erp-manga-actions { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 7px; }\n.erp-manga-btn {\n  border: 2px solid var(--border); box-shadow: 2px 2px 0 var(--border); border-radius: 3px;\n  background: var(--bg-elev); color: var(--text); padding: 8px 4px;\n  font-size: 10.5px; font-weight: 900; display: inline-flex; flex-direction: column; align-items: center; gap: 3px; cursor: pointer;\n}\n.erp-manga-btn.is-ink { background: var(--text); color: var(--bg); }\n\n/* Manga Right-Edge Chapter Directory Drawer */\n.erp-modal-backdrop.is-side-rail { align-items: stretch; justify-content: flex-end; }\n.erp-modal.is-side-rail {\n  width: min(86vw, 336px); height: 100%; max-height: 100dvh;\n  border-radius: 4px 0 0 4px; border-left: 3px solid var(--border); border-top: none;\n}\n#skit-erp-plus-root.is-modal-anim .erp-modal.is-side-rail { animation: erpNoirDrawerIn 0.24s cubic-bezier(0.175, 0.885, 0.32, 1.1) both; }\n@keyframes erpNoirDrawerIn { from { opacity: 0.2; transform: translate3d(100%, 0, 0); } to { opacity: 1; transform: translate3d(0, 0, 0); } }\n.erp-menu-manga-list { display: flex; flex-direction: column; gap: 14px; }\n.erp-menu-manga-sec { display: flex; flex-direction: column; gap: 6px; }\n.erp-manga-cat { font-size: 10.5px; font-weight: 900; letter-spacing: 0.1em; color: var(--text); text-transform: uppercase; border-bottom: 2px solid var(--border); padding-bottom: 3px; }\n.erp-app-tile.is-manga-row { flex-direction: row; justify-content: flex-start; gap: 9px; padding: 9px 10px; border-radius: 3px; background: var(--bg-elev); border: 2px solid var(--border); box-shadow: 2px 2px 0 var(--border); text-align: left; }\n.erp-manga-ch-num { font-size: 9.5px; font-weight: 900; padding: 2px 5px; background: var(--text); color: var(--bg); }\n.erp-manga-row-ico { display: grid; place-items: center; color: var(--text); }\n.erp-manga-row-title { flex: 1; font-size: 12.5px; font-weight: 800; color: var(--text); }\n\n/* Shared Apps Menu Artwork Banner */\n.erp-menu-banner { position: relative; height: 78px; border-radius: 12px; overflow: hidden; margin-bottom: 12px; border: 1px solid var(--border); }\n.erp-menu-banner img { width: 100%; height: 100%; object-fit: cover; object-position: center 35%; }\n.erp-menu-banner-scrim { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(6, 8, 14, 0.9) 0%, rgba(6, 8, 14, 0.35) 65%, transparent 100%); }\n.erp-menu-banner-copy { position: absolute; left: 12px; bottom: 10px; z-index: 2; display: flex; flex-direction: column; }\n.erp-menu-banner-copy b { font-size: 13.5px; font-weight: 900; color: #ffffff; }\n.erp-menu-banner-copy span { font-size: 10.5px; color: #cbd5e1; }\n\n/* ---------------------------------------------------------\n   GPU-COMPOSITED 60/120FPS SIGNATURE MOTION FX\n   --------------------------------------------------------- */\n.erp-anime-fx { position: fixed; inset: 0; z-index: 110; pointer-events: none; overflow: hidden; transform: translateZ(0); }\n.erp-anime-fx[data-fx=\"rpg\"] .fx-sw-slash { position: absolute; left: -25%; width: 150%; height: 5px; background: linear-gradient(90deg, transparent 0%, #38bdf8 22%, #ffffff 50%, #a855f7 78%, transparent 100%); box-shadow: 0 0 14px #38bdf8; will-change: transform, opacity; }\n.erp-anime-fx[data-fx=\"rpg\"] .s1 { top: 44%; animation: fxSlashDiag 0.32s cubic-bezier(0.175, 0.885, 0.32, 1.15) forwards; }\n.erp-anime-fx[data-fx=\"rpg\"] .s2 { top: 51%; height: 2px; opacity: 0; animation: fxSlashCounter 0.34s 0.04s cubic-bezier(0.175, 0.885, 0.32, 1.15) forwards; }\n.erp-anime-fx .fx-sw-spark { position: absolute; width: 6px; height: 6px; border-radius: 50%; background: #fde047; will-change: transform, opacity; }\n.erp-anime-fx[data-fx=\"rpg\"] .p1 { top: 44%; left: 46%; animation: fxSparkA 0.34s ease-out forwards; }\n.erp-anime-fx[data-fx=\"rpg\"] .p2 { top: 50%; left: 54%; background: #a855f7; animation: fxSparkB 0.34s ease-out forwards; }\n.erp-anime-fx[data-fx=\"rpg\"] .fx-sw-ring { position: absolute; top: 50%; left: 50%; width: 64px; height: 64px; margin: -32px 0 0 -32px; border-radius: 50%; border: 1.5px solid rgba(56, 189, 248, 0.78); animation: fxRingBurst 0.34s ease-out forwards; }\n.erp-anime-fx .fx-mecha-scan { position: absolute; left: 0; right: 0; top: 0; height: 3px; background: linear-gradient(90deg, transparent, #22d3ee 30%, #ffffff 50%, #facc15 75%, transparent); animation: fxHudScan 0.34s cubic-bezier(0.22, 1, 0.36, 1) forwards; }\n.erp-anime-fx[data-fx=\"space\"] .fx-mecha-reticle { position: absolute; top: 50%; left: 50%; width: 56px; height: 56px; margin: -28px 0 0 -28px; border-radius: 50%; border: 1.5px dashed rgba(34, 211, 238, 0.85); animation: fxGundamLockSpin 0.35s ease-out forwards; }\n.erp-anime-fx[data-fx=\"space\"] .fx-mecha-hex { position: absolute; top: 50%; left: 50%; width: 96px; height: 96px; margin: -48px 0 0 -48px; border-radius: 50%; border: 1.5px solid rgba(34, 211, 238, 0.58); animation: fxRingBurst 0.35s ease-out forwards; }\n.erp-anime-fx[data-fx=\"space\"] .h2 { width: 64px; height: 64px; margin: -32px 0 0 -32px; border-color: rgba(250, 204, 21, 0.65); animation-delay: 0.04s; }\n.erp-anime-fx[data-fx=\"manga\"] .fx-manga-speed { position: absolute; left: -25%; width: 150%; height: 4px; background: #111111; box-shadow: 0 0 0 1px #ffffff; will-change: transform, opacity; }\n.erp-anime-fx[data-fx=\"manga\"] .s1 { top: 28%; animation: fxAeroTrail 0.28s ease-out forwards; }\n.erp-anime-fx[data-fx=\"manga\"] .s2 { top: 52%; height: 6px; animation: fxAeroTrail 0.32s 0.03s ease-out forwards; }\n.erp-anime-fx[data-fx=\"manga\"] .s3 { top: 74%; animation: fxAeroTrail 0.3s 0.05s ease-out forwards; }\n.erp-anime-fx[data-fx=\"manga\"] .fx-manga-flash { position: absolute; inset: 0; border: 6px solid #111111; animation: fxRingBurst 0.3s ease-out forwards; }\n@keyframes fxSlashDiag { 0% { opacity: 0.95; transform: rotate(-18deg) translate3d(-28%, 0, 0) scaleX(0.15); } 55% { opacity: 1; transform: rotate(-18deg) translate3d(6%, 0, 0) scaleX(1.05); } 100% { opacity: 0; transform: rotate(-18deg) translate3d(48%, 0, 0) scaleX(0.5); } }\n@keyframes fxSlashCounter { 0% { opacity: 0.95; transform: rotate(18deg) translate3d(32%, 0, 0) scaleX(0.15); } 55% { opacity: 1; transform: rotate(18deg) translate3d(-6%, 0, 0) scaleX(1.05); } 100% { opacity: 0; transform: rotate(18deg) translate3d(-48%, 0, 0) scaleX(0.5); } }\n@keyframes fxSparkA { 0% { opacity: 1; transform: translate3d(0,0,0) scale(1); } 100% { opacity: 0; transform: translate3d(-50px,-40px,0) scale(0.2); } }\n@keyframes fxSparkB { 0% { opacity: 1; transform: translate3d(0,0,0) scale(1); } 100% { opacity: 0; transform: translate3d(55px,38px,0) scale(0.2); } }\n@keyframes fxRingBurst { 0% { opacity: 0.9; transform: scale3d(0.45,0.45,1); } 100% { opacity: 0; transform: scale3d(2.3,2.3,1); } }\n@keyframes fxAeroTrail { 0% { opacity: 0; transform: translate3d(-35%, 0, 0) scaleX(0.35); } 45% { opacity: 0.95; transform: translate3d(0%, 0, 0) scaleX(1); } 100% { opacity: 0; transform: translate3d(38%, 0, 0) scaleX(0.6); } }\n@keyframes fxHudScan { 0% { opacity: 0.9; transform: translate3d(0, 10vh, 0); } 80% { opacity: 0.85; transform: translate3d(0, 82vh, 0); } 100% { opacity: 0; transform: translate3d(0, 95vh, 0); } }\n@keyframes fxGundamLockSpin { 0% { opacity: 0.9; transform: scale3d(0.65,0.65,1) rotate(-45deg); } 55% { opacity: 1; transform: scale3d(1.1,1.1,1) rotate(12deg); } 100% { opacity: 0; transform: scale3d(1.3,1.3,1) rotate(45deg); } }\n@keyframes erpClipSlashIn { 0% { opacity: 0.2; transform: translate3d(-16px, 0, 0) scale3d(0.985, 0.985, 1); } 100% { opacity: 1; transform: translate3d(0, 0, 0) scale3d(1, 1, 1); } }\n@keyframes erpOrbitalSnap { 0% { opacity: 0.15; transform: scale3d(0.96, 0.96, 1); } 100% { opacity: 1; transform: scale3d(1, 1, 1); } }\n@keyframes erpStealthFade { 0% { opacity: 0.1; transform: translate3d(0, 8px, 0) scale3d(0.985, 0.985, 1); } 100% { opacity: 1; transform: translate3d(0, 0, 0) scale3d(1, 1, 1); } }\n\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-navy-hero,\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-rpg-stage,\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-space-bridge,\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-manga-spread,\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet,\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-qr-screen {\n  animation: erpClipSlashIn 0.24s cubic-bezier(0.175, 0.885, 0.32, 1.15) both;\n}\n[data-palette=\"anime\"][data-anime-style=\"space\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-space-bridge,\n[data-palette=\"anime\"][data-anime-style=\"space\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet {\n  animation: erpOrbitalSnap 0.23s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n[data-palette=\"anime\"][data-anime-style=\"manga\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-manga-spread,\n[data-palette=\"anime\"][data-anime-style=\"manga\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet {\n  animation: erpStealthFade 0.22s ease-out both;\n}\n\n/* =========================================================\n   PREMIUM & SNAPPIER ANIMATIONS (BASE THEME + ALL THEMES)\n   ========================================================= */\n@keyframes erpPageEnter {\n  from {\n    opacity: 0;\n    transform: translateY(10px) scale(0.992);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes erpCardIn {\n  from {\n    opacity: 0;\n    transform: translateY(8px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes erpModalIn {\n  from {\n    opacity: 0;\n    transform: translateY(28px) scale(0.985);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes erpBackdropIn {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}\n@keyframes erpToastIn {\n  from {\n    opacity: 0;\n    transform: translateY(12px) scale(0.95);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes erpPulseDot {\n  0%, 100% { transform: scale(1); opacity: 1; }\n  50% { transform: scale(1.35); opacity: 0.65; }\n}\n\n.erp-btn,\n.erp-action-tile,\n.erp-action-box,\n.erp-app-tile,\n.erp-list-item.clickable,\n.erp-bottom-btn,\n.erp-bottom-icon,\n.erp-theme-card,\n.erp-wp-card,\n.erp-tab,\n.erp-icon-btn,\n.erp-icon-del,\n.erp-token-code,\n.erp-mode-pill {\n  transition: transform 0.13s cubic-bezier(0.2, 0.9, 0.3, 1), background-color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, opacity 0.15s ease;\n}\n\n.erp-btn:active,\n.erp-app-tile:active,\n.erp-list-item.clickable:active,\n.erp-theme-card:active,\n.erp-wp-card:active,\n.erp-tab:active,\n.erp-icon-btn:active,\n.erp-icon-del:active,\n.erp-token-code:active,\n.erp-mode-pill:active,\n.erp-bottom-btn:active {\n  transform: scale(0.955);\n}\n.erp-action-tile:active .erp-action-box {\n  transform: scale(0.92);\n}\n.erp-bottom-btn.active .erp-bottom-icon {\n  transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.18s ease, box-shadow 0.2s ease;\n}\n\n.erp-mode-pill.is-live .erp-dot {\n  animation: erpPulseDot 2.2s ease-in-out infinite;\n}\n\n#skit-erp-plus-root.is-route-anim .erp-main > .erp-navy-hero,\n#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet,\n#skit-erp-plus-root.is-route-anim .erp-main > .erp-qr-screen {\n  animation: erpPageEnter 0.22s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-card:nth-child(1),\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-list > .erp-list-item:nth-child(1) {\n  animation: erpCardIn 0.22s cubic-bezier(0.22, 1, 0.36, 1) 0.02s both;\n}\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-card:nth-child(2),\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-list > .erp-list-item:nth-child(2) {\n  animation: erpCardIn 0.24s cubic-bezier(0.22, 1, 0.36, 1) 0.05s both;\n}\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-card:nth-child(3),\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-list > .erp-list-item:nth-child(3) {\n  animation: erpCardIn 0.26s cubic-bezier(0.22, 1, 0.36, 1) 0.08s both;\n}\n\n#skit-erp-plus-root.is-modal-anim .erp-modal-backdrop {\n  animation: erpBackdropIn 0.15s ease-out both;\n}\n#skit-erp-plus-root.is-modal-anim .erp-modal {\n  animation: erpModalIn 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n.erp-toast {\n  animation: erpToastIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n\n/* Lighter Mode — keeps all UI, themes & features while stripping blur, heavy shadows & looping anims */\n#skit-erp-plus-root.is-lighter,\n#skit-erp-plus-root.is-lighter * {\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\n#skit-erp-plus-root.is-lighter .erp-card,\n#skit-erp-plus-root.is-lighter .erp-list-item,\n#skit-erp-plus-root.is-lighter .erp-app-tile,\n#skit-erp-plus-root.is-lighter .erp-kv,\n#skit-erp-plus-root.is-lighter .erp-modal,\n#skit-erp-plus-root.is-lighter .erp-bottomnav,\n#skit-erp-plus-root.is-lighter .erp-navy-hero,\n#skit-erp-plus-root.is-lighter .erp-gtr-showcase,\n#skit-erp-plus-root.is-lighter .erp-sys-window,\n#skit-erp-plus-root.is-lighter .erp-noir-char-card,\n#skit-erp-plus-root.is-lighter .erp-btn,\n#skit-erp-plus-root.is-lighter .erp-action-box {\n  box-shadow: none !important;\n}\n#skit-erp-plus-root.is-lighter .erp-av-stage,\n#skit-erp-plus-root.is-lighter .erp-anime-fx {\n  display: none !important;\n}\n#skit-erp-plus-root.is-lighter .erp-mode-pill .erp-dot,\n#skit-erp-plus-root.is-lighter .erp-sync-bar {\n  animation: none !important;\n}\n#skit-erp-plus-root.is-lighter * {\n  transition-duration: 0.06s !important;\n  animation-duration: 0.08s !important;\n  animation-delay: 0s !important;\n}\n\n#skit-erp-plus-root.is-minimal * {\n  animation-duration: 0.01ms !important;\n}\n\n/* Minimal Mode — ultra clean, flat, essential options only */\n#skit-erp-plus-root.is-minimal .erp-navy-hero {\n  padding: 8px 16px 14px !important;\n  margin-bottom: 0 !important;\n  text-align: left;\n  border-radius: 0 !important;\n}\n#skit-erp-plus-root.is-minimal .erp-navy-eyebrow {\n  font-size: 11px;\n  margin-bottom: 4px;\n  opacity: 0.82;\n}\n#skit-erp-plus-root.is-minimal .erp-navy-metric {\n  font-size: 18px;\n  margin-bottom: 2px;\n}\n#skit-erp-plus-root.is-minimal .erp-navy-sub {\n  margin-bottom: 0;\n  font-size: 12px;\n}\n#skit-erp-plus-root.is-minimal .erp-action-tiles {\n  display: none !important;\n}\n.erp-min-info-card {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.erp-min-stats {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 6px;\n}\n.erp-min-stat {\n  background: var(--bg-soft);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  padding: 7px 10px;\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 8px;\n  min-width: 0;\n}\n.erp-min-k {\n  font-size: 11px;\n  color: var(--text-subtle);\n  font-weight: 600;\n}\n.erp-min-v {\n  font-size: 12.5px;\n  font-weight: 700;\n  color: var(--text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.erp-min-notices {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.erp-min-note {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  font-size: 11.5px;\n  padding: 6px 9px;\n  border-radius: 8px;\n  background: var(--bg-soft);\n  border: 1px solid var(--border);\n  color: var(--text-muted);\n}\n.erp-min-note.is-warn {\n  background: var(--warn-soft);\n  border-color: var(--warn);\n  color: var(--text);\n  font-weight: 600;\n}\n.erp-min-note-title {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.erp-min-note-date {\n  font-size: 10.5px;\n  color: var(--text-subtle);\n  flex-shrink: 0;\n}\n#skit-erp-plus-root.is-minimal .erp-sheet {\n  border-radius: 0 !important;\n  padding: 10px 12px 16px;\n  box-shadow: none;\n}\n#skit-erp-plus-root.is-minimal .erp-card {\n  border-radius: 10px;\n  padding: 10px 12px;\n  box-shadow: none;\n  margin-bottom: 8px;\n}\n#skit-erp-plus-root.is-minimal .erp-list-item {\n  border-radius: 10px;\n  padding: 8px 10px;\n  box-shadow: none;\n}\n#skit-erp-plus-root.is-minimal .erp-list-icon,\n#skit-erp-plus-root.is-minimal .erp-day-strip-wrap,\n#skit-erp-plus-root.is-minimal .erp-subtitle {\n  display: none;\n}\n#skit-erp-plus-root.is-minimal .erp-bottomnav {\n  grid-template-columns: repeat(2, 1fr);\n  height: calc(50px + env(safe-area-inset-bottom, 0px));\n  margin: 0 !important;\n  border-radius: 0 !important;\n}\n#skit-erp-plus-root.is-minimal .erp-bottom-icon {\n  width: 28px;\n  height: 24px;\n  border-radius: 6px;\n  box-shadow: none !important;\n}\n\n/* Nyan Cat Easter Egg Overlay (Pure space, high-craft pixel/SVG cat, wavy rainbow & 4.5s cosmic warp return) */\n.erp-nyan-overlay {\n  position: fixed;\n  inset: 0;\n  z-index: 200;\n  background: radial-gradient(circle at 55% 42%, #0d3b7a 0%, #071e4b 48%, #02081c 100%);\n  color: #ffffff;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 20px 18px;\n  overflow: hidden;\n  user-select: none;\n  -webkit-user-select: none;\n  touch-action: none;\n  animation: erpBackdropIn 0.25s ease-out both;\n}\n.erp-nyan-stars {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  overflow: hidden;\n}\n.erp-nyan-star {\n  position: absolute;\n  border-radius: 999px;\n  background: #ffffff;\n  box-shadow: 0 0 8px rgba(255, 255, 255, 0.9);\n  transition: width 0.15s ease;\n}\n.erp-nyan-cross {\n  position: absolute;\n  width: 14px;\n  height: 14px;\n  opacity: 0.9;\n}\n.erp-nyan-cross::before,\n.erp-nyan-cross::after {\n  content: \"\";\n  position: absolute;\n  background: #ffffff;\n  border-radius: 2px;\n  box-shadow: 0 0 8px rgba(186, 230, 253, 0.9);\n}\n.erp-nyan-cross::before { left: 6px; top: 0; width: 2px; height: 14px; }\n.erp-nyan-cross::after { top: 6px; left: 0; height: 2px; width: 14px; }\n.erp-nyan-stage {\n  position: relative;\n  z-index: 2;\n  width: 100%;\n  max-width: 440px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 24px;\n}\n.erp-nyan-runner {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  height: 150px;\n  will-change: transform;\n}\n.erp-nyan-rainbow-svg {\n  width: 66%;\n  height: 76px;\n  margin-right: -18px;\n  filter: drop-shadow(0 0 14px rgba(255, 255, 255, 0.35)) drop-shadow(0 0 26px rgba(244, 114, 182, 0.35));\n  transform-origin: right center;\n  flex-shrink: 0;\n}\n.erp-nyan-cat {\n  position: relative;\n  z-index: 2;\n  flex-shrink: 0;\n  filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.5)) drop-shadow(0 0 14px rgba(255, 119, 183, 0.35));\n}\n.erp-nyan-card {\n  position: relative;\n  z-index: 3;\n  width: 100%;\n  max-width: 350px;\n  background: rgba(5, 12, 38, 0.86);\n  border: 2px solid rgba(244, 114, 182, 0.78);\n  border-radius: 22px;\n  padding: 18px 20px;\n  text-align: center;\n  box-shadow: 0 18px 46px rgba(0, 0, 0, 0.6), 0 0 28px rgba(56, 189, 248, 0.4);\n  animation: erpToastIn 0.36s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n\n/* Heavy 4.5s Cosmic Warp Portal Return Transition */\n.erp-nyan-warp {\n  position: absolute;\n  inset: 0;\n  z-index: 10;\n  pointer-events: none;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  opacity: 0;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-warp {\n  opacity: 1;\n}\n.erp-nyan-ring {\n  position: absolute;\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  border: 4px solid #38bdf8;\n  box-shadow: 0 0 36px #f472b6, inset 0 0 28px #38bdf8;\n  opacity: 0;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-ring.r1 {\n  animation: erpWarpRing 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-ring.r2 {\n  border-color: #f472b6;\n  animation: erpWarpRing 1.7s cubic-bezier(0.16, 1, 0.3, 1) 0.55s forwards;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-ring.r3 {\n  border-color: #facc15;\n  animation: erpWarpRing 1.9s cubic-bezier(0.16, 1, 0.3, 1) 1.05s forwards;\n}\n.erp-nyan-flash-core {\n  position: absolute;\n  width: 140px;\n  height: 140px;\n  border-radius: 50%;\n  background: radial-gradient(circle, #ffffff 0%, #38bdf8 35%, #ec4899 65%, transparent 100%);\n  opacity: 0;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-flash-core {\n  animation: erpWarpFlash 4.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;\n}\n.erp-nyan-overlay.is-fading {\n  animation: erpWarpFadeOut 1.1s ease-out forwards;\n}\n#skit-erp-plus-root.is-cosmic-return {\n  animation: erpCosmicDashIn 1.5s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n\n@keyframes erpWarpRing {\n  0% { opacity: 0.95; transform: scale(0.2) rotate(0deg); }\n  100% { opacity: 0; transform: scale(14) rotate(180deg); }\n}\n@keyframes erpWarpFlash {\n  0% { opacity: 0; transform: scale(0.2); }\n  35% { opacity: 0.92; transform: scale(3.5); }\n  65% { opacity: 1; transform: scale(14); }\n  100% { opacity: 0; transform: scale(18); }\n}\n@keyframes erpWarpFadeOut {\n  0% { opacity: 1; }\n  100% { opacity: 0; }\n}\n@keyframes erpCosmicDashIn {\n  0% {\n    opacity: 0.2;\n    transform: scale(1.22);\n    filter: blur(12px) saturate(1.8);\n  }\n  60% {\n    opacity: 1;\n    transform: scale(0.985);\n    filter: blur(0px) saturate(1.15);\n  }\n  100% {\n    opacity: 1;\n    transform: scale(1);\n    filter: blur(0px) saturate(1);\n  }\n}\n\n/* Compact phone landscape ergonomics (placed at end to override base rules cleanly) */\n@media (orientation: landscape) and (max-height: 560px) {\n  .erp-topbar {\n    padding: 8px calc(14px + env(safe-area-inset-right, 0px)) 6px calc(14px + env(safe-area-inset-left, 0px));\n  }\n  .erp-top-avatar {\n    width: 30px;\n    height: 30px;\n    font-size: 11px;\n  }\n  .erp-icon-btn {\n    width: 32px;\n    height: 32px;\n  }\n  .erp-navy-hero {\n    padding: 4px 16px 32px;\n  }\n  .erp-navy-metric {\n    font-size: 20px;\n  }\n  .erp-navy-sub {\n    font-size: 11.5px;\n    margin-bottom: 10px;\n  }\n  .erp-action-tiles {\n    max-width: 440px;\n    gap: 14px;\n  }\n  .erp-action-box {\n    width: 44px;\n    height: 44px;\n    border-radius: 13px;\n  }\n  .erp-sheet {\n    padding: 14px calc(16px + env(safe-area-inset-right, 0px)) 20px calc(16px + env(safe-area-inset-left, 0px));\n  }\n  .erp-app-grid {\n    grid-template-columns: repeat(5, minmax(0, 1fr));\n  }\n  .erp-kv-grid {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n  .erp-bottomnav {\n    height: calc(54px + env(safe-area-inset-bottom, 0px));\n  }\n  .erp-bottom-btn {\n    flex-direction: row;\n    gap: 6px;\n    font-size: 11.5px;\n  }\n  .erp-bottom-icon {\n    width: 32px;\n    height: 32px;\n    border-radius: 10px;\n  }\n  .erp-modal {\n    width: min(620px, 100%);\n    max-height: 92dvh;\n  }\n  .erp-modal-foot {\n    padding: 8px 14px calc(8px + env(safe-area-inset-bottom, 0px));\n  }\n  .erp-receipt-frame {\n    height: 46dvh;\n  }\n}\n\n/* =========================================================================\n   Theme-Synced Animated Top-Left Profile Avatar (~1s-1.8s loops)\n   ========================================================================= */\n.erp-top-avatar[data-av-theme=\"classic\"] {\n  background: radial-gradient(circle at 30% 25%, #2563eb, #0b1e46 80%);\n  border-color: rgba(147, 197, 253, 0.65);\n  box-shadow: 0 0 12px rgba(37, 99, 235, 0.4);\n}\n.erp-top-avatar[data-av-theme=\"apple\"] {\n  background: linear-gradient(145deg, rgba(255, 255, 255, 0.72), rgba(56, 189, 248, 0.35) 52%, rgba(168, 85, 247, 0.35));\n  border: 1.5px solid rgba(255, 255, 255, 0.72);\n  color: #0f172a;\n  box-shadow: 0 4px 12px rgba(14, 165, 233, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.8);\n}\n[data-theme=\"dark\"] .erp-top-avatar[data-av-theme=\"apple\"] {\n  background: linear-gradient(145deg, rgba(30, 41, 59, 0.78), rgba(56, 189, 248, 0.24) 55%, rgba(139, 92, 246, 0.28));\n  border-color: rgba(255, 255, 255, 0.28);\n  color: #f8fafc;\n}\n.erp-top-avatar[data-av-theme=\"apple\"] .erp-av-label {\n  background: rgba(15, 23, 42, 0.24);\n  color: #ffffff;\n}\n.erp-top-avatar[data-av-theme=\"rpg\"] {\n  background: radial-gradient(circle at 35% 30%, #1e1b4b, #05060e 84%);\n  border: 1px solid rgba(56, 189, 248, 0.65);\n  box-shadow: 0 4px 12px rgba(56, 189, 248, 0.32);\n}\n.erp-top-avatar[data-av-theme=\"space\"] {\n  background: radial-gradient(circle at 35% 30%, #082038, #030712 86%);\n  border: 1px solid rgba(34, 211, 238, 0.58);\n  box-shadow: 0 4px 12px rgba(34, 211, 238, 0.28);\n}\n.erp-top-avatar[data-av-theme=\"manga\"] {\n  background: var(--bg-elev);\n  border: 2px solid var(--border);\n  color: var(--text);\n  box-shadow: 2px 2px 0 var(--border);\n}\n.erp-top-avatar[data-av-theme=\"manga\"] .erp-av-label {\n  color: var(--text);\n}\n\n#skit-erp-plus-root.is-minimal .erp-av-stage {\n  display: none;\n}\n\n.erp-av-sys-ring { transform-origin: 18px 18px; animation: erpAvSpinMedium 2.2s linear infinite; }\n.erp-av-sys-core { transform-origin: 18px 18px; animation: erpAvPulseScale 1.15s ease-in-out infinite alternate; }\n.erp-av-radar { transform-origin: 18px 18px; animation: erpAvSpinMedium 2.4s linear infinite; }\n.erp-av-ship { transform-origin: 18px 18px; animation: erpAvPulseScale 1.2s ease-in-out infinite alternate; }\n.erp-av-manga-ring { transform-origin: 18px 18px; animation: erpAvSpinMedium 3.2s linear infinite; }\n.erp-av-manga-star { transform-origin: 18px 18px; animation: erpAvPulseScale 1.2s ease-in-out infinite alternate; }\n\n/* Apple glass shimmer & orbit */\n.erp-av-apple-ring {\n  transform-origin: 18px 18px;\n  animation: erpAvSpinMedium 2.6s linear infinite;\n}\n.erp-av-apple-sheen {\n  animation: erpAvSheen 1.8s ease-in-out infinite;\n}\n\n/* Classic orbital pulse */\n.erp-av-classic-ring {\n  transform-origin: 18px 18px;\n  animation: erpAvSpinMedium 2s linear infinite;\n}\n.erp-av-classic-pulse {\n  transform-origin: 18px 18px;\n  animation: erpAvPulseScale 1.2s ease-in-out infinite alternate;\n}\n\n@keyframes erpAvSwordL {\n  0%, 100% { transform: rotate(-24deg) translate(-1.5px, 1px); }\n  45%, 56% { transform: rotate(6deg) translate(1px, -1px); }\n}\n@keyframes erpAvSwordR {\n  0%, 100% { transform: rotate(24deg) translate(1.5px, 1px); }\n  45%, 56% { transform: rotate(-6deg) translate(-1px, -1px); }\n}\n@keyframes erpAvSpark {\n  0%, 38% { opacity: 0; transform: scale(0.2); }\n  48% { opacity: 0.95; transform: scale(1.1); }\n  72%, 100% { opacity: 0; transform: scale(0.2); }\n}\n@keyframes erpAvTachNeedle {\n  0% { transform: rotate(-55deg); }\n  55% { transform: rotate(42deg); }\n  75% { transform: rotate(28deg); }\n  100% { transform: rotate(-55deg); }\n}\n@keyframes erpAvLidar {\n  0% { transform: translateY(-6px); opacity: 0.5; }\n  100% { transform: translateY(6px); opacity: 1; }\n}\n@keyframes erpAvSpinMedium {\n  from { transform: rotate(0deg); }\n  to { transform: rotate(360deg); }\n}\n@keyframes erpAvPulseScale {\n  from { transform: scale(0.9); opacity: 0.5; }\n  to { transform: scale(1.04); opacity: 0.95; }\n}\n@keyframes erpAvSheen {\n  0% { transform: translateX(-22px) rotate(25deg); opacity: 0; }\n  45% { opacity: 0.55; }\n  100% { transform: translateX(30px) rotate(25deg); opacity: 0; }\n}\n\n/* Campus Wi-Fi saved password vault & QR sharing */\n.erp-wifi-pw-box {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 10px 12px;\n  border-radius: 14px;\n  background: var(--surface-2);\n  border: 1px solid var(--border);\n  margin-bottom: 12px;\n}\n.erp-wifi-pw-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n.erp-wifi-pw-val {\n  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text);\n  word-break: break-all;\n  user-select: all;\n}\n.erp-wifi-qr-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n  margin-bottom: 12px;\n}\n.erp-wifi-qr-card {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 10px 8px;\n  border-radius: 14px;\n  background: var(--surface-2);\n  border: 1px solid var(--border);\n}\n.erp-wifi-qr-box {\n  padding: 8px;\n  border-radius: 10px;\n  background: #ffffff;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n.erp-wifi-qr-box svg {\n  display: block;\n  width: 118px;\n  height: 118px;\n}\n.erp-wifi-qr-caption {\n  margin-top: 7px;\n  font-size: 11.5px;\n  font-weight: 700;\n  color: var(--text-muted);\n  text-align: center;\n}\n.erp-wifi-share-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 10px 12px;\n  border-radius: 14px;\n  background: var(--surface-2);\n  border: 1px solid var(--border);\n}\n";

// === bg-art.js ===
(function (root) {
  const ERP = (root.SKIT_ERP = root.SKIT_ERP || {});
  ERP.ANIME_ART = {
    rpg: 'data:image/jpeg;base64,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',
    rpgBoss: 'data:image/jpeg;base64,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',
    space: 'data:image/jpeg;base64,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',
    manga: 'data:image/jpeg;base64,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'
  };
})(typeof window !== 'undefined' ? window : globalThis);


// === nav-config.js ===
(function (root) {
  const ERP = (root.SKIT_ERP = root.SKIT_ERP || {});

  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    wallet: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M16 12h6M2 10h20"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    check: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    qr: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h3M20 14v3"/>',
    wifi: '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1"/>',
    shirt: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
    bus: '<path d="M8 6v6M16 6v6M2 12h20M4 18h16v-8a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v8z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    video: '<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    menu: '<path d="M3 12h18M3 6h18M3 18h18"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14 21 3"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    car: '<path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M5 12h14"/>',
    sparkles: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
    refresh: '<path d="M23 4v6h-6"/><path d="M1 20v-6h6"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    gmail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/><path d="M6 16V9l6 4.5L18 9v7"/>',
    classroom: '<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8M12 18v3"/><circle cx="12" cy="10" r="2.2"/><path d="M8.5 15c.6-1.5 2-2.2 3.5-2.2s2.9.7 3.5 2.2"/>',
    maximize: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
    minimize: '<path d="M4 14h6v6M20 10h-6V4M14 10l7-7M10 14l-7 7"/>'
  };

  const ANIME_PACKS = {
    rpg: {
      home: '<path d="M3 9.5L12 3l9 6.5V20H3z"/><path d="M9.5 20v-5.5h5V20M12 6.5v3"/>',
      calendar: '<path d="M5 4h14l2 2v15H3V6z"/><path d="M8 2.5v3M16 2.5v3M3 9.5h18"/>',
      clock: '<polygon points="12 2.5 19.5 7 19.5 17 12 21.5 4.5 17 4.5 7"/><path d="M12 7.5v4.8l3.5 2"/>',
      book: '<path d="M6 3h14v17H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M8 3v17M12 8h5M12 12h4"/>',
      award: '<polygon points="12 2.5 15.5 7.5 12 12.5 8.5 7.5"/><path d="M9 13.5 7.5 21.5 12 19l4.5 2.5-1.5-8"/>',
      wallet: '<path d="M3 6h17l1 1.5V19H3z"/><path d="M3 10.5h18M15.5 14.5h3"/>',
      bell: '<path d="M12 3c3.5 0 5.5 2.6 5.5 6.5V15l2 2.5h-15l2-2.5V9.5C6.5 5.6 8.5 3 12 3z"/><path d="M10.2 20a2 2 0 0 0 3.6 0"/>',
      mail: '<path d="M3 5h18v14H3z"/><path d="M3 7l9 6 9-6M9 13l-6 5M15 13l6 5"/>',
      user: '<polygon points="12 3.5 15.5 6 15.5 10 12 12 8.5 10 8.5 6"/><path d="M4.5 20.5c.8-3.6 3.6-5.5 7.5-5.5s6.7 1.9 7.5 5.5"/>',
      users: '<circle cx="9" cy="7.5" r="3.2"/><path d="M3 20c.8-3.2 3-4.8 6-4.8s5.2 1.6 6 4.8"/><circle cx="17" cy="8.5" r="2.5"/><path d="M17.5 15.2c2.2.4 3.8 1.9 4.5 4.3"/>',
      check: '<polygon points="5 3 19 3 21 5 21 19 19 21 5 21 3 19 3 5"/><path d="m8.2 12.2 2.6 2.6 5.2-5.6"/>',
      qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4z"/><path d="M14.5 14.5h2.5v2.5M18 18h2v2M14 20h2.5M20 14v2.5"/>',
      wifi: '<path d="M5.5 12.8a9.8 9.8 0 0 1 13 0M2.2 9.4a14.4 14.4 0 0 1 19.6 0M8.8 16.2a4.8 4.8 0 0 1 6.4 0"/><circle cx="12" cy="19.8" r="1" fill="currentColor"/>',
      shirt: '<path d="M16 3.5l5 3.5-2.5 4.5-2.5-1V20.5H8V10.5l-2.5 1L3 7l5-3.5a4 4 0 0 0 8 0z"/>',
      bus: '<path d="M5 4h14l1 2v12H4V6z"/><path d="M4 12h16M7 18v2M17 18v2M7.5 15h.5M16 15h.5"/>',
      file: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h6M9 16h4"/>',
      message: '<path d="M3 4.5h18v12H8.5L4 20.5v-4H3z"/><path d="M8 9.5h8M8 12.8h5"/>',
      shield: '<path d="M12 2.5 19.5 6v6c0 4.8-3.1 8-7.5 9.6C7.6 20 4.5 16.8 4.5 12V6z"/><path d="M12 6.5v10.5"/>',
      video: '<path d="M2 6h14v12H2z"/><path d="m16 10 6-3v10l-6-3"/>',
      briefcase: '<path d="M3 7h18v13H3z"/><path d="M9 7V4.5h6V7M3 12h18"/>',
      grid: '<path d="M3.5 3.5h7v7h-7zM13.5 3.5h7v7h-7zM3.5 13.5h7v7h-7zM13.5 13.5h7v7h-7z"/>',
      search: '<polygon points="10.8 3.2 16.5 6.4 18.2 12.5 14.5 17.5 8 18.2 3.8 13.8 4.5 7.2"/><path d="m16.2 16.2 4.6 4.6"/>',
      sun: '<polygon points="12 2.5 14.2 6.8 19 6.5 17.2 11 21 14 16.8 16.5 16.5 21 12 18.8 7.5 21 7.2 16.5 3 14 6.8 11 5 6.5 9.8 6.8"/><circle cx="12" cy="12" r="3"/>',
      moon: '<path d="M20.2 13.2A8.5 8.5 0 1 1 10.8 3.8a6.8 6.8 0 0 0 9.4 9.4z"/>',
      menu: '<path d="M4 6.5h16M4 12h12M4 17.5h16"/>',
      external: '<path d="M18 13.5V19H5V6h5.5M14.5 4H20v5.5M11.5 12.5 20 4"/>',
      download: '<path d="M12 3.5v11.5M7.5 10.8 12 15.2l4.5-4.4M4 17.5V20h16v-2.5"/>',
      share: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.5-4.2M8.2 13.2l7.5 4.2"/>',
      lock: '<path d="M5 10.5h14V20H5z"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
      car: '<path d="M3 14.5 5.5 9h11.5l3.5 5.5V18H3z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
      sparkles: '<path d="M12 3v18M3 12h18M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
      logout: '<path d="M9.5 20.5H4.5v-17h5M15.5 16.5l4.5-4.5-4.5-4.5M20 12H9.5"/>',
      refresh: '<path d="M20.5 5.5v4.5H16M3.5 18.5V14H8"/><path d="M5 9.5a8 8 0 0 1 13.6-2.8L20.5 10M19 14.5a8 8 0 0 1-13.6 2.8L3.5 14"/>',
      close: '<path d="M18 6 6 18M6 6l12 12"/>',
      info: '<polygon points="12 2.5 20.5 7 20.5 17 12 21.5 3.5 17 3.5 7"/><path d="M12 16v-4.5M12 8h.01"/>',
      chevronRight: '<path d="m9.5 6.5 5.5 5.5-5.5 5.5"/>',
      copy: '<path d="M9 9h11v11H9z"/><path d="M5 15H4V4h11v1"/>',
      settings: '<polygon points="12 2.8 18.5 6 21 12.8 16.5 19 8.5 19.5 3.5 13.5 5.5 6.5"/><circle cx="12" cy="12" r="2.8"/>',
      trash: '<path d="M4 6h16M9 6V3.5h6V6M6.5 6l1 14h9l1-14"/>',
      monitor: '<path d="M3 4h18v12.5H3z"/><path d="M8.5 20.5h7M12 16.5v4"/>',
      palette: '<circle cx="12" cy="12" r="9"/><path d="M12 3v9l6.5 6.5"/>',
      image: '<path d="M3.5 4h17v16h-17z"/><path d="m4.5 16.5 5-5 3.5 3.5 2.5-2.5 4 4"/>',
      upload: '<path d="M12 15.5V4M7.5 8.5 12 4l4.5 4.5M4 17.5V20h16v-2.5"/>',
      gmail: '<path d="M3 5h18v14H3z"/><path d="M3 7l9 6.5L21 7M6.5 16V9.5L12 13.5l5.5-4V16"/>',
      classroom: '<path d="M3 4.5h18V17H3z"/><path d="M8.5 20.5h7M12 17v3.5M12 8.5v4.5M9.8 10.8h4.4"/>'
    },
    space: {
      home: '<polygon points="12 2.5 20 7.5 20 19.5 4 19.5 4 7.5"/><path d="M9 19.5v-5.5h6v5.5M4 10h16"/>',
      calendar: '<polygon points="4 4 20 4 21 6 21 20 3 20 3 6"/><path d="M3 9.5h18M8 2.5v3M16 2.5v3M7.5 14h3v3h-3z"/>',
      clock: '<polygon points="12 2.5 20 7 20 17 12 21.5 4 17 4 7"/><path d="M12 7.5V12l3.5 2"/>',
      book: '<path d="M4 4h12l4 4v12H4z"/><path d="M16 4v4h4M8 10.5h8M8 14.5h5"/>',
      award: '<polygon points="12 2.5 18 6.5 16 14 12 16 8 14 6 6.5"/><path d="M9 15.5 7.5 21.5 12 19l4.5 2.5-1.5-6"/>',
      wallet: '<polygon points="3 6 21 6 21 19 3 19"/><path d="M3 10.5h18M15 14.5h3.5"/>',
      bell: '<polygon points="12 3 18 6.5 18 14.5 20.5 17 3.5 17 6 14.5 6 6.5"/><path d="M10.2 20h3.6"/>',
      mail: '<polygon points="3 5 21 5 21 19 3 19"/><path d="m3 7 9 6 9-6"/>',
      user: '<polygon points="12 3 16.5 6 16.5 11 12 13.5 7.5 11 7.5 6"/><path d="M4 20.5 7.5 15.5h9l3.5 5"/>',
      users: '<polygon points="9 3.5 13.5 6 13.5 11 9 13.5 4.5 11 4.5 6"/><path d="M3 20l2.5-4h7l2.5 4M15.5 6.5l4 2.2v3.8l-4 2.2"/>',
      check: '<polygon points="4 4 20 4 20 20 4 20"/><path d="m8 12.2 2.8 2.8 5.2-5.5"/>',
      qr: '<polygon points="3.5 3.5 10 3.5 10 10 3.5 10"/><polygon points="14 3.5 20.5 3.5 20.5 10 14 10"/><polygon points="3.5 14 10 14 10 20.5 3.5 20.5"/><path d="M14 14h3v3h-3zM18 18h2.5v2.5H18z"/>',
      wifi: '<path d="M4 12.5 12 6.5l8 6M7.5 15.8 12 12l4.5 3.8"/><polygon points="12 17.5 14 19.5 12 21.5 10 19.5"/>',
      shirt: '<polygon points="8 3.5 16 3.5 21 7 18.5 11.5 16 10.5 16 20.5 8 20.5 8 10.5 5.5 11.5 3 7"/>',
      bus: '<polygon points="4 5 20 5 20.5 16.5 3.5 16.5"/><path d="M4 11.5h16M7 16.5v3M17 16.5v3"/>',
      file: '<polygon points="5 3 15 3 19 7 19 21 5 21"/><path d="M15 3v4h4M9 12h6M9 16h4"/>',
      message: '<polygon points="3 4.5 21 4.5 21 16.5 8.5 16.5 4 20.5 4 16.5 3 16.5"/><path d="M8 9.5h8M8 12.5h5"/>',
      shield: '<polygon points="12 2.5 20 6 18.5 16 12 21.5 5.5 16 4 6"/><path d="M8 11.5l3 3 5-5"/>',
      video: '<polygon points="2 6 15.5 6 15.5 18 2 18"/><polygon points="15.5 10 22 6.5 22 17.5 15.5 14"/>',
      briefcase: '<polygon points="3 7 21 7 21 20 3 20"/><path d="M8.5 7l1.5-3h4l1.5 3M3 12.5h18"/>',
      grid: '<polygon points="12 2.5 20 7 20 17 12 21.5 4 17 4 7"/><circle cx="12" cy="12" r="2.8"/><path d="M12 2.5v6.7M12 14.8v6.7M4 12h5.2M14.8 12H20"/>',
      search: '<circle cx="11" cy="11" r="7.2"/><path d="M11 6.5v2M11 13.5v2M6.5 11h2M13.5 11h2M16.2 16.2l4.8 4.8"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>',
      moon: '<path d="M20 13.2A8.5 8.5 0 1 1 10.8 4a6.6 6.6 0 0 0 9.2 9.2z"/>',
      menu: '<path d="M3 6.5h18M3 12h18M3 17.5h18"/>',
      external: '<polygon points="5 7 10.5 7 10.5 9 7 9 7 18 16 18 16 14 18 14 18 20 5 20"/><path d="M14 4h6v6M11.5 12.5 20 4"/>',
      download: '<path d="M12 3.5v11.5M7.5 10.5 12 15l4.5-4.5"/><polygon points="4 17 20 17 19 20.5 5 20.5"/>',
      share: '<polygon points="18 3.5 21 5.5 18 7.5 15 5.5"/><polygon points="6 10 9 12 6 14 3 12"/><polygon points="18 16.5 21 18.5 18 20.5 15 18.5"/><path d="m8.8 11 6.5-4.2M8.8 13l6.5 4.2"/>',
      lock: '<polygon points="4 10.5 20 10.5 19 20.5 5 20.5"/><path d="M8 10.5V7l4-3.5 4 3.5v3.5"/>',
      car: '<polygon points="12 2 19 19 12 15 5 19"/><path d="M12 2v13"/>',
      sparkles: '<polygon points="12 2.5 14.5 9.5 21.5 12 14.5 14.5 12 21.5 9.5 14.5 2.5 12 9.5 9.5"/>',
      logout: '<polygon points="4 3.5 10 3.5 10 20.5 4 20.5"/><path d="M15.5 16.5l4.5-4.5-4.5-4.5M20 12H10"/>',
      refresh: '<polygon points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5"/><path d="M12 8v4l3 2"/>',
      close: '<path d="M18 6 6 18M6 6l12 12"/>',
      info: '<polygon points="12 2.5 20.5 7 20.5 17 12 21.5 3.5 17 3.5 7"/><path d="M12 16v-4.5M12 8h.01"/>',
      chevronRight: '<path d="m9 6 6 6-6 6"/>',
      copy: '<polygon points="8.5 8.5 20 8.5 20 20 8.5 20"/><path d="M4.5 15.5V4.5h11"/>',
      settings: '<polygon points="12 2.5 20 7 20 17 12 21.5 4 17 4 7"/><circle cx="12" cy="12" r="2.8"/>',
      trash: '<polygon points="5 6.5 19 6.5 17.5 20.5 6.5 20.5"/><path d="M8.5 6.5V3.5h7v3M10 10.5v6M14 10.5v6"/>',
      monitor: '<polygon points="3 4 21 4 21 16.5 3 16.5"/><path d="M8 20.5h8M12 16.5v4M8 10.5h8"/>',
      palette: '<polygon points="12 2.5 20.5 7 20.5 17 12 21.5 3.5 17 3.5 7"/><path d="M12 7v5l4 2.5"/>',
      image: '<polygon points="3 4 21 4 21 20 3 20"/><path d="m4 16 5-5 4 4 2.5-2.5L20 17"/>',
      upload: '<path d="M12 15.5V4M7.5 8.5 12 4l4.5 4.5"/><polygon points="4 17 20 17 19 20.5 5 20.5"/>',
      gmail: '<polygon points="3 5 21 5 21 19 3 19"/><path d="m3 7 9 6 9-6M7.5 15h9"/>',
      classroom: '<polygon points="2.5 4.5 21.5 4.5 20 17 4 17"/><path d="M8.5 20.5h7M12 17v3.5M8 9.5h8"/>'
    },
    manga: {
      home: '<path d="M3 10.5 12 3l9 7.5V20H3z"/><path d="M9.5 20v-6h5v6"/>',
      calendar: '<rect x="3" y="4" width="18" height="17"/><path d="M3 9.5h18M8 2v4M16 2v4"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6.5v5.5l4 2.5"/>',
      book: '<path d="M4 3h16v18H4z"/><path d="M8 3v18M12 8h5M12 12h5"/>',
      award: '<polygon points="12 2 15 8 21.5 9 16.8 13.5 18 20 12 16.8 6 20 7.2 13.5 2.5 9 9 8"/>',
      wallet: '<rect x="2.5" y="5.5" width="19" height="13"/><path d="M2.5 10h19M15 14.5h3.5"/>',
      bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M10.2 20.5h3.6"/>',
      mail: '<rect x="2.5" y="5" width="19" height="14"/><path d="m2.5 7 9.5 6.5L21.5 7"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 3.8-6 8-6s7 2 8 6"/>',
      users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20.5c1-3.5 3.2-5 6.5-5s5.5 1.5 6.5 5"/><circle cx="17" cy="9" r="2.5"/>',
      check: '<rect x="3" y="3" width="18" height="18"/><path d="m7.5 12.2 3 3 6-6.2"/>',
      qr: '<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM18 18h3v3h-3z"/>',
      wifi: '<path d="M4.5 12.8a10.5 10.5 0 0 1 15 0M8 16.2a5.5 5.5 0 0 1 8 0"/><circle cx="12" cy="19.5" r="1.2" fill="currentColor"/>',
      shirt: '<path d="M16 3l5 3.5-2.5 4.5-2.5-1V20.5H8V10l-2.5 1L3 6.5 8 3a4 4 0 0 0 8 0z"/>',
      bus: '<rect x="3" y="5" width="18" height="12"/><path d="M3 11.5h18M7 17v3M17 17v3"/>',
      file: '<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4M9 12h6M9 16h4"/>',
      message: '<path d="M2.5 4h19v13H8l-4.5 4v-4h-1z"/><path d="M7.5 9h9M7.5 12.5h6"/>',
      shield: '<path d="M12 2.5 20 6v6c0 5-3.2 8.2-8 9.8C7.2 20.2 4 17 4 12V6z"/>',
      video: '<rect x="2" y="6" width="14" height="12"/><path d="m16 10 6-3v10l-6-3"/>',
      briefcase: '<rect x="3" y="7" width="18" height="13"/><path d="M9 7V4h6v3M3 12.5h18"/>',
      grid: '<rect x="3" y="3" width="7.5" height="7.5"/><rect x="13.5" y="3" width="7.5" height="7.5"/><rect x="3" y="13.5" width="7.5" height="7.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5"/>',
      search: '<circle cx="11" cy="11" r="7.5"/><path d="m16.5 16.5 4.5 4.5"/>',
      sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
      moon: '<path d="M20.5 13A8.5 8.5 0 1 1 11 3.5a6.8 6.8 0 0 0 9.5 9.5z"/>',
      menu: '<path d="M3 6.5h18M3 12h18M3 17.5h18"/>',
      external: '<path d="M18 13.5V19H5V6h5.5M14.5 4H20v5.5M11 13 20 4"/>',
      download: '<path d="M12 3.5v11.5M7.5 10.5 12 15l4.5-4.5M4 19.5h16"/>',
      share: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.5-4.2M8.2 13.2l7.5 4.2"/>',
      lock: '<rect x="4" y="10.5" width="16" height="9.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
      car: '<path d="M3 15 5.5 9.5h11l3 5.5v3H3z"/><circle cx="7.2" cy="18" r="1.8"/><circle cx="16.8" cy="18" r="1.8"/>',
      sparkles: '<path d="M12 2v20M2 12h20M5.5 5.5l13 13M18.5 5.5l-13 13"/>',
      logout: '<path d="M9.5 20.5H4.5v-17h5M15.5 16.5l4.5-4.5-4.5-4.5M20 12H9.5"/>',
      refresh: '<path d="M20.5 5.5v4.5H16M3.5 18.5V14H8"/><path d="M5 9.5a8 8 0 0 1 13.6-2.8L20.5 10M19 14.5a8 8 0 0 1-13.6 2.8L3.5 14"/>',
      close: '<path d="M18 6 6 18M6 6l12 12"/>',
      info: '<rect x="3" y="3" width="18" height="18"/><path d="M12 16v-4.5M12 8h.01"/>',
      chevronRight: '<path d="m9 6 6 6-6 6"/>',
      copy: '<rect x="9" y="9" width="11" height="11"/><path d="M5 15H4V4h11v1"/>',
      settings: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.8"/>',
      trash: '<path d="M4 6h16M8.5 6V3.5h7V6M6.5 6l1 14h9l1-14"/>',
      monitor: '<rect x="3" y="4" width="18" height="12.5"/><path d="M8.5 20.5h7M12 16.5v4"/>',
      palette: '<circle cx="12" cy="12" r="9"/><path d="M12 3v9l6.5 6.5"/>',
      image: '<rect x="3" y="4" width="18" height="16"/><path d="m4 16 5-5 4 4 2.5-2.5L20 17"/>',
      upload: '<path d="M12 15.5V4M7.5 8.5 12 4l4.5 4.5M4 19.5h16"/>',
      gmail: '<rect x="2.5" y="5" width="19" height="14"/><path d="m2.5 7 9.5 6.5L21.5 7"/>',
      classroom: '<rect x="2.5" y="4.5" width="19" height="12.5"/><path d="M8.5 20.5h7M12 17v3.5M8.5 10.8h7"/>'
    }
  };

  ERP.iconPack = 'default';

  ERP.icon = function (name, size = 18, cls = '') {
    const pack = ANIME_PACKS[ERP.iconPack];
    const body = (pack && pack[name]) || ICONS[name] || ICONS.grid;
    const sw = pack ? (ERP.iconPack === 'manga' ? '2.2' : '1.7') : '2';
    return `<svg class="erp-ico ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  };

  ERP.titleMotif = function (packName) {
    const p = packName || ERP.iconPack;
    if (p === 'rpg') {
      return `<div class="erp-anime-motif" aria-hidden="true"><svg width="160" height="12" viewBox="0 0 160 12" fill="none"><path d="M4 6h54M102 6h54" stroke="currentColor" stroke-width="1" opacity="0.45"/><path d="M62 6l18-3.5L98 6 80 9.5z" stroke="currentColor" stroke-width="1.15" fill="currentColor" fill-opacity="0.18"/><circle cx="80" cy="6" r="1.4" fill="currentColor"/></svg></div>`;
    }
    if (p === 'space') {
      return `<div class="erp-anime-motif" aria-hidden="true"><svg width="176" height="14" viewBox="0 0 176 14" fill="none"><path d="M8 7h52M116 7h52" stroke="currentColor" stroke-width="1" opacity="0.4"/><polygon points="74,7 88,3 102,7 88,11" stroke="currentColor" stroke-width="1.15" fill="currentColor" fill-opacity="0.16"/><circle cx="88" cy="7" r="1.5" fill="currentColor"/></svg></div>`;
    }
    if (p === 'manga') {
      return `<div class="erp-anime-motif" aria-hidden="true"><svg width="168" height="12" viewBox="0 0 168 12" fill="none"><path d="M4 6h68M96 6h68" stroke="currentColor" stroke-width="2"/><polygon points="78,6 84,2 90,6 84,10" fill="currentColor"/></svg></div>`;
    }
    return '';
  };

  // Complete route & menu catalog covering all 24 ERP categories and 34+ pages
  ERP.ROUTES = [
    { id: 'dashboard', title: 'Dashboard', erpPath: '/dashboard/index', category: 'Overview', icon: 'home', keywords: 'home due fees notices messages overview', bottomNav: true },
    { id: 'routine', title: 'Time Table', erpPath: '/routine', category: 'Overview', icon: 'clock', keywords: 'schedule classes routine periods slots', bottomNav: true },
    { id: 'gmail', title: 'Gmail', erpPath: 'https://mail.google.com/mail/mu/', category: 'Workspace', icon: 'gmail', keywords: 'gmail google mail email inbox compose messages', bottomNav: true },
    { id: 'classroom', title: 'Classroom', erpPath: 'https://classroom.google.com/', category: 'Workspace', icon: 'classroom', keywords: 'google classroom courses assignments stream classwork', bottomNav: true },
    { id: 'notice', title: 'Notices', erpPath: '/notice', category: 'Announcements', icon: 'bell', keywords: 'announcements circulars updates notifications alerts' },
    { id: 'holiday', title: 'Holidays', erpPath: '/holiday', category: 'Announcements', icon: 'calendar', keywords: 'vacation calendar break' },
    { id: 'conversation', title: 'Messages', erpPath: '/conversation', category: 'Announcements', icon: 'mail', keywords: 'inbox sent trash mail threads' },

    { id: 'attendance', title: 'Attendance', erpPath: '/reports/student_aggregate', category: 'Academics', icon: 'check', keywords: 'aggregate individual attendance od report' },
    { id: 'attendance-all', title: 'Individual Attendance', erpPath: '/reports/student_attendance_all', category: 'Academics', icon: 'check', keywords: 'subject wise attendance records' },
    { id: 'subject', title: 'Subjects', erpPath: '/subject', category: 'Academics', icon: 'book', keywords: 'courses syllabus lecture lab codes' },
    { id: 'marks', title: 'Mid Term Marks', erpPath: '/marks/student', category: 'Examinations', icon: 'award', keywords: 'ise mid term exam scores' },
    { id: 'enrollment', title: 'Enrollment Form', erpPath: '/dashboard/rtu_enrollment', category: 'Examinations', icon: 'file', keywords: 'rtu enrollment pdf exam cell' },
    { id: 'marksheets', title: 'Marksheets', erpPath: '/dashboard/rtu_marksheets', category: 'Examinations', icon: 'file', keywords: 'rtu provisional marksheet result pdf' },
    { id: 'moocs', title: 'MOOCs Certificates', erpPath: '/moocs', category: 'Examinations', icon: 'award', keywords: 'nptel swayam mookit iitbx upload certificate' },
    { id: 'open-elective', title: 'Open Elective', erpPath: '/student/open_elective', category: 'Academics', icon: 'book', keywords: 'elective choice semester seats' },

    { id: 'fees', title: 'Fee Statement', erpPath: '/fee/fee_statement', category: 'Fees & Docs', icon: 'wallet', keywords: 'fees ledger statement due paid session' },
    { id: 'transactions', title: 'Online Transactions', erpPath: '/fee/trxn_student', category: 'Fees & Docs', icon: 'wallet', keywords: 'upi payment receipt history' },
    { id: 'caution-money', title: 'Caution Money', erpPath: '/student/cautionmoney', category: 'Fees & Docs', icon: 'wallet', keywords: 'refund security deposit' },
    { id: 'docs', title: 'View My Documents', erpPath: '/admission/view_docs', category: 'Fees & Docs', icon: 'file', keywords: 'marksheet aadhar migration photo signature notes' },

    { id: 'laundry', title: 'Laundry Coupons', erpPath: '/hmember/laundry', category: 'Campus Life', icon: 'shirt', keywords: 'hostel coupon code check-in check-out' },
    { id: 'wifi', title: 'Wi-Fi Portal', erpPath: '/wifi', category: 'Campus Life', icon: 'wifi', keywords: 'sophos password reset campus login' },
    { id: 'event-qr', title: 'My Event QR', erpPath: '/eventaccess/my_qr', category: 'Campus Life', icon: 'qr', keywords: 'gate pass qr code event' },
    { id: 'event-access', title: 'Event Access', erpPath: '/eventaccess/index', category: 'Campus Life', icon: 'shield', keywords: 'events status access' },
    { id: 'conveyance', title: 'Conveyance / Bus', erpPath: '/fee/conveyance_apply', category: 'Campus Life', icon: 'bus', keywords: 'bus route pickup transport' },
    { id: 'parking', title: 'Parking Pass', erpPath: '/parkingpass', category: 'Campus Life', icon: 'car', keywords: '2-wheeler vehicle sticker pass' },

    { id: 'feedback', title: 'General Feedback', erpPath: '/feedback/index', category: 'Forms & Support', icon: 'message', keywords: 'rating teacher hostel mess feedback' },
    { id: 'feedback-sem', title: 'Semester Feedback', erpPath: '/feedback/odd2627', category: 'Forms & Support', icon: 'message', keywords: 'end sem course faculty curriculum evaluation' },
    { id: 'grievance', title: 'Grievances', erpPath: '/grievance', category: 'Forms & Support', icon: 'shield', keywords: 'complaint osa icc anti ragging hostel' },
    { id: 'od', title: 'OD Leave', erpPath: '/od', category: 'Forms & Support', icon: 'check', keywords: 'on duty leave application' },
    { id: 'antiragging', title: 'Anti-Ragging', erpPath: '/student/antiragging', category: 'Forms & Support', icon: 'shield', keywords: 'undertaking reference number nad pdf' },
    { id: 'abc-id', title: 'Submit ABC ID', erpPath: '/student/add_abc_id', category: 'Forms & Support', icon: 'shield', keywords: 'academic bank credits abc id' },

    { id: 'gyandaan', title: 'Gyandaan e-Lectures', erpPath: '/vlectures/gyandan/', category: 'Resources & Directory', icon: 'video', keywords: 'video lectures vimeo subjects topics' },
    { id: 'tpcell', title: 'TP Cell Internships', erpPath: '/tpcell/summertrainingletters/', category: 'Resources & Directory', icon: 'briefcase', keywords: 'summer training internship letters placement' },
    { id: 'teacher', title: 'Teachers Directory', erpPath: '/teacher', category: 'Resources & Directory', icon: 'users', keywords: 'faculty professors hod department' },
    { id: 'staff', title: 'Staff Directory', erpPath: '/user', category: 'Resources & Directory', icon: 'users', keywords: 'non teaching technical assistants lab' },

    { id: 'profile', title: 'My Profile', erpPath: '/profile/index', category: 'Account', icon: 'user', keywords: 'personal parents 10th 12th biometric aadhar' },
    { id: 'password', title: 'Change Password', erpPath: '/signin/cpassword', category: 'Account', icon: 'lock', keywords: 'security old new password' },
    { id: 'edit-shortcuts', title: 'Edit Dashboard Icons', erpPath: '#edit-shortcuts', category: 'Account', icon: 'grid', keywords: 'edit dashboard icons shortcuts quick actions customize home', isActionModal: 'edit-shortcuts' },
    { id: 'share-app', title: 'Share App', erpPath: '#share-app', category: 'Account', icon: 'share', keywords: 'share app download link whatsapp telegram social media apk', isActionModal: 'share-app' },
    { id: 'settings', title: 'Settings', erpPath: '#settings', category: 'Account', icon: 'settings', keywords: 'settings themes dark light auto system minimal mode preferences appearance' },
    { id: 'install', title: 'Live Mode & Install', erpPath: '#install', category: 'Account', icon: 'sparkles', keywords: 'userscript bookmarklet android app live sync' }
  ];

  ERP.THEMES = [
    { id: 'classic', name: 'SKIT Classic', desc: 'Navy & Electric Blue', lightBar: '#040d2e', darkBar: '#000000', swatch: '#040d2e', accent: '#0066ff' },
    { id: 'apple', name: 'Apple', desc: 'Health Summary & Glass UI', lightBar: '#f2f2f7', darkBar: '#000000', swatch: 'linear-gradient(135deg,#ff2d55,#007aff)', accent: '#007aff', isApple: true },
    { id: 'anime', name: 'Anime', desc: 'RPG, Space & Manga', lightBar: '#060712', darkBar: '#05060e', swatch: 'linear-gradient(135deg,#05060e,#38bdf8)', accent: '#38bdf8', supportsWallpaper: true }
  ];

  function svgDataUrl(svg) {
    return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg.replace(/\s+/g, ' ').trim())}")`;
  }

  function artBg(id, fallbackCss) {
    const raw = ERP.ANIME_ART && ERP.ANIME_ART[id];
    return raw ? `url("${raw}")` : fallbackCss;
  }

  ERP.ANIME_STYLES = [
    {
      id: 'rpg',
      name: 'RPG · Arcane Quest',
      fxName: 'Playable Dungeon & Hero HUD',
      icon: 'award',
      statusBar: '#05060e',
      accent: '#38bdf8',
      css: artBg('rpg', svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800"><rect width="400" height="800" fill="#05060e"/></svg>`))
    },
    {
      id: 'space',
      name: 'Space · Starfighter',
      fxName: 'Orbital Bridge & Playable Shooter',
      icon: 'sparkles',
      statusBar: '#030712',
      accent: '#22d3ee',
      css: artBg('space', svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800"><rect width="400" height="800" fill="#030712"/></svg>`))
    },
    {
      id: 'manga',
      name: 'Manga · Ink & Tone',
      fxName: 'Paper & Sumi-Ink Comic Spread',
      icon: 'book',
      statusBar: '#111111',
      accent: '#dc2626',
      css: artBg('manga', svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800"><rect width="400" height="800" fill="#faf6eb"/></svg>`))
    }
  ];

  ERP.WALLPAPERS = ERP.ANIME_STYLES;

  ERP.APP_UPDATE = {
    versionCode: 23,
    versionName: '1.4.4',
    defaultRepo: 'JacobKing1000/Skit-Erp',
    branch: 'main'
  };

  ERP.DEFAULT_HERO_TILES = ['routine', 'marks', 'event-qr', '__all_apps__'];

  // Reverse lookup from live ERP pathname to route id
  ERP.PATH_TO_ROUTE = {
    '/': 'dashboard',
    '/dashboard': 'dashboard',
    '/dashboard/index': 'dashboard',
    '/routine': 'routine',
    '/routine/index': 'routine',
    '/notice': 'notice',
    '/notice/index': 'notice',
    '/holiday': 'holiday',
    '/holiday/index': 'holiday',
    '/conversation': 'conversation',
    '/conversation/index': 'conversation',
    '/conversation/sent': 'conversation',
    '/conversation/trash_msg': 'conversation',
    '/reports/student_aggregate': 'attendance',
    '/reports/student_attendance_all': 'attendance-all',
    '/subject': 'subject',
    '/subject/index': 'subject',
    '/marks/student': 'marks',
    '/dashboard/rtu_enrollment': 'enrollment',
    '/dashboard/rtu_marksheets': 'marksheets',
    '/moocs': 'moocs',
    '/moocs/index': 'moocs',
    '/moocs/add': 'moocs',
    '/student/open_elective': 'open-elective',
    '/fee/fee_statement': 'fees',
    '/fee/trxn_student': 'transactions',
    '/student/cautionmoney': 'caution-money',
    '/admission/view_docs': 'docs',
    '/hmember/laundry': 'laundry',
    '/wifi': 'wifi',
    '/wifi/index': 'wifi',
    '/eventaccess/my_qr': 'event-qr',
    '/eventaccess/index': 'event-access',
    '/fee/conveyance_apply': 'conveyance',
    '/parkingpass': 'parking',
    '/parkingpass/index': 'parking',
    '/feedback/index': 'feedback',
    '/feedback': 'feedback',
    '/feedback/odd2627': 'feedback-sem',
    '/grievance': 'grievance',
    '/grievance/index': 'grievance',
    '/grievance/add': 'grievance',
    '/od': 'od',
    '/od/index': 'od',
    '/student/antiragging': 'antiragging',
    '/student/add_abc_id': 'abc-id',
    '/vlectures/gyandan': 'gyandaan',
    '/vlectures/gyandan/': 'gyandaan',
    '/tpcell/summertrainingletters': 'tpcell',
    '/tpcell/summertrainingletters/': 'tpcell',
    '/teacher': 'teacher',
    '/teacher/index': 'teacher',
    '/user': 'staff',
    '/user/index': 'staff',
    '/profile/index': 'profile',
    '/profile': 'profile',
    '/signin/cpassword': 'password'
  };

  ERP.EXTERNAL_LINKS = [
    { title: 'Digital Library', url: 'https://digilib.skit.ac.in', note: 'SKIT e-Resources & Journals', icon: 'book' },
    { title: 'Institutional Repository', url: 'http://192.168.1.11:4000/home', note: 'Campus LAN / Wi-Fi Only', icon: 'file' },
    { title: 'Payments Portal', url: 'https://erp.skit.ac.in/payments', note: 'Official Payment Gateway', icon: 'wallet' },
    { title: 'SKIT Official Website', url: 'https://www.skit.ac.in', note: 'College Portal', icon: 'external' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


// === charts.js ===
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


// === schedule-engine.js ===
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


// === attendance-calc.js ===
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


// === erp-parser.js ===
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


// === views-core.js ===
(function (root) {
  const ERP = (root.SKIT_ERP = root.SKIT_ERP || {});

  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function initials(name) {
    const parts = String(name || 'S').trim().split(/\s+/);
    return ((parts[0] ? parts[0][0] : '') + (parts[1] ? parts[1][0] : '')).toUpperCase() || 'S';
  }

  function avatarHtml(url, name, cls = '') {
    const init = esc(initials(name));
    if (!url) return `<div class="erp-avatar ${cls}">${init}</div>`;
    return `<img class="erp-avatar ${cls}" src="${esc(url)}" alt="${esc(name)}" data-fallback-init="${init}" data-fallback-cls="${esc(cls)}">`;
  }

  function fmtPct2(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return '0';
    return String(Number(n.toFixed(2)));
  }
  function fmtInlinePct(str) {
    return String(str == null ? '' : str).replace(/(\d+\.\d+)(\s*%)/g, (_, num, pct) => `${fmtPct2(parseFloat(num))}${pct}`);
  }
  function fmtAttCell(txt) {
    const raw = String(txt == null ? '' : txt).trim();
    const mPct = raw.match(/^(\d+(?:\.\d+)?)(\s*%)$/);
    if (mPct) return `${fmtPct2(parseFloat(mPct[1]))}${mPct[2]}`;
    const mLong = raw.match(/^(\d+\.\d+)$/);
    if (mLong) return fmtPct2(parseFloat(mLong[1]));
    return String(txt == null ? '' : txt);
  }

  function todayWeekdayName() {
    const map = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
    return map[new Date().getDay()];
  }

  function parseCurrencyTotal(str) {
    const m = String(str || '').match(/\d[\d,]*/g);
    if (!m) return 0;
    return m.reduce((sum, n) => sum + (parseInt(n.replace(/,/g, ''), 10) || 0), 0);
  }

  function parseFirstAmount(str) {
    const m = String(str || '').replace(/,/g, '').match(/\d+/);
    return m ? parseInt(m[0], 10) : 0;
  }

  function getSimNowMinutes(slots, simMode) {
    if (!simMode || simMode === 'live' || !slots || !slots.length) return null;
    const firstRange = ERP.Schedule.parseTimeRange(slots[0].time);
    if (!firstRange) return null;
    if (simMode === '10m') return firstRange.startMin - 8;
    if (simMode === '2m') return firstRange.startMin - 2;
    if (simMode === 'started') return firstRange.startMin + 10;
    return null;
  }

  function renderScheduleCards(slots, dayName, simMode = 'live') {
    if (!slots || !slots.length) {
      return `<div class="erp-empty">No classes scheduled.</div>`;
    }
    const simMin = getSimNowMinutes(slots, simMode);
    const evalDay = simMin != null ? ERP.Schedule.getRealTodayName() : dayName;
    return `
      <div class="erp-list">
        ${slots.map((s) => {
          const st = ERP.Schedule.evaluateSlot(s, evalDay, simMin);
          const statusPill = st.badge
            ? `<span class="erp-pill ${st.pillClass}">${esc(st.badge)}</span>`
            : '';
          return `
            <div class="erp-list-item ${st.rowClass}">
              <div class="erp-list-icon">${ERP.icon('clock', 16)}</div>
              <div class="erp-item-main">
                <p class="erp-item-title">${esc(s.subject)}</p>
                <div class="erp-item-meta">
                  <span class="erp-pill primary">${esc(s.time)}</span>
                  ${s.room ? `<span>Venue: <b>${esc(s.room)}</b></span>` : ''}
                  ${s.faculty ? `<span>· ${esc(s.faculty)}</span>` : ''}
                </div>
              </div>
              ${statusPill}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderClassLegendCard(ctx) {
    const perm = typeof Notification !== 'undefined' ? Notification.permission : 'unsupported';
    const alertsOn = !!ctx.alertsEnabled;
    const expanded = !!ctx.ui.routineAlertsExpanded;
    const menuOpen = !!ctx.ui.alertLeadMenuOpen;
    const options = [10, 5, 4, 2, 1];
    const selected = Array.isArray(ctx.alertLeadMins)
      ? options.filter((m) => ctx.alertLeadMins.includes(m))
      : [4];
    const leadSummary = selected.length
      ? `${selected.map((m) => `${m}m`).join(', ')} before`
      : 'None selected';

    return `
      <div class="erp-card" style="padding:12px 14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;">
            <span style="display:inline-flex;align-items:center;gap:4px;">
              <i class="erp-dot-color" style="background:#10b981"></i>
              <i class="erp-dot-color" style="background:#f59e0b"></i>
              <i class="erp-dot-color" style="background:#ef4444"></i>
            </span>
            <span style="font-size:12.5px;font-weight:700;color:var(--text);">Live Status &amp; Venue Alerts</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            <button class="erp-btn erp-btn-sm ${alertsOn ? 'erp-btn-primary' : ''}" data-toggle-alerts>
              ${alertsOn ? 'Alerts ON' : 'Enable Alerts'}
            </button>
            <button class="erp-btn erp-btn-sm" data-toggle-state="routineAlertsExpanded">
              ${expanded ? 'Hide' : 'Options'}
            </button>
          </div>
        </div>

        ${expanded ? `
          <div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);">
            <div class="erp-legend-pills">
              <span class="erp-legend-chip"><i class="erp-dot-color" style="background:#10b981"></i> Green: 10m before</span>
              <span class="erp-legend-chip"><i class="erp-dot-color" style="background:#f59e0b"></i> Yellow: ≤2m before</span>
              <span class="erp-legend-chip"><i class="erp-dot-color" style="background:#ef4444"></i> Red: Class started</span>
            </div>

            <p class="erp-subtitle" style="margin:0 0 10px;">
              Lock-screen notifications fire <b>${esc(leadSummary)}</b> every class with subject &amp; venue (${perm === 'granted' ? 'Notification permission granted' : perm === 'denied' ? 'Blocked in browser settings' : 'Tap Enable Alerts to allow'}).
            </p>

            <div class="erp-alert-dd-wrap">
              <button class="erp-alert-dd-btn ${menuOpen ? 'is-open' : ''}" type="button" data-toggle-state="alertLeadMenuOpen" aria-expanded="${menuOpen ? 'true' : 'false'}">
                <span class="erp-alert-dd-label">${ERP.icon('bell', 14)} Notify before class: <b>${esc(leadSummary)}</b></span>
                <span class="erp-alert-dd-chev">${ERP.icon('chevronRight', 15)}</span>
              </button>
              ${menuOpen ? `
                <div class="erp-alert-dd-menu" role="listbox" aria-label="Select reminder times before class" aria-multiselectable="true">
                  ${options.map((m) => {
                    const isOn = selected.includes(m);
                    return `
                      <button class="erp-alert-dd-opt ${isOn ? 'is-selected' : ''}" type="button" data-toggle-alert-min="${m}" aria-pressed="${isOn ? 'true' : 'false'}">
                        <span>${m} ${m === 1 ? 'minute' : 'minutes'} before</span>
                        <span class="erp-alert-dd-check">${isOn ? ERP.icon('check', 13) : ''}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
              ` : ''}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function noticeKey(n) {
    if (!n) return '';
    return `${n.id || ''}|${n.href || ''}|${n.title || ''}|${n.date || ''}`;
  }

  function calloutText(c) {
    if (!c) return '';
    if (typeof c === 'string') return c.trim();
    return String(c.text || c.title || c.message || '').trim();
  }

  function calloutKey(c) {
    const txt = calloutText(c);
    return txt ? `callout:${txt}` : '';
  }

  function renderGoogleWorkspaceView(ctx, serviceKey, title, url) {
    const canBack = !!ctx.ui.googleCanGoBack;
    const isAndroidBridge = typeof root !== 'undefined' && root.SKITAndroid && typeof root.SKITAndroid.showGoogleView === 'function';
    const palName = ((ERP.THEMES || []).find((t) => t.id === ctx.themePalette) || { name: 'SKIT Classic' }).name;
    const resolvedMode = ctx.themeMode === 'auto' ? (ctx.systemDark ? 'Dark' : 'Light') : (ctx.themeMode === 'dark' ? 'Dark' : 'Light');

    return `
      <div class="erp-gwrap-shell">
        <div class="erp-gwrap-bar">
          <div class="erp-gwrap-left">
            <button class="erp-btn erp-btn-sm ${canBack ? '' : 'is-dim'}" type="button" data-google-nav="back" aria-label="Back" ${canBack ? '' : 'disabled'}>&larr; Back</button>
            <span class="erp-gwrap-title">${ERP.icon(serviceKey, 15)} <span>${esc(title)}</span></span>
          </div>
          <div class="erp-gwrap-actions">
            <div class="erp-gwrap-zoom">
              <button class="erp-btn erp-btn-sm" type="button" data-google-nav="zoom_out" title="Zoom out" aria-label="Zoom out">A-</button>
              <button class="erp-btn erp-btn-sm" type="button" data-google-nav="zoom_in" title="Zoom in" aria-label="Zoom in">A+</button>
            </div>
            <button class="erp-btn erp-btn-sm" type="button" data-google-nav="home" title="Reset to Home">Home</button>
            <button class="erp-icon-btn erp-icon-btn-light" style="width:28px;height:28px;border-radius:9px;" type="button" data-google-nav="reload" aria-label="Refresh">${ERP.icon('refresh', 13)}</button>
          </div>
        </div>
        <div class="erp-gwrap-stage" data-google-stage="${esc(serviceKey)}" data-google-url="${esc(url)}">
          ${!isDeviceOffline(ctx) ? (isAndroidBridge ? `
            <div class="erp-card erp-empty" style="margin:auto;max-width:300px;">
              <div>Loading ${esc(title)}...</div>
            </div>
          ` : `
            <div class="erp-card erp-empty" style="margin:auto;max-width:310px;">
              <div style="font-weight:700;margin-bottom:6px;">${esc(title)} Workspace</div>
              <div class="erp-subtitle" style="margin-bottom:12px;">Integrated directly inside SKIT ERP++ on Android with active ${esc(palName)} ${esc(resolvedMode)} theming.</div>
              <a class="erp-btn erp-btn-primary erp-btn-sm" href="${esc(url)}" target="_blank" rel="noopener">${ERP.icon('external', 14)} Open ${esc(title)}</a>
            </div>
          `) : `
            <div class="erp-card erp-empty" style="margin:auto;max-width:300px;">
              <div style="font-weight:700;margin-bottom:6px;">No internet connection</div>
              <div class="erp-subtitle" style="margin-bottom:10px;">Turn on Wi-Fi or mobile data and tap Retry.</div>
              <button class="erp-btn erp-btn-primary erp-btn-sm" type="button" data-check-network>Check Network</button>
            </div>
          `}
        </div>
      </div>
    `;
  }

  function renderOfflineBadge(ctx, key) {
    const cache = ctx.usingOfflineCache;
    if (!cache || !cache[key]) return '';
    const d = cache.savedAt ? new Date(cache.savedAt) : null;
    const tStr = d && !Number.isNaN(d.getTime())
      ? `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
      : '';
    return `<div class="erp-cache-pill">${ERP.icon('clock', 12)} Offline Snapshot${tStr ? ` · ${tStr}` : ''}</div>`;
  }

  function renderAttDropCard(ctx, showActionBtn = true) {
    const rep = ctx.attDropReport;
    if (!rep || !rep.isAlert) return '';
    return `
      <div class="erp-att-drop-card">
        <div class="erp-att-drop-head">
          <span class="erp-att-drop-title">${ERP.icon('bell', 14)} ${esc(rep.title)}</span>
          <span class="erp-pill danger">Target ${esc(rep.threshold)}%</span>
        </div>
        <div class="erp-att-drop-body">${esc(rep.headline)}</div>
        ${rep.lowSubjects && rep.lowSubjects.length ? `
          <div class="erp-att-drop-chips">
            ${rep.lowSubjects.slice(0, 4).map((s) => `<span class="erp-att-drop-chip">${esc(s.name)}: ${fmtPct2(s.pct)}%${s.needClasses > 0 ? ` · take ${s.needClasses}` : ''}</span>`).join('')}
          </div>
        ` : ''}
        ${showActionBtn ? `<div style="margin-top:9px;"><button class="erp-btn erp-btn-sm erp-btn-danger" type="button" data-route="attendance">View Attendance Plan</button></div>` : ''}
      </div>
    `;
  }

  ERP.UI = { esc, initials, avatarHtml, fmtPct2, fmtAttCell, fmtInlinePct, todayWeekdayName, parseCurrencyTotal, parseFirstAmount, renderScheduleCards, renderAttDropCard, noticeKey, calloutText, calloutKey };

  const Views = (ERP.Views = ERP.Views || {});

  function isDeviceOffline() {
    return typeof navigator !== 'undefined' && navigator.onLine === false;
  }

  Views.gmail = function (ctx) {
    return renderGoogleWorkspaceView(ctx, 'gmail', 'Gmail', 'https://mail.google.com/mail/mu/');
  };

  Views.classroom = function (ctx) {
    return renderGoogleWorkspaceView(ctx, 'classroom', 'Classroom', 'https://classroom.google.com/');
  };

  // 1. DASHBOARD (Always uses actual current day; 7-day urgent fee filter; Live Timetable)
  Views.dashboard = function (ctx) {
    const d = ctx.data.dashboard || {
      callouts: [],
      dueFees: [],
      recentNotices: [],
      recentMessages: [],
      profileSummary: { name: '', subtitle: '', avatarUrl: '', fields: [] }
    };
    const routine = ctx.data.routine || [];
    const todayName = todayWeekdayName();
    const realToday = ERP.Schedule.getRealTodayName();
    const todayRow = routine.find((r) => r.day.toUpperCase() === todayName);
    const todaySlots = todayRow ? todayRow.slots : [];
    const simMode = ctx.ui.simClock || 'live';
    const simMin = getSimNowMinutes(todaySlots, simMode);

    // Find current live or next upcoming class for Hero Banner
    let heroTitle = todayName === 'SUNDAY' ? 'No Classes Today' : `${todaySlots.length} Classes Today`;
    let heroSub = todayName === 'SUNDAY' ? 'Sunday · Weekend break' : `${todayName} · Tap Schedule for full week`;
    for (const sl of todaySlots) {
      const st = ERP.Schedule.evaluateSlot(sl, simMin != null ? realToday : todayName, simMin);
      if (st.state === 'red' || st.state === 'yellow' || st.state === 'green' || st.state === 'later') {
        heroTitle = st.state === 'red' ? `Live: ${sl.subject}` : `${st.badge} · ${sl.subject}`;
        heroSub = `Venue: ${sl.room || 'TBA'} · ${sl.time}`;
        break;
      }
    }

    const weeklyBars = routine.map((r) => {
      const hrs = r.slots.reduce((s, sl) => s + (parseFloat(sl.duration) || 1), 0);
      return {
        label: r.day.slice(0, 3),
        value: hrs,
        display: `${hrs}h`,
        active: r.day.toUpperCase() === todayName
      };
    });

    const heroTileIds = (ctx.heroTiles && ctx.heroTiles.length === 4)
      ? ctx.heroTiles
      : (ERP.DEFAULT_HERO_TILES || ['routine', 'marks', 'event-qr', '__all_apps__']);

    const resolveTile = (id) => {
      if (id === '__all_apps__') {
        return { label: 'All Apps', icon: 'grid', attr: 'data-open-modal="search"' };
      }
      const r = ERP.ROUTES.find((x) => x.id === id && !x.isActionModal) || ERP.ROUTES[0];
      const shortLabel = r.title
        .replace('Time Table', 'Schedule')
        .replace('Mid Term Marks', 'Marks')
        .replace('My Event QR', 'Gate QR')
        .replace('Fee Statement', 'Fees')
        .replace('Laundry Coupons', 'Laundry')
        .replace('Wi-Fi Portal', 'Wi-Fi')
        .replace('Gyandaan e-Lectures', 'Lectures')
        .replace('View My Documents', 'Docs');
      return { label: shortLabel, icon: r.icon, attr: `data-route="${esc(r.id)}"` };
    };

    const mondayRow = routine.find((r) => r.day.toUpperCase() === 'MONDAY');

    const minimal = !!ctx.minimalMode;
    const deletedSet = new Set(ctx.deletedNotices || []);
    const activeNotices = (d.recentNotices || []).filter((n) => !deletedSet.has(noticeKey(n)));
    const activeCallouts = (d.callouts || []).filter((c) => {
      const k = calloutKey(c);
      return k && !deletedSet.has(k);
    });
    const attBanner = (ctx.data.attendance && ctx.data.attendance.banner) || '';
    const attMatch = attBanner.match(/Aggregate\s*:\s*([\d.]+)%?/i);
    const attVal = attMatch ? `${fmtPct2(parseFloat(attMatch[1]))}%` : '--';
    const attNum = attMatch ? Math.max(0, Math.min(100, parseFloat(attMatch[1]) || 0)) : 75;
    const dueTotal = (d.dueFees || []).reduce((sum, f) => sum + parseFirstAmount(f.amount || f.due || f.title || ''), 0);
    const dueText = (d.dueFees && d.dueFees.length) ? (dueTotal > 0 ? `Rs. ${dueTotal.toLocaleString('en-IN')}` : `${d.dueFees.length} due`) : 'Clear';
    const msgCount = (d.recentMessages || []).length;
    const eyebrowSub = d.profileSummary.subtitle ? ` · ${d.profileSummary.subtitle}` : '';
    const artFor = (id) => {
      if ((ctx.wallpaperId === 'own' || ctx.wallpaperId === 'custom') && ctx.customWallpaper) return ctx.customWallpaper;
      return (ERP.ANIME_ART && ERP.ANIME_ART[id]) || '';
    };
    const latestNotice = activeNotices[0] || null;
    const miniRingSvg = (pct, strokeHex) => {
      const r = 20, circ = 2 * Math.PI * r;
      const dash = (Math.max(0, Math.min(100, pct)) / 100) * circ;
      return `<svg class="erp-mini-ring" width="54" height="54" viewBox="0 0 54 54" aria-hidden="true">
        <circle cx="27" cy="27" r="${r}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="5"/>
        <circle cx="27" cy="27" r="${r}" fill="none" stroke="${strokeHex}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${dash.toFixed(1)} ${circ.toFixed(1)}" transform="rotate(-90 27 27)"/>
        <text x="27" y="31" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="800">${esc(attVal)}</text>
      </svg>`;
    };

    if (ctx.themePalette === 'anime' && !minimal) {
      const st = ['rpg', 'space', 'manga'].includes(ctx.animeStyle) ? ctx.animeStyle : 'rpg';
      const evalDay = simMin != null ? realToday : todayName;
      let endedCount = 0;
      for (const sl of todaySlots) {
        if (ERP.Schedule.evaluateSlot(sl, evalDay, simMin).state === 'ended') endedCount += 1;
      }
      const firstName = (d.profileSummary.name || 'Pilot').split(/\s+/)[0] || 'Student';
      const scheduleFeed = todaySlots.length
        ? renderScheduleCards(todaySlots, todayName, simMode)
        : `<div class="erp-empty" style="padding:14px 10px;"><div>No classes scheduled for <b>${esc(todayName)}</b>.</div>${mondayRow ? `<button class="erp-btn erp-btn-sm" style="margin-top:8px;" data-set-state="routineDay:MONDAY" data-route="routine">Preview Monday (${mondayRow.slots.length})</button>` : ''}</div>`;

      // ANIME 1: RPG — Arcane Quest (Playable Turn-Based Dungeon + Hero Stats from ERP)
      if (st === 'rpg') {
        const rpgArt = artFor('rpg');
        const bossArt = (ERP.ANIME_ART && ERP.ANIME_ART.rpgBoss) || rpgArt;
        const rpgSave = ctx.rpgSave || { stage: 1, xp: 0, gold: 50, wins: 0 };
        const bosses = [
          { name: '8AM Lecture Imp', maxHp: 65, atk: 9 },
          { name: 'Crystal Cavern Wyvern', maxHp: 95, atk: 12 },
          { name: 'Pop-Quiz Mimic Lord', maxHp: 125, atk: 15 },
          { name: 'Viva Obsidian Dragon', maxHp: 165, atk: 18 },
          { name: 'End-Sem Void Lich', maxHp: 210, atk: 21 }
        ];
        const stage = Math.max(1, rpgSave.stage || 1);
        const bossDef = bosses[(stage - 1) % bosses.length];
        const floorMult = 1 + Math.floor((stage - 1) / bosses.length) * 0.35;
        const bMaxHp = Math.round(bossDef.maxHp * floorMult);
        const bState = ctx.ui.rpgBattle || { stage, mHp: bMaxHp, pHp: 100, log: `${bossDef.name} blocks Floor ${stage}!` };
        const mHp = Math.max(0, Math.min(bMaxHp, Number.isFinite(bState.mHp) ? bState.mHp : bMaxHp));
        const pHp = Math.max(0, Math.min(100, Number.isFinite(bState.pHp) ? bState.pHp : 100));
        const lv = Math.max(1, 1 + Math.floor((rpgSave.xp || 0) / 100) + Math.floor(attNum / 15));
        const playerAtk = 14 + Math.round(attNum / 6);
        const hpWidth = Math.max(8, Math.min(100, attNum));
        const bossWon = mHp <= 0;
        const playerKO = pHp <= 0;
        const skills = [
          { id: 'routine', label: 'Quest Time Table', icon: 'clock' },
          { id: 'attendance', label: 'HP Attendance', icon: 'check' },
          { id: 'marks', label: 'Rank & Marks', icon: 'award' },
          { id: 'fees', label: 'Guild Treasury', icon: 'wallet' },
          { id: 'profile', label: 'Character Sheet', icon: 'user' }
        ];
        return `
          <section class="erp-rpg-stage">
            <div class="erp-rpg-banner">
              ${rpgArt ? `<img class="erp-rpg-banner-img" src="${rpgArt}" alt="Arcane Guild Portal"/>` : ''}
              <div class="erp-rpg-banner-scrim"></div>
              <div class="erp-rpg-head">
                <span class="erp-rpg-badge">GUILD // LV.${lv}</span>
                <span class="erp-rpg-gold">${(rpgSave.gold || 0)} G · ${rpgSave.xp || 0} XP</span>
                <span class="erp-rpg-day">${esc(todayName.slice(0, 3))}</span>
              </div>
              <div class="erp-rpg-hero-info">
                <div class="erp-rpg-player">${esc(d.profileSummary.name || 'ADVENTURER')}</div>
                <div class="erp-rpg-class">${esc(d.profileSummary.subtitle || 'SKIT Arcane Blade')} · ATK ${playerAtk}</div>
                <div class="erp-rpg-bars">
                  <div class="erp-rpg-bar-row">
                    <span>ATT HP <b>${esc(attVal)}</b></span>
                    <div class="erp-rpg-track"><div class="erp-rpg-fill is-hp" style="width:${hpWidth}%;"></div></div>
                  </div>
                  <div class="erp-rpg-bar-row">
                    <span>MP TODAY <b>${endedCount}/${todaySlots.length}</b></span>
                    <div class="erp-rpg-track"><div class="erp-rpg-fill is-mp" style="width:${todaySlots.length ? Math.round((endedCount / todaySlots.length) * 100) : 100}%;"></div></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Playable RPG Dungeon Arena -->
            <div class="erp-rpg-arena ${bState.flash ? `is-${esc(bState.flash)}` : ''}" id="erp-rpg-arena">
              <div class="erp-rpg-arena-top">
                <span class="erp-rpg-floor">FLOOR ${stage} · ${bossWon ? 'CLEARED!' : (playerKO ? 'FALLEN' : 'ENCOUNTER')}</span>
                <span class="erp-rpg-wins">${rpgSave.wins || 0} BOSSES SLAIN</span>
              </div>
              <div class="erp-rpg-battle-row">
                <div class="erp-rpg-boss-pic">
                  ${bossArt ? `<img src="${bossArt}" alt="${esc(bossDef.name)}"/>` : ''}
                </div>
                <div class="erp-rpg-battle-stats">
                  <div class="erp-rpg-boss-name">${esc(bossDef.name)}</div>
                  <div class="erp-rpg-hp-lbl"><span>BOSS HP</span><b>${mHp}/${bMaxHp}</b></div>
                  <div class="erp-rpg-track is-boss"><div class="erp-rpg-fill is-boss" style="width:${Math.round((mHp / bMaxHp) * 100)}%;"></div></div>
                  <div class="erp-rpg-hp-lbl" style="margin-top:6px;"><span>HERO HP</span><b>${pHp}/100</b></div>
                  <div class="erp-rpg-track"><div class="erp-rpg-fill is-hero" style="width:${pHp}%;"></div></div>
                </div>
              </div>
              <div class="erp-rpg-log">${esc(bState.log || 'Choose your combat action!')}</div>
              <div class="erp-rpg-controls">
                ${bossWon ? `
                  <button class="erp-rpg-cmd is-win" type="button" data-rpg-act="next">Next Floor → (+35 XP)</button>
                ` : (playerKO ? `
                  <button class="erp-rpg-cmd is-heal" type="button" data-rpg-act="revive">Revive at Shrine (Full HP)</button>
                ` : `
                  <button class="erp-rpg-cmd" type="button" data-rpg-act="strike">Strike</button>
                  <button class="erp-rpg-cmd is-crit" type="button" data-rpg-act="skill">Arcane Crit</button>
                  <button class="erp-rpg-cmd is-heal" type="button" data-rpg-act="heal">Heal Potion</button>
                `)}
              </div>
            </div>

            <div class="erp-rpg-split">
              <button class="erp-rpg-quest-box" type="button" data-route="routine">
                <span class="erp-rpg-qk">[ DAILY QUEST ]</span>
                <span class="erp-rpg-qv">${esc(heroTitle)}</span>
                <span class="erp-rpg-qs">${esc(heroSub)}</span>
              </button>
              <button class="erp-rpg-quest-box" type="button" ${latestNotice ? `data-open-notice="${esc(latestNotice.href || '#notice')}" data-title="${esc(latestNotice.title || 'Notice')}" data-date="${esc(latestNotice.date || '')}"` : 'data-route="notice"'}>
                <span class="erp-rpg-qk">[ GUILD SCROLL ]</span>
                <span class="erp-rpg-qv">${esc((latestNotice && latestNotice.title) || 'All Directives Clear')}</span>
                <span class="erp-rpg-qs">Fees: ${esc(dueText)} · ${activeNotices.length} notices</span>
              </button>
            </div>

            <div class="erp-rpg-skill-rail">
              ${skills.map((sk) => `
                <button class="erp-rpg-skill-pill" type="button" data-route="${esc(sk.id)}">
                  ${ERP.icon(sk.icon, 14)} <span>${esc(sk.label)}</span>
                </button>
              `).join('')}
              <button class="erp-rpg-skill-pill is-accent" type="button" data-open-modal="search">
                ${ERP.icon('grid', 14)} <span>Skill Tree</span>
              </button>
            </div>
          </section>

          <div class="erp-sheet erp-rpg-sheet">
            ${renderOfflineBadge(ctx, 'dashboard')}
            ${renderAttDropCard(ctx, true)}
            <div class="erp-card">
              <div class="erp-card-header">
                <h3 class="erp-card-title">${ERP.icon('sparkles', 16)} Active Quest Schedule</h3>
                <button class="erp-btn erp-btn-sm" data-route="routine">All Quests</button>
              </div>
              ${scheduleFeed}
            </div>
          </div>
        `;
      }

      // ANIME 2: SPACE — Starfighter Odyssey (Orbital Telemetry + Playable Shooter Game)
      if (st === 'space') {
        const spaceArt = artFor('space');
        const spActive = !!ctx.ui.spaceActive;
        const spHi = ctx.spaceHi || 0;
        const spScore = Number(ctx.ui.spaceScore) || 0;
        return `
          <section class="erp-space-bridge">
            <div class="erp-space-hero">
              ${spaceArt ? `<img class="erp-space-hero-img" src="${spaceArt}" alt="Interstellar Starfighter"/>` : ''}
              <div class="erp-space-hero-scrim"></div>
              <div class="erp-space-top">
                <span class="erp-space-tag">USS ${esc(firstName.toUpperCase())} // ORBITAL HUD</span>
                <span class="erp-space-pill">${esc(todayName.slice(0, 3))} SECTOR</span>
              </div>
              <div class="erp-space-hero-copy">
                <div class="erp-space-sub">${esc(d.profileSummary.name || 'Commander')} · Shields ${esc(attVal)}</div>
                <h1 class="erp-space-metric">${esc(heroTitle)}</h1>
                <div class="erp-space-meta">${esc(heroSub)}</div>
              </div>
            </div>

            <!-- Live Playable Starfighter Space Shooter Console -->
            <div class="erp-space-arcade">
              <div class="erp-space-arcade-bar">
                <span class="erp-space-mono">STARFIGHTER // <b id="erp-space-score-lbl">SCORE ${spScore}</b></span>
                <span class="erp-space-hi" id="erp-space-hi-lbl">HI ${spHi}</span>
              </div>
              <div class="erp-space-canvas-wrap">
                <canvas id="erp-space-canvas" width="360" height="176" aria-label="Space Starfighter Arcade"></canvas>
              </div>
              <div class="erp-space-ctrl-bar">
                <button class="erp-space-ctrl" type="button" data-space-move="-1" aria-label="Move Left">◀</button>
                <button class="erp-space-ctrl is-fire" type="button" data-space-fire>PULSE</button>
                <button class="erp-space-ctrl is-launch ${spActive ? 'is-on' : ''}" type="button" data-space-toggle>${spActive ? 'PAUSE' : 'LAUNCH'}</button>
                <button class="erp-space-ctrl" type="button" data-space-move="1" aria-label="Move Right">▶</button>
              </div>
            </div>

            <!-- Starship Telemetry Modules -->
            <div class="erp-space-grid">
              <button class="erp-space-pod" type="button" data-route="attendance">
                ${miniRingSvg(attNum, '#22d3ee')}
                <span class="erp-space-pod-copy">
                  <span class="erp-space-mono">SHIELD CORE</span>
                  <b>${esc(attVal)} Attendance</b>
                  <small>Goal ${ctx.attAlertThreshold || 75}%</small>
                </span>
              </button>
              <button class="erp-space-pod" type="button" data-route="fees">
                <span class="erp-space-pod-ico">${ERP.icon('wallet', 20)}</span>
                <span class="erp-space-pod-copy">
                  <span class="erp-space-mono">CREDITS / COMMS</span>
                  <b>${esc(dueText)}</b>
                  <small>${activeNotices.length} Signals · ${msgCount} Msg</small>
                </span>
              </button>
            </div>

            <div class="erp-space-deck">
              <button class="erp-space-op" type="button" data-route="routine">${ERP.icon('clock', 15)} Flight Plan (${todaySlots.length})</button>
              <button class="erp-space-op" type="button" data-route="marks">${ERP.icon('award', 15)} Marks</button>
              <button class="erp-space-op is-star" type="button" data-open-modal="search">${ERP.icon('grid', 15)} Star Map</button>
            </div>
          </section>

          <div class="erp-sheet erp-space-sheet">
            ${renderOfflineBadge(ctx, 'dashboard')}
            ${renderAttDropCard(ctx, true)}
            <div class="erp-card">
              <div class="erp-card-header">
                <h3 class="erp-card-title">${ERP.icon('sparkles', 16)} Orbital Flight Plan (${esc(todayName.slice(0, 3))})</h3>
                <button class="erp-btn erp-btn-sm" data-route="routine">Week</button>
              </div>
              ${scheduleFeed}
            </div>
          </div>
        `;
      }

      // ANIME 3: MANGA — Ink & Halftone Screentone Paper Spread
      const mangaArt = artFor('manga');
      const isAlertAtt = attMatch && attNum < (ctx.attAlertThreshold || 75);
      return `
        <section class="erp-manga-spread">
          <div class="erp-manga-masthead">
            <span class="erp-manga-vol">SKIT WEEKLY // VOL. 24</span>
            <span class="erp-manga-ch">${esc(todayName)} · ${todaySlots.length} CH</span>
          </div>

          <div class="erp-manga-splash">
            ${mangaArt ? `<img class="erp-manga-splash-img" src="${mangaArt}" alt="Manga Scholar Ink Art"/>` : ''}
            <div class="erp-manga-halftone"></div>
            <span class="erp-manga-sfx">${heroTitle.startsWith('Live:') ? 'LIVE!!' : 'NEXT!!'}</span>
            <button class="erp-manga-bubble" type="button" data-route="routine">
              <b>${esc(heroTitle)}</b>
              <span>${esc(heroSub)}</span>
            </button>
          </div>

          <div class="erp-manga-panels">
            <button class="erp-manga-panel is-att" type="button" data-route="attendance">
              <div class="erp-manga-panel-k">ATTENDANCE <span class="erp-manga-stamp ${isAlertAtt ? 'is-alert' : ''}">${isAlertAtt ? 'WARN!' : 'SAFE!'}</span></div>
              <div class="erp-manga-big">${esc(attVal)}</div>
              <div class="erp-manga-hatch-bar"><i style="width:${Math.max(4, Math.min(100, attNum))}%;"></i></div>
              <div class="erp-manga-panel-s">Target ${ctx.attAlertThreshold || 75}% · Tap details</div>
            </button>

            <button class="erp-manga-panel is-quote" type="button" ${latestNotice ? `data-open-notice="${esc(latestNotice.href || '#notice')}" data-title="${esc(latestNotice.title || 'Notice')}" data-date="${esc(latestNotice.date || '')}"` : 'data-route="notice"'}>
              <div class="erp-manga-panel-k">ISSUE #${activeNotices.length} · COMICS</div>
              <div class="erp-manga-quote">"${esc((latestNotice && latestNotice.title) || 'No urgent notices in this issue.')}"</div>
              <div class="erp-manga-panel-s">Fees: <b>${esc(dueText)}</b> · ${msgCount} Msg</div>
            </button>
          </div>

          <div class="erp-manga-actions">
            <button class="erp-manga-btn" type="button" data-route="routine">${ERP.icon('clock', 15)} Schedule</button>
            <button class="erp-manga-btn" type="button" data-route="attendance">${ERP.icon('check', 15)} Attendance</button>
            <button class="erp-manga-btn" type="button" data-route="marks">${ERP.icon('award', 15)} Marks</button>
            <button class="erp-manga-btn is-ink" type="button" data-open-modal="search">${ERP.icon('book', 15)} Chapters →</button>
          </div>
        </section>

        <div class="erp-sheet erp-manga-sheet">
          ${renderOfflineBadge(ctx, 'dashboard')}
          ${renderAttDropCard(ctx, true)}
          <div class="erp-card">
            <div class="erp-card-header">
              <h3 class="erp-card-title">${ERP.icon('clock', 16)} Today's Chapter (${esc(todayName.slice(0, 3))})</h3>
              <button class="erp-btn erp-btn-sm" data-route="routine">Full Vol</button>
            </div>
            ${scheduleFeed}
          </div>
        </div>
      `;
    }

    // APPLE THEME — Latest Apple Health Summary UI
    if (ctx.themePalette === 'apple' && !minimal) {
      const evalDay = simMin != null ? realToday : todayName;
      let endedCount = 0;
      let liveCount = 0;
      for (const sl of todaySlots) {
        const st = ERP.Schedule.evaluateSlot(sl, evalDay, simMin);
        if (st.state === 'ended') endedCount += 1;
        else if (st.state === 'red') liveCount += 1;
      }
      const classPct = todaySlots.length
        ? Math.max(0, Math.min(100, Math.round(((endedCount + liveCount * 0.5) / todaySlots.length) * 100)))
        : 0;
      const weeklyTotalHrs = weeklyBars.reduce((s, b) => s + (b.value || 0), 0);
      const weeklyPct = Math.max(0, Math.min(100, Math.round((weeklyTotalHrs / 32) * 100)));
      const nowD = new Date();
      const dateStr = nowD.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }).toUpperCase();
      const studentName = d.profileSummary.name || 'Student Portal';
      const firstName = studentName.split(/\s+/)[0] || 'Summary';
      const scheduleFeed = todaySlots.length
        ? `${ERP.Charts.dayStrip(todaySlots)}${renderScheduleCards(todaySlots, todayName, simMode)}`
        : `<div class="erp-empty" style="padding:16px 10px;"><div>No classes scheduled for <b>${esc(todayName)}</b>.</div>${mondayRow ? `<button class="erp-btn erp-btn-sm" style="margin-top:8px;" data-set-state="routineDay:MONDAY" data-route="routine">Preview Monday (${mondayRow.slots.length})</button>` : ''}</div>`;

      const ringCircle = (r, pct, color) => {
        const circ = 2 * Math.PI * r;
        const dash = (Math.max(0, Math.min(100, pct)) / 100) * circ;
        return `
          <circle cx="58" cy="58" r="${r}" fill="none" stroke="${color}" stroke-opacity="0.18" stroke-width="9.5"/>
          <circle cx="58" cy="58" r="${r}" fill="none" stroke="${color}" stroke-width="9.5" stroke-linecap="round" stroke-dasharray="${dash.toFixed(1)} ${circ.toFixed(1)}" transform="rotate(-90 58 58)"/>
        `;
      };

      const shortHeroTitle = heroTitle.replace(/^Live:\s*/i, '');
      const hasDue = d.dueFees && d.dueFees.length && dueTotal > 0;

      return `
        <section class="erp-ah-header">
          <div class="erp-ah-header-copy">
            <div class="erp-ah-kicker">${esc(dateStr)}${eyebrowSub ? ` · ${esc(d.profileSummary.subtitle)}` : ''}</div>
            <h1 class="erp-ah-title">Summary</h1>
            <div class="erp-ah-sub">${esc(studentName)}</div>
          </div>
          <div class="erp-ah-header-actions">
            <button class="erp-ah-pill-btn" type="button" data-open-modal="edit-shortcuts">Edit</button>
            <button class="erp-ah-pill-btn is-tint" type="button" data-open-modal="search">${ERP.icon('grid', 14)} Browse</button>
          </div>
        </section>

        <div class="erp-ah-wrap">
          ${renderOfflineBadge(ctx, 'dashboard')}
          ${renderAttDropCard(ctx, true)}

          <!-- Activity & Attendance Concentric Rings Showcase -->
          <button class="erp-ah-rings-card" type="button" data-route="attendance">
            <div class="erp-ah-rings-viz">
              <svg width="116" height="116" viewBox="0 0 116 116" aria-hidden="true">
                ${ringCircle(48, attMatch ? attNum : 0, '#ff2d55')}
                ${ringCircle(35, classPct, '#30d158')}
                ${ringCircle(22, weeklyPct, '#30b0c7')}
              </svg>
            </div>
            <div class="erp-ah-rings-stats">
              <div class="erp-ah-ring-row">
                <span class="erp-ah-ring-k" style="color:var(--ah-pink);">ATTENDANCE</span>
                <span class="erp-ah-ring-v">${esc(attVal)} <small>/ 75% goal</small></span>
              </div>
              <div class="erp-ah-ring-row">
                <span class="erp-ah-ring-k" style="color:var(--ah-green);">CLASSES TODAY</span>
                <span class="erp-ah-ring-v">${todaySlots.length ? `${endedCount}/${todaySlots.length} done` : 'Break'}</span>
              </div>
              <div class="erp-ah-ring-row">
                <span class="erp-ah-ring-k" style="color:var(--ah-teal);">WEEKLY HOURS</span>
                <span class="erp-ah-ring-v">${weeklyTotalHrs}h <small>scheduled</small></span>
              </div>
            </div>
            <span class="erp-ah-chev">${ERP.icon('chevronRight', 15)}</span>
          </button>

          <!-- Pinned 2x2 Health Metrics Grid -->
          <div class="erp-ah-sec-head">
            <h2>Pinned</h2>
            <button type="button" data-open-modal="search">Show All ${ERP.icon('chevronRight', 13)}</button>
          </div>
          <div class="erp-ah-pinned-grid">
            <button class="erp-ah-pin-card" type="button" data-route="attendance">
              <div class="erp-ah-pin-top">
                <span class="erp-ah-pin-cat" style="color:var(--ah-pink);">${ERP.icon('check', 14)} Attendance</span>
                <span class="erp-ah-pin-meta">${attMatch ? 'LIVE' : 'SYNC'} ${ERP.icon('chevronRight', 12)}</span>
              </div>
              <div class="erp-ah-pin-val">${esc(attVal)}</div>
              <div class="erp-ah-pin-sub">${attMatch ? (attNum >= ctx.attAlertThreshold ? 'On track' : `Below ${ctx.attAlertThreshold}%`) : 'Tap to load'}</div>
              <div class="erp-ah-mini-track" aria-hidden="true">
                <span class="erp-ah-mini-fill" style="width:${Math.max(4, Math.min(100, attNum))}%;background:var(--ah-pink);"></span>
                <i class="erp-ah-mini-mark" style="left:${Math.max(10, Math.min(95, ctx.attAlertThreshold || 75))}%;"></i>
              </div>
            </button>

            <button class="erp-ah-pin-card" type="button" data-route="routine">
              <div class="erp-ah-pin-top">
                <span class="erp-ah-pin-cat" style="color:var(--ah-blue);">${ERP.icon('clock', 14)} Schedule</span>
                <span class="erp-ah-pin-meta">${esc(todayName.slice(0, 3))} ${ERP.icon('chevronRight', 12)}</span>
              </div>
              <div class="erp-ah-pin-val is-compact">${esc(shortHeroTitle)}</div>
              <div class="erp-ah-pin-sub">${esc(heroSub)}</div>
              <div class="erp-ah-dot-track" aria-hidden="true">
                ${todaySlots.slice(0, 6).map((sl) => {
                  const st = ERP.Schedule.evaluateSlot(sl, evalDay, simMin);
                  const c = st.state === 'red' ? '#ff3b30' : (st.state === 'yellow' ? '#ff9500' : (st.state === 'green' ? '#34c759' : (st.state === 'ended' ? '#8e8e93' : '#007aff')));
                  return `<i style="background:${c};"></i>`;
                }).join('') || '<i style="background:#8e8e93;"></i>'}
              </div>
            </button>

            <button class="erp-ah-pin-card" type="button" data-route="fees">
              <div class="erp-ah-pin-top">
                <span class="erp-ah-pin-cat" style="color:var(--ah-green);">${ERP.icon('wallet', 14)} Fee Status</span>
                <span class="erp-ah-pin-meta">LEDGER ${ERP.icon('chevronRight', 12)}</span>
              </div>
              <div class="erp-ah-pin-val is-compact">${esc(dueText)}</div>
              <div class="erp-ah-pin-sub">${hasDue ? `${d.dueFees.length} pending item${d.dueFees.length > 1 ? 's' : ''}` : 'No pending dues'}</div>
            </button>

            <button class="erp-ah-pin-card" type="button" data-route="notice">
              <div class="erp-ah-pin-top">
                <span class="erp-ah-pin-cat" style="color:var(--ah-orange);">${ERP.icon('bell', 14)} Circulars</span>
                <span class="erp-ah-pin-meta">${msgCount} MSG ${ERP.icon('chevronRight', 12)}</span>
              </div>
              <div class="erp-ah-pin-val">${activeNotices.length}</div>
              <div class="erp-ah-pin-sub">${esc((latestNotice && latestNotice.title) || 'All caught up')}</div>
            </button>
          </div>

          <!-- Quick Access Custom Shortcuts Strip -->
          <div class="erp-ah-shortcuts-card">
            <div class="erp-ah-shortcuts-row">
              ${heroTileIds.map((tid) => {
                const tile = resolveTile(tid);
                return `<button class="erp-ah-shortcut" type="button" ${tile.attr}>
                  <span class="erp-ah-shortcut-ico">${ERP.icon(tile.icon, 19)}</span>
                  <span>${esc(tile.label)}</span>
                </button>`;
              }).join('')}
            </div>
          </div>

          <!-- Today's Schedule Log -->
          <div class="erp-ah-sec-head">
            <h2>Today's Classes</h2>
            <div style="display:flex;align-items:center;gap:8px;">
              <button type="button" data-toggle-state="dashLegendOpen" aria-label="Color legend">${ctx.ui.dashLegendOpen ? 'Hide Key' : 'Key'}</button>
              <button type="button" data-route="routine">Full Week ${ERP.icon('chevronRight', 13)}</button>
            </div>
          </div>
          <div class="erp-card">
            ${ctx.ui.dashLegendOpen ? `
              <div class="erp-legend-pills" style="padding:8px 10px;border-radius:12px;background:var(--bg-soft);margin-bottom:10px;">
                <span class="erp-legend-chip"><i class="erp-dot-color" style="background:#34c759"></i> 10m before</span>
                <span class="erp-legend-chip"><i class="erp-dot-color" style="background:#ff9500"></i> ≤2m before</span>
                <span class="erp-legend-chip"><i class="erp-dot-color" style="background:#ff3b30"></i> Started</span>
              </div>
            ` : ''}
            ${scheduleFeed}
          </div>

          <!-- Highlights: Weekly Hours + Latest Notice -->
          <div class="erp-ah-sec-head">
            <h2>Highlights</h2>
            <button type="button" data-route="marks">Marks &amp; Results ${ERP.icon('chevronRight', 13)}</button>
          </div>
          <div class="erp-card">
            <div class="erp-ah-hl-head">
              <div>
                <div class="erp-ah-hl-cat" style="color:var(--ah-indigo);">${ERP.icon('clock', 14)} Weekly Class Load</div>
                <div class="erp-ah-hl-metric">${weeklyTotalHrs} <span>hrs / week</span></div>
              </div>
              <button class="erp-btn erp-btn-sm" type="button" data-route="routine">Details</button>
            </div>
            ${ERP.Charts.verticalBars(weeklyBars, 108)}
            ${latestNotice ? `
              <div class="erp-ah-hl-divider"></div>
              <button class="erp-ah-notice-row" type="button" data-open-notice="${esc(latestNotice.href || '#notice')}" data-title="${esc(latestNotice.title || 'Notice')}" data-date="${esc(latestNotice.date || '')}">
                <span class="erp-ah-cat-badge" style="background:var(--ah-orange);">${ERP.icon('bell', 15)}</span>
                <span class="erp-ah-notice-copy">
                  <b>${esc(latestNotice.title)}</b>
                  <small>${esc(latestNotice.date || 'Latest circular')}</small>
                </span>
                ${ERP.icon('chevronRight', 15)}
              </button>
            ` : ''}
          </div>
        </div>
      `;
    }

    const isCarDash = ctx.themePalette === 'anime' && ctx.animeStyle === 'cars' && !minimal;

    return `
      <section class="erp-navy-hero">
        <div class="${isCarDash ? 'erp-car-dash-hood' : ''}">
          ${isCarDash ? `
            <div class="erp-car-hood-trim" aria-hidden="true">
              <span class="erp-car-hl left"></span>
              <span class="erp-car-grill">APEX GT // TELEMETRY</span>
              <span class="erp-car-hl right"></span>
            </div>
          ` : ''}
          <div class="erp-navy-eyebrow">${esc(d.profileSummary.name || 'Student Portal')} · ${esc(todayName)}${minimal ? esc(eyebrowSub) : ''}</div>
          <h1 class="erp-navy-metric" style="font-size:21px;line-height:1.25;">${esc(heroTitle)}</h1>
          ${!minimal && ERP.titleMotif ? ERP.titleMotif() : ''}
          <div class="erp-navy-sub" style="${isCarDash ? 'margin-bottom:4px;' : ''}">${esc(heroSub)}</div>
          ${isCarDash ? `<div class="erp-car-wheelbar" aria-hidden="true"><span class="erp-car-w"></span><span class="erp-car-rpm"></span><span class="erp-car-w"></span></div>` : ''}
        </div>

        ${!minimal ? `
          <div class="erp-action-tiles">
            ${heroTileIds.map((tid) => {
              const tile = resolveTile(tid);
              return `<button class="erp-action-tile" ${tile.attr}>
                <span class="erp-action-box">${ERP.icon(tile.icon, 21)}</span>
                <span>${esc(tile.label)}</span>
              </button>`;
            }).join('')}
          </div>
        ` : ''}
      </section>

      <div class="erp-sheet">
        ${renderOfflineBadge(ctx, 'dashboard')}
        ${renderAttDropCard(ctx, true)}
        ${minimal ? `
          <div class="erp-card erp-min-info-card">
            <div class="erp-min-stats">
              <div class="erp-min-stat">
                <span class="erp-min-k">Attendance</span>
                <span class="erp-min-v">${esc(attVal)}</span>
              </div>
              <div class="erp-min-stat">
                <span class="erp-min-k">Classes</span>
                <span class="erp-min-v">${todaySlots.length} today</span>
              </div>
              <div class="erp-min-stat">
                <span class="erp-min-k">Fees Due</span>
                <span class="erp-min-v">${esc(dueText)}</span>
              </div>
              <div class="erp-min-stat">
                <span class="erp-min-k">Notices / Msg</span>
                <span class="erp-min-v">${activeNotices.length} / ${msgCount}</span>
              </div>
            </div>
            ${activeCallouts.length ? `
              <div class="erp-min-note">${esc(calloutText(activeCallouts[0]))}</div>
            ` : ''}
            ${activeNotices.length ? `
              <div class="erp-min-notices">
                ${activeNotices.slice(0, 2).map((n) => `
                  <div class="erp-min-note">
                    <span class="erp-min-note-title">${esc(n.title || 'Notice')}</span>
                    ${n.date ? `<span class="erp-min-note-date">${esc(n.date)}</span>` : ''}
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>
        ` : ''}

        <div class="erp-card">
          <div class="erp-card-header">
            <h3 class="erp-card-title">${ERP.icon('clock', 16)} Today's Live Timetable (${esc(todayName.slice(0, 3))})</h3>
            ${!minimal ? `
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="erp-btn erp-btn-sm ${ctx.ui.dashLegendOpen ? 'erp-btn-primary' : ''}" style="width:26px;height:26px;padding:0;border-radius:999px;justify-content:center;" type="button" data-toggle-state="dashLegendOpen" aria-label="Color legend" title="What colors signify">${ERP.icon('info', 13)}</button>
                <button class="erp-btn erp-btn-sm" data-route="routine">Full Week</button>
              </div>
            ` : ''}
          </div>
          ${!minimal && ctx.ui.dashLegendOpen ? `
            <div class="erp-legend-pills" style="padding:8px 10px;border-radius:12px;background:var(--bg-soft);border:1px solid var(--border);margin-bottom:10px;">
              <span class="erp-legend-chip"><i class="erp-dot-color" style="background:#10b981"></i> 10m before</span>
              <span class="erp-legend-chip"><i class="erp-dot-color" style="background:#f59e0b"></i> 2m before</span>
              <span class="erp-legend-chip"><i class="erp-dot-color" style="background:#ef4444"></i> Started</span>
              <span class="erp-legend-chip" style="margin-left:auto;">4m alert: ${ctx.alertsEnabled ? 'ON' : 'OFF'}</span>
            </div>
          ` : ''}
          ${todaySlots.length ? `
            ${!minimal ? ERP.Charts.dayStrip(todaySlots) : ''}
            ${renderScheduleCards(todaySlots, todayName, simMode)}
          ` : `<div class="erp-empty" style="padding:18px 10px;">
            <div>No classes scheduled for <b>${esc(todayName)}</b>.</div>
            ${!minimal && mondayRow ? `<button class="erp-btn erp-btn-sm" style="margin-top:10px;" data-set-state="routineDay:MONDAY" data-route="routine">Preview Monday (${mondayRow.slots.length} classes)</button>` : ''}
          </div>`}
        </div>

        ${!minimal ? `
          <div class="erp-card">
            <div class="erp-card-header">
              <h3 class="erp-card-title">${ERP.icon('clock', 16)} Weekly Class Hours</h3>
              <button class="erp-btn erp-btn-sm" data-route="routine">Details</button>
            </div>
            ${ERP.Charts.verticalBars(weeklyBars, 108)}
          </div>
        ` : ''}
      </div>
    `;
  };

  // 2. TIME TABLE (Defaults to Today's actual weekday; includes SUN when today is Sunday)
  Views.routine = function (ctx) {
    const days = ctx.data.routine || [];
    const todayName = todayWeekdayName();
    const allDays = days.some((d) => d.day.toUpperCase() === 'SUNDAY')
      ? days
      : [...days, { day: 'SUNDAY', slots: [] }];
    const activeDay = ctx.ui.routineDay || todayName;
    const showAll = !!ctx.ui.routineAll;
    const simMode = ctx.ui.simClock || 'live';
    const selected = allDays.find((d) => d.day.toUpperCase() === activeDay.toUpperCase()) || allDays[0];
    const weeklyBars = days.map((d) => {
      const hrs = d.slots.reduce((s, x) => s + (parseFloat(x.duration) || 1), 0);
      return { label: d.day.slice(0, 3), value: hrs, display: `${hrs}h`, active: selected && d.day === selected.day };
    });

    return `
      <section class="erp-navy-hero" style="padding-bottom:38px;">
        <div class="erp-navy-eyebrow">Weekly Schedule &amp; Live Class Status</div>
        <h1 class="erp-navy-metric" style="font-size:24px;">${esc(showAll ? 'Full Week' : (selected ? selected.day : 'Timetable'))}</h1>
        ${!ctx.minimalMode && ERP.titleMotif ? ERP.titleMotif() : ''}
        <div class="erp-navy-sub" style="margin-bottom:10px;">${selected ? (selected.slots.length ? `${selected.slots.length} classes scheduled` : 'No classes scheduled') : ''}</div>
        ${!ctx.minimalMode ? `
          <button class="erp-btn erp-btn-sm" style="background:rgba(255,255,255,0.15);color:#fff;border-color:rgba(255,255,255,0.25)" data-toggle-state="routineAll">
            ${showAll ? 'Single Day View' : 'Full Week View'}
          </button>
        ` : ''}
      </section>

      <div class="erp-sheet">
        ${renderOfflineBadge(ctx, 'routine')}
        ${!showAll ? `
          <div class="erp-tabs">
            ${allDays.map((d) => `
              <button class="erp-tab ${selected && d.day === selected.day ? 'active' : ''}" data-set-state="routineDay:${esc(d.day)}">
                ${esc(d.day.slice(0, 3))}${d.day.toUpperCase() === todayName ? ' · Today' : ''}
              </button>
            `).join('')}
          </div>
        ` : ''}

        ${(showAll ? days : (selected ? [selected] : [])).map((d) => `
          <div class="erp-card">
            <div class="erp-card-header">
              <h3 class="erp-card-title">${esc(d.day)}</h3>
              <span class="erp-pill primary">${d.slots.length} classes</span>
            </div>
            ${!ctx.minimalMode && d.slots.length ? ERP.Charts.dayStrip(d.slots) : ''}
            ${renderScheduleCards(d.slots, d.day, simMode)}
          </div>
        `).join('')}

        ${!ctx.minimalMode ? `
          <div class="erp-card">
            <div class="erp-card-header"><h3 class="erp-card-title">Hours Per Day</h3></div>
            ${ERP.Charts.verticalBars(weeklyBars, 96)}
          </div>
          ${renderClassLegendCard(ctx)}
        ` : ''}
      </div>
    `;
  };

  // 3. ATTENDANCE + INTEGRATED SKIT ATTENDANCE CALCULATOR
  Views.attendance = function (ctx, forceTab) {
    const tab = forceTab || ctx.ui.attTab || 'aggregate';
    const data = tab === 'individual' ? ctx.data.attendanceAll : ctx.data.attendance;
    const banner = (data && data.banner) || '';
    const table = data && data.table ? data.table : { headers: [], rows: [] };
    const emptyMsg = (data && data.emptyMessage) || 'No student attendance records are available yet.';
    const aggMatch = banner.match(/Aggregate\s*:\s*([\d.]+)%?/i);
    const aggPct = aggMatch ? parseFloat(aggMatch[1]) : 0;

    // Pull structured subjects directly from live ERP attendance tables
    const primarySubjects = ERP.AttendanceCalc.extractFromErpTable(table);
    const secondaryData = tab === 'individual' ? ctx.data.attendance : ctx.data.attendanceAll;
    const secondaryTable = secondaryData && secondaryData.table ? secondaryData.table : null;
    const activeSubjects = primarySubjects.length
      ? primarySubjects
      : ERP.AttendanceCalc.extractFromErpTable(secondaryTable);
    const targetPct = ctx.ui.attTarget || '75';
    const isCalcOpen = !ctx.minimalMode && !!ctx.ui.attCalcOpen;
    const isSummaryMode = ctx.ui.attCalcMode === 'summary';
    const calcResult = isCalcOpen ? (ctx.ui.attCalcResult || null) : null;

    const heroPctText = calcResult && calcResult.summary.total > 0
      ? `${fmtPct2(calcResult.summary.percentage)}%`
      : (aggMatch ? `${fmtPct2(aggPct)}%` : 'N/A');
    const heroSubText = calcResult && calcResult.summary.total > 0
      ? `${calcResult.summary.action.label} · Target ${calcResult.targetPct}%`
      : `${targetPct}% target · ${banner ? fmtInlinePct(banner) : 'Tap Calculate to compute classes needed or safe to bunk'}`;

    return `
      <section class="erp-navy-hero" style="padding-bottom:38px;">
        <div class="erp-navy-eyebrow">Attendance &amp; Bunk Calculator</div>
        <h1 class="erp-navy-metric">${esc(heroPctText)}</h1>
        ${!ctx.minimalMode && ERP.titleMotif ? ERP.titleMotif() : ''}
        <div class="erp-navy-sub" style="margin-bottom:0;">${esc(heroSubText)}</div>
      </section>

      <div class="erp-sheet">
        ${renderAttDropCard(ctx, false)}
        <div class="erp-tabs" style="align-items:center;">
          <button class="erp-tab ${tab === 'aggregate' ? 'active' : ''}" data-set-state="attTab:aggregate" data-route="attendance">Aggregate</button>
          <button class="erp-tab ${tab === 'individual' ? 'active' : ''}" data-set-state="attTab:individual" data-route="attendance-all">Individual</button>
          ${!ctx.minimalMode ? `<button class="erp-tab ${isCalcOpen ? 'active' : ''}" style="margin-left:auto;" type="button" data-toggle-calc>Calculate</button>` : ''}
        </div>

        ${isCalcOpen ? `
          <div class="erp-card">
            <div class="erp-card-header">
              <h3 class="erp-card-title">${ERP.icon('check', 16)} Attendance Calculator</h3>
              <span class="erp-pill primary">${activeSubjects.length} subjects</span>
            </div>

            <div class="erp-calc-grid">
              <div class="erp-form-group" style="margin:0;min-width:0;">
                <label class="erp-label">Target %</label>
                <input class="erp-input erp-calc-input" type="number" min="1" max="100" value="${esc(targetPct)}" data-bind-input="attTarget">
              </div>
              <div class="erp-form-group" style="margin:0;min-width:0;">
                <label class="erp-label">Simulate</label>
                <div class="erp-seg-group">
                  <button class="erp-seg-btn ${!isSummaryMode ? 'active' : ''}" type="button" data-set-state="attCalcMode:subject">Per Subject</button>
                  <button class="erp-seg-btn ${isSummaryMode ? 'active' : ''}" type="button" data-set-state="attCalcMode:summary">Overall</button>
                </div>
              </div>
            </div>

            ${isSummaryMode ? `
              <div class="erp-grid erp-grid-2" style="margin-bottom:10px;">
                <div class="erp-form-group" style="margin:0;"><label class="erp-label">Will Attend</label><input class="erp-input" type="number" min="0" value="${esc((ctx.ui.attSummarySim && ctx.ui.attSummarySim.attend) || 0)}" data-att-sum="attend"></div>
                <div class="erp-form-group" style="margin:0;"><label class="erp-label">Will Miss</label><input class="erp-input" type="number" min="0" value="${esc((ctx.ui.attSummarySim && ctx.ui.attSummarySim.miss) || 0)}" data-att-sum="miss"></div>
                <div class="erp-form-group" style="margin:0;"><label class="erp-label">Makeup (Bonus)</label><input class="erp-input" type="number" min="0" value="${esc((ctx.ui.attSummarySim && ctx.ui.attSummarySim.makeup) || 0)}" data-att-sum="makeup"></div>
                <div class="erp-form-group" style="margin:0;"><label class="erp-label">Mark OD</label><input class="erp-input" type="number" min="0" value="${esc((ctx.ui.attSummarySim && ctx.ui.attSummarySim.od) || 0)}" data-att-sum="od"></div>
              </div>
            ` : ''}

            <div style="display:flex;gap:8px;align-items:center;">
              <button class="erp-btn erp-btn-primary" style="flex:1;" type="button" data-calc-attendance>Update Calculation</button>
              <button class="erp-btn" type="button" data-clear-att-calc>Clear All</button>
            </div>
          </div>
        ` : ''}

        ${isCalcOpen && calcResult ? `
          ${(calcResult.warnings || []).map((w) => `<div class="erp-callout">${esc(w)}</div>`).join('')}
          ${calcResult.summary.total > 0 ? `
            <div class="erp-card">
              <div class="erp-card-header">
                <h3 class="erp-card-title">Calculated Summary</h3>
                <span class="erp-pill ${calcResult.summary.action.actionType === 'TO_TAKE' ? 'danger' : 'success'}">${esc(calcResult.summary.action.label)}</span>
              </div>
              ${!ctx.minimalMode ? ERP.Charts.donut(
                [
                  { label: 'Present (+Makeup/OD)', value: calcResult.summary.present, display: `${calcResult.summary.present}`, color: calcResult.summary.percentage >= calcResult.targetPct ? '#10b981' : '#ef4444' },
                  { label: 'Absent', value: calcResult.summary.absent, display: `${calcResult.summary.absent}`, color: '#cbd5e1' }
                ],
                `${fmtPct2(calcResult.summary.percentage)}%`,
                `${calcResult.summary.present}/${calcResult.summary.total}`
              ) : `<div style="font-size:20px;font-weight:800;margin-bottom:4px;">${fmtPct2(calcResult.summary.percentage)}% <span style="font-size:12.5px;font-weight:600;color:var(--text-subtle);">(${calcResult.summary.present}/${calcResult.summary.total})</span></div>`}
              <div class="erp-calc-summary-foot">
                <span>Total Held: <b>${calcResult.summary.total}</b></span>
                <span>Makeup Bonus: <b>${calcResult.summary.makeup}</b></span>
              </div>
            </div>

            ${calcResult.subjects.length ? `
              ${!ctx.minimalMode ? `
                <div class="erp-card">
                  <div class="erp-card-header"><h3 class="erp-card-title">Subject Comparison</h3></div>
                  ${ERP.Charts.horizontalBars(
                    calcResult.subjects.map((s) => ({
                      label: s.name || s.code,
                      pct: s.percentage,
                      display: `${fmtPct2(s.percentage)}%`,
                      color: s.percentage >= calcResult.targetPct ? '#10b981' : '#ef4444'
                    })),
                    calcResult.targetPct
                  )}
                </div>
              ` : ''}

              <div class="erp-list">
                ${calcResult.subjects.map((s) => `
                  <div class="erp-card" style="margin-bottom:0;">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:8px;">
                      <div class="erp-item-main">
                        <div class="erp-item-title">${esc(s.name || s.code)} ${s.code ? `<span class="erp-pill">${esc(s.code)}</span>` : ''}</div>
                        <div class="erp-item-meta">Present: <b>${s.newPresent}</b> / ${s.newTotal} · Absent: <b>${s.newAbsent}</b>${s.newMakeup ? ` · Makeup: <b>${s.newMakeup}</b>` : ''}</div>
                      </div>
                      <span class="erp-pill ${s.action.actionType === 'TO_TAKE' ? 'danger' : 'success'}">${fmtPct2(s.percentage)}%</span>
                    </div>
                    <div class="erp-item-meta" style="margin-bottom:8px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <span style="font-weight:700;color:${s.action.actionType === 'TO_TAKE' ? 'var(--danger)' : 'var(--success)'}">${esc(s.action.label)}</span>
                      ${!isSummaryMode ? `<button class="erp-btn erp-btn-sm" type="button" data-clear-att-sub="${esc(s.id)}">Clear</button>` : ''}
                    </div>
                    ${!isSummaryMode ? `
                      <div class="erp-grid erp-grid-2" style="gap:6px;">
                        <input class="erp-input" style="padding:6px 8px;font-size:12px;" type="number" min="0" placeholder="+Attend" value="${esc(s.simAttend || '')}" data-att-sub="${esc(s.id)}:attend">
                        <input class="erp-input" style="padding:6px 8px;font-size:12px;" type="number" min="0" placeholder="+Miss" value="${esc(s.simMiss || '')}" data-att-sub="${esc(s.id)}:miss">
                        <input class="erp-input" style="padding:6px 8px;font-size:12px;" type="number" min="0" placeholder="+Makeup" value="${esc(s.simMakeup || '')}" data-att-sub="${esc(s.id)}:makeup">
                        <input class="erp-input" style="padding:6px 8px;font-size:12px;" type="number" min="0" placeholder="Mark OD" value="${esc(s.reqOd || '')}" data-att-sub="${esc(s.id)}:od">
                      </div>
                    ` : ''}
                  </div>
                `).join('')}
              </div>
            ` : ''}
          ` : `<div class="erp-card erp-empty">
            <div>No attendance records found in your ERP portal yet.</div>
            <button class="erp-btn erp-btn-sm" style="margin-top:10px;" type="button" data-refresh-route="${tab === 'individual' ? 'attendance-all' : 'attendance'}">Pull from ERP</button>
          </div>`}
        ` : `
          ${!ctx.minimalMode ? `
            <div class="erp-card">
              ${(() => {
                const aggRounded = Number(fmtPct2(aggPct));
                const remPct = Math.max(0, 100 - aggRounded);
                return ERP.Charts.donut(
                  [
                    { label: 'Present', value: aggRounded || 0, display: `${fmtPct2(aggRounded)}%`, color: aggRounded >= 75 ? '#10b981' : '#f59e0b' },
                    { label: 'Remaining', value: remPct, display: `${fmtPct2(remPct)}%`, color: '#cbd5e1' }
                  ],
                  aggMatch ? `${fmtPct2(aggRounded)}%` : '—',
                  'Target 75%'
                );
              })()}
            </div>
          ` : ''}
          <div class="erp-card">
            ${table.rows.length ? `
              <div class="erp-table-wrap"><table class="erp-table">
                <thead><tr>${table.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
                <tbody>${table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(fmtAttCell(c.text))}</td>`).join('')}</tr>`).join('')}</tbody>
              </table></div>
            ` : `<div class="erp-empty">${esc(emptyMsg)}</div>`}
          </div>
        `}
      </div>
    `;
  };
  Views['attendance-all'] = (ctx) => Views.attendance(ctx, 'individual');

  // 4. SUBJECTS
  Views.renderSubjectsList = function (ctx) {
    const all = ctx.data.subjects || [];
    const q = (ctx.ui.subjectQ || '').toLowerCase();
    const filter = ctx.ui.subjectType || 'All';
    const filtered = all.filter((s) => {
      const matchType = filter === 'All' || s.type.toLowerCase() === filter.toLowerCase();
      const matchQ = !q || `${s.name} ${s.code} ${s.type}`.toLowerCase().includes(q);
      return matchType && matchQ;
    });
    return filtered.map((s) => `
      <div class="erp-list-item">
        <div class="erp-list-icon">${ERP.icon('book', 17)}</div>
        <div class="erp-item-main">
          <div class="erp-item-title">${esc(s.name)}</div>
          <div class="erp-item-meta">Code: <b>${esc(s.code)}</b></div>
        </div>
        <span class="erp-pill ${s.type === 'Lab' ? 'accent' : 'primary'}">${esc(s.type)}</span>
      </div>
    `).join('') || `<div class="erp-card erp-empty">No matching subjects.</div>`;
  };

  Views.subject = function (ctx) {
    const all = ctx.data.subjects || [];
    const filter = ctx.ui.subjectType || 'All';
    const lecCount = all.filter((s) => /lec/i.test(s.type)).length;
    const labCount = all.length - lecCount;

    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header">
          <div><h1 class="erp-h1">Subjects</h1><p class="erp-subtitle">${all.length} enrolled courses</p>${!ctx.minimalMode && ERP.titleMotif ? ERP.titleMotif() : ''}</div>
        </div>

        ${!ctx.minimalMode ? `
          <div class="erp-card">
            ${ERP.Charts.donut(
              [
                { label: 'Lectures', value: lecCount, display: lecCount, color: '#0066ff' },
                { label: 'Labs / Practicals', value: labCount, display: labCount, color: '#0ea5e9' }
              ],
              String(all.length),
              'Subjects'
            )}
          </div>
        ` : ''}

        <div class="erp-toolbar">
          <div class="erp-input-wrap erp-toolbar-grow">
            ${ERP.icon('search', 16)}
            <input class="erp-input" type="search" placeholder="Search subject name or code..." value="${esc(ctx.ui.subjectQ || '')}" data-bind-input="subjectQ" data-zone-target="subjects-list">
          </div>
          ${!ctx.minimalMode ? `
            <div class="erp-tabs" style="margin:0;padding:0;">
              ${['All', 'Lecture', 'Lab'].map((t) => `
                <button class="erp-tab ${filter === t ? 'active' : ''}" data-set-state="subjectType:${t}">${t}</button>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <div class="erp-list" data-zone="subjects-list">
          ${Views.renderSubjectsList(ctx)}
        </div>
      </div>
    `;
  };

  // 5. MID TERM MARKS
  Views.marks = function (ctx) {
    const m = ctx.data.marks || { title: 'Mid Term Examination', rows: [] };
    const totalMax = m.rows.reduce((a, r) => a + r.max, 0);
    const totalObt = m.rows.reduce((a, r) => a + r.obtained, 0);
    const pct = totalMax ? Math.round((totalObt / totalMax) * 100) : 0;

    const bars = m.rows.map((r) => ({
      label: r.subject,
      pct: r.max ? Math.round((r.obtained / r.max) * 100) : 0,
      display: `${r.obtainedRaw} / ${r.max}`
    }));

    return `
      <section class="erp-navy-hero" style="padding-bottom:38px;">
        <div class="erp-navy-eyebrow">Mid Term Performance</div>
        <h1 class="erp-navy-metric">${totalObt} / ${totalMax}</h1>
        ${!ctx.minimalMode && ERP.titleMotif ? ERP.titleMotif() : ''}
        <div class="erp-navy-sub" style="margin-bottom:0;">${pct}% aggregate · ${esc(m.title)}</div>
      </section>

      <div class="erp-sheet">
        ${!ctx.minimalMode ? `
          <div class="erp-card">
            ${ERP.Charts.donut(
              [
                { label: 'Obtained', value: totalObt, display: `${totalObt} pts`, color: '#0066ff' },
                { label: 'Missed', value: Math.max(0, totalMax - totalObt), display: `${Math.max(0, totalMax - totalObt)} pts`, color: '#cbd5e1' }
              ],
              `${pct}%`,
              'Score'
            )}
          </div>
        ` : ''}

        <div class="erp-card">
          <div class="erp-card-header"><h3 class="erp-card-title">${ERP.icon('award', 16)} ${ctx.minimalMode ? 'Subject Scores' : 'Subject-Wise Score Chart'}</h3></div>
          ${bars.length ? (ctx.minimalMode ? `
            <div class="erp-list">
              ${m.rows.map((r) => `
                <div class="erp-list-item">
                  <div class="erp-item-main"><div class="erp-item-title">${esc(r.subject)}</div></div>
                  <span class="erp-pill primary">${esc(r.obtainedRaw)} / ${esc(r.max)}</span>
                </div>
              `).join('')}
            </div>
          ` : ERP.Charts.horizontalBars(bars, 60)) : `<div class="erp-empty">No mid-term marks uploaded yet.</div>`}
        </div>
      </div>
    `;
  };

  // 6. FEES HUB (All Fee Charts, Statements, Transactions live here cleanly!)
  Views.fees = function (ctx, forceTab) {
    const tab = forceTab || ctx.ui.feeTab || 'statement';
    const stmt = ctx.data.feeStatement || { sessions: [], meta: [], rows: [] };
    const txns = ctx.data.transactions || [];
    const dash = ctx.data.dashboard || { dueFees: [] };
    const caution = ctx.data.cautionMoney || 'No caution money data available.';
    const dueTotal = (dash.dueFees || []).reduce((acc, item) => acc + parseCurrencyTotal(item.actionLabel || item.title), 0);
    const paidTotal = (stmt.rows || []).reduce((acc, r) => acc + parseFirstAmount(r.receivedAmount), 0);

    const txnBars = txns.slice(0, 6).reverse().map((t) => {
      const amt = parseFirstAmount(t.receivedAmount || t.amount);
      return {
        label: (t.date || '').slice(5, 10) || t.trxnId,
        value: amt,
        display: `${Math.round(amt / 1000)}k`,
        active: true
      };
    });

    return `
      <section class="erp-navy-hero" style="padding-bottom:38px;">
        <div class="erp-navy-eyebrow">Fee Balance &amp; Ledger</div>
        <h1 class="erp-navy-metric">₹${dueTotal.toLocaleString('en-IN')}</h1>
        ${!ctx.minimalMode && ERP.titleMotif ? ERP.titleMotif() : ''}
        <div class="erp-navy-sub" style="margin-bottom:0;">Pending Due · ₹${paidTotal.toLocaleString('en-IN')} paid this session</div>
      </section>

      <div class="erp-sheet">
        <div class="erp-tabs">
          <button class="erp-tab ${tab === 'statement' ? 'active' : ''}" data-set-state="feeTab:statement" data-route="fees">Statement</button>
          <button class="erp-tab ${tab === 'due' ? 'active' : ''}" data-set-state="feeTab:due">Due (${(dash.dueFees || []).length})</button>
          <button class="erp-tab ${tab === 'transactions' ? 'active' : ''}" data-set-state="feeTab:transactions" data-route="transactions">History (${txns.length})</button>
          <button class="erp-tab ${tab === 'caution' ? 'active' : ''}" data-set-state="feeTab:caution" data-route="caution-money">Caution</button>
        </div>

        ${!ctx.minimalMode ? `
          <div class="erp-card">
            ${ERP.Charts.donut(
              [
                { label: 'Paid', value: paidTotal || 1, display: `₹${paidTotal.toLocaleString('en-IN')}`, color: '#0066ff' },
                { label: 'Due', value: dueTotal, display: `₹${dueTotal.toLocaleString('en-IN')}`, color: '#f59e0b' }
              ],
              dueTotal ? `${Math.round((paidTotal / Math.max(1, paidTotal + dueTotal)) * 100)}%` : '100%',
              'Cleared'
            )}
          </div>
        ` : ''}

        ${tab === 'due' ? `
          <div class="erp-list">
            ${(dash.dueFees || []).map((f, idx) => `
              <div class="erp-list-item ${idx === 0 ? 'is-featured' : ''}">
                <div class="erp-list-icon">${ERP.icon('wallet', 16)}</div>
                <div class="erp-item-main">
                  <p class="erp-item-title">${esc(f.title)}</p>
                  <div class="erp-item-meta">${f.lastDate ? `Due ${esc(f.lastDate)}` : ''}</div>
                </div>
                ${f.payUrl
                  ? `<a class="erp-btn erp-btn-primary erp-btn-sm" href="${esc(f.payUrl)}" target="_blank" rel="noopener">${esc(f.actionLabel || 'Pay')}</a>`
                  : `<span class="erp-pill">${esc(f.actionLabel || 'Due')}</span>`}
              </div>
            `).join('') || `<div class="erp-card erp-empty">No pending dues.</div>`}
          </div>
        ` : ''}

        ${tab === 'statement' ? `
          <div class="erp-card">
            <div class="erp-toolbar" style="margin-bottom:6px;">
              <label class="erp-label" style="margin:0;">Session</label>
              <select class="erp-select" style="width:auto;min-width:130px;" data-fee-session>
                ${(stmt.sessions || []).map((s) => `<option value="${esc(s.value)}" ${s.selected ? 'selected' : ''}>${esc(s.label)}</option>`).join('')}
              </select>
            </div>
            ${(stmt.meta || []).map((m) => `<div style="font-size:12px;color:var(--text-subtle);">${esc(m)}</div>`).join('')}
          </div>
          <div class="erp-list">
            ${stmt.rows.map((r) => `
              <div class="erp-card" style="margin-bottom:0;">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                  <div class="erp-item-main">
                    <div class="erp-item-title">${esc(r.feeType)}</div>
                    <div class="erp-item-meta"><span>Due: <b>${esc(r.dueAmount)}</b></span><span>Paid: <b>${esc(r.receivedAmount)}</b></span></div>
                  </div>
                  <span class="erp-pill ${/complete/i.test(r.status) ? 'success' : 'warn'}">${esc(r.status)}</span>
                </div>
                ${(r.receipt && r.receipt !== '—') || r.receiptUrl ? `
                  <div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-subtle);">
                    <span>${esc(r.receipt || 'Receipt')} · ${esc(r.date)}</span>
                    ${r.receiptUrl ? `<button class="erp-btn erp-btn-sm" type="button" data-open-receipt="${esc(r.receiptUrl)}" data-receipt-no="${esc(r.receipt)}" data-receipt-title="${esc(r.feeType)}" data-receipt-meta="${esc(`${r.receivedAmount ? 'Paid ' + r.receivedAmount : ''}${r.date ? ' · ' + r.date : ''}`)}">Receipt</button>` : ''}
                  </div>
                ` : ''}
              </div>
            `).join('') || `<div class="erp-card erp-empty">No fee records found.</div>`}
          </div>
        ` : ''}

        ${tab === 'transactions' ? `
          ${!ctx.minimalMode && txnBars.length ? `
            <div class="erp-card">
              <div class="erp-card-header"><h3 class="erp-card-title">Recent Payments</h3></div>
              ${ERP.Charts.verticalBars(txnBars, 100)}
            </div>
          ` : ''}
          <div class="erp-list">
            ${txns.map((t) => `
              <div class="erp-card" style="margin-bottom:0;">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                  <div class="erp-item-main">
                    <div class="erp-item-title">${esc(t.feeType)} · ₹${esc(t.receivedAmount || t.amount)}</div>
                    <div class="erp-item-meta"><span>${esc(t.date)}</span><span>${esc(t.mode)}</span></div>
                  </div>
                  <span class="erp-pill ${/succ/i.test(t.status) ? 'success' : 'danger'}">${esc(t.status)}</span>
                </div>
                ${t.receiptUrl ? `<div style="margin-top:8px;text-align:right;"><button class="erp-btn erp-btn-sm" type="button" data-open-receipt="${esc(t.receiptUrl)}" data-receipt-no="${esc(t.receipt || t.trxnId)}" data-receipt-title="${esc(t.feeType)}" data-receipt-meta="${esc(`₹${t.receivedAmount || t.amount} · ${t.date}`)}">Receipt ${esc(t.receipt)}</button></div>` : ''}
              </div>
            `).join('') || `<div class="erp-card erp-empty">No transactions found.</div>`}
          </div>
        ` : ''}

        ${tab === 'caution' ? `<div class="erp-card"><p style="margin:0;color:var(--text-muted)">${esc(caution)}</p></div>` : ''}
      </div>
    `;
  };
  Views.transactions = (ctx) => Views.fees(ctx, 'transactions');
  Views['caution-money'] = (ctx) => Views.fees(ctx, 'caution');

  // 7. NOTICES, HOLIDAYS, MESSAGES
  Views.renderNoticesList = function (ctx) {
    const items = ctx.data.notices || [];
    const deleted = new Set(ctx.deletedNotices || []);
    const q = (ctx.ui.noticeQ || '').toLowerCase();
    const filtered = items.filter((n) => {
      if (deleted.has(noticeKey(n))) return false;
      return !q || `${n.title} ${n.date}`.toLowerCase().includes(q);
    });
    return filtered.map((n, idx) => {
      const k = noticeKey(n);
      return `
        <div class="erp-list-item clickable ${idx === 0 && !q ? 'is-featured' : ''}" data-open-notice="${esc(n.href)}" data-title="${esc(n.title)}" data-date="${esc(n.date)}" data-notice-key="${esc(k)}">
          <div class="erp-list-icon">${ERP.icon('bell', 16)}</div>
          <div class="erp-item-main">
            <p class="erp-item-title">${esc(n.title)}</p>
            <div class="erp-item-meta"><span class="erp-pill primary">${esc(n.date)}</span></div>
          </div>
          <button class="erp-icon-del" type="button" data-delete-notice="${esc(k)}" aria-label="Delete notice" title="Delete notice">${ERP.icon('trash', 15)}</button>
          ${ERP.icon('chevronRight', 16)}
        </div>
      `;
    }).join('') || `<div class="erp-card erp-empty">No matching notices.</div>`;
  };

  Views.notice = function (ctx) {
    const dash = ctx.data.dashboard || { dueFees: [], callouts: [] };
    const urgentFees = ERP.Schedule.getUrgentFees(dash.dueFees || [], 7);
    const callouts = dash.callouts || [];
    const hasImportant = urgentFees.length > 0 || callouts.length > 0;
    const deletedSet = new Set(ctx.deletedNotices || []);
    const deletedCount = (ctx.data.notices || []).filter((n) => deletedSet.has(noticeKey(n))).length;

    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header">
          <div><h1 class="erp-h1">Notices</h1><p class="erp-subtitle">Important tasks, circulars &amp; exam timetables</p>${!ctx.minimalMode && ERP.titleMotif ? ERP.titleMotif() : ''}</div>
          <div style="display:flex;gap:6px;align-items:center;">
            ${deletedCount > 0 ? `<button class="erp-btn erp-btn-sm" type="button" data-restore-notices>Restore (${deletedCount})</button>` : ''}
            <button class="erp-btn erp-btn-sm" data-route="holiday">${ERP.icon('calendar', 14)} Holidays</button>
          </div>
        </div>

        ${hasImportant ? `
          <div class="erp-card" style="border-color:rgba(239,68,68,0.35);">
            <div class="erp-card-header" style="margin-bottom:10px;">
              <h3 class="erp-card-title" style="color:var(--danger);">${ERP.icon('shield', 16)} Important Tasks</h3>
              <span class="erp-pill danger">${urgentFees.length + callouts.length}</span>
            </div>

            ${urgentFees.length ? `
              <div class="erp-list" style="margin-bottom:${callouts.length ? '10px' : '0'};">
                ${urgentFees.map((f) => `
                  <div class="erp-list-item" style="background:var(--danger-soft);border-color:rgba(239,68,68,0.28);">
                    <div class="erp-item-main">
                      <p class="erp-item-title">${esc(f.title)}</p>
                      <div class="erp-item-meta"><span class="erp-pill danger">${esc(f.urgencyLabel)}</span><span>Last Date: ${esc(f.lastDate)}</span></div>
                    </div>
                    ${f.payUrl
                      ? `<a class="erp-btn erp-btn-primary erp-btn-sm" href="${esc(f.payUrl)}" target="_blank" rel="noopener">${esc(f.actionLabel || 'Pay')}</a>`
                      : `<span class="erp-pill warn">${esc(f.actionLabel || 'Due')}</span>`}
                  </div>
                `).join('')}
              </div>
            ` : ''}

            ${callouts.map((c) => {
              const target = c.href || '';
              let mappedRoute = '';
              if (target.startsWith('#/')) mappedRoute = target.slice(2);
              else if (target) {
                try { mappedRoute = ERP.PATH_TO_ROUTE[new URL(target, 'https://erp.skit.ac.in').pathname] || ''; } catch (_) {}
              }
              return `<div class="erp-callout" data-route="${esc(mappedRoute || 'abc-id')}">
                <span>${esc(c.text)}</span>
                ${ERP.icon('chevronRight', 15)}
              </div>`;
            }).join('')}
          </div>
        ` : ''}

        <div class="erp-toolbar">
          <div class="erp-input-wrap erp-toolbar-grow">
            ${ERP.icon('search', 16)}
            <input class="erp-input" type="search" placeholder="Search notices..." value="${esc(ctx.ui.noticeQ || '')}" data-bind-input="noticeQ" data-zone-target="notices-list">
          </div>
        </div>
        <div class="erp-list" data-zone="notices-list">${Views.renderNoticesList(ctx)}</div>
      </div>
    `;
  };

  Views.holiday = function (ctx) {
    const items = ctx.data.holidays || [];
    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header">
          <div><h1 class="erp-h1">Holidays</h1><p class="erp-subtitle">Official institute calendar</p></div>
          <button class="erp-btn erp-btn-sm" data-route="notice">${ERP.icon('bell', 14)} Notices</button>
        </div>
        <div class="erp-list">
          ${items.map((h) => `
            <div class="erp-list-item">
              <div class="erp-list-icon">${ERP.icon('calendar', 16)}</div>
              <div class="erp-item-main">
                <div class="erp-item-title">${esc(h.title)}</div>
                <div class="erp-item-meta"><span class="erp-pill primary">${esc(h.from)}${h.to && h.to !== h.from ? ` → ${esc(h.to)}` : ''}</span></div>
              </div>
            </div>
          `).join('') || `<div class="erp-card erp-empty">No holidays listed.</div>`}
        </div>
      </div>
    `;
  };

  Views.renderConversationsList = function (ctx) {
    const items = ctx.data.conversations || [];
    const q = (ctx.ui.msgQ || '').toLowerCase();
    const filtered = items.filter((m) => !q || `${m.sender} ${m.subject}`.toLowerCase().includes(q));
    return filtered.map((m) => `
      <div class="erp-list-item clickable" data-open-msg="${esc(m.href)}" data-title="${esc(m.subject)}">
        ${avatarHtml('', m.sender)}
        <div class="erp-item-main">
          <p class="erp-item-title">${esc(m.subject || '(No subject)')}</p>
          <div class="erp-item-meta"><span>From <b>${esc(m.sender)}</b></span><span>· ${esc(m.replies)} replies</span></div>
        </div>
        ${ERP.icon('chevronRight', 16)}
      </div>
    `).join('') || `<div class="erp-card erp-empty">No messages in this folder.</div>`;
  };

  Views.conversation = function (ctx) {
    const folder = ctx.ui.msgFolder || 'inbox';
    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header"><div><h1 class="erp-h1">Messages</h1><p class="erp-subtitle">Official college circulars & threads</p></div></div>
        <div class="erp-tabs">
          ${[['inbox', 'Inbox', '/conversation/index'], ['sent', 'Sent', '/conversation/sent'], ['trash', 'Trash', '/conversation/trash_msg']].map(([id, label, path]) => `
            <button class="erp-tab ${folder === id ? 'active' : ''}" data-load-folder="${id}:${path}">${label}</button>
          `).join('')}
        </div>
        <div class="erp-toolbar">
          <div class="erp-input-wrap erp-toolbar-grow">
            ${ERP.icon('search', 16)}
            <input class="erp-input" type="search" placeholder="Search sender or subject..." value="${esc(ctx.ui.msgQ || '')}" data-bind-input="msgQ" data-zone-target="msg-list">
          </div>
        </div>
        <div class="erp-list" data-zone="msg-list">${Views.renderConversationsList(ctx)}</div>
      </div>
    `;
  };
})(typeof window !== 'undefined' ? window : globalThis);


// === views-more.js ===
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


// === app.js ===
(function (root) {
  const ERP = (root.SKIT_ERP = root.SKIT_ERP || {});
  const { esc } = ERP.UI;

  const State = {
    route: 'dashboard',
    isLive: false,
    isOnline: typeof navigator !== 'undefined' ? navigator.onLine !== false : true,
    modal: null,
    themeMode: localStorage.getItem('skit_erp_theme_mode') || localStorage.getItem('skit_erp_theme') || 'auto',
    themePalette: (() => {
      const saved = localStorage.getItem('skit_erp_theme_palette') || 'classic';
      if (saved === 'ios' || saved === 'glass') return 'apple';
      return ['classic', 'apple', 'anime'].includes(saved) ? saved : 'classic';
    })(),
    animeStyle: (() => {
      const saved = localStorage.getItem('skit_erp_anime_style') || 'rpg';
      return ['rpg', 'space', 'manga'].includes(saved) ? saved : 'rpg';
    })(),
    wallpaperId: (() => {
      const w = localStorage.getItem('skit_erp_wallpaper') || 'rpg';
      return ['rpg', 'space', 'manga', 'own', 'custom'].includes(w) ? w : 'rpg';
    })(),
    customWallpaper: localStorage.getItem('skit_erp_custom_bg') || '',
    lighterMode: localStorage.getItem('skit_erp_lighter') === '1',
    minimalMode: localStorage.getItem('skit_erp_minimal') === '1',
    googleWorkspaceEnabled: localStorage.getItem('skit_erp_google_enabled') === '1',
    hapticsEnabled: localStorage.getItem('skit_erp_haptics') !== '0',
    attAlertsEnabled: localStorage.getItem('skit_erp_att_alerts') !== '0',
    attAlertThreshold: (() => {
      const n = parseInt(localStorage.getItem('skit_erp_att_threshold') || '75', 10);
      return Number.isFinite(n) && n >= 50 && n <= 99 ? n : 75;
    })(),
    appLockEnabled: (() => {
      try {
        if (typeof root !== 'undefined' && root.SKITAndroid && typeof root.SKITAndroid.isAppLockEnabled === 'function') {
          return !!root.SKITAndroid.isAppLockEnabled();
        }
      } catch (_) {}
      return localStorage.getItem('skit_erp_app_lock') === '1';
    })(),
    usingOfflineCache: null,
    updateRepo: localStorage.getItem('skit_erp_update_repo') || (ERP.APP_UPDATE && ERP.APP_UPDATE.defaultRepo) || '',
    updateState: {
      checking: false,
      available: false,
      status: 'idle',
      progress: 0,
      statusText: '',
      remote: null,
      notifiedVersion: null
    },
    deletedNotices: (() => {
      try {
        const saved = JSON.parse(localStorage.getItem('skit_erp_deleted_notices') || '[]');
        return Array.isArray(saved) ? saved : [];
      } catch (_) {
        return [];
      }
    })(),
    alertsEnabled: localStorage.getItem('skit_erp_alerts') !== '0',
    alertLeadMins: (() => {
      try {
        const saved = JSON.parse(localStorage.getItem('skit_erp_alert_mins') || 'null');
        if (Array.isArray(saved)) {
          const valid = [10, 5, 4, 2, 1].filter((m) => saved.includes(m));
          return valid;
        }
      } catch (_) {}
      return [4];
    })(),
    heroTiles: (() => {
      try {
        const saved = JSON.parse(localStorage.getItem('skit_erp_hero_tiles') || 'null');
        if (Array.isArray(saved) && saved.length === 4) return saved;
      } catch (_) {}
      return (ERP.DEFAULT_HERO_TILES || ['routine', 'marks', 'event-qr', '__all_apps__']).slice();
    })(),
    shell: { notifCount: 0, msgCount: 0, topNotices: [] },
    data: {},
    loading: {},
    ui: {
      menuFilter: '',
      editTileSlot: 0,
      wifiUnlocked: false,
      wifiShareWithId: true,
      wifiShowDraft: false,
      spaceActive: false,
      spaceScore: 0
    },
    rpgSave: (() => {
      try {
        const r = JSON.parse(localStorage.getItem('skit_erp_rpg_save') || 'null');
        return r && typeof r.stage === 'number' ? r : { stage: 1, xp: 0, gold: 50, wins: 0 };
      } catch (_) { return { stage: 1, xp: 0, gold: 50, wins: 0 }; }
    })(),
    spaceHi: (() => {
      const n = parseInt(localStorage.getItem('skit_erp_space_hi') || '0', 10);
      return Number.isFinite(n) && n >= 0 ? n : 0;
    })(),
    savedWifi: (() => {
      try {
        const s = JSON.parse(localStorage.getItem('skit_erp_wifi_saved') || 'null');
        return s && s.password ? s : null;
      } catch (_) { return null; }
    })()
  };

  const darkMq = (typeof window !== 'undefined' && typeof window.matchMedia === 'function')
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : null;

  function isSystemDark() {
    if (typeof root !== 'undefined' && root.SKITAndroid && typeof root.SKITAndroid.isSystemDark === 'function') {
      try {
        return !!root.SKITAndroid.isSystemDark();
      } catch (_) {}
    }
    return !!(darkMq && darkMq.matches);
  }

  function getResolvedTheme() {
    if (State.themeMode === 'auto') return isSystemDark() ? 'dark' : 'light';
    return State.themeMode === 'dark' ? 'dark' : 'light';
  }

  let lastAnimRoute = null;
  let lastAnimTab = null;
  let routeAnimUntil = 0;
  let lastAnimModal = null;
  let modalAnimUntil = 0;

  function resolveActiveWallpaperCss(palette) {
    const palMeta = (ERP.THEMES || []).find((p) => p.id === palette);
    if (!palMeta || !palMeta.supportsWallpaper) return '';
    const wpId = State.wallpaperId || State.animeStyle || 'rpg';
    if ((wpId === 'own' || wpId === 'custom') && State.customWallpaper) {
      return `url("${State.customWallpaper}")`;
    }
    const styles = ERP.ANIME_STYLES || ERP.WALLPAPERS || [];
    const found = styles.find((w) => w.id === State.animeStyle) || styles[0];
    return found ? found.css : '';
  }

  const OFFLINE_SNAP_KEY = 'skit_erp_offline_snapshot';

  function triggerHaptic(kind = 'tap') {
    if (!State.hapticsEnabled) return;
    if (typeof root !== 'undefined' && root.SKITAndroid && typeof root.SKITAndroid.triggerHaptic === 'function') {
      try {
        root.SKITAndroid.triggerHaptic(kind === 'heavy' ? 0 : (kind === 'tick' ? 4 : 3));
        return;
      } catch (_) {}
    }
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try { navigator.vibrate(kind === 'heavy' ? 18 : 9); } catch (_) {}
    }
  }
  ERP.haptic = triggerHaptic;

  function saveOfflineSnapshot() {
    if (!State.isLive) return;
    try {
      const payload = {
        savedAt: Date.now(),
        dashboard: State.data.dashboard || null,
        routine: Array.isArray(State.data.routine) ? State.data.routine : null
      };
      localStorage.setItem(OFFLINE_SNAP_KEY, JSON.stringify(payload));
    } catch (_) {}
  }

  function hydrateOfflineSnapshot() {
    if (!State.isLive) return;
    try {
      const raw = JSON.parse(localStorage.getItem(OFFLINE_SNAP_KEY) || 'null');
      if (!raw || typeof raw !== 'object') return;
      const flags = { dashboard: false, routine: false, savedAt: raw.savedAt || 0 };
      if (!State.data.dashboard && raw.dashboard) {
        State.data.dashboard = raw.dashboard;
        flags.dashboard = true;
      }
      if ((!State.data.routine || !State.data.routine.length) && Array.isArray(raw.routine) && raw.routine.length) {
        State.data.routine = raw.routine;
        flags.routine = true;
      }
      if (flags.dashboard || flags.routine) State.usingOfflineCache = flags;
    } catch (_) {}
  }

  function computeAttendanceDropReport() {
    const threshold = Number(State.attAlertThreshold) || 75;
    const banner = (State.data.attendance && State.data.attendance.banner)
      || (State.data.attendanceAll && State.data.attendanceAll.banner)
      || '';
    const aggMatch = banner.match(/Aggregate\s*:\s*([\d.]+)%?/i);
    const subs = getErpAttendanceSubjects();
    let aggPct = aggMatch ? parseFloat(aggMatch[1]) : null;
    if (aggPct == null && subs.length && ERP.AttendanceCalc) {
      const totP = subs.reduce((s, x) => s + (x.present || 0) + (x.makeup || 0), 0);
      const totH = subs.reduce((s, x) => s + (x.total || 0), 0);
      if (totH > 0) aggPct = (totP / totH) * 100;
    }
    const lowSubjects = [];
    let calcSummaryPct = null;
    if (subs.length && ERP.AttendanceCalc && typeof ERP.AttendanceCalc.calculate === 'function') {
      const calc = ERP.AttendanceCalc.calculate({ subjects: subs, targetPct: threshold });
      if (calc && calc.summary && calc.summary.total > 0) calcSummaryPct = calc.summary.percentage;
      for (const s of ((calc && calc.subjects) || [])) {
        if (s.newTotal > 0 && s.percentage < threshold) {
          lowSubjects.push({
            name: s.name || s.code || 'Subject',
            code: s.code || '',
            pct: s.percentage,
            needClasses: s.action && s.action.actionType === 'TO_TAKE' ? (s.action.hours || 0) : 0
          });
        }
      }
      lowSubjects.sort((a, b) => (a.pct - b.pct) || (b.needClasses - a.needClasses));
    }
    if (aggPct == null && calcSummaryPct != null) aggPct = calcSummaryPct;
    const isOverallLow = aggPct != null && aggPct < threshold;
    const isAlert = !!State.attAlertsEnabled && (isOverallLow || lowSubjects.length > 0);
    if (!isAlert) {
      return { threshold, aggPct, isOverallLow: false, lowSubjects: [], isAlert: false, title: '', headline: '', signature: '' };
    }
    const fmt = (n) => String(Number(Number(n).toFixed(2)));
    const focusList = lowSubjects.slice(0, 3).map((x) => `${x.name} (${fmt(x.pct)}%${x.needClasses > 0 ? ` · take ${x.needClasses}` : ''})`).join(', ');
    const headline = [
      isOverallLow ? `Overall attendance is ${fmt(aggPct)}% (below ${threshold}%). Take classes soon.` : `Attendance dropped below ${threshold}% in ${lowSubjects.length} subject${lowSubjects.length > 1 ? 's' : ''}.`,
      focusList ? `Focus more on: ${focusList}` : ''
    ].filter(Boolean).join(' ');
    const title = isOverallLow
      ? `Attendance Drop Alert (${fmt(aggPct)}%)`
      : `Low Attendance in ${lowSubjects.length} Subject${lowSubjects.length > 1 ? 's' : ''}`;
    const signature = `${threshold}|${aggPct != null ? fmt(aggPct) : 'na'}|${lowSubjects.map((x) => `${x.name}:${fmt(x.pct)}`).join(',')}`;
    return { threshold, aggPct, isOverallLow, lowSubjects, isAlert: true, title, headline, signature };
  }

  function checkAndNotifyAttendanceDrop() {
    const rep = computeAttendanceDropReport();
    if (!rep.isAlert) return rep;
    const todayKey = new Date().toISOString().slice(0, 10);
    const dedupeVal = `${todayKey}::${rep.signature}`;
    if (localStorage.getItem('skit_erp_att_notif_sig') !== dedupeVal) {
      localStorage.setItem('skit_erp_att_notif_sig', dedupeVal);
      if (typeof root !== 'undefined' && root.SKITAndroid && typeof root.SKITAndroid.showClassAlert === 'function') {
        try { root.SKITAndroid.showClassAlert(rep.title, rep.headline, 9910); } catch (_) {}
      }
      toast(`${rep.title} — ${rep.headline}`);
    }
    return rep;
  }

  function syncAndroidWidgets() {
    if (typeof root === 'undefined' || !root.SKITAndroid || typeof root.SKITAndroid.updateWidgetData !== 'function') return;
    try {
      const todayName = ERP.UI.todayWeekdayName();
      const routine = State.data.routine || [];
      const row = routine.find((r) => r.day && r.day.toUpperCase() === todayName);
      const slots = (row && row.slots) || [];
      const nowD = new Date();
      const nowMin = nowD.getHours() * 60 + nowD.getMinutes();
      const timeNow = `${String(nowD.getHours()).padStart(2, '0')}:${String(nowD.getMinutes()).padStart(2, '0')}`;

      const ttBars = routine.slice(0, 6).map((r) => {
        const hrs = (r.slots || []).reduce((s, sl) => s + (parseFloat(sl.duration) || 1), 0);
        return { d: String(r.day || '').slice(0, 3).toUpperCase(), h: Number(hrs.toFixed(1)), act: String(r.day || '').toUpperCase() === todayName };
      });
      const weeklyHrs = ttBars.reduce((s, b) => s + (b.h || 0), 0);
      const ttTitle = `${todayName.charAt(0) + todayName.slice(1).toLowerCase()} · ${slots.length} classes`;
      const ttSub = `${weeklyHrs}h/wk · Synced ${timeNow}`;
      const ttBody = slots.length
        ? slots.slice(0, 5).map((s) => `${s.time} · ${s.subject}${s.room ? ` (${s.room})` : ''}`).join('\n')
        : 'No classes scheduled today';

      let doneCount = 0;
      let lectHrs = 0;
      let labHrs = 0;
      let pickedNext = null;
      const ncDots = [];
      const ttSlots = slots.slice(0, 5).map((sl) => {
        const st = ERP.Schedule.evaluateSlot(sl, todayName, null);
        const dur = parseFloat(sl.duration) || 1;
        if (/lab|practical/i.test(`${sl.subject || ''} ${sl.room || ''}`) || dur > 1.2) labHrs += dur;
        else lectHrs += dur;
        if (st.state === 'ended') doneCount += 1;
        const stKey = st.state === 'red' ? 'live' : (st.state === 'yellow' || st.state === 'green' ? 'next' : (st.state === 'ended' ? 'ended' : 'later'));
        ncDots.push(stKey);
        if (!pickedNext && (st.state === 'red' || st.state === 'yellow' || st.state === 'green' || st.state === 'later')) {
          pickedNext = { sl, st };
        }
        return { t: sl.time || '', s: sl.subject || 'Class', r: sl.room || '', st: stKey };
      });
      if (slots.length > 5) {
        for (const sl of slots.slice(5)) {
          const st = ERP.Schedule.evaluateSlot(sl, todayName, null);
          if (st.state === 'ended') doneCount += 1;
          ncDots.push(st.state === 'red' ? 'live' : (st.state === 'yellow' || st.state === 'green' ? 'next' : (st.state === 'ended' ? 'ended' : 'later')));
        }
      }

      let ncBadge = 'NEXT CLASSROOM';
      let ncSubject = slots.length ? 'All classes completed' : 'No classes today';
      let ncRoom = slots.length ? 'Done for the day' : 'Enjoy your break';
      let ncTime = `Updated ${timeNow}`;
      let ncRingPct = slots.length ? Math.round((doneCount / slots.length) * 100) : 0;
      let ncRingLabel = slots.length ? `${doneCount}/${slots.length}` : '0/0';
      if (pickedNext) {
        const { sl, st } = pickedNext;
        ncBadge = st.state === 'red' ? 'LIVE CLASSROOM' : (st.badge ? st.badge.toUpperCase() : 'NEXT CLASSROOM');
        ncSubject = sl.subject || 'Class';
        ncRoom = `Venue: ${sl.room || 'TBA'}`;
        ncTime = `${sl.time || ''}${sl.faculty ? ` · ${sl.faculty}` : ''}`;
        if (st.state === 'red' && ERP.Schedule && typeof ERP.Schedule.parseTimeRange === 'function') {
          const rng = ERP.Schedule.parseTimeRange(sl.time);
          if (rng && rng.endMin > rng.startMin) {
            const elapsed = Math.max(0, Math.min(rng.endMin - rng.startMin, nowMin - rng.startMin));
            const rem = Math.max(0, rng.endMin - nowMin);
            ncRingPct = Math.round((elapsed / (rng.endMin - rng.startMin)) * 100);
            ncRingLabel = `${rem}m`;
          }
        }
      }

      const rep = computeAttendanceDropReport();
      const banner = (State.data.attendance && State.data.attendance.banner) || '';
      const aggMatch = banner.match(/Aggregate\s*:\s*([\d.]+)%?/i);
      const aggNum = aggMatch ? parseFloat(aggMatch[1]) : rep.aggPct;
      const attPct = aggNum != null ? `${ERP.UI.fmtPct2(aggNum)}%` : '--%';
      const subs = getErpAttendanceSubjects();
      const totP = subs.reduce((s, x) => s + (x.present || 0) + (x.makeup || 0), 0);
      const totH = subs.reduce((s, x) => s + (x.total || 0), 0);
      const attCounts = totH > 0 ? `${totP}/${totH}` : '';
      const attSubjects = subs
        .filter((x) => (x.total || 0) > 0)
        .map((x) => ({
          n: String(x.name || x.code || 'Subject').replace(/^(?:[A-Z]{2,5}\d{2,4}[.\d]*\s*[-:]?\s*)/i, ''),
          p: Number((((x.present || 0) + (x.makeup || 0)) / x.total * 100).toFixed(1))
        }))
        .sort((a, b) => a.p - b.p)
        .slice(0, 4);
      const attStatus = rep.isAlert
        ? `Below ${rep.threshold}%`
        : (aggNum != null ? `Safe · Goal ${rep.threshold}%` : 'Live Attendance');
      const attSub = rep.lowSubjects.length
        ? `Focus: ${rep.lowSubjects.slice(0, 2).map((x) => `${x.name} (${ERP.UI.fmtPct2(x.pct)}%)`).join(', ')}`
        : (aggNum != null ? `Synced ${timeNow} · ${attCounts || 'On track'}` : 'Open app to sync attendance');

      root.SKITAndroid.updateWidgetData(JSON.stringify({
        ttTitle, ttSub, ttBody,
        ttSlots, ttBars,
        ttDone: doneCount, ttTotal: slots.length,
        ttLect: Number(lectHrs.toFixed(1)), ttLab: Number(labHrs.toFixed(1)),
        ncBadge, ncSubject, ncRoom, ncTime,
        ncDone: doneCount, ncTotal: slots.length,
        ncRingPct, ncRingLabel, ncDots,
        attPct, attStatus, attSub,
        attPctNum: aggNum != null ? Number(aggNum.toFixed(2)) : -1,
        attThreshold: rep.threshold || 75,
        attAlert: !!rep.isAlert,
        attCounts,
        attSubjects
      }));
    } catch (_) {}
  }

  function applyTheme() {
    const resolved = getResolvedTheme();
    const palette = ['classic', 'apple', 'anime'].includes(State.themePalette) ? State.themePalette : 'classic';
    const animeStyle = ['rpg', 'space', 'manga'].includes(State.animeStyle) ? State.animeStyle : 'rpg';
    State.themePalette = palette;
    State.animeStyle = animeStyle;
    ERP.iconPack = (palette === 'anime' && !State.minimalMode) ? animeStyle : 'default';

    const rootEl = document.getElementById('skit-erp-plus-root') || document.documentElement;
    rootEl.setAttribute('data-theme', resolved);
    rootEl.setAttribute('data-palette', palette);
    if (palette === 'anime') rootEl.setAttribute('data-anime-style', animeStyle);
    else if (typeof rootEl.removeAttribute === 'function') rootEl.removeAttribute('data-anime-style');
    rootEl.classList.toggle('is-lighter', !!State.lighterMode);
    rootEl.classList.toggle('is-minimal', !!State.minimalMode);

    const wpKey = palette === 'anime'
      ? (((State.wallpaperId === 'own' || State.wallpaperId === 'custom') && State.customWallpaper)
          ? `own:${State.customWallpaper.length}`
          : animeStyle)
      : '';
    if (rootEl.style && typeof rootEl.style.setProperty === 'function' && rootEl.getAttribute('data-wp-key') !== wpKey) {
      rootEl.setAttribute('data-wp-key', wpKey);
      const wpCss = resolveActiveWallpaperCss(palette);
      if (wpCss) rootEl.style.setProperty('--erp-wallpaper', wpCss);
      else rootEl.style.removeProperty('--erp-wallpaper');
    }

    document.documentElement.setAttribute('data-theme', resolved);
    document.documentElement.setAttribute('data-palette', palette);
    if (palette === 'anime') document.documentElement.setAttribute('data-anime-style', animeStyle);
    else if (typeof document.documentElement.removeAttribute === 'function') document.documentElement.removeAttribute('data-anime-style');
    document.documentElement.classList.toggle('is-lighter', !!State.lighterMode);
    document.documentElement.classList.toggle('is-minimal', !!State.minimalMode);

    localStorage.setItem('skit_erp_theme_mode', State.themeMode);
    localStorage.setItem('skit_erp_theme', resolved);
    localStorage.setItem('skit_erp_theme_palette', palette);
    localStorage.setItem('skit_erp_anime_style', animeStyle);
    localStorage.setItem('skit_erp_wallpaper', State.wallpaperId || '');
    localStorage.setItem('skit_erp_lighter', State.lighterMode ? '1' : '0');
    localStorage.setItem('skit_erp_minimal', State.minimalMode ? '1' : '0');

    let statusHex = resolved === 'dark' ? '#000000' : '#040d2e';
    let navHex = resolved === 'dark' ? '#000000' : '#ffffff';
    let lightStatus = false;
    let lightNav = resolved !== 'dark';

    if (palette === 'apple') {
      statusHex = resolved === 'dark' ? '#000000' : '#f2f2f7';
      navHex = resolved === 'dark' ? '#000000' : '#f2f2f7';
      lightStatus = resolved !== 'dark';
      lightNav = resolved !== 'dark';
    } else if (palette === 'anime') {
      const st = (ERP.ANIME_STYLES || []).find((s) => s.id === animeStyle);
      const navLight = { rpg: '#eef4ff', space: '#eef6ff', manga: '#f7f3e8' };
      const navDark = { rpg: '#05060e', space: '#030712', manga: '#0e0e11' };
      statusHex = animeStyle === 'manga' ? (resolved === 'dark' ? '#0e0e11' : '#111111') : ((st && st.statusBar) || '#05060e');
      navHex = resolved === 'dark' ? (navDark[animeStyle] || '#05060e') : (navLight[animeStyle] || '#f7f3e8');
      lightStatus = false;
      lightNav = resolved !== 'dark';
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', statusHex);
    if (root.SKITAndroid) {
      if (typeof root.SKITAndroid.setBarColors === 'function') {
        try { root.SKITAndroid.setBarColors(statusHex, navHex, lightStatus, lightNav); } catch (_) {}
      } else if (typeof root.SKITAndroid.setSystemBars === 'function') {
        try { root.SKITAndroid.setSystemBars(resolved === 'dark'); } catch (_) {}
      }
      if ((googleWorkspaceBooted || State.route === 'gmail' || State.route === 'classroom') && typeof root.SKITAndroid.updateGoogleTheme === 'function') {
        try { root.SKITAndroid.updateGoogleTheme(resolved === 'dark', buildGoogleWorkspaceThemeCss()); } catch (_) {}
      }
    }
  }

  let googleWorkspaceBooted = false;

  function buildGoogleWorkspaceThemeCss(service = State.route) {
    const resolved = getResolvedTheme();
    const isDark = resolved === 'dark';
    const pal = State.themePalette || 'classic';
    const animeAccents = { rpg: '#38bdf8', space: '#22d3ee', manga: '#111111' };
    let bg = isDark ? '#000000' : '#f4f7fc';
    let cardBg = isDark ? '#0e1017' : '#ffffff';
    let border = isDark ? '#27272a' : '#e2e8f0';
    let accent = isDark ? '#3b82f6' : '#0066ff';

    if (pal === 'apple') {
      bg = isDark ? '#000000' : '#f2f2f7';
      cardBg = isDark ? '#1c1c1e' : '#ffffff';
      border = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(60,60,67,0.14)';
      accent = isDark ? '#0a84ff' : '#007aff';
    } else if (pal === 'anime') {
      const sub = ['rpg', 'space', 'manga'].includes(State.animeStyle) ? State.animeStyle : 'rpg';
      const subCfg = {
        rpg: { accent: '#0284c7', dAccent: '#38bdf8', lBg: '#eef4ff', dBg: '#05060e', dCard: '#0c1020', lBor: '#bfdbfe', dBor: 'rgba(56,189,248,0.36)' },
        space: { accent: '#0284c7', dAccent: '#22d3ee', lBg: '#edf6ff', dBg: '#030712', dCard: '#081226', lBor: '#bae6fd', dBor: 'rgba(34,211,238,0.36)' },
        manga: { accent: '#111111', dAccent: '#f5f0e4', lBg: '#f7f3e8', dBg: '#0e0e11', dCard: '#17171b', lBor: '#111111', dBor: '#e5e0d4' }
      }[sub];
      accent = isDark ? subCfg.dAccent : subCfg.accent;
      bg = isDark ? subCfg.dBg : subCfg.lBg;
      cardBg = isDark ? subCfg.dCard : '#ffffff';
      border = isDark ? subCfg.dBor : subCfg.lBor;
    }

    const universalDarkSkin = isDark ? `
      html {
        background-color: ${bg} !important;
        filter: invert(0.92) hue-rotate(180deg) contrast(1.03) saturate(1.06) !important;
        min-height: 100%;
      }
      body {
        border-top: 1.5px solid ${accent} !important;
      }
      img, picture, video, canvas, iframe, [role="img"], [style*="background-image"] {
        filter: invert(1) hue-rotate(180deg) !important;
      }
    ` : '';

    const gmailSkin = service === 'gmail' ? `
      a[href*="#compose"], button[aria-label*="Compose"] {
        background: ${accent} !important;
        color: #ffffff !important;
        border-radius: 16px !important;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.22) !important;
      }
    ` : '';

    return `
      :root {
        color-scheme: light !important;
        accent-color: ${accent} !important;
        --gm3-sys-color-primary: ${accent};
        --mdc-theme-primary: ${accent};
      }
      html, body {
        background-color: ${bg};
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      }
      a[href*="play.google.com/store/apps"],
      a[href*="intent://"],
      [aria-label*="Get the Gmail app"],
      [aria-label*="Get the Classroom app"],
      [aria-label*="Gmail is better"],
      [data-promo-id],
      .smartbanner,
      #smartbanner {
        display: none !important;
      }
      ${universalDarkSkin}
      ${gmailSkin}
      ::-webkit-scrollbar { width: 0; height: 0; display: none; }
    `;
  }

  function syncNativeGoogleView() {
    if (!root.SKITAndroid || typeof root.SKITAndroid.showGoogleView !== 'function') return;
    const isGoogleRoute = State.route === 'gmail' || State.route === 'classroom';
    const devOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
    const hiddenByOverlay = !!State.modal || !!document.getElementById('erp-nyan-overlay') || devOffline;
    if (!isGoogleRoute || hiddenByOverlay || !State.isLive) {
      if (typeof root.SKITAndroid.hideGoogleView === 'function') {
        try { root.SKITAndroid.hideGoogleView(); } catch (_) {}
      }
      return;
    }
    const stageEl = document.querySelector('#skit-erp-plus-root [data-google-stage]');
    if (!stageEl || typeof stageEl.getBoundingClientRect !== 'function') return;
    const rect = stageEl.getBoundingClientRect();
    const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) ? window.devicePixelRatio : 1;
    const vh = (typeof window !== 'undefined' && window.innerHeight) ? window.innerHeight : (rect.bottom || 800);
    const topPx = Math.max(0, Math.round(rect.top * dpr));
    const bottomPx = Math.max(0, Math.round((vh - rect.bottom) * dpr));
    const url = stageEl.getAttribute('data-google-url') || (State.route === 'classroom' ? 'https://classroom.google.com/' : 'https://mail.google.com/mail/mu/');
    const isDark = getResolvedTheme() === 'dark';
    googleWorkspaceBooted = true;
    try {
      root.SKITAndroid.showGoogleView(State.route, url, topPx, bottomPx, isDark, buildGoogleWorkspaceThemeCss(State.route));
    } catch (_) {}
  }

  function getActiveNotifications() {
    const raw = (State.data.notices && State.data.notices.length)
      ? State.data.notices
      : ((State.data.dashboard && State.data.dashboard.recentNotices) || []);
    const deleted = new Set(State.deletedNotices || []);
    return raw.filter((n) => !deleted.has(ERP.UI.noticeKey(n)));
  }

  function getActiveCallouts() {
    const raw = (State.data.dashboard && State.data.dashboard.callouts) || [];
    const deleted = new Set(State.deletedNotices || []);
    return raw.filter((c) => {
      const k = ERP.UI.calloutKey ? ERP.UI.calloutKey(c) : '';
      return k && !deleted.has(k);
    });
  }

  function parseRepoSpec(spec) {
    const s = String(spec || '').trim().replace(/\.git$/i, '').replace(/\/+$/, '');
    if (!s) return null;
    const ghMatch = s.match(/github\.com\/([^/\s]+)\/([^/\s]+)/i);
    if (ghMatch) return `${ghMatch[1]}/${ghMatch[2]}`;
    const shortMatch = s.match(/^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/);
    return shortMatch ? `${shortMatch[1]}/${shortMatch[2]}` : null;
  }

  async function checkForAppUpdate(manual = false) {
    const repoSlug = parseRepoSpec((ERP.APP_UPDATE && ERP.APP_UPDATE.defaultRepo) || State.updateRepo);
    if (!repoSlug) {
      if (manual) toast('Update service unavailable right now.');
      State.updateState = { ...State.updateState, checking: false, statusText: 'Unable to check for updates.' };
      if (manual) render();
      return null;
    }
    const branch = (ERP.APP_UPDATE && ERP.APP_UPDATE.branch) || 'main';
    const curCode = Number((ERP.APP_UPDATE && ERP.APP_UPDATE.versionCode) || 1);
    const curName = String((ERP.APP_UPDATE && ERP.APP_UPDATE.versionName) || '1.0.0');
    State.updateState = { ...State.updateState, checking: true, statusText: 'Checking for updates...' };
    if (manual) render();
    try {
      const url = `https://raw.githubusercontent.com/${repoSlug}/${branch}/version.json?t=${Date.now()}`;
      const res = await fetch(url, { cache: 'no-store' });
      if (!res || !res.ok) throw new Error(`HTTP ${(res && res.status) || 'error'}`);
      const data = await res.json();
      const remoteCode = Number(data.versionCode || 0);
      const remoteName = String(data.versionName || '');
      const isNewer = (remoteCode > curCode) || (remoteCode === curCode && remoteName && remoteName !== curName);
      const apkUrl = data.apkUrl || `https://raw.githubusercontent.com/${repoSlug}/${branch}/SKIT-ERP-Plus.apk`;
      const remObj = {
        versionCode: remoteCode,
        versionName: remoteName || `Build ${remoteCode}`,
        apkUrl,
        notes: data.notes || data.releaseNotes || 'A new version is available. Please update.',
        publishedAt: data.publishedAt || ''
      };
      if (isNewer) {
        State.updateState = {
          ...State.updateState,
          checking: false,
          available: true,
          status: 'available',
          statusText: `Update v${remObj.versionName} available — tap Update Now`,
          remote: remObj
        };
        if (State.updateState.notifiedVersion !== remObj.versionName) {
          State.updateState.notifiedVersion = remObj.versionName;
          toast(`Update v${remObj.versionName} available — please update!`);
          if (ERP.Schedule && typeof ERP.Schedule.fireSystemNotification === 'function') {
            ERP.Schedule.fireSystemNotification(
              `SKIT ERP++ Update v${remObj.versionName}`,
              remObj.notes,
              `app-update-${remObj.versionName}`
            );
          }
        }
      } else {
        State.updateState = {
          ...State.updateState,
          checking: false,
          available: false,
          status: 'up_to_date',
          statusText: `You are on the latest version (v${curName})`,
          remote: remObj
        };
        if (manual) toast(`Up to date (v${curName})`);
      }
      render();
      return State.updateState;
    } catch (err) {
      State.updateState = {
        ...State.updateState,
        checking: false,
        status: 'error',
        statusText: `Update check failed (${err && err.message ? err.message : 'offline'})`
      };
      if (manual) toast(State.updateState.statusText);
      render();
      return null;
    }
  }

  function startAppUpdateInstall() {
    const u = State.updateState;
    if (!u || !u.remote || !u.remote.apkUrl) {
      toast('No update package URL found.');
      return;
    }
    if (root.SKITAndroid && typeof root.SKITAndroid.downloadAndInstallUpdate === 'function') {
      if (u.status === 'permission' && typeof root.SKITAndroid.installPendingUpdate === 'function') {
        root.SKITAndroid.installPendingUpdate();
        return;
      }
      State.updateState = { ...u, status: 'downloading', progress: 2, statusText: 'Downloading update...' };
      render();
      try {
        root.SKITAndroid.downloadAndInstallUpdate(u.remote.apkUrl, u.remote.versionName || '');
      } catch (err) {
        toast('Could not start in-app updater');
      }
    } else {
      window.open(u.remote.apkUrl, '_blank', 'noopener');
    }
  }

  let lastKeepAliveAt = 0;
  let keepAliveInFlight = false;
  async function keepSessionAlive(force = false) {
    if (!State.isLive || ERP.Parser.isLoginOrBypassPath()) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    const now = Date.now();
    if (keepAliveInFlight || (!force && now - lastKeepAliveAt < 45000)) return;
    keepAliveInFlight = true;
    lastKeepAliveAt = now;
    try {
      const res = await fetch(`https://erp.skit.ac.in/dashboard/index?_ka=${now}`, {
        credentials: 'include',
        cache: 'no-store'
      });
      if (res && res.ok) {
        setOnlineState(true);
        if (!res.url || !res.url.includes('/signin/index')) {
          if (ERP.Parser && typeof ERP.Parser.notifySessionAlive === 'function') {
            ERP.Parser.notifySessionAlive(true);
          }
        }
      }
    } catch (_) {
    } finally {
      keepAliveInFlight = false;
    }
  }

  root.__SKIT_UPDATE_STATE__ = function (status, progress, msg) {
    State.updateState = {
      ...State.updateState,
      status: status || 'idle',
      progress: Number(progress) || 0,
      statusText: msg || ''
    };
    if (status === 'error' && msg) toast(msg);
    render();
  };

  root.__SKIT_ON_GOOGLE_STATE__ = function (canGoBack) {
    const next = !!canGoBack;
    if (State.ui.googleCanGoBack !== next) {
      State.ui.googleCanGoBack = next;
      const btn = document.querySelector('.erp-gwrap-bar [data-google-nav="back"]');
      if (btn) {
        btn.disabled = !next;
        btn.classList.toggle('is-dim', !next);
      }
    }
  };

  let netCheckInFlight = null;
  function updateNetworkPillDom(loadingOverride) {
    const pill = document.querySelector('#skit-erp-plus-root .erp-mode-pill');
    if (!pill) return false;
    const isSync = typeof loadingOverride === 'boolean' ? loadingOverride : !!State.loading[State.route];
    pill.className = `erp-mode-pill ${State.isOnline ? 'is-live' : 'is-offline'}`;
    const spans = pill.querySelectorAll('span');
    if (spans && spans.length >= 2) {
      spans[spans.length - 1].textContent = !State.isOnline ? 'Offline' : (isSync ? 'Syncing' : 'Online');
    }
    return true;
  }
  function setOnlineState(online) {
    const next = !!online;
    if (State.isOnline !== next) {
      State.isOnline = next;
      if (State.route === 'gmail' || State.route === 'classroom') {
        render();
      } else if (!updateNetworkPillDom()) {
        render();
      }
    }
  }
  ERP.setOnline = setOnlineState;

  async function checkConnectivity(showToast = false) {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setOnlineState(false);
      if (showToast) toast('Offline — No internet connection');
      return false;
    }
    if (!State.isLive) {
      const online = typeof navigator !== 'undefined' ? navigator.onLine !== false : true;
      setOnlineState(online);
      if (showToast) toast(online ? 'Online' : 'Offline — No internet connection');
      return online;
    }
    if (netCheckInFlight) return netCheckInFlight;
    netCheckInFlight = (async () => {
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => { try { ctrl.abort(); } catch (_) {} }, 7500) : null;
      try {
        await fetch(`https://erp.skit.ac.in/dashboard/index?_net=${Date.now()}`, {
          method: 'HEAD',
          cache: 'no-store',
          credentials: 'include',
          signal: ctrl ? ctrl.signal : undefined
        });
        setOnlineState(true);
        if (showToast) toast('Online — Connected');
        return true;
      } catch (_) {
        const navOn = typeof navigator === 'undefined' || navigator.onLine !== false;
        if (!navOn || showToast) setOnlineState(false);
        if (showToast) toast('Offline — No internet connection');
        return navOn ? State.isOnline : false;
      } finally {
        if (timer) clearTimeout(timer);
        netCheckInFlight = null;
      }
    })();
    return netCheckInFlight;
  }

  function getErpAttendanceSubjects() {
    const primary = (State.ui.attTab === 'individual' ? State.data.attendanceAll : State.data.attendance) || {};
    const secondary = (State.ui.attTab === 'individual' ? State.data.attendance : State.data.attendanceAll) || {};
    let subs = ERP.AttendanceCalc.extractFromErpTable(primary.table);
    if (!subs.length && secondary.table) {
      subs = ERP.AttendanceCalc.extractFromErpTable(secondary.table);
    }
    return subs;
  }

  function recomputeAttendanceCalc() {
    return ERP.AttendanceCalc.calculate({
      subjects: getErpAttendanceSubjects(),
      targetPct: State.ui.attTarget || 75,
      isSummaryCentric: State.ui.attCalcMode === 'summary',
      summarySim: State.ui.attSummarySim || {},
      subjectSims: State.ui.attSubjectSims || {}
    });
  }

  let attRefreshInFlight = false;
  async function refreshAttendanceSilently() {
    if (!State.isLive || attRefreshInFlight || State.loading.attendance || State.loading['attendance-all']) return;
    const isIndiv = (State.route === 'attendance-all') || (State.route === 'attendance' && State.ui.attTab === 'individual');
    const erpPath = isIndiv ? '/reports/student_attendance_all' : '/reports/student_aggregate';
    attRefreshInFlight = true;
    try {
      const { doc } = await ERP.Parser.fetchPage(erpPath);
      const next = ERP.Parser.parseAttendance(doc);
      const prev = isIndiv ? State.data.attendanceAll : State.data.attendance;
      const changed = JSON.stringify(prev || null) !== JSON.stringify(next || null);
      if (isIndiv) State.data.attendanceAll = next;
      else State.data.attendance = next;
      if (changed) {
        if (State.ui.attCalcOpen) State.ui.attCalcResult = recomputeAttendanceCalc();
        checkAndNotifyAttendanceDrop();
        syncAndroidWidgets();
        if (State.route === 'attendance' || State.route === 'attendance-all' || State.route === 'dashboard') {
          render();
        }
      }
    } catch (_) {
    } finally {
      attRefreshInFlight = false;
    }
  }

  function toast(msg) {
    let wrap = document.querySelector('.erp-toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'erp-toast-wrap';
      document.body.appendChild(wrap);
    }
    const el = document.createElement('div');
    el.className = 'erp-toast';
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  function routeMeta(id) {
    return ERP.ROUTES.find((r) => r.id === id) || ERP.ROUTES[0];
  }

  function loadDirectoryCompanions(routeId) {
    if (!State.isLive || !State.isOnline) return;
    if (routeId === 'teacher') {
      if (!State.data.routine && !State.loading.routine) loadRouteData('routine', true);
      if (!State.data.staff && !State.loading.staff) loadRouteData('staff', true, true);
    } else if (routeId === 'staff') {
      if (!State.data.teacher && !State.loading.teacher) loadRouteData('teacher', true, true);
    }
  }

  async function loadRouteData(routeId, force = false, skipCompanions = false) {
    if (!State.isLive) return;
    if (routeId === 'gmail' || routeId === 'classroom') return;
    if (State.loading[routeId]) return;

    const alreadyLoaded = {
      dashboard: () => !!State.data.dashboard,
      routine: () => !!State.data.routine,
      subject: () => !!State.data.subjects,
      marks: () => !!State.data.marks,
      notice: () => !!State.data.notices,
      holiday: () => !!State.data.holidays,
      conversation: () => !!State.data.conversations,
      fees: () => !!State.data.feeStatement,
      transactions: () => !!State.data.transactions,
      'caution-money': () => State.data.cautionMoney !== undefined,
      attendance: () => !!State.data.attendance,
      'attendance-all': () => !!State.data.attendanceAll,
      profile: () => !!State.data.profile,
      docs: () => !!State.data.docs,
      laundry: () => !!State.data.laundry,
      teacher: () => !!State.data.teacher,
      staff: () => !!State.data.staff,
      'open-elective': () => !!State.data['open-elective'],
      'event-qr': () => !!State.data['event-qr'],
      'event-access': () => !!State.data['event-access'],
      enrollment: () => !!State.data.enrollment,
      marksheets: () => !!State.data.marksheets,
      gyandaan: () => !!State.data.gyandaan
    };

    if (!force && alreadyLoaded[routeId] && alreadyLoaded[routeId]()) {
      if (!skipCompanions) loadDirectoryCompanions(routeId);
      return;
    }

    const meta = routeMeta(routeId);
    if (!meta || !meta.erpPath || meta.erpPath.startsWith('#')) return;

    State.loading[routeId] = true;
    if (!skipCompanions) loadDirectoryCompanions(routeId);
    const modeLbl = document.querySelector('#skit-erp-plus-root .erp-mode-pill span:last-child');
    if (modeLbl && State.isOnline) modeLbl.textContent = 'Syncing';
    try {
      const { doc, html } = await ERP.Parser.fetchPage(meta.erpPath);
      ingestDocument(routeId, doc, html);
    } catch (err) {
      if (err && err.message === 'SESSION_EXPIRED') {
        toast('Session expired — redirecting to SKIT Login...');
        setTimeout(() => { location.href = 'https://erp.skit.ac.in/signin/index'; }, 900);
      } else {
        toast(`Could not load ${meta.title}: ${err.message || err}`);
      }
    } finally {
      State.loading[routeId] = false;
      render();
    }
  }

  function ingestDocument(routeId, doc, rawHtml = '') {
    try {
      const shell = ERP.Parser.parseShell(doc);
      if (shell.notifCount || shell.msgCount || shell.topNotices.length) {
        State.shell = { ...State.shell, ...shell };
      }
    } catch (_) {}

    switch (routeId) {
      case 'dashboard':
        State.data.dashboard = ERP.Parser.parseDashboard(doc);
        if (State.usingOfflineCache) State.usingOfflineCache = { ...State.usingOfflineCache, dashboard: false };
        saveOfflineSnapshot();
        syncAndroidWidgets();
        // Warm key routes silently in background for instant zero-delay tab switches
        if (State.isLive) {
          if (!State.data.routine || (State.usingOfflineCache && State.usingOfflineCache.routine)) {
            ERP.Parser.fetchPage('/routine').then((r) => {
              State.data.routine = ERP.Parser.parseRoutine(r.doc);
              if (State.usingOfflineCache) State.usingOfflineCache = { ...State.usingOfflineCache, routine: false };
              saveOfflineSnapshot();
              ERP.Schedule.syncAndroidNativeAlarms(State.data.routine, State.alertsEnabled, State.alertLeadMins);
              syncAndroidWidgets();
              render();
            }).catch(() => {});
          }
          setTimeout(() => {
            if (!State.data.notices && !State.loading.notice) {
              ERP.Parser.fetchPage('/notice').then((r) => {
                State.data.notices = ERP.Parser.parseNotices(r.doc);
              }).catch(() => {});
            }
            if (!State.data.attendance && !State.loading.attendance) {
              ERP.Parser.fetchPage('/reports/student_aggregate').then((r) => {
                State.data.attendance = ERP.Parser.parseAttendance(r.doc);
                syncAndroidWidgets();
              }).catch(() => {});
            }
          }, 160);
        }
        break;
      case 'routine':
        State.data.routine = ERP.Parser.parseRoutine(doc);
        if (State.usingOfflineCache) State.usingOfflineCache = { ...State.usingOfflineCache, routine: false };
        saveOfflineSnapshot();
        ERP.Schedule.syncAndroidNativeAlarms(State.data.routine, State.alertsEnabled, State.alertLeadMins);
        syncAndroidWidgets();
        break;
      case 'profile':
        State.data.profile = ERP.Parser.parseProfile(doc);
        break;
      case 'docs':
        State.data.docs = ERP.Parser.parseDocs(doc);
        break;
      case 'subject':
        State.data.subjects = ERP.Parser.parseSubjects(doc);
        break;
      case 'marks':
        State.data.marks = ERP.Parser.parseMarks(doc);
        break;
      case 'notice':
        State.data.notices = ERP.Parser.parseNotices(doc);
        if (State.isLive && !State.data.dashboard) {
          ERP.Parser.fetchPage('/dashboard/index').then((r) => {
            State.data.dashboard = ERP.Parser.parseDashboard(r.doc);
            render();
          }).catch(() => {});
        }
        break;
      case 'holiday':
        State.data.holidays = ERP.Parser.parseHolidays(doc);
        break;
      case 'conversation':
        State.data.conversations = ERP.Parser.parseConversations(doc);
        break;
      case 'fees':
        State.data.feeStatement = ERP.Parser.parseFeeStatement(doc);
        break;
      case 'transactions':
        State.data.transactions = ERP.Parser.parseTransactions(doc);
        break;
      case 'caution-money':
        State.data.cautionMoney = (doc.body && doc.body.textContent || rawHtml).trim();
        break;
      case 'attendance':
        State.data.attendance = ERP.Parser.parseAttendance(doc);
        if (State.isLive && !State.data.attendanceAll) {
          ERP.Parser.fetchPage('/reports/student_attendance_all').then((r) => {
            State.data.attendanceAll = ERP.Parser.parseAttendance(r.doc);
            if (State.ui.attCalcOpen) State.ui.attCalcResult = recomputeAttendanceCalc();
            checkAndNotifyAttendanceDrop();
            syncAndroidWidgets();
            render();
          }).catch(() => {});
        }
        if (State.ui.attCalcOpen) State.ui.attCalcResult = recomputeAttendanceCalc();
        checkAndNotifyAttendanceDrop();
        syncAndroidWidgets();
        break;
      case 'attendance-all':
        State.data.attendanceAll = ERP.Parser.parseAttendance(doc);
        if (State.ui.attCalcOpen) State.ui.attCalcResult = recomputeAttendanceCalc();
        checkAndNotifyAttendanceDrop();
        syncAndroidWidgets();
        break;
      case 'laundry':
        State.data.laundry = ERP.Parser.parseLaundry(doc);
        break;
      case 'teacher':
        State.data.teacher = ERP.Parser.parseDirectory(doc);
        break;
      case 'staff':
        State.data.staff = ERP.Parser.parseDirectory(doc);
        break;
      case 'open-elective':
        State.data['open-elective'] = ERP.Parser.parseOpenElective(doc);
        break;
      case 'event-qr':
        State.data['event-qr'] = ERP.Parser.parseMyQr(doc);
        break;
      case 'event-access':
        State.data['event-access'] = ERP.Parser.parseTablePage(doc, '#withoutBtn, table');
        break;
      case 'enrollment':
        State.data.enrollment = ERP.Parser.parseExamPdfPage(doc);
        break;
      case 'marksheets':
        State.data.marksheets = ERP.Parser.parseExamPdfPage(doc);
        break;
      case 'gyandaan':
        State.data.gyandaan = ERP.Parser.parseGyandaan(doc);
        break;
      case 'feedback': {
        const f = ERP.Parser.parseGenericFormPage(doc);
        if (f.selects.teacher && f.selects.teacher.length) {
          State.data.feedbackRecipients = f.selects.teacher;
        }
        break;
      }
      case 'grievance': {
        State.data.grievance = ERP.Parser.parseTablePage(doc, '#example1, table');
        if (State.isLive && !State.data.grievanceCategories) {
          ERP.Parser.fetchPage('/grievance/add').then((r) => {
            const f = ERP.Parser.parseGenericFormPage(r.doc);
            const firstSel = Object.values(f.selects)[0];
            if (firstSel && firstSel.length) {
              State.data.grievanceCategories = firstSel;
              render();
            }
          }).catch(() => {});
        }
        break;
      }
      case 'moocs': {
        State.data.moocs = ERP.Parser.parseTablePage(doc, '#xscrollable, table');
        if (State.isLive && !State.data.moocsOpts) {
          ERP.Parser.fetchPage('/moocs/add').then((r) => {
            const f = ERP.Parser.parseGenericFormPage(r.doc);
            State.data.moocsOpts = {
              agencies: f.selects.initiative_agency || [],
              semesters: f.selects.semester || [],
              months: f.selects.month || [],
              categories: f.selects.category || []
            };
            render();
          }).catch(() => {});
        }
        break;
      }
      case 'conveyance': {
        const f = ERP.Parser.parseGenericFormPage(doc);
        const firstSel = Object.values(f.selects)[0];
        if (firstSel && firstSel.length) State.data.conveyanceRoutes = firstSel;
        break;
      }
      case 'parking':
        State.data.parking = ERP.Parser.parseTablePage(doc, '#example1, table');
        break;
      case 'od':
        State.data.od = ERP.Parser.parseTablePage(doc, '#scrollable, table');
        break;
      case 'tpcell':
        State.data.tpcell = ERP.Parser.parseTablePage(doc, '#withoutBtnSearch, table');
        break;
      case 'wifi': {
        const u = doc.querySelector('input[name="username"]');
        if (u && u.value) State.data.wifiUser = u.value;
        break;
      }
      case 'antiragging': {
        const f = ERP.Parser.parseGenericFormPage(doc);
        const nad = doc.querySelector('#nad_id');
        const pdf = doc.querySelector('a[href*=".pdf"]');
        State.data.antiragging = {
          alertText: f.alertText || 'Anti-Ragging Undertaking',
          nadId: nad ? nad.value : '',
          pdfUrl: pdf ? new URL(pdf.getAttribute('href'), 'https://erp.skit.ac.in').href : ''
        };
        break;
      }
      case 'abc-id': {
        State.data['abc-id'] = ERP.Parser.parseGenericFormPage(doc);
        break;
      }
    }
  }

  function navigate(routeId, preserveRoutineDay = false) {
    if (!State.googleWorkspaceEnabled && (routeId === 'gmail' || routeId === 'classroom')) {
      routeId = 'dashboard';
    }
    if (!ERP.Views[routeId]) routeId = 'dashboard';
    if (routeId !== 'wifi') {
      State.ui.wifiUnlocked = false;
      State.ui.wifiShowDraft = false;
    }
    if (routeId === 'routine' && !preserveRoutineDay) {
      State.ui.routineDay = null;
    }
    State.route = routeId;
    State.modal = null;
    if (!State.isLive && location.hash !== `#/${routeId}`) {
      history.replaceState(null, '', `#/${routeId}`);
    }
    render();
    if (routeId === 'attendance' || routeId === 'attendance-all') {
      const hasCached = routeId === 'attendance' ? !!State.data.attendance : !!State.data.attendanceAll;
      if (hasCached) refreshAttendanceSilently();
      else loadRouteData(routeId);
    } else {
      loadRouteData(routeId);
    }
    const mainEl = document.querySelector('#skit-erp-plus-root .erp-main');
    if (mainEl) mainEl.scrollTop = 0;
    else window.scrollTo(0, 0);
  }

  function renderSearchModalBody() {
    const q = (State.ui.cmdQ || '').toLowerCase();
    const minHidden = State.minimalMode ? new Set(['edit-shortcuts', 'install']) : null;
    const hits = ERP.ROUTES.filter((r) => {
      if (!State.googleWorkspaceEnabled && (r.id === 'gmail' || r.id === 'classroom')) return false;
      if (minHidden && minHidden.has(r.id)) return false;
      return !q || `${r.title} ${r.category} ${r.keywords}`.toLowerCase().includes(q);
    });
    const isAnimeMenu = State.themePalette === 'anime' && !State.minimalMode;
    const isAppleBrowse = State.themePalette === 'apple' && !State.minimalMode;
    const st = ['rpg', 'space', 'manga'].includes(State.animeStyle) ? State.animeStyle : 'rpg';
    const artUri = ((State.wallpaperId === 'own' || State.wallpaperId === 'custom') && State.customWallpaper)
      ? State.customWallpaper
      : (ERP.ANIME_ART && ERP.ANIME_ART[st]) || '';
    const menuTitles = {
      rpg: ['[ RPG SKILL TREE ]', `${hits.length} Guild Skills`],
      space: ['STAR MAP // SECTORS', `${hits.length} Orbital Modules`],
      manga: ['CHAPTER DIRECTORY', `VOL. 24 · ${hits.length} Chapters`]
    };
    const [mTitle, mSub] = menuTitles[st] || ['All Apps', `${hits.length} modules`];
    const ahCatColor = {
      Overview: '#007aff',
      Workspace: '#5856d6',
      Announcements: '#ff9500',
      Academics: '#ff2d55',
      Examinations: '#af52de',
      'Fees & Docs': '#34c759',
      'Campus Life': '#30b0c7',
      'Forms & Support': '#ff3b30',
      'Resources & Directory': '#007aff',
      Account: '#636366'
    };

    const renderMenuTiles = () => {
      if (isAppleBrowse) {
        const cats = [...new Set(hits.map((r) => r.category))];
        if (!cats.length) {
          return `<div class="erp-card erp-empty">No matching modules.</div>`;
        }
        return `<div class="erp-ah-browse">${cats.map((cat) => {
          const tint = ahCatColor[cat] || '#007aff';
          const catHits = hits.filter((r) => r.category === cat);
          return `
            <div class="erp-ah-browse-sec">
              <div class="erp-ah-browse-cat">${esc(cat)}</div>
              <div class="erp-ah-browse-group">
                ${catHits.map((r) => `
                  <button class="erp-app-tile is-ah-row" type="button" ${r.isActionModal ? `data-open-modal="${esc(r.isActionModal)}"` : `data-route="${esc(r.id)}"`}>
                    <span class="erp-ah-cat-badge" style="background:${tint};">${ERP.icon(r.icon, 17)}</span>
                    <span class="erp-ah-row-copy">
                      <b>${esc(r.title)}</b>
                      <small>${esc(r.erpPath && !r.erpPath.startsWith('#') ? r.erpPath.replace(/^https?:\/\//, '') : r.category)}</small>
                    </span>
                    <span class="erp-ah-row-chev">${ERP.icon('chevronRight', 15)}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          `;
        }).join('')}</div>`;
      }
      if (!isAnimeMenu) {
        return `<div class="erp-app-grid">${hits.map((r) => `
          <button class="erp-app-tile" ${r.isActionModal ? `data-open-modal="${esc(r.isActionModal)}"` : `data-route="${esc(r.id)}"`}>
            ${ERP.icon(r.icon, 21)}
            <span>${esc(r.title)}</span>
          </button>`).join('')}</div>`;
      }
      if (st === 'rpg') {
        return `<div class="erp-menu-skill-grid">${hits.map((r) => `
          <button class="erp-app-tile is-skill-orb" ${r.isActionModal ? `data-open-modal="${esc(r.isActionModal)}"` : `data-route="${esc(r.id)}"`}>
            <span class="erp-skill-orb-ring">${ERP.icon(r.icon, 20)}</span>
            <span>${esc(r.title)}</span>
          </button>`).join('')}</div>`;
      }
      if (st === 'space') {
        const cats = [...new Set(hits.map((r) => r.category))];
        return `<div class="erp-menu-ops-wrap">${cats.map((cat) => `
          <div class="erp-menu-ops-sec">
            <div class="erp-space-mono" style="margin-bottom:6px;">SECTOR // ${esc(cat.toUpperCase())}</div>
            <div class="erp-menu-ops-list">${hits.filter((r) => r.category === cat).map((r, i) => `
              <button class="erp-app-tile is-ops-row" ${r.isActionModal ? `data-open-modal="${esc(r.isActionModal)}"` : `data-route="${esc(r.id)}"`}>
                <span class="erp-ops-code">S${String(i + 1).padStart(2, '0')}</span>
                ${ERP.icon(r.icon, 18)}
                <span class="erp-ops-name">${esc(r.title)}</span>
                ${ERP.icon('chevronRight', 14)}
              </button>`).join('')}</div>
          </div>`).join('')}</div>`;
      }
      // manga -> Volume Chapter Directory rows
      const cats = [...new Set(hits.map((r) => r.category))];
      let chNum = 1;
      return `<div class="erp-menu-manga-list">${cats.map((cat) => `
        <div class="erp-menu-manga-sec">
          <div class="erp-manga-cat">${esc(cat)}</div>
          ${hits.filter((r) => r.category === cat).map((r) => `
            <button class="erp-app-tile is-manga-row" ${r.isActionModal ? `data-open-modal="${esc(r.isActionModal)}"` : `data-route="${esc(r.id)}"`}>
              <span class="erp-manga-ch-num">CH.${String(chNum++).padStart(2, '0')}</span>
              <span class="erp-manga-row-ico">${ERP.icon(r.icon, 16)}</span>
              <span class="erp-manga-row-title">${esc(r.title)}</span>
              ${ERP.icon('chevronRight', 14)}
            </button>`).join('')}
        </div>`).join('')}</div>`;
    };

    return `
      ${isAnimeMenu && artUri ? `
        <div class="erp-menu-banner is-${esc(st)}">
          <img src="${artUri}" alt="${esc(mTitle)}"/>
          <div class="erp-menu-banner-scrim"></div>
          <div class="erp-menu-banner-copy">
            <b>${esc(mTitle)}</b>
            <span>${esc(mSub)}</span>
          </div>
        </div>
      ` : ''}
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;flex-wrap:wrap;">
        <span class="erp-nav-group-label" style="padding:0;">${isAnimeMenu ? esc(mTitle) : (isAppleBrowse ? `Health Categories (${hits.length})` : `All Apps (${hits.length})`)}</span>
        <div style="display:flex;align-items:center;gap:6px;">
          <button class="erp-btn erp-btn-sm" data-route="settings">${ERP.icon('settings', 14)} Settings</button>
          ${!State.minimalMode ? `<button class="erp-btn erp-btn-primary erp-btn-sm" data-open-modal="edit-shortcuts">${ERP.icon('grid', 14)} Edit Icons</button>` : ''}
        </div>
      </div>
      ${renderMenuTiles()}
      ${!State.minimalMode ? `
        <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border);">
          <div class="erp-nav-group-label" style="padding-left:0;">External SKIT Portals</div>
          <div class="erp-grid erp-grid-2" style="margin-top:6px;">
            ${ERP.EXTERNAL_LINKS.map((l) => `
              <a class="erp-list-item" style="text-decoration:none;color:inherit;" href="${esc(l.url)}" target="_blank" rel="noopener">
                <div class="erp-item-main">
                  <div class="erp-item-title">${esc(l.title)}</div>
                  <div class="erp-item-meta">${esc(l.note)}</div>
                </div>
                ${ERP.icon('external', 15)}
              </a>
            `).join('')}
          </div>
        </div>
      ` : ''}
      ${State.isLive ? `
        <div style="display:flex;gap:8px;margin-top:14px;padding-top:14px;border-top:1px solid var(--border);">
          ${!State.minimalMode ? `<button class="erp-btn erp-btn-sm" style="flex:1;" data-classic-toggle>Classic ERP</button>` : ''}
          <a class="erp-btn erp-btn-danger erp-btn-sm" style="flex:1;" href="https://erp.skit.ac.in/signin/signout">${ERP.icon('logout', 14)} Log out</a>
        </div>
      ` : ''}
    `;
  }

  function resolveShortcutMeta(id) {
    if (id === '__all_apps__') return { id: '__all_apps__', title: 'All Apps', icon: 'grid' };
    return ERP.ROUTES.find((x) => x.id === id && !x.isActionModal) || ERP.ROUTES[0];
  }

  function renderEditShortcutsBody() {
    const slot = Number.isInteger(State.ui.editTileSlot) ? State.ui.editTileSlot : 0;
    const q = (State.ui.shortcutQ || '').toLowerCase();
    const options = [
      { id: '__all_apps__', title: 'All Apps', category: 'Shortcut', icon: 'grid', keywords: 'apps drawer search' },
      ...ERP.ROUTES.filter((r) => !r.isActionModal && (State.googleWorkspaceEnabled || (r.id !== 'gmail' && r.id !== 'classroom')))
    ].filter((r) => !q || `${r.title} ${r.category} ${r.keywords}`.toLowerCase().includes(q));

    return `
      <p class="erp-subtitle" style="margin:0 0 10px;">Tap a slot below, then choose which app icon to place on your Dashboard.</p>
      <div style="background:var(--navy);border-radius:18px;padding:12px 10px;margin-bottom:14px;">
        <div class="erp-action-tiles" style="gap:8px;">
          ${State.heroTiles.map((tid, idx) => {
            const meta = resolveShortcutMeta(tid);
            const active = slot === idx;
            return `<button class="erp-action-tile" data-select-tile-slot="${idx}">
              <span class="erp-action-box" style="${active ? 'background:var(--electric);border-color:#93c5fd;box-shadow:0 0 0 3px rgba(0,102,255,0.45);' : ''}">${ERP.icon(meta.icon, 20)}</span>
              <span>${idx + 1}. ${esc(meta.title.split(' ')[0])}</span>
            </button>`;
          }).join('')}
        </div>
      </div>

      <div class="erp-input-wrap" style="margin-bottom:12px;">
        ${ERP.icon('search', 15)}
        <input class="erp-input" type="search" placeholder="Search app for Slot ${slot + 1}..." value="${esc(State.ui.shortcutQ || '')}" data-bind-input="shortcutQ" data-zone-target="shortcut-picker">
      </div>

      <div class="erp-app-grid" data-zone="shortcut-picker">
        ${options.map((r) => {
          const isSelected = State.heroTiles[slot] === r.id;
          return `<button class="erp-app-tile" style="${isSelected ? 'border-color:var(--electric);background:var(--electric-soft);' : ''}" data-assign-tile="${esc(r.id)}">
            ${ERP.icon(r.icon, 20)}
            <span>${esc(r.title)}</span>
          </button>`;
        }).join('')}
      </div>

      <div style="display:flex;gap:8px;margin-top:14px;">
        <button class="erp-btn erp-btn-sm" style="flex:1;" data-reset-tiles>Reset Default</button>
        <button class="erp-btn erp-btn-primary erp-btn-sm" style="flex:1;" data-close-modal>Done</button>
      </div>
    `;
  }

  function renderNotificationsModalBody() {
    const notices = getActiveNotifications();
    const callouts = getActiveCallouts();
    const up = State.updateState || {};
    const rem = up.remote || null;
    const attDrop = computeAttendanceDropReport();
    return `
      ${attDrop.isAlert && ERP.UI.renderAttDropCard ? ERP.UI.renderAttDropCard({ attDropReport: attDrop }, true) : ''}
      ${up.available && rem ? `
        <div class="erp-card" style="padding:12px 13px;margin-bottom:12px;border-color:var(--electric);background:var(--electric-soft);">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
            <div style="font-size:13.5px;font-weight:800;color:var(--text);">App Update Available · v${esc(rem.versionName)}</div>
            <span class="erp-pill primary">New</span>
          </div>
          <div style="font-size:12px;color:var(--text-muted);margin-bottom:8px;">${esc(rem.notes || 'A new update is available. Tap below to download and install inside the app.')}</div>
          ${up.status === 'downloading' || up.status === 'installing' ? `<div style="font-size:11.5px;font-weight:700;color:var(--electric);margin-bottom:8px;">${esc(up.statusText || 'Downloading...')} ${Number(up.progress) || 0}%</div>` : ''}
          <button class="erp-btn erp-btn-primary erp-btn-sm erp-btn-block" type="button" data-install-update>
            ${ERP.icon('download', 14)} ${up.status === 'permission' ? 'Allow &amp; Install Update' : (up.status === 'downloading' ? 'Downloading...' : `Update Now · v${esc(rem.versionName)}`)}
          </button>
        </div>
      ` : ''}

      <div class="erp-card" style="padding:11px 13px;margin-bottom:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="min-width:0;">
            <div class="erp-item-title" style="font-size:13.5px;">Class Venue Alerts</div>
            <div class="erp-item-meta">${State.alertsEnabled ? `Active · Fires ${(State.alertLeadMins && State.alertLeadMins.length) ? State.alertLeadMins.map((m) => `${m}m`).join(', ') + ' before' : 'when times are selected'}` : 'Paused · Tap switch to enable'}</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
            <button class="erp-switch ${State.alertsEnabled ? 'is-on' : ''}" type="button" data-toggle-alerts aria-pressed="${State.alertsEnabled ? 'true' : 'false'}" aria-label="Toggle Class Alerts"></button>
          </div>
        </div>
      </div>

      ${callouts.length ? `
        <div style="margin-bottom:12px;">
          <div class="erp-nav-group-label" style="padding:0 0 6px;">Highlights (${callouts.length})</div>
          <div class="erp-list">
            ${callouts.map((c) => {
              const txt = ERP.UI.calloutText(c);
              const ck = ERP.UI.calloutKey(c);
              const href = c && typeof c === 'object' ? c.href : '';
              return `
                <div class="erp-list-item">
                  <span class="erp-list-icon">${ERP.icon('info', 15)}</span>
                  <div class="erp-item-main">
                    <div class="erp-item-title" style="font-size:13px;">${esc(txt)}</div>
                    ${href ? `<a class="erp-btn erp-btn-sm" style="margin-top:6px;" href="${esc(href)}" target="_blank" rel="noopener">Open</a>` : ''}
                  </div>
                  ${ck ? `<button class="erp-icon-btn erp-icon-btn-light" style="width:28px;height:28px;flex-shrink:0;" type="button" data-delete-notice="${esc(ck)}" aria-label="Dismiss alert">${ERP.icon('close', 13)}</button>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}

      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
        <span class="erp-nav-group-label" style="padding:0;">Recent Notices (${notices.length})</span>
        <button class="erp-btn erp-btn-primary erp-btn-sm" type="button" data-route="notice">All Notices</button>
      </div>

      <div class="erp-list">
        ${notices.slice(0, 6).map((n) => {
          const nk = ERP.UI.noticeKey(n);
          return `
            <div class="erp-list-item clickable" data-open-notice="${esc(n.href || '#notice')}" data-title="${esc(n.title || 'Notice')}" data-date="${esc(n.date || '')}" data-notice-key="${esc(nk)}">
              <span class="erp-list-icon">${ERP.icon('bell', 16)}</span>
              <div class="erp-item-main">
                <div class="erp-item-title">${esc(n.title || 'Circular / Notice')}</div>
                ${n.date ? `<div class="erp-item-meta">${esc(n.date)}</div>` : ''}
              </div>
              <button class="erp-icon-btn erp-icon-btn-light" style="width:30px;height:30px;color:var(--danger);flex-shrink:0;" type="button" data-delete-notice="${esc(nk)}" aria-label="Delete notice">${ERP.icon('trash', 14)}</button>
            </div>
          `;
        }).join('') || `<div class="erp-empty" style="padding:18px 10px;">No active college notices right now.</div>`}
      </div>
    `;
  }

  function getShareAppDetails() {
    const upMeta = ERP.APP_UPDATE || { versionCode: 1, versionName: '1.0.0', defaultRepo: 'JacobKing1000/Skit-Erp', branch: 'main' };
    const u = State.updateState || {};
    const rem = u.remote || null;
    const repoSlug = parseRepoSpec(upMeta.defaultRepo || State.updateRepo) || 'JacobKing1000/Skit-Erp';
    const branch = upMeta.branch || 'main';
    const latestVer = (rem && rem.versionName) || upMeta.versionName || '1.3.6';
    const apkUrl = (rem && rem.apkUrl) || `https://raw.githubusercontent.com/${repoSlug}/${branch}/SKIT-ERP-Plus.apk`;
    const notes = (rem && rem.notes) || 'SKIT ERP++ with live attendance tracking, bunk calculator, timetable alerts & custom themes.';
    return { latestVer, apkUrl, notes, checked: !!rem, checking: !!u.checking };
  }

  function renderShareAppModalBody() {
    const info = getShareAppDetails();
    const qrMarkup = ERP.Charts && typeof ERP.Charts.qrSvg === 'function'
      ? ERP.Charts.qrSvg(info.apkUrl, 136)
      : '';
    return `
      <div class="erp-card" style="padding:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
          <div style="font-size:15px;font-weight:800;color:var(--text);">SKIT ERP++ Latest App</div>
          <span class="erp-pill primary">v${esc(info.latestVer)}</span>
        </div>
        <div style="font-size:12.5px;color:var(--text-muted);margin-bottom:10px;line-height:1.45;">
          ${esc(info.notes)}
        </div>
        ${qrMarkup ? `
          <div class="erp-qr-panel">
            <div class="erp-qr-box" aria-label="QR code to download SKIT ERP++ latest APK">${qrMarkup}</div>
            <div class="erp-qr-caption">Scan QR to download direct v${esc(info.latestVer)} APK</div>
          </div>
        ` : ''}
        <div style="padding:9px 10px;border-radius:10px;background:var(--bg-soft);border:1px solid var(--border);font-size:11.5px;color:var(--text-subtle);word-break:break-all;margin-bottom:12px;">
          ${esc(info.apkUrl)}
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <button class="erp-btn erp-btn-primary erp-btn-block" type="button" data-share-app>
            ${ERP.icon('share', 16)} Share Link to Social Media
          </button>
          <div style="display:flex;gap:8px;">
            <button class="erp-btn erp-btn-sm" style="flex:1;" type="button" data-download-latest>
              ${ERP.icon('download', 14)} Download Latest
            </button>
            <button class="erp-btn erp-btn-sm" style="flex:1;" type="button" data-copy="${esc(info.apkUrl)}">
              ${ERP.icon('copy', 14)} Copy Link
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderModal() {
    if (!State.modal) return '';
    const m = State.modal;
    if (m.type === 'person-detail') {
      const p = m.person || {};
      const imgUrl = p.fullImageUrl || p.avatarUrl || '';
      const init = ERP.UI.initials(p.name || 'S');
      const details = (p.details && p.details.length)
        ? p.details
        : [
            p.id ? { label: 'ID', value: p.id } : null,
            p.department ? { label: 'Department', value: p.department } : null,
            p.role ? { label: 'Designation', value: p.role } : null,
            p.email ? { label: 'Email', value: p.email } : null,
            p.phone ? { label: 'Phone', value: p.phone } : null
          ].filter(Boolean);
      return `
        <div class="erp-modal-backdrop" data-close-backdrop>
          <div class="erp-modal">
            <div class="erp-modal-head">
              <h3 class="erp-card-title">${ERP.icon('users', 17)} ${m.dirType === 'staff' ? 'Staff Profile' : 'Teacher Profile'}</h3>
              <button class="erp-icon-btn erp-icon-btn-light" data-close-modal aria-label="Close">${ERP.icon('close', 18)}</button>
            </div>
            <div class="erp-modal-body">
              <div class="erp-person-hero">
                ${imgUrl
                  ? `<div class="erp-media-wrap is-inline"><img class="erp-person-photo" src="${esc(imgUrl)}" alt="${esc(p.name || 'Profile')}" data-fallback-init="${esc(init)}" data-fallback-cls="erp-avatar-lg"><button class="erp-enlarge-fab" type="button" data-open-media="${esc(imgUrl)}" data-media-title="${esc(p.name || 'Profile Photo')}" aria-label="Enlarge photo">${ERP.icon('maximize', 13)} Enlarge</button></div>`
                  : `<div class="erp-avatar erp-avatar-lg" style="width:96px;height:96px;font-size:28px;">${esc(init)}</div>`}
                <div class="erp-person-name">${esc(p.name || 'Staff Member')}</div>
                <div class="erp-person-badges">
                  ${p.role ? `<span class="erp-pill primary">${esc(p.role)}</span>` : ''}
                  ${p.department ? `<span class="erp-pill">${esc(p.department)}</span>` : ''}
                </div>
              </div>
              <div class="erp-card" style="padding:4px 14px;margin-bottom:0;">
                ${details.map((item) => `
                  <div class="erp-kv-row">
                    <span class="erp-kv-k">${esc(item.label)}</span>
                    <span class="erp-kv-v">${item.href ? `<a href="${esc(item.href)}" target="_blank" rel="noopener" style="color:var(--electric);font-weight:700;">${esc(item.value)}</a>` : esc(item.value)}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }
    if (m.type === 'share-app') {
      return `
        <div class="erp-modal-backdrop" data-close-backdrop>
          <div class="erp-modal">
            <div class="erp-modal-head">
              <h3 class="erp-card-title">${ERP.icon('share', 17)} Share App</h3>
              <button class="erp-icon-btn erp-icon-btn-light" data-close-modal aria-label="Close">${ERP.icon('close', 18)}</button>
            </div>
            <div class="erp-modal-body" data-zone="share-app-body">
              ${renderShareAppModalBody()}
            </div>
          </div>
        </div>
      `;
    }
    if (m.type === 'notifications') {
      return `
        <div class="erp-modal-backdrop" data-close-backdrop>
          <div class="erp-modal">
            <div class="erp-modal-head">
              <h3 class="erp-card-title">${ERP.icon('bell', 17)} Notifications &amp; Notices</h3>
              <button class="erp-icon-btn erp-icon-btn-light" data-close-modal aria-label="Close">${ERP.icon('close', 18)}</button>
            </div>
            <div class="erp-modal-body" data-zone="notifications-body">
              ${renderNotificationsModalBody()}
            </div>
          </div>
        </div>
      `;
    }
    if (m.type === 'edit-shortcuts') {
      return `
        <div class="erp-modal-backdrop" data-close-backdrop>
          <div class="erp-modal">
            <div class="erp-modal-head">
              <h3 class="erp-card-title">${ERP.icon('grid', 17)} Edit Dashboard Icons</h3>
              <button class="erp-icon-btn erp-icon-btn-light" data-close-modal aria-label="Close">${ERP.icon('close', 18)}</button>
            </div>
            <div class="erp-modal-body" data-zone="edit-shortcuts-body">
              ${renderEditShortcutsBody()}
            </div>
          </div>
        </div>
      `;
    }
    if (m.type === 'search') {
      const isSideRail = State.themePalette === 'anime' && State.animeStyle === 'manga' && !State.minimalMode;
      return `
        <div class="erp-modal-backdrop ${isSideRail ? 'is-side-rail' : ''}" data-close-backdrop>
          <div class="erp-modal ${isSideRail ? 'is-side-rail' : ''}">
            <div class="erp-modal-head">
              <div class="erp-input-wrap" style="flex:1;">
                ${ERP.icon('search', 16)}
                <input id="erp-cmd-input" class="erp-input" type="search" placeholder="${isSideRail ? 'Filter routes...' : 'Jump to any ERP module or action...'}" value="${esc(State.ui.cmdQ || '')}" data-bind-input="cmdQ" data-zone-target="cmd-results">
              </div>
              <button class="erp-icon-btn erp-icon-btn-light" data-close-modal aria-label="Close">${ERP.icon('close', 18)}</button>
            </div>
            <div class="erp-modal-body" data-zone="cmd-results">
              ${renderSearchModalBody()}
            </div>
          </div>
        </div>
      `;
    }

    if (m.type === 'media-preview') {
      const zoom = m.zoom || 1;
      const nextZoom = zoom >= 2.2 ? 1 : (zoom >= 1.5 ? 2.5 : 1.75);
      return `
        <div class="erp-modal-backdrop" data-close-backdrop>
          <div class="erp-modal is-enlarged">
            <div class="erp-modal-head">
              <h3 class="erp-card-title" style="min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${ERP.icon('image', 17)} ${esc(m.title || 'Image Preview')}</h3>
              <button class="erp-icon-btn erp-icon-btn-light" type="button" data-close-modal aria-label="Close">${ERP.icon('close', 18)}</button>
            </div>
            <div class="erp-modal-body" style="padding:8px;">
              <div class="erp-media-lightbox-stage">
                <img class="erp-media-lightbox-img" src="${esc(m.src)}" alt="${esc(m.title || 'Preview')}" style="${zoom > 1 ? `width:${Math.round(zoom * 100)}%;max-width:none;max-height:none;` : ''}">
                <button class="erp-enlarge-fab" type="button" data-media-zoom="${nextZoom}" aria-label="Toggle zoom">${ERP.icon(zoom > 1 ? 'minimize' : 'maximize', 13)} ${zoom > 1 ? `${zoom}x · Reset` : 'Zoom 1.75x'}</button>
              </div>
            </div>
            <div class="erp-modal-foot">
              <button class="erp-btn erp-btn-sm" type="button" data-media-zoom="${nextZoom}">${ERP.icon('search', 14)} ${zoom === 1 ? 'Zoom In' : (zoom < 2 ? 'Zoom More' : 'Fit Screen')}</button>
              <button class="erp-btn erp-btn-primary erp-btn-sm" style="margin-left:auto;" type="button" data-close-modal>Close</button>
            </div>
          </div>
        </div>
      `;
    }
    if (m.type === 'notice-detail') {
      return `
        <div class="erp-modal-backdrop" data-close-backdrop>
          <div class="erp-modal">
            <div class="erp-modal-head">
              <h3 class="erp-card-title" style="min-width:0;">${esc(m.title || 'Notice')}</h3>
              <button class="erp-icon-btn erp-icon-btn-light" data-close-modal aria-label="Close">${ERP.icon('close', 18)}</button>
            </div>
            <div class="erp-modal-body">
              ${m.date ? `<div style="margin-bottom:10px;"><span class="erp-pill primary">${esc(m.date)}</span></div>` : ''}
              ${m.loading ? `<div class="erp-empty">Loading notice details...</div>` : `
                ${(m.images || []).map((src) => `<div class="erp-media-wrap" style="margin-bottom:10px;"><img src="${esc(src)}" alt="Notice attachment" style="width:100%;height:auto;display:block;border-radius:12px;border:1px solid var(--border);"><button class="erp-enlarge-fab" type="button" data-open-media="${esc(src)}" data-media-title="${esc(m.title || 'Notice Image')}" aria-label="Enlarge image">${ERP.icon('maximize', 13)} Enlarge</button></div>`).join('')}
                ${m.text ? `<p style="font-size:13.5px;color:var(--text-muted);">${esc(m.text)}</p>` : ''}
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
                  ${m.pdfUrl ? `<button class="erp-btn erp-btn-primary erp-btn-sm" type="button" data-open-receipt="${esc(m.pdfUrl)}" data-receipt-title="${esc(m.title || 'Notice PDF')}">${ERP.icon('file', 14)} PDF Preview</button>` : ''}
                  ${m.url ? `<a class="erp-btn erp-btn-sm" href="${esc(m.url)}" target="_blank" rel="noopener">Open Official Page</a>` : ''}
                  ${m.noticeKey ? `<button class="erp-btn erp-btn-danger erp-btn-sm" type="button" data-delete-notice="${esc(m.noticeKey)}">${ERP.icon('trash', 14)} Delete</button>` : ''}
                </div>
              `}
            </div>
          </div>
        </div>
      `;
    }

    if (m.type === 'msg-detail') {
      return `
        <div class="erp-modal-backdrop" data-close-backdrop>
          <div class="erp-modal">
            <div class="erp-modal-head">
              <h3 class="erp-card-title">${esc(m.title || 'Message')}</h3>
              <button class="erp-icon-btn erp-icon-btn-light" data-close-modal aria-label="Close">${ERP.icon('close', 18)}</button>
            </div>
            <div class="erp-modal-body">
              ${m.loading ? `<div class="erp-empty">Loading message thread...</div>` : `
                <div class="erp-list">
                  ${(m.items || []).map((it) => `
                    <div class="erp-list-item">
                      <div class="erp-item-main">
                        <div class="erp-item-title">${esc(it.sender)} <span style="font-weight:400;font-size:12px;color:var(--text-subtle);">· ${esc(it.time)}</span></div>
                        <p style="margin:6px 0 0;font-size:13.5px;color:var(--text-muted);">${esc(it.body)}</p>
                        ${it.attachmentUrl ? `<a class="erp-btn erp-btn-primary erp-btn-sm" style="margin-top:8px;" href="${esc(it.attachmentUrl)}" target="_blank" rel="noopener">Open ${esc(it.attachmentName || 'Attachment')}</a>` : ''}
                      </div>
                    </div>
                  `).join('') || `<div class="erp-empty">Message preview is shown in Live Mode when signed in on erp.skit.ac.in.</div>`}
                </div>
              `}
            </div>
          </div>
        </div>
      `;
    }
    if (m.type === 'receipt') {
      const ready = !m.loading && !m.error && (m.kind === 'html' || m.kind === 'pdf' || m.kind === 'live-frame');
      const enlarged = !!m.enlarged;
      const pdfZoom = m.pdfZoom || 1;
      const hasAndroidPdfCard = m.kind === 'pdf' && !(m.pageImages && m.pageImages.length) && root.SKITAndroid;
      return `
        <div class="erp-modal-backdrop" data-close-backdrop>
          <div class="erp-modal ${enlarged ? 'is-enlarged' : ''}">
            <div class="erp-modal-head">
              <div style="min-width:0;flex:1;">
                <h3 class="erp-card-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(m.receiptNo ? `Receipt ${m.receiptNo}` : (m.title || 'Document Preview'))}</h3>
                ${m.receiptNo && (m.title || m.meta) ? `<div style="font-size:11.5px;color:var(--text-subtle);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc([m.title, m.meta].filter(Boolean).join(' · '))}</div>` : (m.meta ? `<div style="font-size:11.5px;color:var(--text-subtle);">${esc(m.meta)}</div>` : '')}
              </div>
              <button class="erp-icon-btn erp-icon-btn-light" type="button" data-close-modal aria-label="Close">${ERP.icon('close', 18)}</button>
            </div>
            <div class="erp-modal-body" style="padding:12px;">
              ${m.loading ? `<div class="erp-empty">Loading preview...</div>` : m.error ? `
                <div class="erp-card" style="text-align:center;">
                  <div style="color:var(--danger);font-weight:700;margin-bottom:8px;">Unable to load preview</div>
                  <div style="font-size:12.5px;color:var(--text-subtle);margin-bottom:12px;">${esc(m.error)}</div>
                  <button class="erp-btn erp-btn-primary erp-btn-sm" type="button" data-open-receipt="${esc(m.url)}" data-receipt-no="${esc(m.receiptNo)}" data-receipt-title="${esc(m.title)}" data-receipt-meta="${esc(m.meta)}">Retry Preview</button>
                </div>
              ` : `
                <div class="erp-receipt-stage">
                  ${m.kind === 'pdf' && m.pageImages && m.pageImages.length ? `
                    <div class="erp-receipt-pages">
                      ${m.pageImages.map((src, i) => `<img class="erp-receipt-page-img" src="${esc(src)}" alt="Page ${i + 1}" style="${pdfZoom > 1 ? `width:${Math.round(pdfZoom * 100)}%;max-width:none;` : ''}">`).join('')}
                    </div>
                  ` : hasAndroidPdfCard ? `
                    <div class="erp-empty" style="padding:36px 18px;">
                      <div style="font-weight:800;margin-bottom:6px;">PDF Document Ready</div>
                      <div style="font-size:12.5px;color:#475569;margin-bottom:12px;">Inline page preview was skipped by the system PDF renderer. Tap Download to open it directly.</div>
                      <button class="erp-btn erp-btn-primary erp-btn-sm" type="button" data-receipt-download>${ERP.icon('download', 14)} Download PDF</button>
                    </div>
                  ` : m.kind === 'pdf' && m.blobUrl ? `
                    <iframe class="erp-receipt-frame" title="PDF Preview" src="${esc(m.blobUrl)}"></iframe>
                  ` : m.kind === 'live-frame' && m.liveUrl ? `
                    <iframe class="erp-receipt-frame" title="Document Preview" data-live-receipt-frame src="${esc(m.liveUrl)}"></iframe>
                  ` : `
                    <iframe class="erp-receipt-frame" title="Document Preview" sandbox="allow-same-origin" srcdoc="${esc(m.htmlDoc || '')}"></iframe>
                  `}
                  <button class="erp-enlarge-fab" type="button" data-toggle-enlarge-modal aria-label="${enlarged ? 'Shrink preview' : 'Enlarge preview'}">${ERP.icon(enlarged ? 'minimize' : 'maximize', 13)} ${enlarged ? 'Shrink' : 'Enlarge'}</button>
                </div>
              `}
            </div>
            <div class="erp-modal-foot">
              <button class="erp-btn erp-btn-primary erp-btn-sm" style="flex:1;" type="button" data-receipt-download ${ready ? '' : 'disabled'}>${ERP.icon('download', 15)} Download</button>
              <button class="erp-btn erp-btn-sm" style="flex:1;" type="button" data-receipt-share ${ready ? '' : 'disabled'}>${ERP.icon('share', 15)} Share</button>
              <button class="erp-btn erp-btn-sm" type="button" data-close-modal>Close</button>
            </div>
          </div>
        </div>
      `;
    }
    return '';
  }

  function closeModal() {
    if (State.modal && State.modal.blobUrl) {
      try { URL.revokeObjectURL(State.modal.blobUrl); } catch (_) {}
    }
    if (State.modal && State.modal.returnModal) {
      State.modal = State.modal.returnModal;
      return;
    }
    State.modal = null;
  }

  function arrayBufferToBase64(buf) {
    const bytes = new Uint8Array(buf);
    const chunk = 0x8000;
    let binary = '';
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(binary);
  }

  function base64ToUint8Array(b64) {
    const bin = atob(b64);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr;
  }

  function detectEmbeddedReceiptTarget(rawHtml, baseUrl) {
    const str = String(rawHtml || '');
    const b64Match = str.match(/data:application\/pdf;base64,([A-Za-z0-9+/=]{80,})/i);
    if (b64Match) return { base64Pdf: b64Match[1] };

    try {
      const doc = new DOMParser().parseFromString(str, 'text/html');
      const frames = Array.from(doc.querySelectorAll('iframe[src], embed[src], object[data]'));
      for (const el of frames) {
        const raw = (el.getAttribute('src') || el.getAttribute('data') || '').trim();
        if (!raw || raw === '#' || /^about:blank/i.test(raw) || /^javascript:/i.test(raw)) continue;
        try {
          const abs = new URL(raw, baseUrl || 'https://erp.skit.ac.in/').href;
          if (abs !== baseUrl) return { url: abs };
        } catch (_) {}
      }
      const pdfLink = doc.querySelector('#subview a[href*=".pdf"], .content-wrapper a[href*=".pdf"], .invoice a[href*=".pdf"]');
      if (pdfLink) {
        const raw = (pdfLink.getAttribute('href') || '').trim();
        if (raw && raw !== '#') {
          try {
            const abs = new URL(raw, baseUrl || 'https://erp.skit.ac.in/').href;
            if (abs !== baseUrl) return { url: abs };
          } catch (_) {}
        }
      }
    } catch (_) {}

    const jsRedir = str.match(/(?:window\.location(?:\.href)?\s*=\s*|location\.replace\(\s*|window\.open\(\s*)['"]([^'"]+(?:\.pdf|printout|receipt)[^'"]*)['"]/i);
    if (jsRedir && jsRedir[1]) {
      try {
        const abs = new URL(jsRedir[1], baseUrl || 'https://erp.skit.ac.in/').href;
        if (abs !== baseUrl) return { url: abs };
      } catch (_) {}
    }
    return null;
  }

  function buildPrintableReceiptHtml(rawHtml) {
    return extractReceiptHtml(rawHtml).htmlDoc;
  }

  function extractReceiptHtml(rawHtml) {
    const raw = String(rawHtml || '');
    const injectHead = `<base href="https://erp.skit.ac.in/"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{background:#fff!important;color:#111!important;margin:0!important;padding:10px!important;width:100%!important;height:auto!important;min-height:0!important;overflow:auto!important;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;}.wrapper,.content-wrapper,.right-side,.content,.main-footer,#subview{margin:0!important;padding:0!important;min-height:0!important;width:100%!important;height:auto!important;position:static!important;transform:none!important;display:block!important;}header,.main-header,aside,.main-sidebar,.control-sidebar,.sidebar,nav,.navbar,.breadcrumb,#loader,.preloader,.pace{display:none!important;}img{max-width:100%;height:auto;}table{max-width:100%!important;width:100%!important;border-collapse:collapse;font-size:12px;}@media print{body{padding:0!important;}}</style>`;

    let headStyles = '';
    let bodyHtml = '';
    let hasContent = false;
    try {
      const doc = new DOMParser().parseFromString(raw, 'text/html');
      doc.querySelectorAll('header, .main-header, aside, .main-sidebar, .control-sidebar, .sidebar, nav, .navbar, .breadcrumb, #loader, .preloader, .pace, .pace-activity, #skit-erp-plus-root, script').forEach((el) => el.remove());

      const styleNodes = Array.from(doc.querySelectorAll('head style, head link[rel="stylesheet"]'))
        .filter((el) => !String(el.getAttribute && el.getAttribute('href') || '').includes('skit-erp'));
      headStyles = styleNodes.map((el) => el.outerHTML || '').join('\n');

      const candidates = ['#printableArea', '#printablediv', '#printDiv', '.invoice', '.receipt', '#subview', '.content-wrapper', 'section.content', 'main', 'body'];
      let target = null;
      for (const sel of candidates) {
        const el = doc.querySelector(sel);
        if (!el) continue;
        const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
        if (txt.length >= 25 || el.querySelector('table, img, canvas, svg')) {
          target = el;
          break;
        }
      }
      if (target) {
        hasContent = true;
        if (target.style && target.style.display === 'none') target.style.display = 'block';
        if (target.style && target.style.visibility === 'hidden') target.style.visibility = 'visible';
        bodyHtml = target.innerHTML || '';
      }
    } catch (_) {}

    if (!hasContent) {
      const cleaned = raw
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
        .replace(/\son(load|click|error)\s*=\s*(['"]).*?\2/gi, '');
      const htmlDoc = /<head[^>]*>/i.test(cleaned)
        ? cleaned.replace(/<head[^>]*>/i, (m) => `${m}${injectHead}`)
        : `<!DOCTYPE html><html><head>${injectHead}</head><body>${cleaned}</body></html>`;
      return { hasContent: false, htmlDoc };
    }
    return {
      hasContent: true,
      htmlDoc: `<!DOCTYPE html><html><head>${headStyles}${injectHead}</head><body>${bodyHtml}</body></html>`
    };
  }

  async function openReceiptPreview({ url, receiptNo = '', title = '', meta = '' }, _depth = 0) {
    if (!url) return toast('Receipt link not available for this entry.');
    const returnModal = State.modal && State.modal.type === 'notice-detail' ? State.modal : null;
    if (!returnModal) closeModal();
    State.modal = {
      type: 'receipt',
      url,
      receiptNo,
      title,
      meta,
      loading: true,
      kind: '',
      htmlDoc: '',
      liveUrl: '',
      pdfBase64: '',
      pageImages: [],
      blobUrl: '',
      enlarged: false,
      pdfZoom: 1,
      error: '',
      returnModal
    };
    render();

    const applyPdfBytes = (buf) => {
      const b64 = arrayBufferToBase64(buf);
      let pageImages = [];
      if (root.SKITAndroid && typeof root.SKITAndroid.renderPdfPagesJson === 'function') {
        try {
          pageImages = JSON.parse(root.SKITAndroid.renderPdfPagesJson(b64) || '[]');
        } catch (_) {
          pageImages = [];
        }
      }
      const blobUrl = (!pageImages.length && !root.SKITAndroid && typeof URL.createObjectURL === 'function')
        ? URL.createObjectURL(new Blob([buf], { type: 'application/pdf' }))
        : '';
      State.modal = { ...State.modal, loading: false, kind: 'pdf', pdfBase64: b64, pageImages, blobUrl };
    };

    try {
      const { contentType: ct, buffer: buf } = await ERP.Parser.fetchRaw(url);
      const head = new Uint8Array(buf.slice(0, 5));
      const isPdfMagic = head.length >= 4 && head[0] === 0x25 && head[1] === 0x50 && head[2] === 0x44 && head[3] === 0x46;
      const isPdf = ct.includes('application/pdf') || isPdfMagic;

      if (!State.modal || State.modal.type !== 'receipt' || State.modal.url !== url) return;

      if (isPdf) {
        applyPdfBytes(buf);
      } else {
        const text = new TextDecoder('utf-8').decode(buf);
        const embedded = detectEmbeddedReceiptTarget(text, url);
        if (embedded && embedded.base64Pdf) {
          applyPdfBytes(base64ToUint8Array(embedded.base64Pdf));
          render();
          return;
        }
        if (embedded && embedded.url && _depth < 2) {
          return openReceiptPreview({ url: embedded.url, receiptNo, title, meta }, _depth + 1);
        }
        const extracted = extractReceiptHtml(text);
        if (extracted.hasContent) {
          State.modal = { ...State.modal, loading: false, kind: 'html', htmlDoc: extracted.htmlDoc };
        } else {
          State.modal = { ...State.modal, loading: false, kind: 'live-frame', liveUrl: url, htmlDoc: extracted.htmlDoc };
        }
      }
    } catch (err) {
      if (!State.modal || State.modal.type !== 'receipt') return;
      State.modal = { ...State.modal, loading: false, error: err && err.message ? err.message : 'Network error' };
    }
    render();
  }

  function receiptFileBase(m) {
    const raw = (m && (m.receiptNo || m.title)) || 'fee';
    return `SKIT-Receipt-${String(raw).replace(/[^a-zA-Z0-9_-]+/g, '_').replace(/^_+|_+$/g, '') || 'fee'}`;
  }

  function getReceiptPrintableHtml(m) {
    if (m && m.kind === 'live-frame') {
      try {
        const fr = document.querySelector('iframe[data-live-receipt-frame]');
        if (fr && fr.contentDocument && fr.contentDocument.documentElement) {
          return extractReceiptHtml(fr.contentDocument.documentElement.outerHTML).htmlDoc;
        }
      } catch (_) {}
    }
    return (m && m.htmlDoc) || '';
  }

  function downloadReceiptToDevice(m) {
    if (!m || m.loading || m.error) return;
    const base = receiptFileBase(m);
    if (m.kind === 'pdf' && m.pdfBase64) {
      if (root.SKITAndroid && typeof root.SKITAndroid.saveBase64ToDownloads === 'function') {
        root.SKITAndroid.saveBase64ToDownloads(m.pdfBase64, `${base}.pdf`, 'application/pdf');
        return;
      }
      const href = m.blobUrl || `data:application/pdf;base64,${m.pdfBase64}`;
      const a = document.createElement('a');
      a.href = href;
      a.download = `${base}.pdf`;
      a.click();
      toast(`Downloading ${base}.pdf`);
      return;
    }
    const htmlDoc = getReceiptPrintableHtml(m);
    if ((m.kind === 'html' || m.kind === 'live-frame') && htmlDoc) {
      if (root.SKITAndroid && typeof root.SKITAndroid.saveHtmlAsPdfToDownloads === 'function') {
        root.SKITAndroid.saveHtmlAsPdfToDownloads(htmlDoc, `${base}.pdf`);
        return;
      }
      const url = URL.createObjectURL(new Blob([htmlDoc], { type: 'text/html' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = `${base}.html`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      toast(`Saved ${base}.html`);
    }
  }

  async function shareReceiptPreview(m) {
    if (!m || m.loading || m.error) return;
    const base = receiptFileBase(m);
    const shareTitle = `SKIT Fee Receipt ${m.receiptNo || ''}`.trim();
    if (m.kind === 'pdf' && m.pdfBase64) {
      if (root.SKITAndroid && typeof root.SKITAndroid.shareBase64File === 'function') {
        root.SKITAndroid.shareBase64File(m.pdfBase64, `${base}.pdf`, 'application/pdf', shareTitle);
        return;
      }
      try {
        const bin = atob(m.pdfBase64);
        const arr = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        const file = new File([arr], `${base}.pdf`, { type: 'application/pdf' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ title: shareTitle, files: [file] });
          return;
        }
      } catch (_) {}
    } else if (m.kind === 'html' || m.kind === 'live-frame') {
      const htmlDoc = getReceiptPrintableHtml(m);
      if (htmlDoc && root.SKITAndroid && typeof root.SKITAndroid.shareHtmlAsPdf === 'function') {
        root.SKITAndroid.shareHtmlAsPdf(htmlDoc, `${base}.pdf`, shareTitle);
        return;
      }
    }
    if (navigator.share && m.url) {
      try {
        await navigator.share({ title: shareTitle, text: m.meta || shareTitle, url: m.url });
        return;
      } catch (_) {}
    }
    if (m.url && navigator.clipboard) {
      navigator.clipboard.writeText(m.url).then(() => toast('Receipt link copied to share')).catch(() => toast('Share unavailable on this browser'));
    }
  }

  function renderThemeProfileAvatar(labelHtml) {
    const pal = State.themePalette || 'classic';
    const sub = pal === 'anime' ? (['rpg', 'space', 'manga'].includes(State.animeStyle) ? State.animeStyle : 'rpg') : pal;
    if (State.minimalMode) {
      return `<span class="erp-av-label">${labelHtml}</span>`;
    }
    let stageSvg = '';
    if (sub === 'rpg') {
      stageSvg = `
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle class="erp-av-sys-ring" cx="18" cy="18" r="15" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="10 4 3 4" opacity="0.9"/>
          <polygon class="erp-av-sys-core" points="18,4 29,18 18,32 7,18" stroke="#a855f7" stroke-width="1.2" fill="rgba(56,189,248,0.18)" opacity="0.92"/>
        </svg>`;
    } else if (sub === 'space') {
      stageSvg = `
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle class="erp-av-radar" cx="18" cy="18" r="14.5" stroke="#22d3ee" stroke-width="1.1" stroke-dasharray="6 3 2 3" opacity="0.82"/>
          <polygon class="erp-av-ship" points="18,7 24,25 18,21 12,25" stroke="#7dd3fc" stroke-width="1.15" fill="rgba(34,211,238,0.22)" stroke-linejoin="round"/>
        </svg>`;
    } else if (sub === 'manga') {
      stageSvg = `
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle class="erp-av-manga-ring" cx="18" cy="18" r="14.5" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2.5"/>
          <polygon class="erp-av-manga-star" points="18,5 20.5,14 29.5,14 22,19.5 24.5,28.5 18,23 11.5,28.5 14,19.5 6.5,14 15.5,14" stroke="#dc2626" stroke-width="1.1" fill="rgba(220,38,38,0.16)" opacity="0.9"/>
        </svg>`;
    } else if (sub === 'apple') {
      stageSvg = `
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle class="erp-av-apple-ring" cx="18" cy="18" r="15" stroke="url(#erpAvAppleGrad)" stroke-width="2" stroke-dasharray="28 14 10 12" stroke-linecap="round"/>
          <rect class="erp-av-apple-sheen" x="-8" y="4" width="10" height="32" rx="5" fill="#ffffff" opacity="0.45" transform="rotate(25 18 18)"/>
          <defs>
            <linearGradient id="erpAvAppleGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#38bdf8"/>
              <stop offset="50%" stop-color="#ffffff"/>
              <stop offset="100%" stop-color="#a855f7"/>
            </linearGradient>
          </defs>
        </svg>`;
    } else {
      stageSvg = `
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle class="erp-av-classic-ring" cx="18" cy="18" r="15" stroke="#93c5fd" stroke-width="1.8" stroke-dasharray="20 12 8 12" stroke-linecap="round"/>
          <circle class="erp-av-classic-pulse" cx="18" cy="18" r="12" stroke="#ffffff" stroke-width="1" opacity="0.45"/>
        </svg>`;
    }
    return `<span class="erp-av-stage" data-av-theme="${esc(sub)}" aria-hidden="true">${stageSvg}</span><span class="erp-av-label">${labelHtml}</span>`;
  }

  function renderLoginGate() {
    return `
      <header class="erp-topbar">
        <div class="erp-topbar-left">
          <div class="erp-top-avatar" data-av-theme="${esc((State.themePalette === 'anime') ? (State.animeStyle || 'swords') : (State.themePalette || 'classic'))}" aria-hidden="true">${renderThemeProfileAvatar(ERP.icon('lock', 15))}</div>
          <span class="erp-top-title">SKIT ERP++</span>
        </div>
        <div class="erp-topbar-actions">
          <button class="erp-icon-btn" data-toggle-theme aria-label="Toggle theme" title="Theme: ${esc(State.themeMode)}">
            ${ERP.icon(State.themeMode === 'auto' ? 'monitor' : (getResolvedTheme() === 'dark' ? 'moon' : 'sun'), 17)}
          </button>
        </div>
      </header>

      <main class="erp-main">
        <section class="erp-navy-hero" style="padding-top:18px;padding-bottom:46px;">
          <div style="width:62px;height:62px;margin:0 auto 12px;border-radius:18px;background:var(--electric);display:grid;place-items:center;color:#fff;box-shadow:0 10px 28px rgba(0,102,255,0.4);">
            ${ERP.icon('lock', 28)}
          </div>
          <h1 class="erp-navy-metric" style="font-size:24px;">Sign In Required</h1>
          <div class="erp-navy-sub" style="margin-bottom:0;">Log in with your SKIT College ERP account to load your live portal.</div>
        </section>

        <div class="erp-sheet">
          <div class="erp-card">
            <div class="erp-card-header">
              <h3 class="erp-card-title">${ERP.icon('sparkles', 17)} Android App Setup</h3>
            </div>
            <p class="erp-subtitle" style="margin:0 0 12px;line-height:1.5;">
              No student data is displayed until you sign in inside the SKIT ERP++ Android app (<code>android-wrapper</code>).
            </p>
            <div class="erp-list" style="margin-bottom:12px;">
              <div class="erp-list-item">
                <div class="erp-item-main">
                  <div class="erp-item-title">1. Build &amp; Install the Android APK</div>
                  <div class="erp-item-meta">Open <code>android-wrapper/</code> in Android Studio or build via the included GitHub Actions workflow.</div>
                </div>
              </div>
              <div class="erp-list-item">
                <div class="erp-item-main">
                  <div class="erp-item-title">2. Sign in on erp.skit.ac.in</div>
                  <div class="erp-item-meta">Pass Cloudflare verification and log in with your college Registration Number &amp; Password.</div>
                </div>
              </div>
              <div class="erp-list-item">
                <div class="erp-item-main">
                  <div class="erp-item-title">3. Automatic Live iOS UI &amp; Lock-Screen Alerts</div>
                  <div class="erp-item-meta">The app injects the redesigned UI, 4-min class venue alerts, charts, and OLED dark mode automatically.</div>
                </div>
              </div>
            </div>
            <a class="erp-btn erp-btn-primary erp-btn-block" href="https://erp.skit.ac.in/signin/index">
              ${ERP.icon('external', 16)} Open SKIT Login (erp.skit.ac.in)
            </a>
          </div>
        </div>
      </main>
    `;
  }

  function render() {
    applyTheme();
    const mount = document.getElementById('skit-erp-plus-root');
    if (!mount) return;

    // Never expose any portal info or default data unless signed in on erp.skit.ac.in
    if (!State.isLive) {
      mount.innerHTML = renderLoginGate();
      return;
    }

    // Preserve active input focus + cursor across re-renders
    const active = document.activeElement;
    const focusAttr = active && active.getAttribute ? active.getAttribute('data-bind-input') : null;
    const focusId = active ? active.id : '';
    const selStart = active && typeof active.selectionStart === 'number' ? active.selectionStart : null;

    const prevMain = mount.querySelector('.erp-main');
    const prevScroll = prevMain ? prevMain.scrollTop : 0;

    const meta = routeMeta(State.route);
    const viewFn = ERP.Views[State.route] || ERP.Views.dashboard;
    const isLoading = !!State.loading[State.route];
    const bottomRoutes = State.minimalMode
      ? ERP.ROUTES.filter((r) => r.id === 'dashboard')
      : (State.googleWorkspaceEnabled
          ? ERP.ROUTES.filter((r) => r.bottomNav)
          : ['dashboard', 'routine', 'notice', 'attendance'].map((id) => routeMeta(id)));
    const dashProf = (State.data.dashboard && State.data.dashboard.profileSummary) || State.data.profile || { name: State.shell.userName || '' };
    const topName = dashProf.name || State.shell.userName || 'SK';

    const nowTs = Date.now();
    const curTabKey = `${State.ui.attTab}|${State.ui.routineDay}|${State.ui.profTab}|${State.ui.feeTab}|${State.ui.noticeCat}|${State.ui.msgTab}`;
    const routeChanged = lastAnimRoute !== State.route;
    const tabChanged = !routeChanged && lastAnimTab !== null && lastAnimTab !== curTabKey;
    const animDisabled = !!State.minimalMode || !!State.lighterMode;
    if ((routeChanged || tabChanged) && !animDisabled) {
      routeAnimUntil = nowTs + 280;
      setTimeout(() => {
        const m = document.getElementById('skit-erp-plus-root');
        if (m && Date.now() >= routeAnimUntil) m.classList.remove('is-route-anim');
      }, 290);
    }
    const curModalType = State.modal ? State.modal.type : null;
    const modalChanged = !!curModalType && curModalType !== lastAnimModal;
    if (modalChanged && !animDisabled) {
      modalAnimUntil = nowTs + 250;
      setTimeout(() => {
        const m = document.getElementById('skit-erp-plus-root');
        if (m && Date.now() >= modalAnimUntil) m.classList.remove('is-modal-anim');
      }, 260);
    }
    if (!curModalType) modalAnimUntil = 0;
    lastAnimRoute = State.route;
    lastAnimTab = curTabKey;
    lastAnimModal = curModalType;
    mount.classList.toggle('is-route-anim', !animDisabled && nowTs < routeAnimUntil);
    mount.classList.toggle('is-modal-anim', !animDisabled && nowTs < modalAnimUntil);
    const showKatanaSlash = (routeChanged || tabChanged) && State.themePalette === 'anime' && !animDisabled;

    const activeNotifList = getActiveNotifications();
    const calloutsLen = getActiveCallouts().length;
    const attDropReport = computeAttendanceDropReport();
    const attDropBadge = attDropReport.isAlert ? 1 : 0;
    const updateBadge = (State.updateState && State.updateState.available) ? 1 : 0;
    const notifBadgeCount = (activeNotifList.length > 0 ? (activeNotifList.length + calloutsLen) : (State.shell.notifCount || 0)) + updateBadge + attDropBadge;
    const isGoogleRoute = State.route === 'gmail' || State.route === 'classroom';
    mount.classList.toggle('is-workspace', isGoogleRoute);

    mount.innerHTML = `
      <header class="erp-topbar">
        <div class="erp-topbar-left">
          <button class="erp-top-avatar" data-av-theme="${esc((State.themePalette === 'anime') ? (['rpg', 'space', 'manga'].includes(State.animeStyle) ? State.animeStyle : 'rpg') : (State.themePalette || 'classic'))}" data-route="profile" aria-label="Profile" title="Profile">
            ${renderThemeProfileAvatar(esc(ERP.UI.initials(topName)))}
          </button>
          <span class="erp-top-title">${esc(meta.title)}</span>
        </div>

        <div class="erp-topbar-actions">
          <button class="erp-mode-pill ${State.isOnline ? 'is-live' : 'is-offline'}" data-check-network title="Network status">
            <span class="erp-dot"></span>
            <span>${!State.isOnline ? 'Offline' : (isLoading ? 'Syncing' : 'Online')}</span>
          </button>
          <button class="erp-icon-btn erp-notif-btn ${(State.modal && State.modal.type === 'notifications') || State.route === 'notice' ? 'active' : ''}" data-open-modal="notifications" aria-label="Notifications" title="Notifications &amp; Notices">
            ${ERP.icon('bell', 17)}
            ${notifBadgeCount > 0 ? `<span class="erp-notif-badge">${notifBadgeCount > 9 ? '9+' : notifBadgeCount}</span>` : ''}
          </button>
          <button class="erp-icon-btn" data-toggle-theme aria-label="Toggle theme" title="Theme: ${esc(State.themeMode)}">
            ${ERP.icon(State.themeMode === 'auto' ? 'monitor' : (getResolvedTheme() === 'dark' ? 'moon' : 'sun'), 17)}
          </button>
        </div>
      </header>

      ${isLoading ? `<div class="erp-sync-bar" aria-label="Syncing"></div>` : ''}
      <main class="erp-main">
        ${viewFn({
          data: State.data,
          shell: State.shell,
          ui: State.ui,
          isLive: State.isLive,
          alertsEnabled: State.alertsEnabled,
          alertLeadMins: State.alertLeadMins,
          heroTiles: State.heroTiles,
          lighterMode: State.lighterMode,
          minimalMode: State.minimalMode,
          googleWorkspaceEnabled: State.googleWorkspaceEnabled,
          themeMode: State.themeMode,
          themePalette: State.themePalette,
          animeStyle: State.animeStyle,
          wallpaperId: State.wallpaperId,
          customWallpaper: State.customWallpaper,
          systemDark: isSystemDark(),
          deletedNotices: State.deletedNotices,
          loading: State.loading,
          usingOfflineCache: State.usingOfflineCache,
          attDropReport,
          hapticsEnabled: State.hapticsEnabled,
          attAlertsEnabled: State.attAlertsEnabled,
          attAlertThreshold: State.attAlertThreshold,
          appLockEnabled: State.appLockEnabled,
          savedWifi: State.savedWifi,
          rpgSave: State.rpgSave,
          spaceHi: State.spaceHi,
          updateRepo: State.updateRepo,
          updateState: State.updateState
        })}
      </main>

      <nav class="erp-bottomnav ${State.themePalette === 'anime' && !State.minimalMode ? `is-dock-${esc(State.animeStyle)}` : ''}" aria-label="Primary Mobile Navigation">
        ${(() => {
          const isRpgDock = State.themePalette === 'anime' && State.animeStyle === 'rpg' && !State.minimalMode;
          const isSpaceDock = State.themePalette === 'anime' && State.animeStyle === 'space' && !State.minimalMode;
          const isMangaDock = State.themePalette === 'anime' && State.animeStyle === 'manga' && !State.minimalMode;
          const appsBtn = `
            <button class="erp-bottom-btn erp-dock-apps ${State.modal && State.modal.type === 'search' ? 'active' : ''}" data-open-modal="search">
              <span class="erp-bottom-icon">${ERP.icon(isRpgDock ? 'sparkles' : (isMangaDock ? 'book' : 'grid'), 20)}</span>
              <span>${isRpgDock ? 'Skills' : (isMangaDock ? 'Chapters' : (isSpaceDock ? 'Sectors' : 'Apps'))}</span>
            </button>
          `;
          const routeBtns = bottomRoutes.map((r) => {
            const lbl = r.title === 'Fee Statement' ? 'Fees' : (isSpaceDock ? r.id.slice(0, 5).toUpperCase() : r.title);
            return `
              <button class="erp-bottom-btn ${State.route === r.id ? 'active' : ''}" data-route="${esc(r.id)}">
                <span class="erp-bottom-icon">${ERP.icon(r.icon, 20)}</span>
                <span>${esc(lbl)}</span>
              </button>
            `;
          });
          if (isRpgDock && routeBtns.length >= 2) {
            const mid = Math.floor(routeBtns.length / 2);
            return [...routeBtns.slice(0, mid), appsBtn, ...routeBtns.slice(mid)].join('');
          }
          return [...routeBtns, appsBtn].join('');
        })()}
      </nav>

      ${renderModal()}
    `;

    if (showKatanaSlash && document.body) {
      spawnAnimeTransitionFx(State.animeStyle || 'rpg');
    }
    syncSpaceGame();

    if (!routeChanged && prevScroll > 0) {
      const nextMain = mount.querySelector('.erp-main');
      if (nextMain) nextMain.scrollTop = prevScroll;
    }
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(syncNativeGoogleView);
      setTimeout(syncNativeGoogleView, 120);
    } else {
      syncNativeGoogleView();
    }

    // Restore focus if typing inside a bound input
    if (focusAttr || focusId) {
      const target = focusAttr
        ? mount.querySelector(`[data-bind-input="${focusAttr}"]`)
        : document.getElementById(focusId);
      if (target) {
        target.focus();
        if (selStart !== null && target.setSelectionRange) {
          try { target.setSelectionRange(selStart, selStart); } catch (_) {}
        }
      }
    }

    const activeTabs = mount.querySelectorAll('.erp-tabs .erp-tab.active');
    if (activeTabs.length) {
      requestAnimationFrame(() => {
        activeTabs.forEach((tabEl) => {
          const tabs = tabEl.parentElement;
          if (!tabs) return;
          tabs.scrollLeft = Math.max(0, tabEl.offsetLeft - (tabs.clientWidth - tabEl.offsetWidth) / 2);
        });
      });
    }
  }

  function bindGlobalEvents() {
    const mount = document.getElementById('skit-erp-plus-root');
    if (!mount || mount.dataset.bound === '1') return;
    mount.dataset.bound = '1';

    mount.addEventListener('error', (e) => {
      const img = e.target;
      if (img && img.tagName === 'IMG' && img.hasAttribute('data-fallback-init')) {
        const wrap = img.parentNode;
        const div = document.createElement('div');
        div.className = `erp-avatar ${img.getAttribute('data-fallback-cls') || ''}`;
        div.textContent = img.getAttribute('data-fallback-init') || 'S';
        img.replaceWith(div);
        const fab = wrap && wrap.querySelector ? wrap.querySelector('.erp-enlarge-fab') : null;
        if (fab && fab.remove) fab.remove();
      }
    }, true);

    mount.addEventListener('load', (e) => {
      const fr = e.target;
      if (fr && fr.tagName === 'IFRAME' && fr.hasAttribute('data-live-receipt-frame')) {
        try {
          const idoc = fr.contentDocument;
          if (!idoc || !idoc.head) return;
          const st = idoc.createElement('style');
          st.textContent = 'header,.main-header,aside,.main-sidebar,.control-sidebar,.sidebar,nav,.navbar,.breadcrumb,#skit-erp-plus-root{display:none!important;}body,.wrapper,.content-wrapper,.right-side,.content{margin:0!important;padding:8px!important;min-height:0!important;width:100%!important;background:#fff!important;color:#111!important;}';
          idoc.head.appendChild(st);
        } catch (_) {}
      }
    }, true);

    mount.addEventListener('click', async (e) => {
      if (e.target && e.target.hasAttribute && e.target.hasAttribute('data-close-backdrop')) {
        closeModal();
        return render();
      }
      const t = e.target.closest('[data-route],[data-google-nav],[data-check-update],[data-install-update],[data-download-latest],[data-share-app],[data-toggle-theme],[data-set-theme-mode],[data-set-palette],[data-set-anime-style],[data-set-wallpaper],[data-toggle-lighter],[data-toggle-minimal],[data-toggle-google-workspace],[data-toggle-haptics],[data-toggle-app-lock],[data-toggle-att-alerts],[data-set-att-threshold],[data-delete-notice],[data-restore-notices],[data-open-modal],[data-close-modal],[data-set-state],[data-toggle-state],[data-copy],[data-open-notice],[data-open-msg],[data-open-person],[data-open-media],[data-media-zoom],[data-toggle-enlarge-modal],[data-open-receipt],[data-receipt-download],[data-receipt-share],[data-load-folder],[data-classic-toggle],[data-toggle-alerts],[data-toggle-alert-min],[data-select-tile-slot],[data-assign-tile],[data-reset-tiles],[data-refresh-route],[data-calc-attendance],[data-clear-att-calc],[data-clear-att-sub],[data-toggle-calc],[data-check-network],[data-suggest-wifi-pw],[data-unlock-wifi-vault],[data-lock-wifi-vault],[data-share-wifi-creds],[data-copy-wifi-creds],[data-rpg-act],[data-space-toggle],[data-space-move],[data-space-fire]');
      if (!t) return;
      triggerHaptic('tap');

      if (t.hasAttribute('data-open-media')) {
        const src = t.getAttribute('data-open-media') || '';
        const title = t.getAttribute('data-media-title') || 'Image Preview';
        if (src) {
          State.modal = { type: 'media-preview', src, title, zoom: 1, returnModal: State.modal || null };
          return render();
        }
        return;
      }

      if (t.hasAttribute('data-media-zoom')) {
        if (State.modal && State.modal.type === 'media-preview') {
          State.modal = { ...State.modal, zoom: parseFloat(t.getAttribute('data-media-zoom')) || 1 };
          return render();
        }
        return;
      }

      if (t.hasAttribute('data-toggle-enlarge-modal')) {
        if (State.modal && State.modal.type === 'receipt') {
          State.modal = { ...State.modal, enlarged: !State.modal.enlarged };
          return render();
        }
        return;
      }

      if (t.hasAttribute('data-open-person')) {
        const [dirType, rawIdx] = String(t.getAttribute('data-open-person') || '').split(':');
        const idx = parseInt(rawIdx, 10);
        const ctx = { data: State.data, shell: State.shell, ui: State.ui };
        const entries = (ERP.Views && typeof ERP.Views.getDirectoryEntries === 'function')
          ? ERP.Views.getDirectoryEntries(ctx, dirType === 'staff')
          : [];
        const person = Number.isInteger(idx) ? entries[idx] : null;
        if (person) {
          State.modal = { type: 'person-detail', dirType, person };
          return render();
        }
        return;
      }

      if (t.hasAttribute('data-open-receipt')) {
        return openReceiptPreview({
          url: t.getAttribute('data-open-receipt'),
          receiptNo: t.getAttribute('data-receipt-no') || '',
          title: t.getAttribute('data-receipt-title') || '',
          meta: t.getAttribute('data-receipt-meta') || ''
        });
      }

      if (t.hasAttribute('data-receipt-download')) {
        return downloadReceiptToDevice(State.modal);
      }

      if (t.hasAttribute('data-receipt-share')) {
        return shareReceiptPreview(State.modal);
      }

      if (t.hasAttribute('data-toggle-calc')) {
        State.ui.attCalcOpen = !State.ui.attCalcOpen;
        if (State.ui.attCalcOpen) {
          const subs = getErpAttendanceSubjects();
          State.ui.attCalcResult = recomputeAttendanceCalc();
          if (!subs.length && State.isLive) {
            loadRouteData(State.ui.attTab === 'individual' ? 'attendance-all' : 'attendance', true);
            if (!State.data.attendanceAll) loadRouteData('attendance-all', true);
          }
        }
        return render();
      }

      if (t.hasAttribute('data-check-network')) {
        await checkConnectivity(true);
        return render();
      }

      if (t.hasAttribute('data-calc-attendance')) {
        const subs = getErpAttendanceSubjects();
        State.ui.attCalcResult = recomputeAttendanceCalc();
        if (!subs.length) {
          if (State.isLive) {
            loadRouteData(State.ui.attTab === 'individual' ? 'attendance-all' : 'attendance', true);
          } else {
            toast('No ERP attendance records loaded yet.');
          }
        }
        return render();
      }
      if (t.hasAttribute('data-clear-att-calc')) {
        State.ui.attSummarySim = {};
        State.ui.attSubjectSims = {};
        State.ui.attCalcResult = recomputeAttendanceCalc();
        toast('Cleared all calculator inputs');
        return render();
      }
      if (t.hasAttribute('data-clear-att-sub')) {
        const subId = t.getAttribute('data-clear-att-sub');
        if (subId && State.ui.attSubjectSims) {
          delete State.ui.attSubjectSims[subId];
        }
        State.ui.attCalcResult = recomputeAttendanceCalc();
        toast('Cleared subject inputs');
        return render();
      }

      if (t.hasAttribute('data-refresh-route')) {
        const rid = t.getAttribute('data-refresh-route');
        loadRouteData(rid, true);
        return;
      }

      if (t.hasAttribute('data-select-tile-slot')) {
        State.ui.editTileSlot = parseInt(t.getAttribute('data-select-tile-slot'), 10) || 0;
        return render();
      }
      if (t.hasAttribute('data-assign-tile')) {
        const idx = Number.isInteger(State.ui.editTileSlot) ? State.ui.editTileSlot : 0;
        const id = t.getAttribute('data-assign-tile');
        State.heroTiles[idx] = id;
        localStorage.setItem('skit_erp_hero_tiles', JSON.stringify(State.heroTiles));
        const meta = resolveShortcutMeta(id);
        toast(`Slot ${idx + 1} set to ${meta.title}`);
        return render();
      }
      if (t.hasAttribute('data-reset-tiles')) {
        State.heroTiles = (ERP.DEFAULT_HERO_TILES || ['routine', 'marks', 'event-qr', '__all_apps__']).slice();
        localStorage.setItem('skit_erp_hero_tiles', JSON.stringify(State.heroTiles));
        toast('Dashboard icons reset to default.');
        return render();
      }

      if (t.hasAttribute('data-toggle-alerts')) {
        if (!State.alertsEnabled) {
          const perm = await ERP.Schedule.requestAlertPermission();
          State.alertsEnabled = true;
          localStorage.setItem('skit_erp_alerts', '1');
          ERP.Schedule.syncAndroidNativeAlarms(State.data.routine, State.alertsEnabled, State.alertLeadMins);
          toast(perm === 'granted' ? 'Pre-class venue alerts enabled!' : 'In-app alerts ON (allow browser notifications for lock screen)');
        } else {
          State.alertsEnabled = false;
          localStorage.setItem('skit_erp_alerts', '0');
          toast('Class venue alerts paused.');
        }
        return render();
      }
      if (t.hasAttribute('data-toggle-alert-min')) {
        const min = parseInt(t.getAttribute('data-toggle-alert-min'), 10);
        if ([10, 5, 4, 2, 1].includes(min)) {
          const cur = Array.isArray(State.alertLeadMins) ? State.alertLeadMins.slice() : [4];
          const next = cur.includes(min) ? cur.filter((x) => x !== min) : [...cur, min];
          State.alertLeadMins = [10, 5, 4, 2, 1].filter((m) => next.includes(m));
          localStorage.setItem('skit_erp_alert_mins', JSON.stringify(State.alertLeadMins));
          ERP.Schedule.syncAndroidNativeAlarms(State.data.routine, State.alertsEnabled, State.alertLeadMins);
          toast(State.alertLeadMins.length ? `Alert times: ${State.alertLeadMins.map((m) => `${m}m`).join(', ')} before` : 'No alert times selected');
        }
        return render();
      }

      if (t.hasAttribute('data-toggle-drawer')) {
        State.drawerOpen = !State.drawerOpen;
        return render();
      }
      if (t.hasAttribute('data-close-drawer')) {
        State.drawerOpen = false;
        return render();
      }
      if (t.hasAttribute('data-toggle-theme')) {
        const order = ['light', 'dark', 'auto'];
        const next = order[(order.indexOf(State.themeMode) + 1) % order.length];
        State.themeMode = next;
        toast(next === 'auto' ? `Theme: Auto (System · ${isSystemDark() ? 'Dark' : 'Light'})` : `Theme: ${next === 'dark' ? 'Dark' : 'Light'}`);
        return render();
      }
      if (t.hasAttribute('data-set-theme-mode')) {
        const mode = t.getAttribute('data-set-theme-mode');
        if (mode === 'auto' || mode === 'light' || mode === 'dark') {
          State.themeMode = mode;
          toast(mode === 'auto' ? `Theme: Auto (System · ${isSystemDark() ? 'Dark' : 'Light'})` : `Theme: ${mode === 'dark' ? 'Dark' : 'Light'}`);
          return render();
        }
      }
      if (t.hasAttribute('data-set-palette')) {
        State.themePalette = t.getAttribute('data-set-palette') || 'classic';
        const th = (ERP.THEMES || []).find((x) => x.id === State.themePalette);
        if (th) toast(`Theme: ${th.name}`);
        return render();
      }
      if (t.hasAttribute('data-rpg-act')) {
        handleRpgAction(t.getAttribute('data-rpg-act'));
        return;
      }
      if (t.hasAttribute('data-space-toggle')) {
        State.ui.spaceActive = !State.ui.spaceActive;
        triggerHaptic('tick');
        return render();
      }
      if (t.hasAttribute('data-space-move')) {
        const dir = parseInt(t.getAttribute('data-space-move') || '0', 10);
        spaceSteer(dir);
        return;
      }
      if (t.hasAttribute('data-space-fire')) {
        spacePulseFire();
        return;
      }
      if (t.hasAttribute('data-set-anime-style')) {
        const styleId = t.getAttribute('data-set-anime-style') || 'rpg';
        State.animeStyle = styleId;
        State.wallpaperId = styleId;
        const st = (ERP.ANIME_STYLES || []).find((s) => s.id === styleId);
        toast(st ? `Anime: ${st.name} · ${st.fxName}` : 'Anime style updated');
        render();
        if (!State.minimalMode && !State.lighterMode && State.themePalette === 'anime') spawnAnimeTransitionFx(styleId);
        return;
      }
      if (t.hasAttribute('data-set-wallpaper')) {
        State.wallpaperId = t.getAttribute('data-set-wallpaper') || State.animeStyle || 'rpg';
        const wp = (ERP.ANIME_STYLES || []).find((w) => w.id === State.wallpaperId);
        toast(`Wallpaper: ${wp ? wp.name : 'Own'}`);
        return render();
      }
      if (t.hasAttribute('data-toggle-lighter')) {
        State.lighterMode = !State.lighterMode;
        toast(State.lighterMode ? 'Lighter mode enabled' : 'Lighter mode disabled');
        return render();
      }
      if (t.hasAttribute('data-toggle-minimal')) {
        State.minimalMode = !State.minimalMode;
        if (State.minimalMode && State.modal && State.modal.type === 'edit-shortcuts') closeModal();
        toast(State.minimalMode ? 'Minimal mode enabled' : 'Minimal mode disabled');
        return render();
      }
      if (t.hasAttribute('data-toggle-google-workspace')) {
        State.googleWorkspaceEnabled = !State.googleWorkspaceEnabled;
        localStorage.setItem('skit_erp_google_enabled', State.googleWorkspaceEnabled ? '1' : '0');
        if (!State.googleWorkspaceEnabled && (State.route === 'gmail' || State.route === 'classroom')) {
          State.route = 'dashboard';
          if (root.SKITAndroid && typeof root.SKITAndroid.hideGoogleView === 'function') {
            try { root.SKITAndroid.hideGoogleView(); } catch (_) {}
          }
        }
        toast(State.googleWorkspaceEnabled ? 'Gmail & Classroom added to dock' : 'Gmail & Classroom hidden (Notices shown)');
        return render();
      }
      if (t.hasAttribute('data-toggle-haptics')) {
        State.hapticsEnabled = !State.hapticsEnabled;
        localStorage.setItem('skit_erp_haptics', State.hapticsEnabled ? '1' : '0');
        if (State.hapticsEnabled) triggerHaptic('heavy');
        toast(State.hapticsEnabled ? 'Haptic feedback enabled' : 'Haptic feedback disabled');
        return render();
      }
      if (t.hasAttribute('data-toggle-att-alerts')) {
        State.attAlertsEnabled = !State.attAlertsEnabled;
        localStorage.setItem('skit_erp_att_alerts', State.attAlertsEnabled ? '1' : '0');
        if (State.attAlertsEnabled) checkAndNotifyAttendanceDrop();
        toast(State.attAlertsEnabled ? `Attendance drop alerts ON (below ${State.attAlertThreshold}%)` : 'Attendance drop alerts paused');
        syncAndroidWidgets();
        return render();
      }
      if (t.hasAttribute('data-set-att-threshold')) {
        const th = parseInt(t.getAttribute('data-set-att-threshold'), 10);
        if (th >= 50 && th <= 99) {
          State.attAlertThreshold = th;
          localStorage.setItem('skit_erp_att_threshold', String(th));
          localStorage.removeItem('skit_erp_att_notif_sig');
          checkAndNotifyAttendanceDrop();
          syncAndroidWidgets();
          toast(`Attendance warning threshold set to ${th}%`);
        }
        return render();
      }
      if (t.hasAttribute('data-toggle-app-lock')) {
        const nextLock = !State.appLockEnabled;
        if (nextLock && typeof root !== 'undefined' && root.SKITAndroid && typeof root.SKITAndroid.isDeviceLockSecure === 'function') {
          try {
            if (!root.SKITAndroid.isDeviceLockSecure()) {
              toast('Set a fingerprint, face unlock, or screen lock in Android Settings first');
              return render();
            }
          } catch (_) {}
        }
        State.appLockEnabled = nextLock;
        localStorage.setItem('skit_erp_app_lock', nextLock ? '1' : '0');
        if (typeof root !== 'undefined' && root.SKITAndroid && typeof root.SKITAndroid.setAppLockEnabled === 'function') {
          try { root.SKITAndroid.setAppLockEnabled(nextLock); } catch (_) {}
        }
        toast(nextLock ? 'App Lock enabled · Required next time you open SKIT ERP++' : 'App Lock turned off');
        return render();
      }
      if (t.hasAttribute('data-delete-notice')) {
        e.stopPropagation();
        const key = t.getAttribute('data-delete-notice');
        if (key && !State.deletedNotices.includes(key)) {
          State.deletedNotices = [...State.deletedNotices, key];
          localStorage.setItem('skit_erp_deleted_notices', JSON.stringify(State.deletedNotices));
        }
        if (State.modal && State.modal.type === 'notice-detail') closeModal();
        toast('Notice deleted');
        return render();
      }
      if (t.hasAttribute('data-restore-notices')) {
        State.deletedNotices = [];
        localStorage.setItem('skit_erp_deleted_notices', '[]');
        toast('Deleted notices restored');
        return render();
      }
      if (t.hasAttribute('data-close-modal')) {
        closeModal();
        return render();
      }
      if (t.hasAttribute('data-check-update')) {
        await checkForAppUpdate(true);
        return;
      }
      if (t.hasAttribute('data-install-update')) {
        startAppUpdateInstall();
        return;
      }
      if (t.hasAttribute('data-download-latest')) {
        const info = getShareAppDetails();
        if (root.SKITAndroid && typeof root.SKITAndroid.downloadAndInstallUpdate === 'function') {
          toast(`Downloading v${info.latestVer}...`);
          try { root.SKITAndroid.downloadAndInstallUpdate(info.apkUrl, info.latestVer); return; } catch (_) {}
        }
        window.open(info.apkUrl, '_blank', 'noopener');
        return;
      }
      if (t.hasAttribute('data-share-app')) {
        const info = getShareAppDetails();
        const shareMsg = `Download SKIT ERP++ (v${info.latestVer}) — Fast SKIT ERP app with live 5s attendance & calculator:\n${info.apkUrl}`;
        if (root.SKITAndroid && typeof root.SKITAndroid.shareText === 'function') {
          try {
            root.SKITAndroid.shareText(`SKIT ERP++ v${info.latestVer}`, shareMsg);
            return;
          } catch (_) {}
        }
        if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
          navigator.share({ title: `SKIT ERP++ v${info.latestVer}`, text: shareMsg, url: info.apkUrl }).catch(() => {});
          return;
        }
        navigator.clipboard?.writeText(shareMsg).then(() => toast('App link copied to share!')).catch(() => toast(info.apkUrl));
        return;
      }

      if (t.hasAttribute('data-google-nav')) {
        const act = t.getAttribute('data-google-nav');
        const m = routeMeta(State.route);
        if (root.SKITAndroid && typeof root.SKITAndroid.googleNavAction === 'function') {
          try {
            const res = root.SKITAndroid.googleNavAction(act, m.erpPath || '');
            if (act === 'back' && res === 'at_root') {
              navigate('dashboard');
            }
          } catch (_) {}
        } else if (act === 'back') {
          navigate('dashboard');
        }
        return;
      }

      if (t.hasAttribute('data-open-modal')) {
        const type = t.getAttribute('data-open-modal');
        if (type === 'edit-shortcuts' && State.minimalMode) return;
        if (type === 'search') State.ui.cmdQ = '';
        State.modal = { type };
        if (type === 'notifications' && State.isLive && !State.data.notices) {
          loadRouteData('notice');
        }
        if (type === 'share-app' && !(State.updateState && State.updateState.remote)) {
          checkForAppUpdate(false);
        }
        render();
        return;
      }
      if (t.hasAttribute('data-set-state')) {
        const [k, ...rest] = t.getAttribute('data-set-state').split(':');
        State.ui[k] = rest.join(':');
        if ((k === 'attCalcMode' || k === 'attTab') && State.ui.attCalcOpen) {
          State.ui.attCalcResult = recomputeAttendanceCalc();
        }
        if (!t.hasAttribute('data-route')) return render();
      }
      if (t.hasAttribute('data-toggle-state')) {
        const k = t.getAttribute('data-toggle-state');
        State.ui[k] = !State.ui[k];
        return render();
      }
      if (t.hasAttribute('data-copy')) {
        const val = t.getAttribute('data-copy');
        navigator.clipboard?.writeText(val).then(() => toast(`Copied: ${val}`)).catch(() => toast(val));
        return;
      }
      if (t.hasAttribute('data-suggest-wifi-pw')) {
        const pick = (pool) => {
          if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
            const buf = new Uint32Array(1);
            crypto.getRandomValues(buf);
            return pool[buf[0] % pool.length];
          }
          return pool[Math.floor(Math.random() * pool.length)];
        };
        const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
        const lower = 'abcdefghijkmnpqrstuvwxyz';
        const digits = '23456789';
        const symbols = '@$!%*?&';
        const all = upper + lower + digits + symbols;
        const chars = [
          pick(upper), pick(upper),
          pick(lower), pick(lower),
          pick(digits), pick(digits),
          pick(symbols), pick(symbols)
        ];
        while (chars.length < 12) chars.push(pick(all));
        for (let i = chars.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [chars[i], chars[j]] = [chars[j], chars[i]];
        }
        State.ui.wifiDraft = chars.join('');
        State.ui.wifiShowDraft = true;
        triggerHaptic('tick');
        toast('Strong Wi-Fi password suggested');
        return render();
      }
      if (t.hasAttribute('data-unlock-wifi-vault')) {
        if (!State.savedWifi || !State.savedWifi.password) return;
        if (!root.SKITAndroid || typeof root.SKITAndroid.requestSensitiveUnlock !== 'function') {
          toast('Device security lock is required to view saved Wi-Fi password');
          return;
        }
        try {
          if (typeof root.SKITAndroid.isDeviceLockSecure === 'function' && !root.SKITAndroid.isDeviceLockSecure()) {
            toast('Set a fingerprint, face unlock, or screen lock in Android Settings first');
            return;
          }
        } catch (_) {}
        root.__SKIT_SENSITIVE_AUTH_CB__ = (ok) => {
          try { delete root.__SKIT_SENSITIVE_AUTH_CB__; } catch (_) { root.__SKIT_SENSITIVE_AUTH_CB__ = null; }
          if (ok) {
            State.ui.wifiUnlocked = true;
            triggerHaptic('tap');
            toast('Wi-Fi password unlocked');
          } else {
            toast('Authentication cancelled');
          }
          render();
        };
        try {
          root.SKITAndroid.requestSensitiveUnlock();
        } catch (_) {
          toast('Unable to launch device lock');
        }
        return;
      }
      if (t.hasAttribute('data-lock-wifi-vault')) {
        State.ui.wifiUnlocked = false;
        return render();
      }
      if (t.hasAttribute('data-share-wifi-creds') || t.hasAttribute('data-copy-wifi-creds')) {
        if (!State.ui.wifiUnlocked || !State.savedWifi || !State.savedWifi.password) return;
        const prof = State.data.profile || { sections: [] };
        const fallbackUname = (State.data.wifiUser || ((prof.sections && prof.sections[0] && prof.sections[0].items.find((i) => /username/i.test(i.label))) || {}).value || 'student').toLowerCase();
        const uname = State.savedWifi.username || fallbackUname;
        const pw = State.savedWifi.password;
        const shareWithId = State.ui.wifiShareWithId !== false;
        const text = shareWithId
          ? `SKIT Campus Wi-Fi\nUsername: ${uname}\nPassword: ${pw}`
          : `SKIT Campus Wi-Fi Password: ${pw}`;
        if (t.hasAttribute('data-share-wifi-creds')) {
          if (root.SKITAndroid && typeof root.SKITAndroid.shareText === 'function') {
            try { root.SKITAndroid.shareText('SKIT Campus Wi-Fi', text); return; } catch (_) {}
          }
          if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
            navigator.share({ title: 'SKIT Campus Wi-Fi', text }).catch(() => {});
            return;
          }
        }
        navigator.clipboard?.writeText(text).then(() => toast(shareWithId ? 'Wi-Fi ID & Password copied!' : 'Wi-Fi Password copied!')).catch(() => toast(text));
        return;
      }
      if (t.hasAttribute('data-classic-toggle')) {
        sessionStorage.setItem('skit_erp_classic', '1');
        location.reload();
        return;
      }
      if (t.hasAttribute('data-load-folder')) {
        const [folder, path] = t.getAttribute('data-load-folder').split(':');
        State.ui.msgFolder = folder;
        if (State.isLive) {
          render();
          try {
            const { doc } = await ERP.Parser.fetchPage(path);
            State.data.conversations = ERP.Parser.parseConversations(doc);
          } catch (err) {
            toast(`Failed to load ${folder}`);
          }
        }
        return render();
      }
      if (t.hasAttribute('data-open-notice')) {
        const url = t.getAttribute('data-open-notice');
        const title = t.getAttribute('data-title');
        const date = t.getAttribute('data-date');
        const noticeKey = t.getAttribute('data-notice-key') || '';
        if (!State.isLive || !url || url === '#notice') {
          State.modal = { type: 'notice-detail', title, date, noticeKey, text: 'Open this notice in Live Mode on erp.skit.ac.in to view attached circular scans and PDF preview.', images: [] };
          return render();
        }
        State.modal = { type: 'notice-detail', title, date, noticeKey, loading: true };
        render();
        try {
          const { doc } = await ERP.Parser.fetchPage(url);
          const parsed = ERP.Parser.parseNoticeDetail(doc, url);
          State.modal = { type: 'notice-detail', ...parsed, title: parsed.title || title, date, noticeKey, loading: false };
        } catch (err) {
          State.modal = { type: 'notice-detail', title, date, noticeKey, text: 'Could not load notice details.', url, loading: false };
        }
        return render();
      }
      if (t.hasAttribute('data-open-msg')) {
        const url = t.getAttribute('data-open-msg');
        const title = t.getAttribute('data-title');
        if (!State.isLive || !url || url === '#conversation') {
          State.modal = { type: 'msg-detail', title, items: [] };
          return render();
        }
        State.modal = { type: 'msg-detail', title, loading: true };
        render();
        try {
          const { doc } = await ERP.Parser.fetchPage(url);
          const items = ERP.Parser.parseConversationDetail(doc);
          State.modal = { type: 'msg-detail', title, items, loading: false };
        } catch (_) {
          State.modal = { type: 'msg-detail', title, items: [], loading: false };
        }
        return render();
      }
      if (t.hasAttribute('data-route')) {
        const rid = t.getAttribute('data-route');
        if (rid === 'dashboard' && t.classList && t.classList.contains('erp-bottom-btn')) {
          const now = Date.now();
          if (now - dashLastTapAt > 2500) dashTapCount = 0;
          dashTapCount += 1;
          dashLastTapAt = now;
          if (dashTapCount >= 15) {
            dashTapCount = 0;
            openNyanEasterEgg();
            return;
          }
        } else {
          dashTapCount = 0;
        }
        navigate(rid, t.hasAttribute('data-set-state'));
      }
    });

    mount.addEventListener('input', (e) => {
      if (e.target.hasAttribute && e.target.hasAttribute('data-att-sum')) {
        const key = e.target.getAttribute('data-att-sum');
        State.ui.attSummarySim = State.ui.attSummarySim || {};
        State.ui.attSummarySim[key] = e.target.value;
        return;
      }
      if (e.target.hasAttribute && e.target.hasAttribute('data-att-sub')) {
        const [subId, field] = e.target.getAttribute('data-att-sub').split(':');
        State.ui.attSubjectSims = State.ui.attSubjectSims || {};
        State.ui.attSubjectSims[subId] = State.ui.attSubjectSims[subId] || {};
        State.ui.attSubjectSims[subId][field] = e.target.value;
        return;
      }
      const k = e.target.getAttribute && e.target.getAttribute('data-bind-input');
      if (!k) return;
      State.ui[k] = e.target.value;
      const zoneName = e.target.getAttribute('data-zone-target');
      const zoneEl = zoneName ? mount.querySelector(`[data-zone="${zoneName}"]`) : null;
      const ctx = {
        data: State.data,
        shell: State.shell,
        ui: State.ui,
        isLive: State.isLive,
        minimalMode: State.minimalMode,
        deletedNotices: State.deletedNotices
      };
      if (zoneEl) {
        if (zoneName === 'notices-list') zoneEl.innerHTML = ERP.Views.renderNoticesList(ctx);
        else if (zoneName === 'subjects-list') zoneEl.innerHTML = ERP.Views.renderSubjectsList(ctx);
        else if (zoneName === 'msg-list') zoneEl.innerHTML = ERP.Views.renderConversationsList(ctx);
        else if (zoneName === 'wifi-rules') zoneEl.innerHTML = ERP.Views.renderWifiRules(ctx);
        else if (zoneName === 'teacher-list') zoneEl.innerHTML = ERP.Views.renderDirectoryList(ctx, false);
        else if (zoneName === 'staff-list') zoneEl.innerHTML = ERP.Views.renderDirectoryList(ctx, true);
        else if (zoneName === 'cmd-results') zoneEl.innerHTML = renderSearchModalBody();
        else if (zoneName === 'shortcut-picker') {
          const bodyEl = mount.querySelector('[data-zone="edit-shortcuts-body"]');
          if (bodyEl) {
            const q = (State.ui.shortcutQ || '').toLowerCase();
            const slot = Number.isInteger(State.ui.editTileSlot) ? State.ui.editTileSlot : 0;
            const options = [
              { id: '__all_apps__', title: 'All Apps', category: 'Shortcut', icon: 'grid', keywords: 'apps drawer search' },
              ...ERP.ROUTES.filter((r) => !r.isActionModal)
            ].filter((r) => !q || `${r.title} ${r.category} ${r.keywords}`.toLowerCase().includes(q));
            zoneEl.innerHTML = options.map((r) => {
              const isSelected = State.heroTiles[slot] === r.id;
              return `<button class="erp-app-tile" style="${isSelected ? 'border-color:var(--electric);background:var(--electric-soft);' : ''}" data-assign-tile="${esc(r.id)}">
                ${ERP.icon(r.icon, 20)}
                <span>${esc(r.title)}</span>
              </button>`;
            }).join('');
          }
        }
        return;
      }
      if (k === 'attTarget') {
        if (State.ui.attCalcOpen) State.ui.attCalcResult = recomputeAttendanceCalc();
        return;
      }
      render();
    });

    mount.addEventListener('change', async (e) => {
      if (e.target.matches('[data-upload-wallpaper]')) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            try {
              const encodeImg = (maxSide, quality) => {
                const scale = Math.min(1, maxSide / Math.max(img.width || 1, img.height || 1));
                const w = Math.max(1, Math.round((img.width || 720) * scale));
                const h = Math.max(1, Math.round((img.height || 1280) * scale));
                const canvas = document.createElement('canvas');
                canvas.width = w;
                canvas.height = h;
                canvas.getContext('2d').drawImage(img, 0, 0, w, h);
                return canvas.toDataURL('image/jpeg', quality);
              };
              let dataUrl = encodeImg(1080, 0.82);
              try {
                localStorage.setItem('skit_erp_custom_bg', dataUrl);
              } catch (_) {
                dataUrl = encodeImg(720, 0.68);
                localStorage.setItem('skit_erp_custom_bg', dataUrl);
              }
              State.customWallpaper = dataUrl;
              State.wallpaperId = 'own';
              toast('Own wallpaper applied!');
              render();
            } catch (_) {
              toast('Image too large for storage — try a smaller image.');
            }
          };
          img.onerror = () => toast('Invalid image file.');
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
        return;
      }
      if (e.target.matches('[data-fee-session]') && State.isLive) {
        const sess = e.target.value;
        toast(`Loading session ${sess}...`);
        try {
          const body = new URLSearchParams({ acad_session: sess });
          const { doc } = await ERP.Parser.postPage('/fee/fee_statement', body);
          const parsed = ERP.Parser.parseFeeStatement(doc);
          if (parsed.sessions && parsed.sessions.length) {
            parsed.sessions.forEach((s) => { s.selected = (s.value === sess); });
          } else if (State.data.feeStatement && State.data.feeStatement.sessions) {
            parsed.sessions = State.data.feeStatement.sessions.map((s) => ({ ...s, selected: s.value === sess }));
          }
          State.data.feeStatement = parsed;
          render();
        } catch (_) {
          toast('Session filter reload failed.');
        }
      }
      if (e.target.matches('[data-gyan-subject]') && State.isLive && e.target.value) {
        const sub = encodeURIComponent(e.target.value);
        try {
          const { doc } = await ERP.Parser.fetchPage(`/vlectures/gyandan/${sub}`);
          State.data.gyandaan = ERP.Parser.parseGyandaan(doc);
          render();
        } catch (_) { toast('Could not load topics'); }
      }
      if (e.target.matches('[data-gyan-topic]') && State.isLive && e.target.value) {
        const subSel = mount.querySelector('[data-gyan-subject]');
        const sub = encodeURIComponent((subSel && subSel.value) || '');
        const topic = encodeURIComponent(e.target.value);
        try {
          const { doc } = await ERP.Parser.fetchPage(`/vlectures/gyandan/${sub}/${topic}`);
          State.data.gyandaan = ERP.Parser.parseGyandaan(doc);
          render();
        } catch (_) { toast('Could not load video'); }
      }
    });

    mount.addEventListener('submit', async (e) => {
      const form = e.target.closest('form[data-erp-form]');
      if (!form) return;
      e.preventDefault();

      if (form.hasAttribute('data-validate-password')) {
        const np = form.querySelector('[name="new_password"]').value;
        const rp = form.querySelector('[name="re_password"]').value;
        if (np !== rp) return toast('New password and confirmation do not match.');
      }

      const action = form.getAttribute('data-erp-form');
      if (action === '/wifi') {
        const pwVal = (form.querySelector('[name="password"]') || {}).value || '';
        const rulesOk = pwVal.length >= 10 && /[a-z]/.test(pwVal) && /[A-Z]/.test(pwVal) && /[0-9]/.test(pwVal) && /[@$!%*?&]/.test(pwVal);
        if (!rulesOk) {
          return toast('Password must meet all 5 Sophos rules (10+ chars, upper, lower, number, @$!%*?&).');
        }
      }

      if (!State.isLive) {
        toast('Preview Mode: Form validated! Enable Live Mode on erp.skit.ac.in to submit.');
        return;
      }

      const url = new URL(action, 'https://erp.skit.ac.in').href;
      try {
        const res = await fetch(url, {
          method: 'POST',
          credentials: 'include',
          body: new FormData(form)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        if (action === '/wifi') {
          const respHtml = await res.text().catch(() => '');
          if (/class="[^"]*alert-danger[^"]*"|password\s*(update|change|reset)\s*failed/i.test(respHtml)) {
            toast('Wi-Fi password reset failed on server.');
            return;
          }
          const unameVal = ((form.querySelector('[name="username"]') || {}).value || '').trim();
          const pwVal = (form.querySelector('[name="password"]') || {}).value || '';
          State.savedWifi = { username: unameVal, password: pwVal, updatedAt: new Date().toISOString() };
          try { localStorage.setItem('skit_erp_wifi_saved', JSON.stringify(State.savedWifi)); } catch (_) {}
          State.ui.wifiDraft = '';
          State.ui.wifiShowDraft = false;
          State.ui.wifiUnlocked = false;
          toast('Wi-Fi password updated & securely saved!');
        } else {
          toast('Submitted successfully!');
        }
        loadRouteData(State.route, true);
      } catch (err) {
        toast(`Submission failed: ${err.message}`);
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        State.modal = { type: 'search' };
        render();
        const inp = document.getElementById('erp-cmd-input');
        if (inp) inp.focus();
      } else if (e.key === 'Escape' && State.modal) {
        closeModal();
        render();
      }
    });
  }

  let dashTapCount = 0;
  let dashLastTapAt = 0;
  let nyanRafId = 0;
  let nyanTimers = [];

  function clearNyanTimers() {
    nyanTimers.forEach((id) => { try { clearTimeout(id); } catch (_) {} });
    nyanTimers = [];
  }

  function closeNyanEasterEgg(restoreBars = true) {
    clearNyanTimers();
    if (nyanRafId) {
      try { cancelAnimationFrame(nyanRafId); } catch (_) {}
      nyanRafId = 0;
    }
    const existing = document.getElementById('erp-nyan-overlay');
    if (existing) existing.remove();
    if (restoreBars) applyTheme();
  }

  function buildWavyRainbowSvg(offsetPhase) {
    const segs = 11;
    const segW = 20;
    const colors = ['#ff1e27', '#ff9900', '#ffff00', '#33ff00', '#0099ff', '#7b3fe4'];
    const stripeH = 10;
    let rects = '';
    for (let i = 0; i < segs; i++) {
      const waveY = Math.round(Math.sin(offsetPhase + i * 0.9) * 3.5);
      const x = i * segW;
      for (let c = 0; c < 6; c++) {
        const y = 8 + c * stripeH + waveY;
        rects += `<rect x="${x}" y="${y}" width="${segW + 1}" height="${stripeH}" fill="${colors[c]}"/>`;
      }
    }
    return rects;
  }

  function handleRpgAction(act) {
    const bosses = [
      { name: '8AM Lecture Imp', maxHp: 65, atk: 9 },
      { name: 'Crystal Cavern Wyvern', maxHp: 95, atk: 12 },
      { name: 'Pop-Quiz Mimic Lord', maxHp: 125, atk: 15 },
      { name: 'Viva Obsidian Dragon', maxHp: 165, atk: 18 },
      { name: 'End-Sem Void Lich', maxHp: 210, atk: 21 }
    ];
    const save = State.rpgSave || { stage: 1, xp: 0, gold: 50, wins: 0 };
    const stage = Math.max(1, save.stage || 1);
    const bossDef = bosses[(stage - 1) % bosses.length];
    const mult = 1 + Math.floor((stage - 1) / bosses.length) * 0.35;
    const bMaxHp = Math.round(bossDef.maxHp * mult);
    const bAtk = Math.round(bossDef.atk * mult);
    const attStr = ((State.data.attendance && State.data.attendance.banner) || '').match(/Aggregate\s*:\s*([\d.]+)/i);
    const attPct = attStr ? parseFloat(attStr[1]) : 75;
    const heroAtk = 14 + Math.round(Math.max(0, Math.min(100, attPct)) / 6);

    const cur = State.ui.rpgBattle || { stage, mHp: bMaxHp, pHp: 100, log: '' };
    let mHp = Math.max(0, Math.min(bMaxHp, Number.isFinite(cur.mHp) ? cur.mHp : bMaxHp));
    let pHp = Math.max(0, Math.min(100, Number.isFinite(cur.pHp) ? cur.pHp : 100));
    let log = cur.log || '';
    let flash = '';

    if (act === 'next' && mHp <= 0) {
      save.stage = stage + 1;
      save.xp = (save.xp || 0) + 35;
      save.gold = (save.gold || 0) + 25;
      save.wins = (save.wins || 0) + 1;
      State.rpgSave = { ...save };
      try { localStorage.setItem('skit_erp_rpg_save', JSON.stringify(State.rpgSave)); } catch (_) {}
      const nBoss = bosses[(save.stage - 1) % bosses.length];
      const nMult = 1 + Math.floor((save.stage - 1) / bosses.length) * 0.35;
      State.ui.rpgBattle = {
        stage: save.stage,
        mHp: Math.round(nBoss.maxHp * nMult),
        pHp: Math.min(100, pHp + 20),
        log: `Entered Floor ${save.stage}! ${nBoss.name} appeared!`,
        flash: 'win'
      };
      triggerHaptic('heavy');
      return render();
    }
    if (act === 'revive') {
      State.ui.rpgBattle = { stage, mHp: bMaxHp, pHp: 100, log: `Revived at Guild Shrine! Ready vs ${bossDef.name}.`, flash: 'heal' };
      return render();
    }
    if (mHp <= 0 || pHp <= 0) return;

    if (act === 'heal') {
      const healed = Math.min(100 - pHp, 34);
      pHp = Math.min(100, pHp + 34);
      const chip = Math.max(2, Math.round(bAtk * 0.55));
      pHp = Math.max(0, pHp - chip);
      log = `Potion +${healed} HP! ${bossDef.name} grazed you (-${chip} HP).`;
      flash = 'heal';
    } else {
      const isCrit = act === 'skill';
      const dmg = isCrit
        ? Math.round(heroAtk * 1.85) + Math.floor(Math.random() * 5)
        : Math.max(6, heroAtk + Math.floor(Math.random() * 7) - 3);
      mHp = Math.max(0, mHp - dmg);
      if (mHp <= 0) {
        log = `${isCrit ? 'Arcane Crit' : 'Strike'} dealt ${dmg} DMG! ${bossDef.name} defeated!`;
        flash = 'win';
        triggerHaptic('heavy');
      } else {
        const ret = Math.max(4, bAtk + Math.floor(Math.random() * 5) - 2);
        pHp = Math.max(0, pHp - ret);
        log = `${isCrit ? 'Arcane Crit' : 'Strike'} ${dmg} DMG · ${bossDef.name} hit -${ret} HP!`;
        flash = 'hit';
        triggerHaptic('tick');
      }
    }
    State.ui.rpgBattle = { stage, mHp, pHp, log, flash };
    render();
  }

  const SpaceGame = {
    rafId: 0,
    shipX: 180,
    bullets: [],
    enemies: [],
    stars: Array.from({ length: 34 }, (_, i) => ({
      x: (i * 53) % 360,
      y: (i * 37) % 176,
      sp: 0.4 + (i % 3) * 0.45,
      r: (i % 2) ? 1.4 : 0.9
    })),
    sparks: [],
    lastTick: 0,
    lastFire: 0,
    lastSpawn: 0
  };

  function spaceSteer(dir) {
    SpaceGame.shipX = Math.max(22, Math.min(338, SpaceGame.shipX + dir * 28));
    if (!State.ui.spaceActive) drawSpaceFrame(0);
  }

  function spacePulseFire() {
    if (!State.ui.spaceActive) {
      State.ui.spaceActive = true;
      render();
    }
    SpaceGame.bullets.push(
      { x: SpaceGame.shipX, y: 140, vx: 0, vy: -5.4, gold: true },
      { x: SpaceGame.shipX - 10, y: 146, vx: -1.1, vy: -5.1, gold: true },
      { x: SpaceGame.shipX + 10, y: 146, vx: 1.1, vy: -5.1, gold: true }
    );
    triggerHaptic('tick');
  }

  function drawSpaceFrame(nowMs) {
    const canvas = document.getElementById('erp-space-canvas');
    if (!canvas || typeof canvas.getContext !== 'function') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const W = 360, H = 176;

    ctx.fillStyle = '#030816';
    ctx.fillRect(0, 0, W, H);
    for (const s of SpaceGame.stars) {
      if (State.ui.spaceActive) {
        s.y += s.sp;
        if (s.y > H) { s.y = 0; s.x = (s.x + 73) % W; }
      }
      ctx.fillStyle = s.sp > 1 ? '#7dd3fc' : 'rgba(226,232,240,0.55)';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (State.ui.spaceActive) {
      if (!SpaceGame.lastFire || nowMs - SpaceGame.lastFire > 230) {
        SpaceGame.lastFire = nowMs;
        SpaceGame.bullets.push({ x: SpaceGame.shipX, y: 140, vx: 0, vy: -5.0, gold: false });
      }
      if (!SpaceGame.lastSpawn || nowMs - SpaceGame.lastSpawn > Math.max(460, 920 - Math.min(400, (State.ui.spaceScore || 0)))) {
        SpaceGame.lastSpawn = nowMs;
        SpaceGame.enemies.push({
          x: 24 + Math.random() * (W - 48),
          y: -14,
          r: 10 + Math.random() * 6,
          vy: 1.35 + Math.random() * 1.15
        });
      }

      SpaceGame.bullets = SpaceGame.bullets.filter((b) => {
        b.x += b.vx;
        b.y += b.vy;
        return b.y > -10 && b.x > -10 && b.x < W + 10;
      });

      const aliveEnemies = [];
      for (const en of SpaceGame.enemies) {
        en.y += en.vy;
        let hit = false;
        for (let bi = SpaceGame.bullets.length - 1; bi >= 0; bi--) {
          const b = SpaceGame.bullets[bi];
          const dx = b.x - en.x;
          const dy = b.y - en.y;
          if (dx * dx + dy * dy <= (en.r + 5) * (en.r + 5)) {
            SpaceGame.bullets.splice(bi, 1);
            hit = true;
            break;
          }
        }
        if (hit) {
          State.ui.spaceScore = (State.ui.spaceScore || 0) + 10;
          if (State.ui.spaceScore > (State.spaceHi || 0)) {
            State.spaceHi = State.ui.spaceScore;
            try { localStorage.setItem('skit_erp_space_hi', String(State.spaceHi)); } catch (_) {}
          }
          const sLbl = document.getElementById('erp-space-score-lbl');
          const hLbl = document.getElementById('erp-space-hi-lbl');
          if (sLbl) sLbl.textContent = `SCORE ${State.ui.spaceScore}`;
          if (hLbl) hLbl.textContent = `HI ${State.spaceHi}`;
          for (let k = 0; k < 6; k++) {
            SpaceGame.sparks.push({ x: en.x, y: en.y, vx: (Math.random() - 0.5) * 4, vy: (Math.random() - 0.5) * 4, life: 14 });
          }
        } else if (en.y < H + 18) {
          if (Math.abs(en.x - SpaceGame.shipX) < en.r + 12 && Math.abs(en.y - 150) < en.r + 12) {
            State.ui.spaceScore = Math.max(0, (State.ui.spaceScore || 0) - 20);
            const sLbl = document.getElementById('erp-space-score-lbl');
            if (sLbl) sLbl.textContent = `SCORE ${State.ui.spaceScore}`;
            for (let k = 0; k < 8; k++) {
              SpaceGame.sparks.push({ x: SpaceGame.shipX, y: 150, vx: (Math.random() - 0.5) * 5, vy: (Math.random() - 0.5) * 5, life: 16 });
            }
          } else {
            aliveEnemies.push(en);
          }
        }
      }
      SpaceGame.enemies = aliveEnemies;
      SpaceGame.sparks = SpaceGame.sparks.filter((p) => { p.x += p.vx; p.y += p.vy; p.life -= 1; return p.life > 0; });
    }

    // Draw bullets
    for (const b of SpaceGame.bullets) {
      ctx.fillStyle = b.gold ? '#facc15' : '#22d3ee';
      ctx.fillRect(b.x - 1.5, b.y - 6, 3, 10);
    }
    // Draw enemies (orbital drones/asteroids)
    for (const en of SpaceGame.enemies) {
      ctx.fillStyle = 'rgba(244, 63, 94, 0.25)';
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(en.x, en.y + en.r);
      ctx.lineTo(en.x - en.r, en.y - en.r * 0.5);
      ctx.lineTo(en.x, en.y - en.r);
      ctx.lineTo(en.x + en.r, en.y - en.r * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    // Draw sparks
    for (const p of SpaceGame.sparks) {
      ctx.fillStyle = '#fde047';
      ctx.fillRect(p.x, p.y, 2.5, 2.5);
    }
    // Draw player starfighter ship
    const sx = SpaceGame.shipX;
    ctx.fillStyle = '#22d3ee';
    ctx.beginPath();
    ctx.moveTo(sx - 5, 162);
    ctx.lineTo(sx, 173);
    ctx.lineTo(sx + 5, 162);
    ctx.fill();

    ctx.fillStyle = '#e0f2fe';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(sx, 134);
    ctx.lineTo(sx + 16, 158);
    ctx.lineTo(sx + 5, 155);
    ctx.lineTo(sx, 161);
    ctx.lineTo(sx - 5, 155);
    ctx.lineTo(sx - 16, 158);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!State.ui.spaceActive) {
      ctx.fillStyle = 'rgba(3, 8, 22, 0.56)';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#7dd3fc';
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('TAP LAUNCH OR DRAG SHIP TO FLY', W / 2, H / 2 - 4);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '11px sans-serif';
      ctx.fillText('Defend Orbit · Earn High Score', W / 2, H / 2 + 16);
    }
  }

  function syncSpaceGame() {
    if (SpaceGame.rafId) {
      try { cancelAnimationFrame(SpaceGame.rafId); } catch (_) {}
      SpaceGame.rafId = 0;
    }
    const canvas = document.getElementById('erp-space-canvas');
    if (!canvas || State.themePalette !== 'anime' || State.animeStyle !== 'space' || State.route !== 'dashboard' || State.minimalMode) {
      State.ui.spaceActive = false;
      return;
    }
    if (!canvas.dataset.spaceBound) {
      canvas.dataset.spaceBound = '1';
      const moveShip = (clientX) => {
        const rect = canvas.getBoundingClientRect();
        if (rect && rect.width > 0) {
          SpaceGame.shipX = Math.max(22, Math.min(338, ((clientX - rect.left) / rect.width) * 360));
          if (!State.ui.spaceActive) drawSpaceFrame(0);
        }
      };
      canvas.addEventListener('pointermove', (ev) => {
        if (ev.buttons > 0 || ev.pointerType === 'touch') moveShip(ev.clientX);
      });
      canvas.addEventListener('pointerdown', (ev) => moveShip(ev.clientX));
    }
    drawSpaceFrame(0);
    if (State.ui.spaceActive && typeof requestAnimationFrame === 'function') {
      const loop = (ts) => {
        if (!State.ui.spaceActive || !document.getElementById('erp-space-canvas')) {
          SpaceGame.rafId = 0;
          return;
        }
        drawSpaceFrame(ts);
        SpaceGame.rafId = requestAnimationFrame(loop);
      };
      SpaceGame.rafId = requestAnimationFrame(loop);
    }
  }

  function spawnAnimeTransitionFx(styleId) {
    if (typeof document === 'undefined' || !document.body) return;
    document.querySelectorAll('.erp-anime-fx').forEach((n) => { try { n.remove(); } catch (_) {} });
    const variant = Math.floor(Math.random() * 4);
    const el = document.createElement('div');
    el.className = 'erp-anime-fx';
    el.setAttribute('data-fx', styleId || 'rpg');
    el.setAttribute('data-variant', String(variant));
    el.setAttribute('aria-hidden', 'true');

    if (styleId === 'rpg') {
      el.innerHTML = `
        <div class="fx-sw-slash s1"></div>
        <div class="fx-sw-slash s2"></div>
        <div class="fx-sw-spark p1"></div>
        <div class="fx-sw-spark p2"></div>
        <div class="fx-sw-ring"></div>
      `;
    } else if (styleId === 'space') {
      el.innerHTML = `
        <div class="fx-mecha-scan"></div>
        <div class="fx-mecha-reticle"></div>
        <div class="fx-mecha-hex h1"></div>
        <div class="fx-mecha-hex h2"></div>
      `;
    } else {
      el.innerHTML = `
        <div class="fx-manga-speed s1"></div>
        <div class="fx-manga-speed s2"></div>
        <div class="fx-manga-speed s3"></div>
        <div class="fx-manga-flash"></div>
      `;
    }
    document.body.appendChild(el);
    setTimeout(() => { try { el.remove(); } catch (_) {} }, 380);
  }

  function openNyanEasterEgg() {
    closeNyanEasterEgg(false);
    if (root.SKITAndroid && typeof root.SKITAndroid.hideGoogleView === 'function') {
      try { root.SKITAndroid.hideGoogleView(); } catch (_) {}
    }
    if (!document.body) return;
    if (root.SKITAndroid && typeof root.SKITAndroid.setBarColors === 'function') {
      try { root.SKITAndroid.setBarColors('#02081c', '#02081c', false, false); } catch (_) {}
    }

    const overlay = document.createElement('div');
    overlay.id = 'erp-nyan-overlay';
    overlay.className = 'erp-nyan-overlay';

    const stars = Array.from({ length: 28 }, (_, idx) => ({
      x: (idx * 37) % 100,
      y: (idx * 53 + 7) % 94,
      size: (idx % 3) + 2,
      isCross: idx % 5 === 0,
      speed: 0.28 + (idx % 4) * 0.14
    }));

    overlay.innerHTML = `
      <div class="erp-nyan-stars">
        ${stars.map((s) => s.isCross
          ? `<span class="erp-nyan-cross" style="left:${s.x}%;top:${s.y}%;"></span>`
          : `<span class="erp-nyan-star" style="left:${s.x}%;top:${s.y}%;width:${s.size}px;height:${s.size}px;"></span>`
        ).join('')}
      </div>
      <div class="erp-nyan-warp" aria-hidden="true">
        <div class="erp-nyan-ring r1"></div>
        <div class="erp-nyan-ring r2"></div>
        <div class="erp-nyan-ring r3"></div>
        <div class="erp-nyan-flash-core"></div>
      </div>
      <div class="erp-nyan-stage">
        <div class="erp-nyan-runner" data-nyan-runner>
          <svg class="erp-nyan-rainbow-svg" data-nyan-rainbow viewBox="0 0 220 78" preserveAspectRatio="none" aria-hidden="true">
            ${buildWavyRainbowSvg(0)}
          </svg>
          <svg class="erp-nyan-cat" data-nyan-cat width="136" height="90" viewBox="0 0 48 32" aria-label="Nyan Cat">
            <!-- Pop-Tart Golden Toasted Biscuit Base -->
            <path d="M9 5h23l2 2v16l-2 2H9l-2-2V7z" fill="#e6b06b" stroke="#0f172a" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M9 6h22l1.5 1.5v15l-1.5 1.5H9.5l-1.5-1.5v-15z" fill="#f7cc8b"/>
            <!-- Strawberry Icing & Highlight -->
            <rect x="10" y="7" width="21" height="15" rx="3.2" fill="#ff73b9"/>
            <path d="M12 8.5h17a1.5 1.5 0 0 1 1.5 1.5v1.5c-5-1-12 1-19.5 0V10a1.5 1.5 0 0 1 1-1.5z" fill="#ff9ed0" opacity="0.75"/>
            <!-- Pixel Sprinkles -->
            <rect x="13" y="10" width="2.2" height="2.2" rx=".5" fill="#d81b60"/>
            <rect x="19" y="9.5" width="2.2" height="2.2" rx=".5" fill="#be185d"/>
            <rect x="25" y="12" width="2.2" height="2.2" rx=".5" fill="#d81b60"/>
            <rect x="15" y="15.5" width="2.2" height="2.2" rx=".5" fill="#be185d"/>
            <rect x="22" y="17.5" width="2.2" height="2.2" rx=".5" fill="#d81b60"/>
            <rect x="12.5" y="19" width="2" height="2" rx=".5" fill="#f43f5e"/>
            <!-- Tail -->
            <path d="M2 14h5.5v3.5H2.5a1.5 1.5 0 0 1-.5-3.5z" fill="#9ca3af" stroke="#0f172a" stroke-width="1.3"/>
            <!-- Animated Legs Frame A -->
            <g data-nyan-legs-a>
              <rect x="9" y="24.5" width="4" height="4.2" rx="1" fill="#9ca3af" stroke="#0f172a" stroke-width="1.3"/>
              <rect x="16" y="24.5" width="4" height="4.2" rx="1" fill="#9ca3af" stroke="#0f172a" stroke-width="1.3"/>
              <rect x="24" y="24.5" width="4" height="4.2" rx="1" fill="#9ca3af" stroke="#0f172a" stroke-width="1.3"/>
              <rect x="31" y="24.5" width="4" height="4.2" rx="1" fill="#9ca3af" stroke="#0f172a" stroke-width="1.3"/>
            </g>
            <!-- Animated Legs Frame B -->
            <g data-nyan-legs-b style="display:none;">
              <rect x="7.5" y="24" width="4" height="4.2" rx="1" fill="#9ca3af" stroke="#0f172a" stroke-width="1.3"/>
              <rect x="17.5" y="24" width="4" height="4.2" rx="1" fill="#9ca3af" stroke="#0f172a" stroke-width="1.3"/>
              <rect x="22.5" y="24" width="4" height="4.2" rx="1" fill="#9ca3af" stroke="#0f172a" stroke-width="1.3"/>
              <rect x="33" y="23.5" width="4" height="4.2" rx="1" fill="#9ca3af" stroke="#0f172a" stroke-width="1.3"/>
            </g>
            <!-- Cat Ears -->
            <polygon points="27,10 30.5,3.5 34.5,10" fill="#9ca3af" stroke="#0f172a" stroke-width="1.4" stroke-linejoin="round"/>
            <polygon points="29.2,9 30.8,5.8 32.8,9" fill="#f472b6" opacity="0.65"/>
            <polygon points="37.5,10 41.5,3.5 44.5,10" fill="#9ca3af" stroke="#0f172a" stroke-width="1.4" stroke-linejoin="round"/>
            <polygon points="39.2,9 41,5.8 42.8,9" fill="#f472b6" opacity="0.65"/>
            <!-- Cat Head -->
            <rect x="27" y="9" width="18.5" height="14.5" rx="5.5" fill="#9ca3af" stroke="#0f172a" stroke-width="1.5"/>
            <rect x="28.5" y="10.2" width="15.5" height="4" rx="2" fill="#b4bcc8" opacity="0.5"/>
            <!-- Sparkling Eyes -->
            <rect x="30.8" y="13.2" width="3" height="3.2" rx="1" fill="#0f172a"/>
            <rect x="31.2" y="13.5" width="1.2" height="1.2" fill="#ffffff"/>
            <rect x="39.5" y="13.2" width="3" height="3.2" rx="1" fill="#0f172a"/>
            <rect x="39.9" y="13.5" width="1.2" height="1.2" fill="#ffffff"/>
            <!-- Nose, :3 Smile & Rosy Cheeks -->
            <rect x="28.5" y="17" width="3.2" height="2" rx="1" fill="#fb7185"/>
            <rect x="41.5" y="17" width="3.2" height="2" rx="1" fill="#fb7185"/>
            <rect x="35.8" y="16" width="1.8" height="1.4" rx=".5" fill="#0f172a"/>
            <path d="M33.2 18.8 q1.8 1.8 3.5 0 q1.7 1.8 3.5 0" fill="none" stroke="#0f172a" stroke-width="1.4" stroke-linecap="round"/>
          </svg>
        </div>
        <div data-nyan-info style="display:none;width:100%;max-width:350px;"></div>
      </div>
    `;

    document.body.appendChild(overlay);

    const starEls = Array.from(overlay.querySelectorAll('.erp-nyan-star, .erp-nyan-cross'));
    const runnerEl = overlay.querySelector('[data-nyan-runner]');
    const catEl = overlay.querySelector('[data-nyan-cat]');
    const rainbowEl = overlay.querySelector('[data-nyan-rainbow]');
    const legsA = overlay.querySelector('[data-nyan-legs-a]');
    const legsB = overlay.querySelector('[data-nyan-legs-b]');
    const infoEl = overlay.querySelector('[data-nyan-info]');

    let holding = false;
    let holdStart = 0;
    let unlocked = false;
    let exiting = false;
    let flyX = 0;
    let phase = 0;
    let rainbowTick = 0;
    let lastTs = Date.now();

    const startHold = () => {
      if (unlocked || exiting) return;
      if (!holding) {
        holding = true;
        holdStart = Date.now();
      }
    };
    const endHold = () => {
      if (unlocked || exiting) return;
      holding = false;
      holdStart = 0;
    };

    overlay.addEventListener('touchstart', startHold, { passive: true });
    overlay.addEventListener('touchend', endHold);
    overlay.addEventListener('touchcancel', endHold);
    overlay.addEventListener('mousedown', startHold);
    overlay.addEventListener('mouseup', endHold);
    overlay.addEventListener('mouseleave', endHold);

    const triggerExitSequence = () => {
      if (exiting) return;
      exiting = true;
      if (infoEl) {
        infoEl.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
        infoEl.style.opacity = '0';
        infoEl.style.transform = 'scale(0.94)';
      }

      // 4.5-second heavy cosmic warp animation back to Dashboard
      nyanTimers.push(setTimeout(() => {
        if (!document.getElementById('erp-nyan-overlay')) return;
        overlay.classList.add('is-warping');
      }, 650));

      nyanTimers.push(setTimeout(() => {
        if (!document.getElementById('erp-nyan-overlay')) return;
        navigate('dashboard');
        const rootEl = document.getElementById('skit-erp-plus-root');
        if (rootEl) rootEl.classList.add('is-cosmic-return');
        overlay.classList.add('is-fading');
      }, 3350));

      nyanTimers.push(setTimeout(() => {
        const rootEl = document.getElementById('skit-erp-plus-root');
        if (rootEl) rootEl.classList.remove('is-cosmic-return');
        closeNyanEasterEgg(true);
      }, 4500));
    };

    const step = () => {
      if (!document.getElementById('erp-nyan-overlay')) return;
      const now = Date.now();
      const dt = Math.min(50, Math.max(8, now - lastTs));
      lastTs = now;

      let speed = 1;
      if (exiting) {
        speed = 9.5;
        flyX += (dt / 1000) * 680;
        if (runnerEl) runnerEl.style.transform = `translateX(${flyX.toFixed(0)}px) scale(${(1 + Math.min(0.35, flyX / 600)).toFixed(2)})`;
      } else if (unlocked) {
        speed = 6.5;
      } else if (holding && holdStart > 0) {
        const elapsed = now - holdStart;
        speed = 1 + Math.min(1, elapsed / 8000) * 6.0;
        if (elapsed >= 8000) {
          unlocked = true;
          holding = false;
          if (infoEl) {
            infoEl.style.display = 'block';
            infoEl.innerHTML = `
              <div class="erp-nyan-card">
                <div style="font-size:11px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:#f472b6;margin-bottom:6px;">Nyan Overdrive</div>
                <div style="font-size:20px;font-weight:800;color:#ffffff;margin-bottom:5px;">Made by Chander Kant</div>
                <div style="margin-bottom:10px;"><span class="erp-pill primary" style="background:rgba(56,189,248,0.22);color:#7dd3fc;">Branch: DS</span></div>
                <p style="margin:0;font-size:13.5px;line-height:1.5;color:#e2e8f0;">
                  "It was a side fun project — the default app lacks personality, so I made mine."
                </p>
              </div>
            `;
          }
          // Info card stays for 10 seconds, then cat blasts off screen & cosmic warp returns to Dashboard
          nyanTimers.push(setTimeout(triggerExitSequence, 10000));
        }
      }

      phase += (dt / 1000) * speed * 8;
      rainbowTick += dt * speed;
      const bounceY = Math.sin(phase) * (unlocked || exiting ? 9 : 5.5);
      const tilt = Math.cos(phase * 0.8) * (unlocked || exiting ? 5 : 2.2);
      if (catEl) catEl.style.transform = `translateY(${bounceY.toFixed(1)}px) rotate(${tilt.toFixed(1)}deg)`;
      const frameB = Math.floor(phase * 0.8) % 2 === 1;
      if (legsA && legsB) {
        legsA.style.display = frameB ? 'none' : '';
        legsB.style.display = frameB ? '' : 'none';
      }
      if (rainbowEl && rainbowTick > 60) {
        rainbowTick = 0;
        rainbowEl.innerHTML = buildWavyRainbowSvg(phase * 0.7);
      }

      const stretchW = speed > 2.2 ? Math.min(26, Math.round(speed * 3.5)) : 0;
      stars.forEach((s, idx) => {
        s.x -= s.speed * speed * (dt / 16);
        if (s.x < -6) s.x = 104;
        const el = starEls[idx];
        if (el) {
          el.style.left = `${s.x.toFixed(1)}%`;
          if (!s.isCross) el.style.width = `${s.size + stretchW}px`;
        }
      });

      nyanRafId = requestAnimationFrame(step);
    };

    nyanRafId = requestAnimationFrame(step);
  }

  ERP.openNyanEasterEgg = openNyanEasterEgg;
  ERP.closeNyanEasterEgg = closeNyanEasterEgg;

  ERP.handleBack = function () {
    if (document.getElementById('erp-nyan-overlay')) {
      closeNyanEasterEgg();
      return 'handled';
    }
    if (State.modal) {
      closeModal();
      render();
      return 'handled';
    }
    if ((State.route === 'gmail' || State.route === 'classroom') && root.SKITAndroid && typeof root.SKITAndroid.googleNavAction === 'function') {
      try {
        if (root.SKITAndroid.googleNavAction('back', '') === 'went_back') {
          return 'handled';
        }
      } catch (_) {}
    }
    if (State.isLive && State.route !== 'dashboard') {
      navigate('dashboard');
      return 'handled';
    }
    return 'exit';
  };

  ERP.mount = function (options = {}) {
    const isErp = ERP.Parser.isErpOrigin();
    if (isErp && ERP.Parser.isLoginOrBypassPath()) {
      // Never interfere with login/Turnstile, password reset, or payment gateway
      return;
    }

    if (isErp && sessionStorage.getItem('skit_erp_classic') === '1') {
      // Classic ERP fallback with a crisp one-tap return button
      const pill = document.createElement('button');
      pill.textContent = '✨ Switch to SKIT ERP++';
      pill.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:99999;padding:10px 15px;border-radius:999px;border:none;background:#0f766e;color:#fff;font-weight:700;font-size:13px;box-shadow:0 8px 24px rgba(0,0,0,.25);cursor:pointer;';
      pill.onclick = () => {
        sessionStorage.removeItem('skit_erp_classic');
        location.reload();
      };
      document.body.appendChild(pill);
      return;
    }

    State.isLive = isErp;

    // Inject styles if running inside erp.skit.ac.in (userscript / WebView)
    const cssText = typeof options.inlineCss === 'string'
      ? options.inlineCss
      : (options.inlineCss && typeof options.inlineCss.value === 'string' ? options.inlineCss.value : '');
    if (cssText && !document.getElementById('skit-erp-plus-styles')) {
      const st = document.createElement('style');
      st.id = 'skit-erp-plus-styles';
      st.textContent = cssText;
      (document.head || document.documentElement).appendChild(st);
    }

    if (isErp) {
      if (document.body) document.body.classList.add('skit-erp-plus-active');
      document.querySelectorAll('body > header, body > .wrapper, body > aside').forEach((el) => {
        el.style.display = 'none';
      });
      const normPath = location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
      const mapped = ERP.PATH_TO_ROUTE[normPath] || 'dashboard';
      State.route = mapped;
      try {
        ingestDocument(mapped, document, document.documentElement.innerHTML);
      } catch (_) {}
      hydrateOfflineSnapshot();
      syncAndroidWidgets();
    } else {
      const hashRoute = location.hash.replace(/^#\/?/, '').trim();
      if (hashRoute && ERP.Views[hashRoute]) State.route = hashRoute;
    }

    let rootEl = document.getElementById('skit-erp-plus-root');
    if (!rootEl) {
      rootEl = document.createElement('div');
      rootEl.id = 'skit-erp-plus-root';
      document.body.prepend(rootEl);
    }

    bindGlobalEvents();
    render();
    if (isErp && State.route === 'dashboard') {
      loadRouteData('routine');
    }

    // System theme auto-switch listener (supports native Android uiMode + browser matchMedia)
    if (!root.__SKIT_THEME_MQ_BOUND__) {
      root.__SKIT_THEME_MQ_BOUND__ = true;
      let lastSysDark = isSystemDark();
      const syncSysTheme = () => {
        const nextSysDark = isSystemDark();
        if (nextSysDark !== lastSysDark) {
          lastSysDark = nextSysDark;
          if (State.themeMode === 'auto') render();
        }
      };
      root.__SKIT_SYNC_SYSTEM_THEME__ = syncSysTheme;
      if (darkMq) {
        if (typeof darkMq.addEventListener === 'function') darkMq.addEventListener('change', syncSysTheme);
        else if (typeof darkMq.addListener === 'function') darkMq.addListener(syncSysTheme);
      }
      document.addEventListener('visibilitychange', () => { if (!document.hidden) syncSysTheme(); });
      window.addEventListener('focus', syncSysTheme);
      window.addEventListener('pageshow', syncSysTheme);
      root.__SKIT_THEME_TICKER__ = setInterval(() => {
        if (State.themeMode !== 'auto' || (typeof document !== 'undefined' && document.hidden)) return;
        syncSysTheme();
      }, 1500);
    }

    // Network online/offline listeners + active connectivity probe + session persistence
    if (!root.__SKIT_NET_BOUND__) {
      root.__SKIT_NET_BOUND__ = true;
      window.addEventListener('online', () => { checkConnectivity(); keepSessionAlive(true); });
      window.addEventListener('offline', () => { setOnlineState(false); });
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          if (ERP.Parser && typeof ERP.Parser.notifySessionAlive === 'function') ERP.Parser.notifySessionAlive(true);
        } else {
          checkConnectivity();
          keepSessionAlive(false);
        }
      });
      window.addEventListener('pagehide', () => {
        if (ERP.Parser && typeof ERP.Parser.notifySessionAlive === 'function') ERP.Parser.notifySessionAlive(true);
      });
      window.addEventListener('focus', () => { checkConnectivity(); keepSessionAlive(false); });
      window.addEventListener('resize', () => { if (State.route === 'gmail' || State.route === 'classroom') syncNativeGoogleView(); });
    }
    checkConnectivity();
    if (State.isLive && ERP.Parser && typeof ERP.Parser.notifySessionAlive === 'function') {
      ERP.Parser.notifySessionAlive(true);
    }
    if (!root.__SKIT_UPDATER_INIT__) {
      root.__SKIT_UPDATER_INIT__ = true;
      setTimeout(() => { checkForAppUpdate(false); }, 1800);
    }

    // Start 5s live auto-refresh while viewing the Attendance tab
    if (State.isLive && !root.__SKIT_ATT_TICKER__) {
      root.__SKIT_ATT_TICKER__ = setInterval(() => {
        if ((State.route !== 'attendance' && State.route !== 'attendance-all') || State.modal) return;
        if (typeof document !== 'undefined' && document.hidden) return;
        if (State.isOnline === false) return;
        const activeTag = typeof document !== 'undefined' && document.activeElement && document.activeElement.tagName;
        if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') return;
        refreshAttendanceSilently();
      }, 5000);
    }

    // Start 15s live ticker for Green/Yellow/Red class colors + 4-min lock-screen notifications + 2.5m session keep-alive
    if (State.isLive && !root.__SKIT_TICKER__) {
      let kaCounter = 0;
      let lastSchedKey = '';
      const computeScheduleKey = (routine) => {
        const todayName = ERP.Schedule.getRealTodayName();
        const row = (routine || []).find((r) => r.day && r.day.toUpperCase() === todayName);
        if (!row || !row.slots) return todayName + ':0';
        return todayName + ':' + row.slots.map((sl) => ERP.Schedule.evaluateSlot(sl, todayName, null).state).join(',');
      };
      const tick = () => {
        checkConnectivity();
        kaCounter += 1;
        if (kaCounter >= 10) {
          kaCounter = 0;
          keepSessionAlive(true);
        }
        const routine = State.data.routine || [];
        ERP.Schedule.checkPreClassNotifications(routine, State.alertsEnabled, (msg) => toast(msg), State.alertLeadMins);
        syncAndroidWidgets();
        const nextKey = computeScheduleKey(routine);
        if (nextKey !== lastSchedKey && (State.route === 'dashboard' || State.route === 'routine') && !State.modal) {
          lastSchedKey = nextKey;
          const activeTag = document.activeElement && document.activeElement.tagName;
          if (activeTag !== 'INPUT' && activeTag !== 'TEXTAREA' && activeTag !== 'SELECT') {
            render();
          }
        }
      };
      root.__SKIT_TICKER__ = setInterval(tick, 15000);
      tick();
    }
  };

  // Auto-boot when loaded in standalone index.html
  if (typeof document !== 'undefined' && !window.__SKIT_ERP_MANUAL_BOOT__) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => ERP.mount());
    } else {
      ERP.mount();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);


  if (window.SKIT_ERP && typeof window.SKIT_ERP.mount === 'function') {
    window.SKIT_ERP.mount({ inlineCss: INLINE_CSS });
  }
})();
