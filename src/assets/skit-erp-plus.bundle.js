(function () {
  var INLINE_CSS = ":root {\n  --studio-bg: #e2e8f0;\n  --navy: #040d2e;\n  --navy-2: #091747;\n  --navy-tile: rgba(255, 255, 255, 0.11);\n  --navy-border: rgba(255, 255, 255, 0.14);\n  --electric: #0066ff;\n  --electric-hover: #0052cc;\n  --electric-soft: #eaf2ff;\n  --bar-muted: #cbd5e1;\n\n  --bg: #f4f7fc;\n  --bg-elev: #ffffff;\n  --bg-soft: #f8fafd;\n  --bg-muted: #e6ecf5;\n  --text: #0b132b;\n  --text-muted: #475569;\n  --text-subtle: #64748b;\n  --border: #e5eaf3;\n\n  --primary: #0066ff;\n  --primary-hover: #0052cc;\n  --primary-soft: rgba(0, 102, 255, 0.1);\n  --accent: #0ea5e9;\n  --accent-soft: rgba(14, 165, 233, 0.12);\n  --danger: #ef4444;\n  --danger-soft: rgba(239, 68, 68, 0.12);\n  --warn: #f59e0b;\n  --warn-soft: rgba(245, 158, 11, 0.13);\n  --success: #10b981;\n  --success-soft: rgba(16, 185, 129, 0.13);\n\n  --shadow-phone: 0 24px 64px rgba(4, 13, 46, 0.22);\n  --shadow-sm: 0 2px 8px rgba(11, 19, 43, 0.05);\n  --shadow-md: 0 12px 28px rgba(11, 19, 43, 0.12);\n  --radius: 20px;\n  --radius-sm: 12px;\n  --bottombar-h: 72px;\n}\n\n[data-theme=\"dark\"] {\n  --studio-bg: #000000;\n  --navy: #000000;\n  --navy-2: #09090b;\n  --navy-tile: rgba(255, 255, 255, 0.08);\n  --navy-border: rgba(255, 255, 255, 0.13);\n  --bg: #000000;\n  --bg-elev: #0b0b0e;\n  --bg-soft: #141418;\n  --bg-muted: #1e1e24;\n  --text: #ffffff;\n  --text-muted: #d4d4d8;\n  --text-subtle: #a1a1aa;\n  --border: rgba(255, 255, 255, 0.11);\n  --electric-soft: rgba(0, 102, 255, 0.2);\n  --bar-muted: #27272a;\n  --shadow-phone: 0 24px 64px rgba(0, 0, 0, 0.85);\n  --shadow-sm: 0 2px 10px rgba(0, 0, 0, 0.45);\n  --shadow-md: 0 14px 32px rgba(0, 0, 0, 0.7);\n}\n\n[data-theme=\"dark\"] #skit-erp-plus-root {\n  border-color: #1c1c21;\n}\n\n[data-theme=\"dark\"] .erp-sheet {\n  border-top: 1px solid rgba(255, 255, 255, 0.11);\n}\n\n[data-theme=\"dark\"] .erp-card-dark {\n  background: linear-gradient(155deg, #0b0b0e, #000000);\n}\n\n[data-theme=\"dark\"] .erp-toast {\n  background: #141418;\n  border: 1px solid rgba(255, 255, 255, 0.14);\n}\n\nbody.skit-erp-plus-active > :not(#skit-erp-plus-root):not(.erp-toast-wrap):not(.erp-anime-slash):not(.erp-nyan-overlay) {\n  display: none !important;\n}\n\n.erp-sync-bar {\n  height: 2.5px;\n  width: 100%;\n  background: linear-gradient(90deg, transparent, var(--electric), #38bdf8, transparent);\n  background-size: 200% 100%;\n  animation: erpSyncSlide 1.1s linear infinite;\n}\n\n@keyframes erpSyncSlide {\n  0% { background-position: 200% 0; }\n  100% { background-position: -200% 0; }\n}\n\n#skit-erp-plus-root,\n#skit-erp-plus-root * {\n  box-sizing: border-box;\n  -webkit-tap-highlight-color: transparent;\n  scrollbar-width: none;\n  -ms-overflow-style: none;\n}\n\n#skit-erp-plus-root::-webkit-scrollbar,\n#skit-erp-plus-root *::-webkit-scrollbar,\nhtml::-webkit-scrollbar,\nbody::-webkit-scrollbar {\n  display: none;\n  width: 0;\n  height: 0;\n}\n\nhtml, body {\n  margin: 0;\n  padding: 0;\n  background: var(--studio-bg);\n  color: var(--text);\n  font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Display\", \"Segoe UI\", Roboto, \"Inter\", sans-serif;\n  line-height: 1.4;\n  overflow-x: hidden;\n}\n\n/* Phone-sized mobile app shell centered on larger viewports */\n#skit-erp-plus-root {\n  height: 100dvh;\n  width: 100%;\n  max-width: 440px;\n  margin: 0 auto;\n  background: var(--bg);\n  color: var(--text);\n  display: flex;\n  flex-direction: column;\n  position: relative;\n  overflow: hidden;\n  box-shadow: var(--shadow-phone);\n}\n\n#skit-erp-plus-root.is-wide {\n  max-width: 1020px;\n}\n\n@media (min-width: 520px) and (pointer: fine) and (min-height: 580px) {\n  body {\n    padding: 14px 0;\n  }\n  #skit-erp-plus-root {\n    height: calc(100dvh - 28px);\n    border-radius: 34px;\n    overflow: hidden;\n    border: 6px solid #0f172a;\n  }\n}\n\n/* Full-bleed responsive layout on touch devices & phone landscape */\n@media (pointer: coarse), (max-height: 580px) {\n  body {\n    padding: 0;\n  }\n  #skit-erp-plus-root {\n    max-width: 100%;\n    height: 100dvh;\n    border: none;\n    border-radius: 0;\n    box-shadow: none;\n  }\n}\n\n.erp-ico {\n  flex-shrink: 0;\n  display: inline-block;\n  vertical-align: middle;\n}\n\n/* Midnight Navy Top App Header (inspired by reference screenshot) */\n.erp-topbar {\n  background: var(--navy);\n  color: #ffffff;\n  padding: 14px 16px 10px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  flex-shrink: 0;\n}\n\n.erp-topbar-left {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n  flex: 1;\n}\n\n.erp-top-avatar {\n  position: relative;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  background: linear-gradient(135deg, #1d72ff, #0ea5e9);\n  color: #fff;\n  font-weight: 800;\n  font-size: 13px;\n  display: grid;\n  place-items: center;\n  border: 2px solid rgba(255, 255, 255, 0.25);\n  cursor: pointer;\n  flex-shrink: 0;\n  overflow: hidden;\n  padding: 0;\n}\n\n.erp-av-stage {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  z-index: 1;\n}\n\n.erp-av-stage svg {\n  width: 100%;\n  height: 100%;\n  display: block;\n}\n\n.erp-av-label {\n  position: relative;\n  z-index: 2;\n  font-size: 11px;\n  font-weight: 900;\n  letter-spacing: 0.02em;\n  line-height: 1;\n  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.92), 0 0 8px rgba(0, 0, 0, 0.78);\n  padding: 2px 4px;\n  border-radius: 6px;\n  background: rgba(8, 10, 18, 0.34);\n}\n\n.erp-top-avatar img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n\n.erp-top-title {\n  font-size: 16px;\n  font-weight: 700;\n  color: #ffffff;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.erp-topbar-actions {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-shrink: 0;\n}\n\n.erp-icon-btn {\n  position: relative;\n  width: 36px;\n  height: 36px;\n  border-radius: 12px;\n  border: 1px solid var(--navy-border);\n  background: var(--navy-tile);\n  color: #ffffff;\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n\n.erp-icon-btn:hover {\n  background: rgba(255, 255, 255, 0.2);\n}\n\n.erp-icon-btn-light {\n  border: 1px solid var(--border);\n  background: var(--bg-soft);\n  color: var(--text);\n}\n\n.erp-badge-count {\n  position: absolute;\n  top: -4px;\n  right: -4px;\n  min-width: 17px;\n  height: 17px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background: #ef4444;\n  color: #fff;\n  font-size: 10px;\n  font-weight: 800;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border: 2px solid var(--navy);\n}\n.erp-notif-btn.active {\n  background: var(--electric);\n  border-color: transparent;\n  color: #ffffff;\n}\n.erp-notif-badge {\n  position: absolute;\n  top: -4px;\n  right: -4px;\n  min-width: 16px;\n  height: 16px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background: #ef4444;\n  color: #ffffff;\n  font-size: 9.5px;\n  font-weight: 800;\n  line-height: 16px;\n  text-align: center;\n  border: 1.5px solid var(--navy);\n  pointer-events: none;\n}\n\n#skit-erp-plus-root.is-workspace .erp-main {\n  padding: 0 !important;\n  overflow: hidden !important;\n  display: flex;\n  flex-direction: column;\n}\n.erp-gwrap-shell {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  background: var(--bg);\n}\n.erp-gwrap-bar {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  padding: 5px 10px;\n  background: var(--bg-elev);\n  border-bottom: 1px solid var(--border);\n}\n.erp-gwrap-left {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  flex: 1;\n  overflow: hidden;\n}\n.erp-gwrap-title {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.erp-gwrap-zoom {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n}\n.erp-gwrap-zoom .erp-btn-sm {\n  padding: 4px 7px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.erp-gwrap-actions {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  flex-shrink: 0;\n}\n.erp-gwrap-bar .is-dim {\n  opacity: 0.45;\n  pointer-events: none;\n}\n.erp-gwrap-stage {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--bg);\n}\n[data-palette=\"apple\"] .erp-gwrap-bar {\n  background: rgba(255, 255, 255, 0.84);\n  backdrop-filter: blur(8px) saturate(140%);\n  -webkit-backdrop-filter: blur(8px) saturate(140%);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-gwrap-bar {\n  background: rgba(15, 23, 42, 0.76);\n}\n[data-palette=\"anime\"] .erp-gwrap-bar {\n  border-bottom: 1px solid var(--border);\n}\n@media (max-width: 480px) {\n  .erp-gwrap-actions .erp-pill {\n    display: none;\n  }\n}\n\n.erp-mode-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 9px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 700;\n  background: var(--navy-tile);\n  color: #dbeafe;\n  border: 1px solid var(--navy-border);\n  cursor: pointer;\n  white-space: nowrap;\n}\n\n.erp-mode-pill.is-live {\n  background: rgba(16, 185, 129, 0.22);\n  color: #6ee7b7;\n  border-color: rgba(16, 185, 129, 0.4);\n}\n\n.erp-mode-pill.is-offline {\n  background: rgba(239, 68, 68, 0.2);\n  color: #fca5a5;\n  border-color: rgba(239, 68, 68, 0.4);\n}\n\n.erp-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n}\n\n/* Main Scrollable Phone Stage */\n.erp-main {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  overflow-y: auto;\n  overflow-x: hidden;\n  -webkit-overflow-scrolling: touch;\n  background: var(--bg);\n  scrollbar-width: none;\n}\n\n/* Midnight Navy Hero Section above the curved sheet */\n.erp-navy-hero {\n  background: var(--navy);\n  color: #ffffff;\n  padding: 8px 18px 42px;\n  margin-bottom: -24px;\n  text-align: center;\n  flex-shrink: 0;\n}\n\n.erp-navy-eyebrow {\n  font-size: 12px;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.65);\n  margin-bottom: 4px;\n}\n\n.erp-navy-metric {\n  font-size: 30px;\n  font-weight: 800;\n  letter-spacing: -0.03em;\n  color: #ffffff;\n  margin: 0 0 4px;\n  font-variant-numeric: tabular-nums;\n}\n\n.erp-navy-sub {\n  font-size: 12.5px;\n  color: rgba(255, 255, 255, 0.72);\n  margin-bottom: 18px;\n}\n\n/* Reference-style 3-4 Square Translucent Quick Action Tiles */\n.erp-action-tiles {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 10px;\n  max-width: 360px;\n  margin: 0 auto;\n}\n\n.erp-action-tile {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  background: transparent;\n  border: none;\n  color: #ffffff;\n  font-size: 11.5px;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 0;\n}\n\n.erp-action-tile > span:last-child {\n  color: rgba(255, 255, 255, 0.92);\n}\n\n.erp-action-box {\n  width: 54px;\n  height: 54px;\n  border-radius: 16px;\n  background: var(--navy-tile);\n  border: 1px solid var(--navy-border);\n  display: grid;\n  place-items: center;\n  color: #ffffff;\n  transition: transform 0.12s ease, background 0.15s ease;\n}\n\n.erp-action-tile:hover .erp-action-box {\n  background: rgba(255, 255, 255, 0.2);\n  transform: translateY(-1px);\n}\n\n/* Curved Elevated White/Dark Sheet */\n.erp-sheet {\n  flex: 1;\n  position: relative;\n  z-index: 2;\n  background: var(--bg);\n  color: var(--text);\n  border-radius: 28px 28px 0 0;\n  padding: 18px 16px 24px;\n  min-width: 0;\n  box-shadow: none;\n  contain: layout style;\n}\n\n.erp-navy-hero + .erp-sheet {\n  box-shadow: none;\n}\n\n/* Inner Page Header (for subpages inside sheet) */\n.erp-page-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-bottom: 14px;\n}\n\n.erp-h1 {\n  margin: 0;\n  font-size: 20px;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n}\n\n.erp-subtitle {\n  margin: 2px 0 0;\n  font-size: 12.5px;\n  color: var(--text-subtle);\n}\n\n/* Cards & Lists */\n.erp-card {\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  padding: 15px;\n  box-shadow: var(--shadow-sm);\n  margin-bottom: 12px;\n  min-width: 0;\n  contain: layout style;\n}\n\n.erp-card-dark {\n  background: linear-gradient(155deg, #091747, #040d2e);\n  color: #ffffff;\n  border: 1px solid var(--navy-border);\n  border-radius: var(--radius);\n  padding: 16px;\n  margin-bottom: 12px;\n}\n\n.erp-card-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 12px;\n}\n\n.erp-card-title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  gap: 7px;\n}\n\n.erp-list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.erp-list-item {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 11px;\n  padding: 12px 13px;\n  border-radius: 15px;\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n  min-width: 0;\n  font-family: inherit;\n  text-align: left;\n  color: var(--text);\n}\n\n.erp-list-item.is-featured {\n  background: var(--electric-soft);\n  border-color: rgba(0, 102, 255, 0.25);\n}\n\n/* Live Timetable Status Colors (Green = 10m before, Yellow = 2m before, Red = Started) */\n.erp-list-item.is-class-green {\n  background: rgba(16, 185, 129, 0.12);\n  border-color: rgba(16, 185, 129, 0.45);\n  box-shadow: inset 4px 0 0 #10b981;\n}\n.erp-list-item.is-class-yellow {\n  background: rgba(245, 158, 11, 0.14);\n  border-color: rgba(245, 158, 11, 0.5);\n  box-shadow: inset 4px 0 0 #f59e0b;\n}\n.erp-list-item.is-class-red {\n  background: rgba(239, 68, 68, 0.13);\n  border-color: rgba(239, 68, 68, 0.5);\n  box-shadow: inset 4px 0 0 #ef4444;\n}\n.erp-list-item.is-class-ended {\n  opacity: 0.62;\n}\n\n.erp-legend-pills {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-bottom: 10px;\n}\n\n.erp-legend-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 9px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 700;\n  background: var(--bg-soft);\n  border: 1px solid var(--border);\n  color: var(--text-muted);\n}\n\n.erp-dot-color {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  display: inline-block;\n}\n\n.erp-alert-dd-wrap {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.erp-alert-dd-btn {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 10px 12px;\n  border-radius: 12px;\n  border: 1px solid var(--border);\n  background: var(--bg-soft);\n  color: var(--text);\n  font-family: inherit;\n  font-size: 12.5px;\n  font-weight: 600;\n  cursor: pointer;\n  text-align: left;\n}\n.erp-alert-dd-label {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  min-width: 0;\n  flex-wrap: wrap;\n}\n.erp-alert-dd-chev {\n  display: inline-flex;\n  color: var(--text-subtle);\n  transition: transform 0.16s ease;\n}\n.erp-alert-dd-btn.is-open .erp-alert-dd-chev {\n  transform: rotate(90deg);\n}\n.erp-alert-dd-menu {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  max-height: 185px;\n  overflow-y: auto;\n  padding: 6px;\n  border-radius: 12px;\n  border: 1px solid var(--border);\n  background: var(--bg-soft);\n  animation: erpCardIn 0.16s ease-out both;\n}\n.erp-alert-dd-opt {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 9px 11px;\n  border-radius: 9px;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--text-muted);\n  font-family: inherit;\n  font-size: 12.5px;\n  font-weight: 600;\n  cursor: pointer;\n  text-align: left;\n}\n.erp-alert-dd-opt.is-selected {\n  background: var(--electric-soft);\n  border-color: var(--electric);\n  color: var(--text);\n  font-weight: 700;\n}\n.erp-alert-dd-check {\n  width: 18px;\n  height: 18px;\n  border-radius: 6px;\n  border: 1.5px solid var(--border);\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n  color: #ffffff;\n}\n.erp-alert-dd-opt.is-selected .erp-alert-dd-check {\n  background: var(--electric);\n  border-color: var(--electric);\n}\n\n.erp-list-item.clickable {\n  cursor: pointer;\n}\n\n.erp-list-icon {\n  width: 38px;\n  height: 38px;\n  border-radius: 12px;\n  background: var(--bg-soft);\n  color: var(--electric);\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n  border: 1px solid var(--border);\n}\n\n.erp-item-main {\n  min-width: 0;\n  flex: 1;\n}\n\n.erp-item-title {\n  font-size: 13.5px;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0 0 2px;\n  word-break: break-word;\n}\n\n.erp-item-meta {\n  font-size: 12px;\n  color: var(--text-subtle);\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  align-items: center;\n  word-break: break-word;\n}\n\n/* Grids (phone-friendly 1-col or 2-col compact) */\n.erp-grid {\n  display: grid;\n  gap: 10px;\n}\n.erp-grid-2 {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.erp-grid-3 {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n@media (max-width: 400px) {\n  .erp-grid-3 {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n\n/* Signature Bottom Navigation Bar (like reference screenshot!) */\n.erp-bottomnav {\n  flex-shrink: 0;\n  z-index: 42;\n  height: calc(var(--bottombar-h) + env(safe-area-inset-bottom, 0px));\n  padding-bottom: env(safe-area-inset-bottom, 0px);\n  background: var(--bg-elev);\n  border-top: 1px solid var(--border);\n  display: grid;\n  grid-template-columns: repeat(5, 1fr);\n  align-items: center;\n  padding-inline: 8px;\n}\n\n.erp-bottom-btn {\n  border: none;\n  background: transparent;\n  color: var(--text-subtle);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 3px;\n  font-size: 10.5px;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 4px 0;\n}\n\n.erp-bottom-icon {\n  width: 40px;\n  height: 40px;\n  border-radius: 13px;\n  display: grid;\n  place-items: center;\n  transition: background 0.15s ease, color 0.15s ease, transform 0.12s ease;\n}\n\n.erp-bottom-btn.active .erp-bottom-icon {\n  background: var(--electric);\n  color: #ffffff;\n  box-shadow: 0 6px 16px rgba(0, 102, 255, 0.35);\n}\n\n.erp-bottom-btn.active {\n  color: var(--electric);\n}\n\n/* Overlay Slide-Over App Drawer */\n.erp-sidebar-backdrop {\n  display: none;\n}\n.erp-sidebar-backdrop.open {\n  display: block;\n  position: fixed;\n  inset: 0;\n  background: rgba(4, 10, 32, 0.72);\n  z-index: 80;\n}\n\n.erp-sidebar {\n  position: fixed;\n  top: 0;\n  left: 0;\n  bottom: 0;\n  width: min(86vw, 315px);\n  background: var(--bg-elev);\n  border-right: 1px solid var(--border);\n  z-index: 85;\n  display: flex;\n  flex-direction: column;\n  transform: translateX(-105%);\n  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);\n  box-shadow: var(--shadow-md);\n}\n\n.erp-sidebar.open {\n  transform: translateX(0);\n}\n\n.erp-sidebar-header {\n  padding: 14px;\n  background: var(--navy);\n  color: #fff;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.erp-sidebar-top-mobile {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n\n.erp-sidebar-nav {\n  flex: 1;\n  overflow-y: auto;\n  padding: 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n\n.erp-nav-group-label {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  color: var(--text-subtle);\n  padding: 0 8px 4px;\n}\n\n.erp-nav-item {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 9px 11px;\n  border-radius: 11px;\n  border: none;\n  background: transparent;\n  color: var(--text-muted);\n  font-size: 13.5px;\n  font-weight: 600;\n  text-align: left;\n  cursor: pointer;\n}\n\n.erp-nav-item:hover {\n  background: var(--bg-soft);\n  color: var(--text);\n}\n\n.erp-nav-item.active {\n  background: var(--electric-soft);\n  color: var(--electric);\n}\n\n.erp-sidebar-footer {\n  padding: 12px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n/* Charts & Graphic Components */\n.erp-chart-donut-wrap {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  flex-wrap: wrap;\n}\n\n.erp-donut-svg {\n  flex-shrink: 0;\n}\n\n.erp-donut-val {\n  font-size: 17px;\n  font-weight: 800;\n  fill: var(--text);\n}\n\n.erp-donut-lbl {\n  font-size: 10px;\n  font-weight: 600;\n  fill: var(--text-subtle);\n}\n\n.erp-chart-legend {\n  flex: 1;\n  min-width: 140px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.erp-legend-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12.5px;\n}\n\n.erp-legend-dot {\n  width: 10px;\n  height: 10px;\n  border-radius: 4px;\n  flex-shrink: 0;\n}\n\n.erp-legend-name {\n  color: var(--text-muted);\n  flex: 1;\n}\n\n.erp-legend-val {\n  font-weight: 700;\n  color: var(--text);\n}\n\n/* Vertical Column Chart */\n.erp-vbar-chart {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 8px;\n  padding-top: 16px;\n}\n\n.erp-vbar-col {\n  flex: 1;\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 5px;\n  min-width: 0;\n}\n\n.erp-vbar-num {\n  font-size: 10.5px;\n  font-weight: 700;\n  color: var(--text-subtle);\n}\n\n.erp-vbar-col.is-active .erp-vbar-num {\n  color: var(--electric);\n}\n\n.erp-vbar-track {\n  flex: 1;\n  width: 100%;\n  max-width: 26px;\n  border-radius: 8px;\n  background: var(--bg-soft);\n  display: flex;\n  align-items: flex-end;\n  overflow: hidden;\n}\n\n.erp-vbar-fill {\n  width: 100%;\n  border-radius: 8px;\n  transition: height 0.3s ease;\n}\n\n.erp-vbar-lbl {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-subtle);\n}\n\n.erp-vbar-col.is-active .erp-vbar-lbl {\n  color: var(--electric);\n}\n\n/* Horizontal Comparison Bars */\n.erp-hbar-list {\n  display: flex;\n  flex-direction: column;\n  gap: 11px;\n}\n\n.erp-hbar-top {\n  display: flex;\n  justify-content: space-between;\n  gap: 8px;\n  font-size: 12.5px;\n  margin-bottom: 5px;\n}\n\n.erp-hbar-name {\n  font-weight: 600;\n  color: var(--text);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.erp-hbar-val {\n  font-weight: 800;\n  color: var(--text);\n  flex-shrink: 0;\n}\n\n.erp-hbar-track {\n  position: relative;\n  width: 100%;\n  height: 9px;\n  border-radius: 999px;\n  background: var(--bg-muted);\n  overflow: visible;\n}\n\n.erp-hbar-fill {\n  height: 100%;\n  border-radius: 999px;\n}\n\n.erp-hbar-thresh {\n  position: absolute;\n  top: -3px;\n  bottom: -3px;\n  width: 2px;\n  background: var(--danger);\n  border-radius: 2px;\n}\n\n/* Day Timeline Strip */\n.erp-day-strip-wrap {\n  margin-bottom: 12px;\n}\n.erp-day-strip {\n  display: flex;\n  gap: 3px;\n  height: 10px;\n  border-radius: 999px;\n  overflow: hidden;\n  background: var(--bg-muted);\n}\n.erp-day-seg {\n  height: 100%;\n  border-radius: 4px;\n}\n.erp-day-strip-meta {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-top: 6px;\n  font-size: 11.5px;\n  color: var(--text-subtle);\n}\n.erp-dot-sm {\n  display: inline-block;\n  width: 8px;\n  height: 8px;\n  border-radius: 3px;\n  margin-right: 4px;\n}\n\n/* Buttons, Pills, Inputs, Tabs */\n.erp-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 10px 15px;\n  border-radius: 13px;\n  border: 1px solid var(--border);\n  background: var(--bg-elev);\n  color: var(--text);\n  font-size: 13px;\n  font-weight: 700;\n  font-family: inherit;\n  cursor: pointer;\n  text-decoration: none;\n  white-space: nowrap;\n}\n\n.erp-btn-primary {\n  background: var(--electric);\n  border-color: var(--electric);\n  color: #ffffff;\n  box-shadow: 0 6px 16px rgba(0, 102, 255, 0.25);\n}\n\n.erp-btn-danger {\n  background: var(--danger-soft);\n  border-color: transparent;\n  color: var(--danger);\n}\n\n.erp-btn-sm {\n  padding: 6px 11px;\n  font-size: 12px;\n  border-radius: 10px;\n}\n\n.erp-btn-block {\n  width: 100%;\n}\n\n.erp-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 9px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 700;\n  background: var(--bg-muted);\n  color: var(--text-muted);\n  white-space: nowrap;\n}\n.erp-pill.primary { background: var(--primary-soft); color: var(--primary); }\n.erp-pill.accent { background: var(--accent-soft); color: var(--accent); }\n.erp-pill.danger { background: var(--danger-soft); color: var(--danger); }\n.erp-pill.warn { background: var(--warn-soft); color: var(--warn); }\n.erp-pill.success { background: var(--success-soft); color: var(--success); }\n\n.erp-input-wrap {\n  position: relative;\n  display: flex;\n  align-items: center;\n}\n.erp-input-wrap .erp-ico {\n  position: absolute;\n  left: 11px;\n  color: var(--text-subtle);\n  pointer-events: none;\n}\n\n.erp-input,\n.erp-select,\n.erp-textarea {\n  width: 100%;\n  border: 1px solid var(--border);\n  background: var(--bg-soft);\n  color: var(--text);\n  border-radius: 12px;\n  padding: 10px 12px;\n  font-size: 14px;\n  font-family: inherit;\n  outline: none;\n}\n.erp-input-wrap .erp-input { padding-left: 34px; }\n.erp-input:focus, .erp-select:focus, .erp-textarea:focus {\n  border-color: var(--electric);\n  box-shadow: 0 0 0 3px var(--primary-soft);\n}\n\n.erp-tabs {\n  display: flex;\n  gap: 6px;\n  overflow-x: auto;\n  padding-bottom: 4px;\n  margin-bottom: 12px;\n  scrollbar-width: none;\n}\n.erp-tabs::-webkit-scrollbar { display: none; }\n\n.erp-tab {\n  padding: 7px 13px;\n  border-radius: 999px;\n  border: 1px solid var(--border);\n  background: var(--bg-elev);\n  color: var(--text-muted);\n  font-size: 12.5px;\n  font-weight: 700;\n  cursor: pointer;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.erp-tab.active {\n  background: var(--electric);\n  border-color: var(--electric);\n  color: #fff;\n}\n\n.erp-callout {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 11px 13px;\n  border-radius: 14px;\n  background: var(--danger-soft);\n  color: var(--danger);\n  font-size: 12.5px;\n  font-weight: 700;\n  cursor: pointer;\n  margin-bottom: 8px;\n}\n.erp-callout.info {\n  background: var(--electric-soft);\n  color: var(--electric);\n}\n\n/* Reference Screen 3: Midnight Navy QR Scanner / Gate Pass */\n.erp-qr-screen {\n  background: var(--navy);\n  color: #ffffff;\n  border-radius: 24px;\n  padding: 24px 18px;\n  text-align: center;\n}\n\n.erp-qr-viewfinder {\n  position: relative;\n  display: inline-block;\n  padding: 16px;\n  margin: 14px 0;\n}\n\n.erp-qr-corner {\n  position: absolute;\n  width: 24px;\n  height: 24px;\n  border-color: rgba(255, 255, 255, 0.75);\n  border-style: solid;\n}\n.erp-qr-corner.tl { top: 0; left: 0; border-width: 2.5px 0 0 2.5px; border-radius: 8px 0 0 0; }\n.erp-qr-corner.tr { top: 0; right: 0; border-width: 2.5px 2.5px 0 0; border-radius: 0 8px 0 0; }\n.erp-qr-corner.bl { bottom: 0; left: 0; border-width: 0 0 2.5px 2.5px; border-radius: 0 0 0 8px; }\n.erp-qr-corner.br { bottom: 0; right: 0; border-width: 0 2.5px 2.5px 0; border-radius: 0 0 8px 0; }\n\n.erp-qr-inner {\n  background: #ffffff;\n  color: #0b132b;\n  padding: 12px;\n  border-radius: 14px;\n  display: inline-block;\n}\n.erp-qr-inner img {\n  width: 190px;\n  height: 190px;\n  display: block;\n}\n\n/* Key-value & Forms & Tables */\n.erp-kv-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n@media (max-width: 380px) {\n  .erp-kv-grid { grid-template-columns: 1fr; }\n}\n.erp-kv {\n  padding: 10px 12px;\n  border-radius: 12px;\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n}\n.erp-kv-label { font-size: 10.5px; font-weight: 700; color: var(--text-subtle); text-transform: uppercase; }\n.erp-kv-val { font-size: 13px; font-weight: 700; color: var(--text); word-break: break-word; margin-top: 2px; }\n\n.erp-form-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px; }\n.erp-label { font-size: 12.5px; font-weight: 700; color: var(--text-muted); }\n\n.erp-table-wrap { width: 100%; overflow-x: auto; border-radius: 12px; border: 1px solid var(--border); }\n.erp-table { width: 100%; border-collapse: collapse; font-size: 12.5px; }\n.erp-table th, .erp-table td { padding: 9px 10px; text-align: left; border-bottom: 1px solid var(--border); }\n.erp-table th { background: var(--bg-soft); font-size: 11px; font-weight: 700; color: var(--text-subtle); }\n\n.erp-toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 12px; }\n.erp-toolbar-grow { flex: 1; min-width: 180px; }\n\n.erp-app-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 9px;\n}\n.erp-app-tile {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  gap: 7px;\n  padding: 13px 6px;\n  border-radius: 15px;\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n  color: var(--text);\n  font-size: 11.5px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.erp-app-tile:hover {\n  border-color: var(--electric);\n  background: var(--electric-soft);\n}\n\n.erp-avatar {\n  width: 42px;\n  height: 42px;\n  border-radius: 13px;\n  object-fit: cover;\n  background: var(--electric-soft);\n  color: var(--electric);\n  display: grid;\n  place-items: center;\n  font-weight: 800;\n  font-size: 14px;\n  flex-shrink: 0;\n}\n\n.erp-rating-row { display: flex; gap: 6px; flex-wrap: wrap; }\n.erp-rate-btn {\n  min-width: 38px; height: 34px; padding: 0 9px; border-radius: 9px;\n  border: 1px solid var(--border); background: var(--bg-soft); color: var(--text-muted);\n  font-weight: 700; font-size: 12.5px; cursor: pointer;\n}\n.erp-rate-btn.active { background: var(--electric); border-color: var(--electric); color: #fff; }\n\n.erp-video-box {\n  position: relative; width: 100%; padding-top: 56.25%; border-radius: 14px; overflow: hidden; background: #020617;\n}\n.erp-video-box iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }\n\n/* Modals & Toasts */\n.erp-modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(4, 13, 46, 0.56);\n  z-index: 100;\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n}\n\n.erp-modal {\n  background: var(--bg-elev);\n  border-top: 1px solid var(--border);\n  border-radius: 26px 26px 0 0;\n  width: min(440px, 100%);\n  max-height: 88dvh;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  box-shadow: var(--shadow-md);\n}\n\n.erp-modal-head {\n  padding: 14px 16px;\n  border-bottom: 1px solid var(--border);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n\n.erp-modal-body {\n  padding: 16px;\n  overflow-y: auto;\n  flex: 1;\n}\n\n.erp-modal-foot {\n  padding: 12px 16px calc(12px + env(safe-area-inset-bottom, 0px));\n  border-top: 1px solid var(--border);\n  background: var(--bg-elev);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.erp-receipt-stage {\n  background: #ffffff;\n  color: #0f172a;\n  border: 1px solid var(--border);\n  border-radius: 14px;\n  overflow: hidden;\n  min-height: 240px;\n}\n\n.erp-receipt-frame {\n  width: 100%;\n  height: 54dvh;\n  border: 0;\n  display: block;\n  background: #ffffff;\n}\n\n.erp-receipt-pages {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 8px;\n  background: #f1f5f9;\n}\n\n.erp-receipt-page-img {\n  width: 100%;\n  height: auto;\n  display: block;\n  border-radius: 8px;\n  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.08);\n  background: #ffffff;\n}\n\n.erp-toast-wrap {\n  position: fixed;\n  bottom: 84px;\n  left: 50%;\n  transform: translateX(-50%);\n  z-index: 120;\n  width: min(90vw, 380px);\n}\n.erp-toast {\n  background: var(--navy);\n  color: #fff;\n  padding: 11px 16px;\n  border-radius: 14px;\n  font-size: 13px;\n  font-weight: 700;\n  text-align: center;\n  box-shadow: var(--shadow-md);\n}\n.erp-empty { text-align: center; padding: 28px 14px; color: var(--text-subtle); font-size: 13.5px; }\n\n/* Settings, Theme Swatches, Switch, Notice Delete & Laundry Token Badges */\n.erp-theme-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n.erp-theme-card {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 11px;\n  border-radius: 14px;\n  border: 1.5px solid var(--border);\n  background: var(--bg-soft);\n  color: var(--text);\n  font-family: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.erp-theme-card.active {\n  border-color: var(--electric);\n  background: var(--electric-soft);\n}\n.erp-theme-swatch {\n  width: 28px;\n  height: 28px;\n  border-radius: 9px;\n  flex-shrink: 0;\n  border: 1px solid rgba(128, 128, 128, 0.25);\n  display: grid;\n  place-items: center;\n}\n.erp-theme-dot {\n  width: 11px;\n  height: 11px;\n  border-radius: 999px;\n  border: 1.5px solid rgba(255, 255, 255, 0.85);\n}\n.erp-switch {\n  position: relative;\n  width: 44px;\n  height: 26px;\n  border-radius: 999px;\n  border: none;\n  background: var(--bg-muted);\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: background 0.18s ease;\n  padding: 0;\n}\n.erp-switch::after {\n  content: \"\";\n  position: absolute;\n  top: 3px;\n  left: 3px;\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  background: #ffffff;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);\n  transition: transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n.erp-switch.is-on {\n  background: var(--electric);\n}\n.erp-switch.is-on::after {\n  transform: translateX(18px);\n}\n.erp-icon-del {\n  width: 32px;\n  height: 32px;\n  border-radius: 10px;\n  border: 1px solid transparent;\n  background: var(--danger-soft);\n  color: var(--danger);\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.erp-token-code {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 8px;\n  border-radius: 8px;\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 0.06em;\n  background: var(--electric-soft);\n  color: var(--electric);\n  border: 1px solid var(--primary-soft);\n  cursor: pointer;\n}\n\n/* Anime Signature Theme Picker Cards */\n.erp-wp-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 9px;\n}\n.erp-wp-card {\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  padding: 6px;\n  background: var(--bg-soft);\n  color: var(--text);\n  font-family: inherit;\n  cursor: pointer;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  text-align: left;\n  transition: border-color 0.2s ease, transform 0.16s ease, box-shadow 0.2s ease;\n}\n.erp-wp-card.active {\n  border-color: var(--electric);\n  background: var(--electric-soft);\n  box-shadow: 0 0 0 1px var(--electric), 0 8px 18px rgba(0, 0, 0, 0.14);\n}\n.erp-wp-thumb {\n  position: relative;\n  width: 100%;\n  height: 54px;\n  border-radius: 8px;\n  background-size: cover;\n  background-position: center;\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  overflow: hidden;\n}\n.erp-wp-icon {\n  position: absolute;\n  right: 6px;\n  bottom: 6px;\n  width: 24px;\n  height: 24px;\n  border-radius: 8px;\n  background: rgba(0, 0, 0, 0.62);\n  color: #ffffff;\n  display: grid;\n  place-items: center;\n  border: 1px solid rgba(255, 255, 255, 0.28);\n}\n.erp-wp-name {\n  font-size: 12px;\n  font-weight: 800;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  padding: 0 2px;\n}\n.erp-wp-sub {\n  font-size: 10.5px;\n  color: var(--text-subtle);\n  padding: 0 2px 2px;\n}\n.erp-anime-motif {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--electric);\n  margin: 4px auto 6px;\n  opacity: 0.92;\n}\n.erp-page-header .erp-anime-motif {\n  justify-content: flex-start;\n  margin: 4px 0 0;\n}\n\n/* =========================================================\n   APPLE THEME — FLOATING GLASS DASHBOARD & LIQUID GLASS UI\n   ========================================================= */\n[data-palette=\"apple\"] {\n  --studio-bg: #dbe6ff;\n  --navy: rgba(255, 255, 255, 0.68);\n  --navy-2: rgba(255, 255, 255, 0.8);\n  --navy-tile: rgba(255, 255, 255, 0.72);\n  --navy-border: rgba(255, 255, 255, 0.75);\n  --electric: #007aff;\n  --electric-hover: #0062cc;\n  --electric-soft: rgba(0, 122, 255, 0.13);\n  --bg: transparent;\n  --bg-elev: rgba(255, 255, 255, 0.7);\n  --bg-soft: rgba(255, 255, 255, 0.56);\n  --bg-muted: rgba(142, 142, 147, 0.18);\n  --text: #0b132b;\n  --text-muted: #334155;\n  --text-subtle: #64748b;\n  --border: rgba(255, 255, 255, 0.75);\n  --primary: #007aff;\n  --primary-hover: #0062cc;\n  --primary-soft: rgba(0, 122, 255, 0.13);\n  --success: #34c759;\n  --success-soft: rgba(52, 199, 89, 0.16);\n  --danger: #ff3b30;\n  --danger-soft: rgba(255, 59, 48, 0.14);\n  --warn: #ff9500;\n  --warn-soft: rgba(255, 149, 0, 0.16);\n  --shadow-sm: 0 8px 24px rgba(15, 23, 42, 0.06);\n  --shadow-md: 0 18px 42px rgba(15, 23, 42, 0.14);\n  --radius: 20px;\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] {\n  --studio-bg: #02040a;\n  --navy: rgba(24, 28, 42, 0.65);\n  --navy-2: rgba(32, 36, 54, 0.76);\n  --navy-tile: rgba(255, 255, 255, 0.09);\n  --navy-border: rgba(255, 255, 255, 0.16);\n  --electric: #0a84ff;\n  --electric-hover: #409cff;\n  --electric-soft: rgba(10, 132, 255, 0.22);\n  --bg: transparent;\n  --bg-elev: rgba(28, 28, 34, 0.66);\n  --bg-soft: rgba(42, 42, 50, 0.6);\n  --bg-muted: rgba(82, 82, 92, 0.45);\n  --text: #ffffff;\n  --text-muted: #e5e5ea;\n  --text-subtle: #98989f;\n  --border: rgba(255, 255, 255, 0.16);\n  --primary: #0a84ff;\n  --primary-soft: rgba(10, 132, 255, 0.22);\n  --success: #30d158;\n  --danger: #ff453a;\n  --warn: #ff9f0a;\n}\n[data-palette=\"apple\"] #skit-erp-plus-root {\n  font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Display\", \"SF Pro Text\", \"Helvetica Neue\", sans-serif;\n  background:\n    radial-gradient(circle at 15% 12%, rgba(56, 189, 248, 0.34), transparent 46%),\n    radial-gradient(circle at 86% 24%, rgba(168, 85, 247, 0.24), transparent 48%),\n    radial-gradient(circle at 45% 88%, rgba(59, 130, 246, 0.26), transparent 52%),\n    linear-gradient(160deg, #eef4ff 0%, #f5f3ff 50%, #e0f2fe 100%);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] #skit-erp-plus-root {\n  background:\n    radial-gradient(circle at 18% 12%, rgba(10, 132, 255, 0.28), transparent 46%),\n    radial-gradient(circle at 84% 28%, rgba(139, 92, 246, 0.22), transparent 48%),\n    radial-gradient(circle at 42% 86%, rgba(14, 165, 233, 0.18), transparent 52%),\n    linear-gradient(160deg, #030712 0%, #070b18 55%, #0b0716 100%);\n}\n[data-palette=\"apple\"] .erp-topbar {\n  background: rgba(255, 255, 255, 0.82);\n  backdrop-filter: blur(8px) saturate(140%);\n  -webkit-backdrop-filter: blur(8px) saturate(140%);\n  color: var(--text);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.65);\n  padding: 12px 16px 10px;\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-topbar {\n  background: rgba(22, 24, 34, 0.66);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.12);\n}\n[data-palette=\"apple\"] .erp-top-title {\n  color: var(--text);\n  font-weight: 700;\n  letter-spacing: -0.02em;\n}\n[data-palette=\"apple\"] .erp-icon-btn {\n  background: rgba(120, 120, 128, 0.14);\n  border: 1px solid rgba(255, 255, 255, 0.4);\n  color: var(--electric);\n  border-radius: 999px;\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-icon-btn {\n  border-color: rgba(255, 255, 255, 0.14);\n}\n[data-palette=\"apple\"] .erp-mode-pill {\n  background: rgba(120, 120, 128, 0.14);\n  border: 1px solid rgba(255, 255, 255, 0.4);\n  color: var(--text-muted);\n}\n[data-palette=\"apple\"] .erp-mode-pill.is-live {\n  background: var(--success-soft);\n  color: var(--success);\n  border-color: rgba(52, 199, 89, 0.35);\n}\n[data-palette=\"apple\"] .erp-mode-pill.is-offline {\n  background: var(--danger-soft);\n  color: var(--danger);\n  border-color: rgba(255, 59, 48, 0.35);\n}\n[data-palette=\"apple\"] .erp-main {\n  background: transparent;\n}\n/* Floating Glass Dashboard Card */\n[data-palette=\"apple\"] .erp-navy-hero {\n  background: rgba(255, 255, 255, 0.78);\n  backdrop-filter: blur(8px) saturate(140%);\n  -webkit-backdrop-filter: blur(8px) saturate(140%);\n  color: var(--text);\n  margin: 12px 14px 10px;\n  padding: 18px 16px !important;\n  border-radius: 26px;\n  border: 1px solid rgba(255, 255, 255, 0.78);\n  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.7);\n  text-align: left;\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-navy-hero {\n  background: rgba(26, 28, 40, 0.64);\n  border-color: rgba(255, 255, 255, 0.16);\n  box-shadow: 0 16px 38px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14);\n}\n[data-palette=\"apple\"] .erp-navy-eyebrow {\n  color: var(--text-subtle);\n  text-transform: uppercase;\n  font-size: 11px;\n  letter-spacing: 0.06em;\n}\n[data-palette=\"apple\"] .erp-navy-metric {\n  color: var(--text);\n  font-size: 25px;\n  letter-spacing: -0.03em;\n}\n[data-palette=\"apple\"] .erp-navy-sub {\n  color: var(--text-subtle);\n  margin-bottom: 14px;\n}\n[data-palette=\"apple\"] .erp-navy-hero .erp-btn:not(.erp-btn-primary) {\n  background: var(--bg-elev) !important;\n  color: var(--electric) !important;\n  border-color: var(--border) !important;\n}\n[data-palette=\"apple\"] .erp-action-tiles {\n  max-width: 100%;\n  gap: 10px;\n}\n[data-palette=\"apple\"] .erp-action-tile {\n  color: var(--text);\n}\n[data-palette=\"apple\"] .erp-action-tile > span:last-child {\n  color: var(--text-muted);\n  font-weight: 600;\n}\n[data-palette=\"apple\"] .erp-action-box {\n  background: rgba(255, 255, 255, 0.78);\n  color: var(--electric);\n  border: 1px solid rgba(255, 255, 255, 0.85);\n  border-radius: 16px;\n  box-shadow: 0 4px 14px rgba(0, 122, 255, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-action-box {\n  background: rgba(255, 255, 255, 0.1);\n  border-color: rgba(255, 255, 255, 0.16);\n  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.14);\n}\n[data-palette=\"apple\"] .erp-sheet {\n  background: transparent;\n  border-radius: 0 !important;\n  box-shadow: none;\n  border-top: none;\n  padding: 6px 14px 20px;\n}\n[data-palette=\"apple\"] .erp-card,\n[data-palette=\"apple\"] .erp-list-item,\n[data-palette=\"apple\"] .erp-app-tile,\n[data-palette=\"apple\"] .erp-tab {\n  background: rgba(255, 255, 255, 0.82);\n  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.65);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-card,\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-list-item,\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-app-tile,\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-tab {\n  background: rgba(32, 34, 46, 0.84);\n  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.12);\n}\n[data-palette=\"apple\"] .erp-tab.active {\n  background: var(--electric);\n  color: #ffffff;\n}\n[data-palette=\"apple\"] .erp-modal {\n  background: rgba(248, 250, 255, 0.96);\n  box-shadow: 0 -10px 36px rgba(15, 23, 42, 0.16);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-modal {\n  background: rgba(24, 26, 36, 0.96);\n}\n[data-palette=\"apple\"] .erp-card-dark,\n[data-palette=\"apple\"] .erp-qr-screen {\n  background: linear-gradient(160deg, rgba(28, 28, 36, 0.94), rgba(10, 12, 20, 0.96));\n  border-radius: 22px;\n}\n[data-palette=\"apple\"] .erp-switch.is-on {\n  background: var(--success);\n}\n/* Floating Glass Pill Bottom Dock */\n[data-palette=\"apple\"] .erp-bottomnav {\n  margin: 0 12px calc(10px + env(safe-area-inset-bottom, 0px));\n  padding: 0 8px;\n  height: 62px;\n  border-radius: 26px;\n  background: rgba(255, 255, 255, 0.84);\n  backdrop-filter: blur(8px) saturate(140%);\n  -webkit-backdrop-filter: blur(8px) saturate(140%);\n  border: 1px solid rgba(255, 255, 255, 0.78);\n  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.75);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-bottomnav {\n  background: rgba(24, 26, 36, 0.76);\n  border-color: rgba(255, 255, 255, 0.16);\n  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.12);\n}\n[data-palette=\"apple\"] .erp-bottom-icon {\n  width: 46px;\n  height: 30px;\n  border-radius: 999px;\n}\n[data-palette=\"apple\"] .erp-bottom-btn.active .erp-bottom-icon {\n  background: var(--electric-soft);\n  color: var(--electric);\n  box-shadow: none;\n}\n[data-palette=\"apple\"] .erp-toast {\n  background: rgba(24, 26, 36, 0.94);\n  border-radius: 999px;\n  padding: 10px 18px;\n}\n\n/* =========================================================\n   ANIME STUDIO COLLECTION — 4 DISTINCT LUXURY UI PARADIGMS\n   1. Swords  -> Crimson Lacquer & Damascus Atelier\n   2. Cars    -> Apex Carbon Motorsport Cockpit\n   3. Mecha   -> Aegis Orbital Aerospace HUD\n   4. Ninja   -> Kage Obsidian Stealth Minimal\n   ========================================================= */\n\n/* Shared structural wallpaper & transition baseline */\n[data-palette=\"anime\"] #skit-erp-plus-root {\n  background-color: #06070c;\n  background-image: var(--erp-wallpaper);\n  background-size: cover;\n  background-position: center bottom;\n}\n[data-palette=\"anime\"] .erp-main {\n  background: transparent;\n}\n[data-palette=\"anime\"] .erp-navy-hero {\n  background: linear-gradient(180deg, rgba(5, 6, 12, 0.62) 0%, rgba(5, 6, 12, 0.16) 100%);\n  border-bottom: none;\n}\n[data-palette=\"anime\"] .erp-navy-metric,\n[data-palette=\"anime\"] .erp-navy-eyebrow,\n[data-palette=\"anime\"] .erp-navy-sub {\n  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.88);\n}\n[data-palette=\"anime\"] .erp-btn,\n[data-palette=\"anime\"] .erp-tab,\n[data-palette=\"anime\"] .erp-pill,\n[data-palette=\"anime\"] .erp-mode-pill {\n  font-weight: 600;\n  letter-spacing: 0.01em;\n}\n[data-palette=\"anime\"] .erp-card,\n[data-palette=\"anime\"] .erp-list-item,\n[data-palette=\"anime\"] .erp-app-tile,\n[data-palette=\"anime\"] .erp-kv,\n[data-palette=\"anime\"] .erp-modal {\n  border-radius: 14px;\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n  transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.16s ease;\n}\n[data-palette=\"anime\"] .erp-app-tile {\n  background: var(--bg-elev);\n  color: var(--text);\n}\n[data-palette=\"anime\"] .erp-app-tile .erp-ico {\n  display: block;\n  flex-shrink: 0;\n  color: var(--text);\n  stroke: currentColor;\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-card,\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-list-item,\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-app-tile,\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-kv {\n  background: rgba(10, 13, 24, 0.88);\n  box-shadow: none;\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-modal {\n  background: rgba(11, 13, 21, 0.96);\n  box-shadow: 0 -10px 32px rgba(0, 0, 0, 0.72), 0 0 18px var(--electric-soft);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-tabs {\n  background: rgba(11, 13, 21, 0.88);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 999px;\n  padding: 3px;\n}\n[data-palette=\"anime\"] .erp-list-item.clickable:active,\n[data-palette=\"anime\"] .erp-app-tile:active,\n[data-palette=\"anime\"] .erp-btn:active {\n  transform: scale3d(0.97, 0.97, 1);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-donut-svg circle[stroke-dasharray] {\n  filter: drop-shadow(0 0 6px var(--electric));\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-avatar,\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-avatar-lg {\n  border: 2px solid var(--electric);\n  box-shadow: 0 0 18px var(--electric-soft), 0 0 0 3px rgba(255, 255, 255, 0.08);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-tab.active {\n  background: linear-gradient(135deg, var(--electric), var(--electric-hover));\n  color: #ffffff;\n  border-color: var(--electric);\n  box-shadow: 0 2px 12px var(--electric-soft);\n}\n\n/* ---------------------------------------------------------\n   1. SWORDS — SOLO LEVELING [ SYSTEM ] AWAKENED HOLO UI\n   --------------------------------------------------------- */\n[data-palette=\"anime\"],\n[data-palette=\"anime\"][data-anime-style=\"swords\"] {\n  --studio-bg: #05060e;\n  --navy: rgba(8, 12, 26, 0.78);\n  --navy-2: rgba(14, 20, 42, 0.84);\n  --navy-tile: rgba(56, 189, 248, 0.12);\n  --navy-border: rgba(56, 189, 248, 0.42);\n  --electric: #0284c7;\n  --electric-hover: #0369a1;\n  --electric-soft: rgba(56, 189, 248, 0.28);\n  --primary: #0284c7;\n  --primary-hover: #0369a1;\n  --primary-soft: rgba(56, 189, 248, 0.24);\n  --accent: #818cf8;\n  --bg: transparent;\n  --bg-elev: rgba(244, 248, 255, 0.92);\n  --bg-soft: rgba(235, 243, 255, 0.86);\n  --bg-muted: rgba(219, 234, 254, 0.76);\n  --border: rgba(56, 189, 248, 0.34);\n  --text: #0b132b;\n  --text-muted: #334155;\n  --text-subtle: #64748b;\n  --shadow-sm: 0 4px 16px rgba(15, 23, 42, 0.12);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"],\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"swords\"] {\n  --studio-bg: #04050c;\n  --navy: rgba(7, 10, 24, 0.82);\n  --navy-2: rgba(12, 16, 36, 0.88);\n  --electric: #38bdf8;\n  --electric-hover: #6366f1;\n  --electric-soft: rgba(56, 189, 248, 0.32);\n  --primary: #38bdf8;\n  --primary-soft: rgba(56, 189, 248, 0.28);\n  --accent: #a78bfa;\n  --bg-elev: rgba(9, 13, 28, 0.88);\n  --bg-soft: rgba(13, 18, 38, 0.84);\n  --bg-muted: rgba(24, 30, 60, 0.78);\n  --border: rgba(56, 189, 248, 0.44);\n  --text: #f0f9ff;\n  --text-muted: #bae6fd;\n  --text-subtle: #94a3b8;\n  --shadow-sm: 0 8px 24px rgba(0, 0, 0, 0.56), 0 0 18px rgba(56, 189, 248, 0.16);\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-topbar {\n  background: linear-gradient(180deg, rgba(5, 7, 16, 0.94), rgba(5, 7, 16, 0.72));\n  backdrop-filter: blur(8px);\n  border-bottom: 1px solid rgba(56, 189, 248, 0.35);\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-sheet {\n  background: rgba(240, 247, 255, 0.52);\n  border-radius: 18px 18px 0 0 !important;\n  border-top: 1px solid rgba(56, 189, 248, 0.38);\n  box-shadow: none;\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-sheet {\n  background: rgba(6, 10, 22, 0.42);\n  border-top: 1px solid rgba(56, 189, 248, 0.4);\n  box-shadow: none;\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-btn,\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-tab {\n  border-radius: 10px;\n}\n/* Floating Holographic Island Capsule Dock + Center Raised Diamond [ Skills ] Orb */\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-bottomnav.is-dock-swords {\n  margin: 0 12px calc(10px + env(safe-area-inset-bottom, 0px));\n  height: 60px;\n  border-radius: 18px;\n  background: rgba(8, 12, 26, 0.92);\n  backdrop-filter: blur(8px);\n  border: 1px solid rgba(56, 189, 248, 0.45);\n  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55), 0 0 18px rgba(56, 189, 248, 0.22);\n  overflow: visible;\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-bottomnav .erp-bottom-btn {\n  color: #94a3b8;\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-bottomnav .erp-bottom-btn.active {\n  color: #38bdf8;\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-bottomnav.is-dock-swords .erp-dock-apps .erp-bottom-icon {\n  width: 44px;\n  height: 44px;\n  margin-top: -16px;\n  border-radius: 14px;\n  transform: rotate(45deg);\n  background: linear-gradient(135deg, #0284c7, #6366f1);\n  color: #ffffff;\n  border: 1.5px solid #bae6fd;\n  box-shadow: 0 0 18px rgba(56, 189, 248, 0.55);\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-bottomnav.is-dock-swords .erp-dock-apps .erp-bottom-icon svg {\n  transform: rotate(-45deg);\n}\n\n/* Custom Swords [ SYSTEM ] Dashboard Components */\n.erp-sys-stage {\n  padding: 10px 14px 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.erp-sys-window {\n  border-radius: 14px;\n  background: rgba(7, 11, 24, 0.88);\n  border: 1px solid rgba(56, 189, 248, 0.48);\n  box-shadow: inset 0 0 22px rgba(56, 189, 248, 0.14), 0 8px 24px rgba(0, 0, 0, 0.45);\n  overflow: hidden;\n  color: #f0f9ff;\n}\n.erp-sys-head {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 7px 12px;\n  font-size: 10.5px;\n  font-weight: 800;\n  letter-spacing: 0.12em;\n  background: rgba(56, 189, 248, 0.12);\n  border-bottom: 1px solid rgba(56, 189, 248, 0.28);\n  color: #7dd3fc;\n}\n.erp-sys-bang {\n  width: 16px;\n  height: 16px;\n  border-radius: 4px;\n  border: 1px solid #38bdf8;\n  display: grid;\n  place-items: center;\n  color: #ffffff;\n  font-size: 10px;\n}\n.erp-sys-lvl {\n  margin-left: auto;\n  color: #a78bfa;\n}\n.erp-sys-body {\n  display: grid;\n  grid-template-columns: 1fr 94px;\n  gap: 10px;\n  padding: 12px;\n  align-items: center;\n}\n.erp-sys-player {\n  font-size: 17px;\n  font-weight: 900;\n  color: #ffffff;\n  letter-spacing: 0.01em;\n}\n.erp-sys-job {\n  font-size: 11px;\n  color: #93c5fd;\n  margin: 2px 0 8px;\n}\n.erp-sys-hp-label {\n  display: flex;\n  justify-content: space-between;\n  font-size: 10.5px;\n  color: #bae6fd;\n  margin-bottom: 4px;\n}\n.erp-sys-hp-track {\n  height: 8px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.1);\n  overflow: hidden;\n  border: 1px solid rgba(56, 189, 248, 0.35);\n}\n.erp-sys-hp-fill {\n  height: 100%;\n  border-radius: 999px;\n  background: linear-gradient(90deg, #0ea5e9, #38bdf8, #a855f7);\n  box-shadow: 0 0 10px #38bdf8;\n}\n.erp-sys-mini-stats {\n  display: flex;\n  gap: 12px;\n  margin-top: 8px;\n  font-size: 11px;\n  color: #cbd5e1;\n}\n.erp-sys-mini-stats b {\n  color: #38bdf8;\n}\n.erp-sys-char-frame {\n  width: 94px;\n  height: 118px;\n  border-radius: 12px;\n  overflow: hidden;\n  border: 1px solid rgba(56, 189, 248, 0.55);\n  box-shadow: 0 0 16px rgba(56, 189, 248, 0.32);\n}\n.erp-sys-char-frame img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center 15%;\n  display: block;\n}\n.erp-sys-split {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n.erp-sys-quest-box {\n  border-radius: 12px;\n  padding: 10px 11px;\n  background: rgba(9, 13, 28, 0.86);\n  border: 1px solid rgba(129, 140, 248, 0.42);\n  color: #f8fafc;\n  text-align: left;\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  cursor: pointer;\n}\n.erp-sys-k { font-size: 9.5px; font-weight: 800; color: #38bdf8; letter-spacing: 0.08em; }\n.erp-sys-v { font-size: 12.5px; font-weight: 800; color: #ffffff; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }\n.erp-sys-s { font-size: 10.5px; color: #94a3b8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.erp-sys-skill-rail {\n  display: flex;\n  gap: 7px;\n  overflow-x: auto;\n  padding-bottom: 2px;\n}\n.erp-sys-skill-pill {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 12px;\n  border-radius: 999px;\n  background: rgba(9, 13, 28, 0.86);\n  border: 1px solid rgba(56, 189, 248, 0.36);\n  color: #e0f2fe;\n  font-size: 11.5px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.erp-sys-skill-pill.is-accent {\n  background: linear-gradient(135deg, #0284c7, #6366f1);\n  border-color: #7dd3fc;\n  color: #ffffff;\n}\n/* Swords Skill Orb Apps Menu */\n.erp-menu-skill-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 10px;\n}\n.erp-app-tile.is-skill-orb {\n  border-radius: 16px;\n  background: rgba(9, 13, 28, 0.9);\n  border: 1px solid rgba(56, 189, 248, 0.32);\n  padding: 12px 6px;\n}\n.erp-skill-orb-ring {\n  width: 44px;\n  height: 44px;\n  border-radius: 50%;\n  display: grid;\n  place-items: center;\n  background: radial-gradient(circle, rgba(56, 189, 248, 0.24), rgba(99, 102, 241, 0.14));\n  border: 1.5px solid rgba(56, 189, 248, 0.58);\n  color: #bae6fd;\n  box-shadow: 0 0 12px rgba(56, 189, 248, 0.24);\n}\n\n/* ---------------------------------------------------------\n   2. CARS — GT-R MIDNIGHT OBSIDIAN & CRIMSON HALO GLASS (Reference UI)\n   --------------------------------------------------------- */\n[data-palette=\"anime\"][data-anime-style=\"cars\"] {\n  --studio-bg: #07080d;\n  --navy: rgba(10, 11, 18, 0.78);\n  --navy-2: rgba(18, 20, 30, 0.84);\n  --navy-tile: rgba(255, 255, 255, 0.1);\n  --navy-border: rgba(239, 68, 68, 0.38);\n  --electric: #dc2626;\n  --electric-hover: #991b1b;\n  --electric-soft: rgba(220, 38, 38, 0.28);\n  --primary: #dc2626;\n  --primary-hover: #991b1b;\n  --primary-soft: rgba(220, 38, 38, 0.24);\n  --accent: #22c55e;\n  --bg: transparent;\n  --bg-elev: rgba(255, 255, 255, 0.9);\n  --bg-soft: rgba(241, 244, 248, 0.84);\n  --bg-muted: rgba(226, 232, 240, 0.74);\n  --border: rgba(220, 38, 38, 0.28);\n  --text: #0f172a;\n  --text-muted: #475569;\n  --text-subtle: #64748b;\n  --shadow-sm: 0 6px 18px rgba(15, 23, 42, 0.1);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"cars\"] {\n  --studio-bg: #05060a;\n  --navy: rgba(8, 10, 16, 0.82);\n  --navy-2: rgba(15, 17, 26, 0.88);\n  --electric: #ef4444;\n  --electric-hover: #b91c1c;\n  --electric-soft: rgba(239, 68, 68, 0.32);\n  --primary: #ef4444;\n  --primary-soft: rgba(239, 68, 68, 0.28);\n  --accent: #22c55e;\n  --bg-elev: rgba(11, 13, 21, 0.88);\n  --bg-soft: rgba(16, 18, 28, 0.84);\n  --bg-muted: rgba(26, 30, 44, 0.78);\n  --border: rgba(239, 68, 68, 0.38);\n  --text: #f8fafc;\n  --text-muted: #cbd5e1;\n  --text-subtle: #94a3b8;\n  --shadow-sm: 0 6px 22px rgba(0, 0, 0, 0.54), 0 0 14px rgba(239, 68, 68, 0.16);\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-topbar {\n  background: linear-gradient(180deg, rgba(7, 8, 13, 0.92), rgba(7, 8, 13, 0.7));\n  backdrop-filter: blur(8px);\n  border-bottom: 1px solid rgba(239, 68, 68, 0.3);\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-navy-metric {\n  font-variant-numeric: tabular-nums;\n  letter-spacing: -0.02em;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-sheet {\n  background: rgba(241, 244, 248, 0.5);\n  border-radius: 20px 20px 0 0 !important;\n  border-top: 1px solid rgba(220, 38, 38, 0.28);\n  box-shadow: none;\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-sheet {\n  background: rgba(7, 8, 14, 0.44);\n  border-top: 1px solid rgba(239, 68, 68, 0.36);\n  box-shadow: none;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-btn,\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-tab {\n  border-radius: 999px;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-bottomnav {\n  background: rgba(9, 11, 18, 0.94);\n  backdrop-filter: blur(8px);\n  border-top: 1px solid rgba(239, 68, 68, 0.42);\n  color: #cbd5e1;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-bottom-btn {\n  color: #94a3b8;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-bottom-btn.active {\n  color: #ef4444;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-bottom-btn.active .erp-bottom-icon {\n  border-radius: 12px;\n  border: 1px solid rgba(239, 68, 68, 0.55);\n  box-shadow: 0 0 14px rgba(239, 68, 68, 0.35);\n}\n\n/* Custom GT-R Cockpit Dashboard Components (Exact Reference Image Layout) */\n.erp-gtr-hero {\n  padding: 8px 14px 4px;\n}\n.erp-gtr-showcase {\n  position: relative;\n  height: 204px;\n  border-radius: 16px;\n  overflow: hidden;\n  padding: 12px 14px;\n  margin-bottom: 6px;\n  background: #07080d;\n  border: 1px solid rgba(239, 68, 68, 0.42);\n  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.55), 0 0 16px rgba(239, 68, 68, 0.18);\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n}\n.erp-gtr-hero-img {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center 62%;\n}\n.erp-gtr-hero-scrim {\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(180deg, rgba(6, 7, 13, 0.18) 0%, rgba(6, 7, 13, 0.04) 42%, rgba(6, 7, 13, 0.86) 100%);\n}\n.erp-gtr-hero-top, .erp-gtr-hero-copy {\n  position: relative;\n  z-index: 2;\n}\n.erp-gtr-hero-top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.erp-car-grill {\n  font-size: 9px;\n  font-weight: 800;\n  letter-spacing: 0.16em;\n  color: #fecaca;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: rgba(220, 38, 38, 0.25);\n  border: 1px solid rgba(239, 68, 68, 0.45);\n}\n.erp-gtr-day-tag {\n  font-size: 10px;\n  font-weight: 800;\n  color: #e2e8f0;\n  padding: 2px 8px;\n  border-radius: 999px;\n  background: rgba(15, 23, 42, 0.72);\n  border: 1px solid rgba(255, 255, 255, 0.15);\n}\n.erp-gtr-hello { font-size: 11px; color: #fca5a5; font-weight: 700; }\n.erp-gtr-metric { font-size: 19px; font-weight: 900; color: #ffffff; margin: 2px 0; line-height: 1.2; text-shadow: 0 2px 8px rgba(0,0,0,0.85); }\n.erp-gtr-sub { font-size: 11.5px; color: #cbd5e1; }\n.erp-gtr-notice-bar {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 11px;\n  padding: 11px 13px;\n  margin-bottom: 10px;\n  border-radius: 14px;\n  background: linear-gradient(175deg, rgba(255, 255, 255, 0.05), rgba(11, 13, 21, 0.88));\n  border: 1px solid rgba(239, 68, 68, 0.42);\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.42);\n  color: #ffffff;\n  text-align: left;\n  cursor: pointer;\n}\n.erp-gtr-notice-ico {\n  width: 36px;\n  height: 36px;\n  border-radius: 10px;\n  display: grid;\n  place-items: center;\n  background: rgba(220, 38, 38, 0.22);\n  color: #f87171;\n  border: 1px solid rgba(239, 68, 68, 0.4);\n  flex-shrink: 0;\n}\n.erp-gtr-notice-copy { flex: 1; min-width: 0; display: flex; flex-direction: column; }\n.erp-gtr-notice-k { font-size: 11.5px; font-weight: 800; color: #ffffff; }\n.erp-gtr-notice-v { font-size: 11px; color: #cbd5e1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.erp-gtr-chev { color: #ef4444; flex-shrink: 0; }\n.erp-gtr-bento {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 9px;\n  margin-bottom: 10px;\n}\n.erp-gtr-tile {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  padding: 13px 6px;\n  border-radius: 14px;\n  background: linear-gradient(175deg, rgba(255, 255, 255, 0.05), rgba(11, 13, 21, 0.88));\n  border: 1px solid rgba(239, 68, 68, 0.34);\n  color: #f8fafc;\n  cursor: pointer;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.09), 0 6px 16px rgba(0, 0, 0, 0.4);\n}\n.erp-gtr-tile-ico { color: #ffffff; }\n.erp-gtr-tile-lbl { font-size: 11.5px; font-weight: 700; }\n.erp-gtr-att-card {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 13px;\n  margin-bottom: 12px;\n  border-radius: 14px;\n  background: linear-gradient(175deg, rgba(255, 255, 255, 0.05), rgba(11, 13, 21, 0.88));\n  border: 1px solid rgba(239, 68, 68, 0.38);\n  color: #ffffff;\n  text-align: left;\n  cursor: pointer;\n}\n.erp-gtr-att-copy { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }\n.erp-gtr-att-title { font-size: 13.5px; font-weight: 800; color: #ffffff; }\n.erp-gtr-att-meta { font-size: 11.5px; color: #94a3b8; }\n\n/* ---------------------------------------------------------\n   3. MECHA — GUNDAM / EVANGELION NERV TACTICAL HUD\n   --------------------------------------------------------- */\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] {\n  --studio-bg: #040a14;\n  --navy: rgba(6, 15, 29, 0.8);\n  --navy-2: rgba(11, 29, 54, 0.86);\n  --navy-tile: rgba(56, 189, 248, 0.12);\n  --navy-border: rgba(56, 189, 248, 0.38);\n  --electric: #0284c7;\n  --electric-hover: #0369a1;\n  --electric-soft: rgba(2, 132, 199, 0.24);\n  --primary: #0284c7;\n  --primary-hover: #0369a1;\n  --primary-soft: rgba(2, 132, 199, 0.22);\n  --accent: #f59e0b;\n  --bg: transparent;\n  --bg-elev: rgba(244, 249, 255, 0.9);\n  --bg-soft: rgba(235, 243, 252, 0.84);\n  --bg-muted: rgba(219, 234, 254, 0.74);\n  --border: rgba(2, 132, 199, 0.3);\n  --text: #0b1726;\n  --text-muted: #334e68;\n  --text-subtle: #627d98;\n  --shadow-sm: 0 4px 16px rgba(6, 24, 44, 0.1);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"mecha\"] {\n  --studio-bg: #030711;\n  --navy: rgba(5, 12, 24, 0.84);\n  --navy-2: rgba(9, 24, 45, 0.9);\n  --electric: #38bdf8;\n  --electric-hover: #0284c7;\n  --electric-soft: rgba(56, 189, 248, 0.28);\n  --primary: #38bdf8;\n  --primary-soft: rgba(56, 189, 248, 0.26);\n  --accent: #f59e0b;\n  --bg-elev: rgba(8, 15, 28, 0.88);\n  --bg-soft: rgba(12, 22, 40, 0.84);\n  --bg-muted: rgba(18, 37, 64, 0.78);\n  --border: rgba(56, 189, 248, 0.38);\n  --text: #eff6ff;\n  --text-muted: #bae6fd;\n  --text-subtle: #7dd3fc;\n  --shadow-sm: 0 6px 22px rgba(0, 0, 0, 0.54), 0 0 14px rgba(56, 189, 248, 0.16);\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-topbar {\n  background: linear-gradient(180deg, rgba(4, 11, 22, 0.92), rgba(4, 11, 22, 0.7));\n  backdrop-filter: blur(8px);\n  border-bottom: 1px solid rgba(56, 189, 248, 0.34);\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-sheet {\n  background: rgba(237, 243, 248, 0.5);\n  border-radius: 6px 6px 0 0 !important;\n  border-top: 1px solid rgba(56, 189, 248, 0.36);\n  box-shadow: none;\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-sheet {\n  background: rgba(4, 9, 18, 0.44);\n  border-top: 1px solid rgba(56, 189, 248, 0.4);\n  box-shadow: none;\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-card,\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-list-item,\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-modal {\n  border-radius: 6px;\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-btn,\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-tab {\n  border-radius: 4px;\n}\n/* NERV Angular Targeting Dock */\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-bottomnav.is-dock-mecha {\n  background: rgba(5, 11, 22, 0.94);\n  backdrop-filter: blur(8px);\n  border-top: 1.5px solid rgba(56, 189, 248, 0.42);\n  color: #bae6fd;\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-bottomnav .erp-bottom-btn {\n  color: #7dd3fc;\n  font-size: 9.5px;\n  letter-spacing: 0.08em;\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-bottomnav .erp-bottom-btn.active {\n  color: #f59e0b;\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-bottomnav.is-dock-mecha .erp-bottom-btn.active .erp-bottom-icon {\n  border-radius: 4px;\n  border: 1.5px solid #38bdf8;\n  background: rgba(56, 189, 248, 0.16);\n  box-shadow: inset 0 0 8px rgba(56, 189, 248, 0.35), 0 0 10px rgba(245, 158, 11, 0.35);\n}\n\n/* Custom Mecha Gundam HUD Components */\n.erp-mecha-hud {\n  padding: 10px 14px 8px;\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n}\n.erp-mecha-hazard-strip {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 10px;\n  border-radius: 4px;\n  background: rgba(6, 14, 28, 0.9);\n  border: 1px solid rgba(245, 158, 11, 0.45);\n  border-left: 4px solid #f59e0b;\n}\n.erp-mecha-tag {\n  font-size: 9px;\n  font-weight: 800;\n  letter-spacing: 0.12em;\n  color: #fbbf24;\n  flex-shrink: 0;\n}\n.erp-mecha-ticker {\n  flex: 1;\n  min-width: 0;\n  background: transparent;\n  border: none;\n  color: #e0f2fe;\n  font-size: 11px;\n  font-weight: 700;\n  text-align: left;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  cursor: pointer;\n  padding: 0;\n}\n.erp-mecha-split {\n  display: grid;\n  grid-template-columns: 1.18fr 1fr;\n  gap: 8px;\n}\n.erp-mecha-unit-card {\n  position: relative;\n  min-height: 148px;\n  border-radius: 4px;\n  clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px));\n  overflow: hidden;\n  background: #050d1a;\n  border: 1px solid rgba(56, 189, 248, 0.48);\n  padding: 0;\n  cursor: pointer;\n}\n.erp-mecha-unit-img {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center 45%;\n}\n.erp-mecha-unit-scrim {\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(180deg, rgba(4, 9, 18, 0.1) 30%, rgba(4, 9, 18, 0.92) 100%);\n}\n.erp-mecha-unit-hud {\n  position: absolute;\n  left: 8px;\n  right: 8px;\n  bottom: 8px;\n  z-index: 2;\n  text-align: left;\n}\n.erp-mecha-mono {\n  display: block;\n  font-size: 9.5px;\n  font-weight: 800;\n  letter-spacing: 0.1em;\n  color: #38bdf8;\n}\n.erp-mecha-seg-bar {\n  display: grid;\n  grid-template-columns: repeat(10, 1fr);\n  gap: 2.5px;\n  margin-top: 4px;\n}\n.erp-mecha-seg-bar i {\n  display: block;\n  height: 6px;\n  background: rgba(255, 255, 255, 0.14);\n  border-radius: 1px;\n}\n.erp-mecha-seg-bar i.is-on {\n  background: #38bdf8;\n  box-shadow: 0 0 6px #38bdf8;\n}\n.erp-mecha-right-col {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.erp-mecha-pod {\n  flex: 1;\n  border-radius: 4px;\n  background: rgba(7, 15, 28, 0.9);\n  border: 1px solid rgba(56, 189, 248, 0.36);\n  padding: 9px 10px;\n  text-align: left;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  gap: 2px;\n  cursor: pointer;\n}\n.erp-mecha-pod-val { font-size: 12.5px; font-weight: 800; color: #ffffff; line-height: 1.2; }\n.erp-mecha-pod-sub { font-size: 10px; color: #94a3b8; }\n.erp-mecha-ops-deck {\n  display: grid;\n  grid-template-columns: 1.75fr 0.9fr 0.9fr;\n  gap: 8px;\n}\n.erp-mecha-op {\n  border-radius: 4px;\n  background: rgba(7, 16, 30, 0.9);\n  border: 1px solid rgba(56, 189, 248, 0.38);\n  color: #e0f2fe;\n  padding: 10px 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  font-size: 11px;\n  font-weight: 800;\n  cursor: pointer;\n}\n.erp-mecha-op.is-wide {\n  border-left: 3px solid #f59e0b;\n  justify-content: flex-start;\n  padding-left: 11px;\n}\n/* Mecha Sector Tactical Apps Console */\n.erp-menu-ops-wrap { display: flex; flex-direction: column; gap: 14px; }\n.erp-menu-ops-list { display: flex; flex-direction: column; gap: 6px; }\n.erp-app-tile.is-ops-row {\n  flex-direction: row;\n  justify-content: flex-start;\n  gap: 10px;\n  padding: 10px 12px;\n  border-radius: 5px;\n  background: rgba(7, 15, 28, 0.92);\n  border: 1px solid rgba(56, 189, 248, 0.32);\n  text-align: left;\n}\n.erp-ops-code {\n  font-size: 10px;\n  font-weight: 800;\n  color: #f59e0b;\n  padding: 2px 6px;\n  border: 1px solid rgba(245, 158, 11, 0.45);\n  border-radius: 3px;\n}\n.erp-ops-name { flex: 1; font-size: 12.5px; font-weight: 700; color: #f0f9ff; }\n\n/* ---------------------------------------------------------\n   4. NINJA — TOKYO NOIR EDITORIAL SPLIT & RIGHT-EDGE SIDE RAIL\n   --------------------------------------------------------- */\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] {\n  --studio-bg: #06080d;\n  --navy: rgba(10, 13, 20, 0.8);\n  --navy-2: rgba(18, 22, 34, 0.86);\n  --navy-tile: rgba(255, 255, 255, 0.09);\n  --navy-border: rgba(52, 211, 153, 0.32);\n  --electric: #059669;\n  --electric-hover: #047857;\n  --electric-soft: rgba(5, 150, 105, 0.24);\n  --primary: #059669;\n  --primary-hover: #047857;\n  --primary-soft: rgba(5, 150, 105, 0.22);\n  --accent: #818cf8;\n  --bg: transparent;\n  --bg-elev: rgba(250, 251, 252, 0.9);\n  --bg-soft: rgba(242, 244, 247, 0.84);\n  --bg-muted: rgba(226, 232, 240, 0.74);\n  --border: rgba(16, 185, 129, 0.28);\n  --text: #111827;\n  --text-muted: #4b5563;\n  --text-subtle: #6b7280;\n  --shadow-sm: 0 8px 24px rgba(15, 23, 42, 0.08);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"ninja\"] {\n  --studio-bg: #050609;\n  --navy: rgba(8, 10, 16, 0.84);\n  --navy-2: rgba(14, 17, 26, 0.9);\n  --electric: #34d399;\n  --electric-hover: #059669;\n  --electric-soft: rgba(52, 211, 153, 0.28);\n  --primary: #34d399;\n  --primary-soft: rgba(52, 211, 153, 0.24);\n  --accent: #818cf8;\n  --bg-elev: rgba(10, 12, 19, 0.88);\n  --bg-soft: rgba(15, 18, 28, 0.84);\n  --bg-muted: rgba(24, 28, 42, 0.78);\n  --border: rgba(52, 211, 153, 0.34);\n  --text: #f3f4f6;\n  --text-muted: #cbd5e1;\n  --text-subtle: #94a3b8;\n  --shadow-sm: 0 8px 26px rgba(0, 0, 0, 0.54), 0 0 14px rgba(52, 211, 153, 0.14);\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-topbar {\n  background: linear-gradient(180deg, rgba(7, 9, 14, 0.92), rgba(7, 9, 14, 0.7));\n  backdrop-filter: blur(8px);\n  border-bottom: 1px solid rgba(52, 211, 153, 0.26);\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-sheet {\n  background: rgba(243, 244, 247, 0.5);\n  border-radius: 20px 20px 0 0 !important;\n  border-top: 1px solid rgba(16, 185, 129, 0.3);\n  box-shadow: none;\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-sheet {\n  background: rgba(6, 7, 12, 0.44);\n  border-top: 1px solid rgba(52, 211, 153, 0.34);\n  box-shadow: none;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-btn,\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-tab,\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-pill {\n  border-radius: 999px;\n}\n/* Asymmetric Stealth Orb Dock + Elongated Menu Pill */\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-bottomnav.is-dock-ninja {\n  margin: 0 10px calc(10px + env(safe-area-inset-bottom, 0px));\n  height: 58px;\n  padding: 0 8px;\n  gap: 6px;\n  background: rgba(9, 11, 17, 0.94);\n  backdrop-filter: blur(8px);\n  border: 1px solid rgba(52, 211, 153, 0.34);\n  border-radius: 26px 10px 26px 10px;\n  color: #cbd5e1;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-bottomnav.is-dock-ninja .erp-bottom-btn:not(.erp-dock-apps) span:last-child {\n  display: none;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-bottomnav .erp-bottom-btn {\n  color: #94a3b8;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-bottomnav .erp-bottom-btn.active {\n  color: #34d399;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-bottomnav.is-dock-ninja .erp-dock-apps {\n  flex: 1.5;\n  flex-direction: row;\n  gap: 6px;\n  height: 40px;\n  border-radius: 999px;\n  background: linear-gradient(135deg, #059669, #10b981);\n  color: #04120c;\n  font-weight: 800;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-bottomnav.is-dock-ninja .erp-dock-apps .erp-bottom-icon {\n  width: auto;\n  height: auto;\n  background: transparent;\n  color: #04120c;\n}\n/* Custom Tokyo Noir Split Hero & Right Side-Rail Drawer */\n.erp-noir-hero {\n  padding: 10px 14px 8px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.erp-noir-split {\n  display: grid;\n  grid-template-columns: 1.25fr 0.95fr;\n  gap: 10px;\n  align-items: stretch;\n}\n.erp-noir-left {\n  border-left: 3px solid #34d399;\n  padding-left: 11px;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 6px;\n}\n.erp-noir-kicker { font-size: 10px; font-weight: 800; letter-spacing: 0.14em; color: #34d399; }\n.erp-noir-kpi-btn { background: transparent; border: none; padding: 0; text-align: left; cursor: pointer; display: flex; flex-direction: column; }\n.erp-noir-kpi { font-size: 30px; font-weight: 900; color: #ffffff; line-height: 1; text-shadow: 0 2px 12px rgba(0,0,0,0.85); }\n.erp-noir-kpi-lbl { font-size: 11px; color: #94a3b8; margin-top: 2px; }\n.erp-noir-mini-card {\n  border-radius: 12px;\n  background: rgba(10, 13, 21, 0.86);\n  border: 1px solid rgba(52, 211, 153, 0.28);\n  padding: 8px 10px;\n  text-align: left;\n  color: #f8fafc;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  cursor: pointer;\n}\n.erp-noir-mini-card b { font-size: 12px; }\n.erp-noir-mini-card span { font-size: 10.5px; color: #94a3b8; }\n.erp-noir-stat-row { display: flex; gap: 6px; flex-wrap: wrap; }\n.erp-noir-chip {\n  padding: 5px 9px;\n  border-radius: 999px;\n  background: rgba(10, 13, 21, 0.84);\n  border: 1px solid rgba(255, 255, 255, 0.14);\n  color: #cbd5e1;\n  font-size: 10.5px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.erp-noir-char-card {\n  position: relative;\n  border-radius: 20px;\n  overflow: hidden;\n  border: 1px solid rgba(52, 211, 153, 0.45);\n  background: #06080d;\n  padding: 0;\n  min-height: 164px;\n  cursor: pointer;\n  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.52), 0 0 16px rgba(52, 211, 153, 0.18);\n}\n.erp-noir-char-card img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center 22%;\n  display: block;\n}\n.erp-noir-char-name {\n  position: absolute;\n  left: 8px;\n  right: 8px;\n  bottom: 8px;\n  padding: 4px 8px;\n  border-radius: 999px;\n  background: rgba(6, 8, 13, 0.82);\n  border: 1px solid rgba(52, 211, 153, 0.4);\n  color: #34d399;\n  font-size: 10.5px;\n  font-weight: 800;\n  text-align: center;\n}\n.erp-noir-pill-strip {\n  display: flex;\n  gap: 7px;\n  overflow-x: auto;\n  padding: 2px 0;\n}\n.erp-noir-pill {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 7px 12px;\n  border-radius: 999px;\n  background: rgba(10, 13, 21, 0.88);\n  border: 1px solid rgba(255, 255, 255, 0.14);\n  color: #e2e8f0;\n  font-size: 11.5px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.erp-noir-pill.is-menu {\n  background: linear-gradient(135deg, #059669, #10b981);\n  border-color: #34d399;\n  color: #04120c;\n}\n\n/* Ninja Right-Edge Slide-In Side Drawer */\n.erp-modal-backdrop.is-side-rail {\n  align-items: stretch;\n  justify-content: flex-end;\n}\n.erp-modal.is-side-rail {\n  width: min(86vw, 336px);\n  height: 100%;\n  max-height: 100dvh;\n  border-radius: 24px 0 0 24px;\n  border-left: 1.5px solid rgba(52, 211, 153, 0.42);\n}\n#skit-erp-plus-root.is-modal-anim .erp-modal.is-side-rail {\n  animation: erpNoirDrawerIn 0.24s cubic-bezier(0.175, 0.885, 0.32, 1.1) both;\n}\n@keyframes erpNoirDrawerIn {\n  from { opacity: 0.2; transform: translate3d(100%, 0, 0); }\n  to { opacity: 1; transform: translate3d(0, 0, 0); }\n}\n.erp-menu-noir-list { display: flex; flex-direction: column; gap: 14px; }\n.erp-menu-noir-sec { display: flex; flex-direction: column; gap: 6px; }\n.erp-noir-cat { font-size: 10.5px; font-weight: 800; letter-spacing: 0.08em; color: #34d399; text-transform: uppercase; }\n.erp-app-tile.is-noir-row {\n  flex-direction: row;\n  justify-content: flex-start;\n  gap: 10px;\n  padding: 10px 12px;\n  border-radius: 12px;\n  background: rgba(14, 17, 26, 0.9);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  text-align: left;\n}\n.erp-noir-row-ico { color: #34d399; display: grid; place-items: center; }\n.erp-noir-row-title { flex: 1; font-size: 12.5px; font-weight: 700; color: #f8fafc; }\n\n/* Shared Apps Menu Artwork Banner */\n.erp-menu-banner {\n  position: relative;\n  height: 78px;\n  border-radius: 14px;\n  overflow: hidden;\n  margin-bottom: 12px;\n  border: 1px solid var(--border);\n}\n.erp-menu-banner img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center 24%;\n}\n.erp-menu-banner.is-cars img {\n  object-position: center 62%;\n}\n.erp-menu-banner-scrim {\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(90deg, rgba(6, 8, 14, 0.9) 0%, rgba(6, 8, 14, 0.35) 65%, transparent 100%);\n}\n.erp-menu-banner-copy {\n  position: absolute;\n  left: 12px;\n  bottom: 10px;\n  z-index: 2;\n  display: flex;\n  flex-direction: column;\n}\n.erp-menu-banner-copy b { font-size: 13.5px; font-weight: 900; color: #ffffff; }\n.erp-menu-banner-copy span { font-size: 10.5px; color: #cbd5e1; }\n\n/* ---------------------------------------------------------\n   GPU-COMPOSITED 60/120FPS SIGNATURE MOTION FX (clip-path & transform)\n   --------------------------------------------------------- */\n.erp-anime-fx {\n  position: fixed;\n  inset: 0;\n  z-index: 110;\n  pointer-events: none;\n  overflow: hidden;\n  transform: translateZ(0);\n}\n\n/* SWORDS — Razor Blade Slash Gleam (GPU transform only) */\n.erp-anime-fx[data-fx=\"swords\"] .fx-sw-slash {\n  position: absolute;\n  left: -25%;\n  width: 150%;\n  height: 5px;\n  background: linear-gradient(90deg, transparent 0%, #f43f5e 22%, #ffffff 50%, #fbbf24 78%, transparent 100%);\n  box-shadow: 0 0 14px #f43f5e;\n  will-change: transform, opacity;\n}\n.erp-anime-fx[data-fx=\"swords\"] .s1 { top: 44%; animation: fxSlashDiag 0.32s cubic-bezier(0.175, 0.885, 0.32, 1.15) forwards; }\n.erp-anime-fx[data-fx=\"swords\"] .s2 { top: 51%; height: 2px; opacity: 0; animation: fxSlashCounter 0.34s 0.04s cubic-bezier(0.175, 0.885, 0.32, 1.15) forwards; }\n.erp-anime-fx[data-fx=\"swords\"][data-variant=\"1\"] .s1 { top: 36%; animation: fxSlashArch 0.32s ease-out forwards; }\n.erp-anime-fx[data-fx=\"swords\"][data-variant=\"2\"] .s1 { top: 32%; }\n.erp-anime-fx[data-fx=\"swords\"][data-variant=\"2\"] .s2 { top: 60%; }\n.erp-anime-fx[data-fx=\"swords\"][data-variant=\"3\"] .s1 { top: 48%; animation: fxSlashVert 0.32s ease-out forwards; }\n.erp-anime-fx .fx-sw-spark {\n  position: absolute;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: #fef08a;\n  will-change: transform, opacity;\n}\n.erp-anime-fx[data-fx=\"swords\"] .p1 { top: 44%; left: 46%; animation: fxSparkA 0.34s ease-out forwards; }\n.erp-anime-fx[data-fx=\"swords\"] .p2 { top: 50%; left: 54%; background: #fda4af; animation: fxSparkB 0.34s ease-out forwards; }\n.erp-anime-fx[data-fx=\"swords\"] .fx-sw-ring {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 64px;\n  height: 64px;\n  margin: -32px 0 0 -32px;\n  border-radius: 50%;\n  border: 1.5px solid rgba(251, 113, 133, 0.78);\n  will-change: transform, opacity;\n  animation: fxRingBurst 0.34s ease-out forwards;\n}\n\n/* CARS — Scarlet GT-R Wind-Tunnel Velocity Streaks */\n.erp-anime-fx .fx-car-streak {\n  position: absolute;\n  left: -30%;\n  width: 150%;\n  height: 3px;\n  background: linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.7) 25%, #ef4444 58%, #ffffff 78%, transparent);\n  will-change: transform, opacity;\n}\n.erp-anime-fx[data-fx=\"cars\"] .k1 { top: 26%; animation: fxAeroTrail 0.32s cubic-bezier(0.22, 1, 0.36, 1) forwards; }\n.erp-anime-fx[data-fx=\"cars\"] .k2 { top: 52%; animation: fxAeroTrail 0.34s 0.04s cubic-bezier(0.22, 1, 0.36, 1) forwards; }\n.erp-anime-fx[data-fx=\"cars\"] .k3 { top: 76%; animation: fxAeroTrail 0.34s 0.07s cubic-bezier(0.22, 1, 0.36, 1) forwards; }\n.erp-anime-fx .fx-car-sweep {\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(105deg, transparent 35%, rgba(239, 68, 68, 0.14) 50%, transparent 65%);\n  will-change: transform, opacity;\n  animation: fxTelemetryWipe 0.34s ease-out forwards;\n}\n\n/* MECHA — Aerospace Orbital LIDAR Scan & Reticle */\n.erp-anime-fx .fx-mecha-scan {\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 0;\n  height: 3px;\n  background: linear-gradient(90deg, transparent, #38bdf8 30%, #ffffff 50%, #eab308 75%, transparent);\n  will-change: transform, opacity;\n  animation: fxHudScan 0.34s cubic-bezier(0.22, 1, 0.36, 1) forwards;\n}\n.erp-anime-fx[data-fx=\"mecha\"] .fx-mecha-reticle {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 56px;\n  height: 56px;\n  margin: -28px 0 0 -28px;\n  border-radius: 50%;\n  border: 1.5px dashed rgba(56, 189, 248, 0.85);\n  will-change: transform, opacity;\n  animation: fxGundamLockSpin 0.35s ease-out forwards;\n}\n.erp-anime-fx[data-fx=\"mecha\"] .fx-mecha-hex {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 96px;\n  height: 96px;\n  margin: -48px 0 0 -48px;\n  border-radius: 8px;\n  border: 1.5px solid rgba(56, 189, 248, 0.58);\n  will-change: transform, opacity;\n  animation: fxRingBurst 0.35s ease-out forwards;\n}\n.erp-anime-fx[data-fx=\"mecha\"] .h2 { width: 64px; height: 64px; margin: -32px 0 0 -32px; border-color: rgba(234, 179, 8, 0.65); animation-delay: 0.04s; }\n\n/* NINJA — Emerald Moonlight Eclipse Veil */\n.erp-anime-fx .fx-nin-veil {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 130px;\n  height: 130px;\n  margin: -65px 0 0 -65px;\n  border-radius: 50%;\n  background: radial-gradient(circle, rgba(52, 211, 153, 0.24), rgba(99, 102, 241, 0.1) 55%, transparent 72%);\n  will-change: transform, opacity;\n  animation: fxRingBurst 0.36s ease-out forwards;\n}\n.erp-anime-fx .fx-nin-streak {\n  position: absolute;\n  left: -20%;\n  width: 140%;\n  height: 2px;\n  background: linear-gradient(90deg, transparent, #34d399, #818cf8, transparent);\n  will-change: transform, opacity;\n}\n.erp-anime-fx[data-fx=\"ninja\"] .t1 { top: 38%; animation: fxAeroTrail 0.34s ease-out forwards; }\n.erp-anime-fx[data-fx=\"ninja\"] .t2 { top: 60%; animation: fxAeroTrail 0.36s 0.04s ease-out forwards; }\n\n@keyframes fxSlashDiag {\n  0% { opacity: 0.95; transform: rotate(-18deg) translate3d(-28%, 0, 0) scaleX(0.15); }\n  55% { opacity: 1; transform: rotate(-18deg) translate3d(6%, 0, 0) scaleX(1.05); }\n  100% { opacity: 0; transform: rotate(-18deg) translate3d(48%, 0, 0) scaleX(0.5); }\n}\n@keyframes fxSlashCounter {\n  0% { opacity: 0.95; transform: rotate(18deg) translate3d(32%, 0, 0) scaleX(0.15); }\n  55% { opacity: 1; transform: rotate(18deg) translate3d(-6%, 0, 0) scaleX(1.05); }\n  100% { opacity: 0; transform: rotate(18deg) translate3d(-48%, 0, 0) scaleX(0.5); }\n}\n@keyframes fxSlashArch {\n  0% { opacity: 0.95; transform: rotate(-8deg) scaleX(0.2); }\n  55% { opacity: 1; transform: rotate(10deg) scaleX(1.05); }\n  100% { opacity: 0; transform: rotate(20deg) translate3d(0, -28px, 0) scaleX(0.6); }\n}\n@keyframes fxSlashVert {\n  0% { opacity: 0.95; transform: rotate(-76deg) translate3d(-35%, 0, 0) scaleX(0.2); }\n  55% { opacity: 1; transform: rotate(-76deg) translate3d(8%, 0, 0) scaleX(1.05); }\n  100% { opacity: 0; transform: rotate(-76deg) translate3d(45%, 0, 0) scaleX(0.5); }\n}\n@keyframes fxSparkA { 0% { opacity: 1; transform: translate3d(0,0,0) scale(1); } 100% { opacity: 0; transform: translate3d(-50px,-40px,0) scale(0.2); } }\n@keyframes fxSparkB { 0% { opacity: 1; transform: translate3d(0,0,0) scale(1); } 100% { opacity: 0; transform: translate3d(55px,38px,0) scale(0.2); } }\n@keyframes fxRingBurst { 0% { opacity: 0.9; transform: scale3d(0.45,0.45,1); } 100% { opacity: 0; transform: scale3d(2.3,2.3,1); } }\n@keyframes fxAeroTrail {\n  0% { opacity: 0; transform: translate3d(-35%, 0, 0) scaleX(0.35); }\n  45% { opacity: 0.95; transform: translate3d(0%, 0, 0) scaleX(1); }\n  100% { opacity: 0; transform: translate3d(38%, 0, 0) scaleX(0.6); }\n}\n@keyframes fxTelemetryWipe {\n  0% { opacity: 0; transform: translate3d(-40%, 0, 0); }\n  40% { opacity: 1; }\n  100% { opacity: 0; transform: translate3d(45%, 0, 0); }\n}\n@keyframes fxHudScan {\n  0% { opacity: 0.9; transform: translate3d(0, 10vh, 0); }\n  80% { opacity: 0.85; transform: translate3d(0, 82vh, 0); }\n  100% { opacity: 0; transform: translate3d(0, 95vh, 0); }\n}\n@keyframes fxGundamLockSpin {\n  0% { opacity: 0.9; transform: scale3d(0.65,0.65,1) rotate(-45deg); }\n  55% { opacity: 1; transform: scale3d(1.1,1.1,1) rotate(12deg); }\n  100% { opacity: 0; transform: scale3d(1.3,1.3,1) rotate(45deg); }\n}\n@keyframes erpClipSlashIn {\n  0% { opacity: 0.2; transform: translate3d(-16px, 0, 0) scale3d(0.985, 0.985, 1); }\n  100% { opacity: 1; transform: translate3d(0, 0, 0) scale3d(1, 1, 1); }\n}\n@keyframes erpApexGlide {\n  0% { opacity: 0.15; transform: translate3d(20px, 0, 0) scale3d(0.985, 0.985, 1); }\n  100% { opacity: 1; transform: translate3d(0, 0, 0) scale3d(1, 1, 1); }\n}\n@keyframes erpOrbitalSnap {\n  0% { opacity: 0.15; transform: scale3d(0.96, 0.96, 1); }\n  100% { opacity: 1; transform: scale3d(1, 1, 1); }\n}\n@keyframes erpStealthFade {\n  0% { opacity: 0.1; transform: translate3d(0, 10px, 0) scale3d(0.985, 0.985, 1); }\n  100% { opacity: 1; transform: translate3d(0, 0, 0) scale3d(1, 1, 1); }\n}\n\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-navy-hero,\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-sys-stage,\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-gtr-hero,\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-mecha-hud,\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-noir-hero,\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet,\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-qr-screen {\n  animation: erpClipSlashIn 0.24s cubic-bezier(0.175, 0.885, 0.32, 1.15) both;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-gtr-hero,\n[data-palette=\"anime\"][data-anime-style=\"cars\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet {\n  animation: erpApexGlide 0.22s cubic-bezier(0.175, 0.885, 0.32, 1.18) both;\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-mecha-hud,\n[data-palette=\"anime\"][data-anime-style=\"mecha\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet {\n  animation: erpOrbitalSnap 0.23s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-noir-hero,\n[data-palette=\"anime\"][data-anime-style=\"ninja\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet {\n  animation: erpStealthFade 0.26s cubic-bezier(0.175, 0.885, 0.32, 1.15) both;\n}\n\n/* =========================================================\n   PREMIUM & SNAPPIER ANIMATIONS (BASE THEME + ALL THEMES)\n   ========================================================= */\n@keyframes erpPageEnter {\n  from {\n    opacity: 0;\n    transform: translateY(10px) scale(0.992);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes erpCardIn {\n  from {\n    opacity: 0;\n    transform: translateY(8px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes erpModalIn {\n  from {\n    opacity: 0;\n    transform: translateY(28px) scale(0.985);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes erpBackdropIn {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}\n@keyframes erpToastIn {\n  from {\n    opacity: 0;\n    transform: translateY(12px) scale(0.95);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes erpPulseDot {\n  0%, 100% { transform: scale(1); opacity: 1; }\n  50% { transform: scale(1.35); opacity: 0.65; }\n}\n\n.erp-btn,\n.erp-action-tile,\n.erp-action-box,\n.erp-app-tile,\n.erp-list-item.clickable,\n.erp-bottom-btn,\n.erp-bottom-icon,\n.erp-theme-card,\n.erp-wp-card,\n.erp-tab,\n.erp-icon-btn,\n.erp-icon-del,\n.erp-token-code,\n.erp-mode-pill {\n  transition: transform 0.13s cubic-bezier(0.2, 0.9, 0.3, 1), background-color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, opacity 0.15s ease;\n}\n\n.erp-btn:active,\n.erp-app-tile:active,\n.erp-list-item.clickable:active,\n.erp-theme-card:active,\n.erp-wp-card:active,\n.erp-tab:active,\n.erp-icon-btn:active,\n.erp-icon-del:active,\n.erp-token-code:active,\n.erp-mode-pill:active,\n.erp-bottom-btn:active {\n  transform: scale(0.955);\n}\n.erp-action-tile:active .erp-action-box {\n  transform: scale(0.92);\n}\n.erp-bottom-btn.active .erp-bottom-icon {\n  transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.18s ease, box-shadow 0.2s ease;\n}\n\n.erp-mode-pill.is-live .erp-dot {\n  animation: erpPulseDot 2.2s ease-in-out infinite;\n}\n\n#skit-erp-plus-root.is-route-anim .erp-main > .erp-navy-hero,\n#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet,\n#skit-erp-plus-root.is-route-anim .erp-main > .erp-qr-screen {\n  animation: erpPageEnter 0.22s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-card:nth-child(1),\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-list > .erp-list-item:nth-child(1) {\n  animation: erpCardIn 0.22s cubic-bezier(0.22, 1, 0.36, 1) 0.02s both;\n}\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-card:nth-child(2),\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-list > .erp-list-item:nth-child(2) {\n  animation: erpCardIn 0.24s cubic-bezier(0.22, 1, 0.36, 1) 0.05s both;\n}\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-card:nth-child(3),\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-list > .erp-list-item:nth-child(3) {\n  animation: erpCardIn 0.26s cubic-bezier(0.22, 1, 0.36, 1) 0.08s both;\n}\n\n#skit-erp-plus-root.is-modal-anim .erp-modal-backdrop {\n  animation: erpBackdropIn 0.15s ease-out both;\n}\n#skit-erp-plus-root.is-modal-anim .erp-modal {\n  animation: erpModalIn 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n.erp-toast {\n  animation: erpToastIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n\n/* Lighter Mode — keeps all UI, themes & features while stripping blur, heavy shadows & looping anims */\n#skit-erp-plus-root.is-lighter,\n#skit-erp-plus-root.is-lighter * {\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\n#skit-erp-plus-root.is-lighter .erp-card,\n#skit-erp-plus-root.is-lighter .erp-list-item,\n#skit-erp-plus-root.is-lighter .erp-app-tile,\n#skit-erp-plus-root.is-lighter .erp-kv,\n#skit-erp-plus-root.is-lighter .erp-modal,\n#skit-erp-plus-root.is-lighter .erp-bottomnav,\n#skit-erp-plus-root.is-lighter .erp-navy-hero,\n#skit-erp-plus-root.is-lighter .erp-gtr-showcase,\n#skit-erp-plus-root.is-lighter .erp-sys-window,\n#skit-erp-plus-root.is-lighter .erp-noir-char-card,\n#skit-erp-plus-root.is-lighter .erp-btn,\n#skit-erp-plus-root.is-lighter .erp-action-box {\n  box-shadow: none !important;\n}\n#skit-erp-plus-root.is-lighter .erp-av-stage,\n#skit-erp-plus-root.is-lighter .erp-anime-fx {\n  display: none !important;\n}\n#skit-erp-plus-root.is-lighter .erp-mode-pill .erp-dot,\n#skit-erp-plus-root.is-lighter .erp-sync-bar {\n  animation: none !important;\n}\n#skit-erp-plus-root.is-lighter * {\n  transition-duration: 0.06s !important;\n  animation-duration: 0.08s !important;\n  animation-delay: 0s !important;\n}\n\n#skit-erp-plus-root.is-minimal * {\n  animation-duration: 0.01ms !important;\n}\n\n/* Minimal Mode — ultra clean, flat, essential options only */\n#skit-erp-plus-root.is-minimal .erp-navy-hero {\n  padding: 8px 16px 14px !important;\n  margin-bottom: 0 !important;\n  text-align: left;\n  border-radius: 0 !important;\n}\n#skit-erp-plus-root.is-minimal .erp-navy-eyebrow {\n  font-size: 11px;\n  margin-bottom: 4px;\n  opacity: 0.82;\n}\n#skit-erp-plus-root.is-minimal .erp-navy-metric {\n  font-size: 18px;\n  margin-bottom: 2px;\n}\n#skit-erp-plus-root.is-minimal .erp-navy-sub {\n  margin-bottom: 0;\n  font-size: 12px;\n}\n#skit-erp-plus-root.is-minimal .erp-action-tiles {\n  display: none !important;\n}\n.erp-min-info-card {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.erp-min-stats {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 6px;\n}\n.erp-min-stat {\n  background: var(--bg-soft);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  padding: 7px 10px;\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 8px;\n  min-width: 0;\n}\n.erp-min-k {\n  font-size: 11px;\n  color: var(--text-subtle);\n  font-weight: 600;\n}\n.erp-min-v {\n  font-size: 12.5px;\n  font-weight: 700;\n  color: var(--text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.erp-min-notices {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.erp-min-note {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  font-size: 11.5px;\n  padding: 6px 9px;\n  border-radius: 8px;\n  background: var(--bg-soft);\n  border: 1px solid var(--border);\n  color: var(--text-muted);\n}\n.erp-min-note.is-warn {\n  background: var(--warn-soft);\n  border-color: var(--warn);\n  color: var(--text);\n  font-weight: 600;\n}\n.erp-min-note-title {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.erp-min-note-date {\n  font-size: 10.5px;\n  color: var(--text-subtle);\n  flex-shrink: 0;\n}\n#skit-erp-plus-root.is-minimal .erp-sheet {\n  border-radius: 0 !important;\n  padding: 10px 12px 16px;\n  box-shadow: none;\n}\n#skit-erp-plus-root.is-minimal .erp-card {\n  border-radius: 10px;\n  padding: 10px 12px;\n  box-shadow: none;\n  margin-bottom: 8px;\n}\n#skit-erp-plus-root.is-minimal .erp-list-item {\n  border-radius: 10px;\n  padding: 8px 10px;\n  box-shadow: none;\n}\n#skit-erp-plus-root.is-minimal .erp-list-icon,\n#skit-erp-plus-root.is-minimal .erp-day-strip-wrap,\n#skit-erp-plus-root.is-minimal .erp-subtitle {\n  display: none;\n}\n#skit-erp-plus-root.is-minimal .erp-bottomnav {\n  grid-template-columns: repeat(2, 1fr);\n  height: calc(50px + env(safe-area-inset-bottom, 0px));\n  margin: 0 !important;\n  border-radius: 0 !important;\n}\n#skit-erp-plus-root.is-minimal .erp-bottom-icon {\n  width: 28px;\n  height: 24px;\n  border-radius: 6px;\n  box-shadow: none !important;\n}\n\n/* Nyan Cat Easter Egg Overlay (Pure space, high-craft pixel/SVG cat, wavy rainbow & 4.5s cosmic warp return) */\n.erp-nyan-overlay {\n  position: fixed;\n  inset: 0;\n  z-index: 200;\n  background: radial-gradient(circle at 55% 42%, #0d3b7a 0%, #071e4b 48%, #02081c 100%);\n  color: #ffffff;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 20px 18px;\n  overflow: hidden;\n  user-select: none;\n  -webkit-user-select: none;\n  touch-action: none;\n  animation: erpBackdropIn 0.25s ease-out both;\n}\n.erp-nyan-stars {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  overflow: hidden;\n}\n.erp-nyan-star {\n  position: absolute;\n  border-radius: 999px;\n  background: #ffffff;\n  box-shadow: 0 0 8px rgba(255, 255, 255, 0.9);\n  transition: width 0.15s ease;\n}\n.erp-nyan-cross {\n  position: absolute;\n  width: 14px;\n  height: 14px;\n  opacity: 0.9;\n}\n.erp-nyan-cross::before,\n.erp-nyan-cross::after {\n  content: \"\";\n  position: absolute;\n  background: #ffffff;\n  border-radius: 2px;\n  box-shadow: 0 0 8px rgba(186, 230, 253, 0.9);\n}\n.erp-nyan-cross::before { left: 6px; top: 0; width: 2px; height: 14px; }\n.erp-nyan-cross::after { top: 6px; left: 0; height: 2px; width: 14px; }\n.erp-nyan-stage {\n  position: relative;\n  z-index: 2;\n  width: 100%;\n  max-width: 440px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 24px;\n}\n.erp-nyan-runner {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  height: 150px;\n  will-change: transform;\n}\n.erp-nyan-rainbow-svg {\n  width: 66%;\n  height: 76px;\n  margin-right: -18px;\n  filter: drop-shadow(0 0 14px rgba(255, 255, 255, 0.35)) drop-shadow(0 0 26px rgba(244, 114, 182, 0.35));\n  transform-origin: right center;\n  flex-shrink: 0;\n}\n.erp-nyan-cat {\n  position: relative;\n  z-index: 2;\n  flex-shrink: 0;\n  filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.5)) drop-shadow(0 0 14px rgba(255, 119, 183, 0.35));\n}\n.erp-nyan-card {\n  position: relative;\n  z-index: 3;\n  width: 100%;\n  max-width: 350px;\n  background: rgba(5, 12, 38, 0.86);\n  border: 2px solid rgba(244, 114, 182, 0.78);\n  border-radius: 22px;\n  padding: 18px 20px;\n  text-align: center;\n  box-shadow: 0 18px 46px rgba(0, 0, 0, 0.6), 0 0 28px rgba(56, 189, 248, 0.4);\n  animation: erpToastIn 0.36s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n\n/* Heavy 4.5s Cosmic Warp Portal Return Transition */\n.erp-nyan-warp {\n  position: absolute;\n  inset: 0;\n  z-index: 10;\n  pointer-events: none;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  opacity: 0;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-warp {\n  opacity: 1;\n}\n.erp-nyan-ring {\n  position: absolute;\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  border: 4px solid #38bdf8;\n  box-shadow: 0 0 36px #f472b6, inset 0 0 28px #38bdf8;\n  opacity: 0;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-ring.r1 {\n  animation: erpWarpRing 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-ring.r2 {\n  border-color: #f472b6;\n  animation: erpWarpRing 1.7s cubic-bezier(0.16, 1, 0.3, 1) 0.55s forwards;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-ring.r3 {\n  border-color: #facc15;\n  animation: erpWarpRing 1.9s cubic-bezier(0.16, 1, 0.3, 1) 1.05s forwards;\n}\n.erp-nyan-flash-core {\n  position: absolute;\n  width: 140px;\n  height: 140px;\n  border-radius: 50%;\n  background: radial-gradient(circle, #ffffff 0%, #38bdf8 35%, #ec4899 65%, transparent 100%);\n  opacity: 0;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-flash-core {\n  animation: erpWarpFlash 4.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;\n}\n.erp-nyan-overlay.is-fading {\n  animation: erpWarpFadeOut 1.1s ease-out forwards;\n}\n#skit-erp-plus-root.is-cosmic-return {\n  animation: erpCosmicDashIn 1.5s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n\n@keyframes erpWarpRing {\n  0% { opacity: 0.95; transform: scale(0.2) rotate(0deg); }\n  100% { opacity: 0; transform: scale(14) rotate(180deg); }\n}\n@keyframes erpWarpFlash {\n  0% { opacity: 0; transform: scale(0.2); }\n  35% { opacity: 0.92; transform: scale(3.5); }\n  65% { opacity: 1; transform: scale(14); }\n  100% { opacity: 0; transform: scale(18); }\n}\n@keyframes erpWarpFadeOut {\n  0% { opacity: 1; }\n  100% { opacity: 0; }\n}\n@keyframes erpCosmicDashIn {\n  0% {\n    opacity: 0.2;\n    transform: scale(1.22);\n    filter: blur(12px) saturate(1.8);\n  }\n  60% {\n    opacity: 1;\n    transform: scale(0.985);\n    filter: blur(0px) saturate(1.15);\n  }\n  100% {\n    opacity: 1;\n    transform: scale(1);\n    filter: blur(0px) saturate(1);\n  }\n}\n\n/* Compact phone landscape ergonomics (placed at end to override base rules cleanly) */\n@media (orientation: landscape) and (max-height: 560px) {\n  .erp-topbar {\n    padding: 8px calc(14px + env(safe-area-inset-right, 0px)) 6px calc(14px + env(safe-area-inset-left, 0px));\n  }\n  .erp-top-avatar {\n    width: 30px;\n    height: 30px;\n    font-size: 11px;\n  }\n  .erp-icon-btn {\n    width: 32px;\n    height: 32px;\n  }\n  .erp-navy-hero {\n    padding: 4px 16px 32px;\n  }\n  .erp-navy-metric {\n    font-size: 20px;\n  }\n  .erp-navy-sub {\n    font-size: 11.5px;\n    margin-bottom: 10px;\n  }\n  .erp-action-tiles {\n    max-width: 440px;\n    gap: 14px;\n  }\n  .erp-action-box {\n    width: 44px;\n    height: 44px;\n    border-radius: 13px;\n  }\n  .erp-sheet {\n    padding: 14px calc(16px + env(safe-area-inset-right, 0px)) 20px calc(16px + env(safe-area-inset-left, 0px));\n  }\n  .erp-app-grid {\n    grid-template-columns: repeat(5, minmax(0, 1fr));\n  }\n  .erp-kv-grid {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n  .erp-bottomnav {\n    height: calc(54px + env(safe-area-inset-bottom, 0px));\n  }\n  .erp-bottom-btn {\n    flex-direction: row;\n    gap: 6px;\n    font-size: 11.5px;\n  }\n  .erp-bottom-icon {\n    width: 32px;\n    height: 32px;\n    border-radius: 10px;\n  }\n  .erp-modal {\n    width: min(620px, 100%);\n    max-height: 92dvh;\n  }\n  .erp-modal-foot {\n    padding: 8px 14px calc(8px + env(safe-area-inset-bottom, 0px));\n  }\n  .erp-receipt-frame {\n    height: 46dvh;\n  }\n}\n\n/* =========================================================================\n   Theme-Synced Animated Top-Left Profile Avatar (~1s-1.8s loops)\n   ========================================================================= */\n.erp-top-avatar[data-av-theme=\"classic\"] {\n  background: radial-gradient(circle at 30% 25%, #2563eb, #0b1e46 80%);\n  border-color: rgba(147, 197, 253, 0.65);\n  box-shadow: 0 0 12px rgba(37, 99, 235, 0.4);\n}\n.erp-top-avatar[data-av-theme=\"apple\"] {\n  background: linear-gradient(145deg, rgba(255, 255, 255, 0.72), rgba(56, 189, 248, 0.35) 52%, rgba(168, 85, 247, 0.35));\n  border: 1.5px solid rgba(255, 255, 255, 0.72);\n  color: #0f172a;\n  box-shadow: 0 4px 12px rgba(14, 165, 233, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.8);\n}\n[data-theme=\"dark\"] .erp-top-avatar[data-av-theme=\"apple\"] {\n  background: linear-gradient(145deg, rgba(30, 41, 59, 0.78), rgba(56, 189, 248, 0.24) 55%, rgba(139, 92, 246, 0.28));\n  border-color: rgba(255, 255, 255, 0.28);\n  color: #f8fafc;\n}\n.erp-top-avatar[data-av-theme=\"apple\"] .erp-av-label {\n  background: rgba(15, 23, 42, 0.24);\n  color: #ffffff;\n}\n.erp-top-avatar[data-av-theme=\"swords\"] {\n  background: radial-gradient(circle at 35% 30%, #1e1b4b, #05060e 84%);\n  border: 1px solid rgba(56, 189, 248, 0.65);\n  box-shadow: 0 4px 12px rgba(56, 189, 248, 0.32);\n}\n.erp-top-avatar[data-av-theme=\"cars\"] {\n  background: radial-gradient(circle at 35% 30%, #2a0a10, #07080d 86%);\n  border: 1px solid rgba(239, 68, 68, 0.62);\n  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);\n}\n.erp-top-avatar[data-av-theme=\"mecha\"] {\n  background: radial-gradient(circle at 35% 30%, #082038, #040912 86%);\n  border: 1px solid rgba(56, 189, 248, 0.55);\n  box-shadow: 0 4px 12px rgba(56, 189, 248, 0.25);\n}\n.erp-top-avatar[data-av-theme=\"ninja\"] {\n  background: radial-gradient(circle at 35% 30%, #111827, #06070b 86%);\n  border: 1px solid rgba(52, 211, 153, 0.48);\n  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.24);\n}\n\n#skit-erp-plus-root.is-minimal .erp-av-stage {\n  display: none;\n}\n\n/* Awakened System Mana Crest pulse & orbit */\n.erp-av-sys-ring {\n  transform-origin: 18px 18px;\n  animation: erpAvSpinMedium 2.2s linear infinite;\n}\n.erp-av-sys-core {\n  transform-origin: 18px 18px;\n  animation: erpAvPulseScale 1.15s ease-in-out infinite alternate;\n}\n\n/* Cars Sport Chrono tachometer needle sweep */\n.erp-av-needle {\n  transform-origin: 18px 18px;\n  animation: erpAvTachNeedle 1.1s cubic-bezier(0.35, 0.9, 0.3, 1) infinite;\n}\n\n/* Mecha radar & LIDAR sweep */\n.erp-av-radar {\n  transform-origin: 18px 18px;\n  animation: erpAvSpinMedium 2.4s linear infinite;\n}\n.erp-av-visor {\n  animation: erpAvLidar 1.2s ease-in-out infinite alternate;\n}\n\n/* Ninja precision rotor & chakra */\n.erp-av-shuriken {\n  transform-origin: 18px 18px;\n  animation: erpAvSpinMedium 1s linear infinite;\n}\n.erp-av-chakra {\n  transform-origin: 18px 18px;\n  animation: erpAvPulseScale 1.2s ease-in-out infinite alternate;\n}\n\n/* Apple glass shimmer & orbit */\n.erp-av-apple-ring {\n  transform-origin: 18px 18px;\n  animation: erpAvSpinMedium 2.6s linear infinite;\n}\n.erp-av-apple-sheen {\n  animation: erpAvSheen 1.8s ease-in-out infinite;\n}\n\n/* Classic orbital pulse */\n.erp-av-classic-ring {\n  transform-origin: 18px 18px;\n  animation: erpAvSpinMedium 2s linear infinite;\n}\n.erp-av-classic-pulse {\n  transform-origin: 18px 18px;\n  animation: erpAvPulseScale 1.2s ease-in-out infinite alternate;\n}\n\n@keyframes erpAvSwordL {\n  0%, 100% { transform: rotate(-24deg) translate(-1.5px, 1px); }\n  45%, 56% { transform: rotate(6deg) translate(1px, -1px); }\n}\n@keyframes erpAvSwordR {\n  0%, 100% { transform: rotate(24deg) translate(1.5px, 1px); }\n  45%, 56% { transform: rotate(-6deg) translate(-1px, -1px); }\n}\n@keyframes erpAvSpark {\n  0%, 38% { opacity: 0; transform: scale(0.2); }\n  48% { opacity: 0.95; transform: scale(1.1); }\n  72%, 100% { opacity: 0; transform: scale(0.2); }\n}\n@keyframes erpAvTachNeedle {\n  0% { transform: rotate(-55deg); }\n  55% { transform: rotate(42deg); }\n  75% { transform: rotate(28deg); }\n  100% { transform: rotate(-55deg); }\n}\n@keyframes erpAvLidar {\n  0% { transform: translateY(-6px); opacity: 0.5; }\n  100% { transform: translateY(6px); opacity: 1; }\n}\n@keyframes erpAvSpinMedium {\n  from { transform: rotate(0deg); }\n  to { transform: rotate(360deg); }\n}\n@keyframes erpAvPulseScale {\n  from { transform: scale(0.9); opacity: 0.5; }\n  to { transform: scale(1.04); opacity: 0.95; }\n}\n@keyframes erpAvSheen {\n  0% { transform: translateX(-22px) rotate(25deg); opacity: 0; }\n  45% { opacity: 0.55; }\n  100% { transform: translateX(30px) rotate(25deg); opacity: 0; }\n}\n";

// === bg-art.js ===
(function (root) {
  var ERP = (root.SKIT_ERP = root.SKIT_ERP || {});
  ERP.ANIME_ART = {
    cars: 'data:image/jpeg;base64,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',
    mecha: 'data:image/jpeg;base64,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NJQAUUdaKACkpaKACiij6UAFFFLQAlLRRQAUdqSl7UAFFL2pD0oAKKKKAFFFFFABSUfWl+tACUY9qXApaAG4op30oNADaKWg0AJRRRQAUUUUAJRRRQAGiiigBaSg0UABFHeiigBaKKKACgUlKKBiilo7UUCCilpOKACilpAc0AOFOWmCnigCGigdKKBhSUtJ+FABS0lLQAlAopRQAUUUUCEo70HrRQMKXikpaBCUUtJQMMCijFLQACiiigQUlLSGgYUUlFAC0UCigQEUfhS49qMUDCijtRQIKKKAKADFKKMUUAFFFGKAAijGKMUtACUUtJ1oAKBS4pPwoAWikpcUAFFFFABx60Uv4UmKAE70lOxSUAJQelFL2oATFJinYpKACiikoAKKKMUDCjvRR1oELRRRQMBSigdaWgAFLRRQIKKKKACkpelFAC06kHNLQBDRRRQMDRRRQAUUUUCCilpKACiiigBKWiigAoooNAxKKKWgQUUUUAFFAooASlopelAxtHTpS0d+9AgpBS0UAHNH0oFLQAlFLiigBMUtFLQAnelooFACUtGKAKBicUtLQBQITFGKXFFADaWilxmgYlBpSKMUCEo5o70UAFFFA+lAC02looATFHFKePekoAKPxpcUUANoxTsUYoAbiilxRQMSilxSUCDFKBQKWgBMYp1JS0AFJS0lABS0UCgBaKKSgBRThTRSigCKg0UlAxaKKKAFopKWgQlFFFAC02nUnagAHvRx60d+tBoAKOaQUtABRRRQAdqKWkoABRRRQAUd6KKACiij8KACijFLQAAU4gUgxQelAAaSiigApQPakAp1ABRRilxQA2gU7FGKAEop2BSUCEopcUYFAxO9FLijFAXEoxSke9GKAG4NLS4oxmgLiUlLijpQFwpKWigBDQBxS4ooATiloooEFFFFABRRQaAG0nelNJ3oGPHSgUCigApaTrRQIKKWkoGFFLRQACiikoAWlpKBQBHSUtFAxKWk6UtABS/jSUUCFpKKO1ABS0UlABS4xRSd6ACiilNACYpaSigApKWkoAWikpaAClApKWgBKWg0uKAE/Glo7UUAJRR7UUAFGKO9OA4oAKWk5o7UALS0lLQIWik+lLQFhKUCilouAmOlJjinUYoENpaDRinYBKKKAaQwNFLSd6ADBopaKAGminGmmgAFKRxSUGgEJRxRS8dKAEzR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',
    swords: 'data:image/jpeg;base64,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',
    ninja: 'data:image/jpeg;base64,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'
  };
})(typeof window !== "undefined" ? window : globalThis);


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
    classroom: '<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8M12 18v3"/><circle cx="12" cy="10" r="2.2"/><path d="M8.5 15c.6-1.5 2-2.2 3.5-2.2s2.9.7 3.5 2.2"/>'
  };

  const ANIME_PACKS = {
    swords: {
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
    cars: {
      home: '<path d="M3 15a9 9 0 0 1 18 0"/><path d="M12 15l4.2-4.8"/><path d="M5 18h14"/><circle cx="12" cy="15" r="1.5"/>',
      calendar: '<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9.5h18M8 2.5v3M16 2.5v3M7.5 14h3M13.5 14h3"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 12l4-3.5M12 5.5v2M6 12h2M16 12h2"/>',
      book: '<rect x="3.5" y="4" width="17" height="16" rx="2.5"/><path d="M7.5 8.5h9M7.5 12h9M7.5 15.5h5"/>',
      award: '<path d="M12 3l3 5.5L21 9.5l-4.2 4.2 1 5.8L12 16.6 6.2 19.5l1-5.8L3 9.5l6-1z"/>',
      wallet: '<rect x="2.5" y="5.5" width="19" height="13" rx="3"/><path d="M2.5 10h19M15 14.5h3.5"/>',
      bell: '<path d="M18 8.5a6 6 0 0 0-12 0c0 6.5-2.5 8.5-2.5 8.5h17S18 15 18 8.5z"/><path d="M10.2 20a2 2 0 0 0 3.6 0"/>',
      mail: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="m3 7.5 9 6 9-6"/>',
      user: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5c1-3.8 3.6-5.5 7.5-5.5s6.5 1.7 7.5 5.5"/>',
      users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.8-3 3-4.5 6-4.5s5.2 1.5 6 4.5"/><circle cx="16.5" cy="8.5" r="2.5"/><path d="M17 15.5c2 .5 3.6 2 4 4.5"/>',
      check: '<path d="M2.5 12.5h4l2.5-5.5 4 10 3-5.5h5.5"/>',
      qr: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h2.5"/>',
      wifi: '<path d="M4.5 13a10.5 10.5 0 0 1 15 0M8 16.5a5.5 5.5 0 0 1 8 0M1.8 9.5a15 15 0 0 1 20.4 0"/><circle cx="12" cy="19.8" r="1" fill="currentColor"/>',
      shirt: '<path d="M16 3.5l4.5 3.5-2 4.5-2.5-1V20H8v-9.5l-2.5 1-2-4.5L8 3.5a4 4 0 0 0 8 0z"/>',
      bus: '<path d="M4 16.5V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v9.5M3 16.5h18"/><circle cx="7.5" cy="18.5" r="1.8"/><circle cx="16.5" cy="18.5" r="1.8"/>',
      file: '<path d="M6 3h9l4 4v14H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M15 3v4h4M9 12h6M9 16h4"/>',
      message: '<path d="M21 14.5a2.5 2.5 0 0 1-2.5 2.5H7.5L3 20.5V6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5z"/>',
      shield: '<path d="M12 2.5 19.5 6v6c0 4.8-3 8-7.5 9.6-4.5-1.6-7.5-4.8-7.5-9.6V6z"/><path d="M9 12l2 2 4-4"/>',
      video: '<rect x="2" y="6" width="14" height="12" rx="3"/><path d="m16 10 6-3v10l-6-3"/>',
      briefcase: '<rect x="2.5" y="7" width="19" height="13" rx="2.5"/><path d="M9 7V4.5h6V7M2.5 12.5h19"/>',
      grid: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.2"/><path d="M12 3v6.8M4.2 16.5l5.8-3.4M19.8 16.5l-5.8-3.4"/>',
      search: '<circle cx="11" cy="11" r="7.5"/><path d="m16.5 16.5 4.5 4.5"/>',
      sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2M12 19.5v2M4.8 4.8l1.5 1.5M17.7 17.7l1.5 1.5M2.5 12h2M19.5 12h2M4.8 19.2l1.5-1.5M17.7 6.3l1.5-1.5"/>',
      moon: '<path d="M20.5 13A8.5 8.5 0 1 1 11 3.5a6.8 6.8 0 0 0 9.5 9.5z"/>',
      menu: '<path d="M3.5 7h17M6.5 12h14M3.5 17h11"/>',
      external: '<path d="M18 13.5V19H5V6h5.5M14.5 4H20v5.5M10.5 13.5 20 4"/>',
      download: '<path d="M12 3.5v11.5M7.5 10.5 12 15l4.5-4.5M4 17.5V20h16v-2.5"/>',
      share: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.5-4.2M8.2 13.2l7.5 4.2"/>',
      lock: '<rect x="4" y="10.5" width="16" height="9.5" rx="2.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
      car: '<path d="M3 14.5 5.2 9.5C6 8 7.2 7.5 9 7.5h6c1.8 0 3 .7 4 2l2 5v3.5H3z"/><circle cx="7.2" cy="17.8" r="2"/><circle cx="16.8" cy="17.8" r="2"/><path d="M6.5 12.5h11"/>',
      sparkles: '<path d="M3 14.5h18M5.5 10.5h13M9 6.5h6M12 18.5v2"/>',
      logout: '<path d="M9.5 20.5H4.5v-17h5M15.5 16.5l4.5-4.5-4.5-4.5M20 12H9.5"/>',
      refresh: '<path d="M21 5v5h-5M3 19v-5h5"/><path d="M5.2 9a8 8 0 0 1 13.8-2.5L21 10M18.8 15a8 8 0 0 1-13.8 2.5L3 14"/>',
      close: '<path d="M18 6 6 18M6 6l12 12"/>',
      info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4.5M12 8h.01"/>',
      chevronRight: '<path d="m8.5 6 5.5 6-5.5 6M14 6l5.5 6-5.5 6"/>',
      copy: '<rect x="9" y="9" width="11.5" height="11.5" rx="2.5"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10v1"/>',
      settings: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.8"/><path d="M12 3.5v5.7M12 14.8v5.7M3.5 12h5.7M14.8 12h5.7"/>',
      trash: '<path d="M4 6h16M8.5 6V3.5h7V6M6.5 6l1 14h9l1-14"/>',
      monitor: '<path d="M3 15.5a9 9 0 0 1 18 0"/><path d="M12 15.5l4.2-4.8M4.5 19h15"/>',
      palette: '<circle cx="12" cy="12" r="9"/><path d="M12 12l6-4M12 3v3M5 16l2.5-1.5"/>',
      image: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="m4 16 5-5 4 4 2.5-2.5L20 17"/>',
      upload: '<path d="M12 15.5V4M7.5 8.5 12 4l4.5 4.5M4 17.5V20h16v-2.5"/>',
      gmail: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="m3 7.5 9 6 9-6"/>',
      classroom: '<rect x="2.5" y="4.5" width="19" height="13" rx="2.5"/><path d="M8.5 20.5h7M12 17.5v3M8 10.5h8"/>'
    },
    mecha: {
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
      car: '<polygon points="3 14.5 5.5 9 16.5 9 21 14.5 20 18 4 18"/><circle cx="7.5" cy="18" r="1.8"/><circle cx="16.5" cy="18" r="1.8"/>',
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
    ninja: {
      home: '<path d="M4 10.5 12 3.5l8 7V20H4z"/><path d="M10 20v-5h4v5"/>',
      calendar: '<rect x="3.5" y="4.5" width="17" height="16" rx="4"/><path d="M3.5 9.5h17M8.5 2.5v3M15.5 2.5v3"/>',
      clock: '<circle cx="12" cy="12" r="8.8"/><path d="M12 7.5v4.5l3 2.5"/>',
      book: '<rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/>',
      award: '<path d="M12 3 14.5 9.5 21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z"/><circle cx="12" cy="12" r="1.8"/>',
      wallet: '<rect x="3" y="6" width="18" height="12" rx="4"/><path d="M3 10.5h18M15.5 14.5h2.5"/>',
      bell: '<path d="M18 9a6 6 0 0 0-12 0c0 6-2.5 8-2.5 8h17S18 15 18 9z"/><path d="M10.2 20a2 2 0 0 0 3.6 0"/>',
      mail: '<rect x="3" y="5.5" width="18" height="13" rx="3.5"/><path d="m3.5 8 8.5 5.5 8.5-5.5"/>',
      user: '<circle cx="12" cy="8.2" r="3.6"/><path d="M4.8 20.2c1-3.6 3.5-5.2 7.2-5.2s6.2 1.6 7.2 5.2"/>',
      users: '<circle cx="9" cy="8" r="3.2"/><path d="M3.2 20c.8-3 3-4.5 5.8-4.5s5 1.5 5.8 4.5"/><circle cx="16.5" cy="8.8" r="2.4"/><path d="M17 15.5c2 .5 3.4 2 3.8 4.5"/>',
      check: '<circle cx="12" cy="12" r="8.8"/><path d="m8.5 12.2 2.4 2.4 4.8-4.8"/>',
      qr: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><circle cx="17" cy="17" r="2.5"/>',
      wifi: '<path d="M4.5 13a10.2 10.2 0 0 1 15 0M8 16.2a5.4 5.4 0 0 1 8 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/>',
      shirt: '<path d="M16 3.5 20.5 7l-2.5 4.2-2-.8V20H8v-9.6l-2 .8L3.5 7 8 3.5a4 4 0 0 0 8 0z"/>',
      bus: '<rect x="3.5" y="5" width="17" height="12" rx="4"/><path d="M3.5 11.5h17M7.5 17v2.5M16.5 17v2.5"/>',
      file: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 8.5h6M9 12.5h6M9 16.5h3.5"/>',
      message: '<rect x="3" y="4.5" width="18" height="13" rx="4"/><path d="M8 9.5h8M8 13h5"/>',
      shield: '<path d="M12 2.8 19 6v6c0 4.8-3 8-7 9.5-4-1.5-7-4.7-7-9.5V6z"/><circle cx="12" cy="11.5" r="2.5"/>',
      video: '<rect x="2.5" y="6" width="13.5" height="12" rx="3.5"/><path d="m16 10 5.5-3v10l-5.5-3"/>',
      briefcase: '<rect x="3" y="7" width="18" height="13" rx="3.5"/><path d="M9 7V4.5h6V7M3 12.5h18"/>',
      grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="3"/><rect x="13.5" y="3.5" width="7" height="7" rx="3"/><rect x="3.5" y="13.5" width="7" height="7" rx="3"/><rect x="13.5" y="13.5" width="7" height="7" rx="3"/>',
      search: '<circle cx="11" cy="11" r="7.2"/><path d="m16.2 16.2 4.6 4.6"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5"/>',
      moon: '<path d="M20.2 13A8.2 8.2 0 1 1 11 3.8a6.6 6.6 0 0 0 9.2 9.2z"/>',
      menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
      external: '<path d="M18 13.5V19H5V6h5.5M14.5 4H20v5.5M11 13 20 4"/>',
      download: '<path d="M12 3.5v11.5M8 10.8 12 15l4-4.2M4.5 19.5h15"/>',
      share: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.5-4.2M8.2 13.2l7.5 4.2"/>',
      lock: '<rect x="4" y="10.5" width="16" height="9.5" rx="3.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
      car: '<path d="M3 15 5.5 9.5h11l3 5.5v3H3z"/><circle cx="7.2" cy="18" r="1.8"/><circle cx="16.8" cy="18" r="1.8"/>',
      sparkles: '<path d="M12 3.5 14 10l6.5 2-6.5 2L12 20.5 10 14l-6.5-2L10 10z"/>',
      logout: '<path d="M9.5 20.5H5a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 5 3.5h4.5M15.5 16.5l4.5-4.5-4.5-4.5M20 12H9.5"/>',
      refresh: '<path d="M20.5 5.5v4.5H16M3.5 18.5V14H8"/><path d="M5 9.5a8 8 0 0 1 13.6-2.8L20.5 10M19 14.5a8 8 0 0 1-13.6 2.8L3.5 14"/>',
      close: '<path d="M18 6 6 18M6 6l12 12"/>',
      info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4.5M12 8h.01"/>',
      chevronRight: '<path d="m9 6 6 6-6 6"/>',
      copy: '<rect x="9" y="9" width="11" height="11" rx="3"/><path d="M5 15H4V4h11v1"/>',
      settings: '<circle cx="12" cy="12" r="2.8"/><path d="M12 2.8 14 7.5 18.8 5.2 16.5 10l4.7 2-4.7 2 2.3 4.8L14 16.5 12 21.2 10 16.5l-4.8 2.3L7.5 14 2.8 12l4.7-2L5.2 5.2 10 7.5z"/>',
      trash: '<path d="M4 6h16M8.5 6V3.5h7V6M6.5 6l1 14h9l1-14"/>',
      monitor: '<rect x="3" y="4" width="18" height="12.5" rx="3.5"/><path d="M8.5 20.5h7M12 16.5v4"/>',
      palette: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>',
      image: '<rect x="3" y="4" width="18" height="16" rx="3.5"/><path d="m4 16 5-5 4 4 2.5-2.5L20 17"/>',
      upload: '<path d="M12 15.5V4M7.5 8.5 12 4l4.5 4.5M4 19.5h16"/>',
      gmail: '<rect x="3" y="5.5" width="18" height="13" rx="3.5"/><path d="m3.5 8 8.5 5.5 8.5-5.5"/>',
      classroom: '<rect x="3" y="4.5" width="18" height="12.5" rx="3.5"/><path d="M8.5 20.5h7M12 17v3.5M8.5 10.8h7"/>'
    }
  };

  ERP.iconPack = 'default';

  ERP.icon = function (name, size = 18, cls = '') {
    const pack = ANIME_PACKS[ERP.iconPack];
    const body = (pack && pack[name]) || ICONS[name] || ICONS.grid;
    const sw = pack ? '1.7' : '2';
    return `<svg class="erp-ico ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  };

  ERP.titleMotif = function (packName) {
    const p = packName || ERP.iconPack;
    if (p === 'swords') {
      return `<div class="erp-anime-motif" aria-hidden="true"><svg width="160" height="12" viewBox="0 0 160 12" fill="none"><path d="M4 6h54M102 6h54" stroke="currentColor" stroke-width="1" opacity="0.45"/><path d="M62 6l18-3.5L98 6 80 9.5z" stroke="currentColor" stroke-width="1.15" fill="currentColor" fill-opacity="0.16"/><circle cx="80" cy="6" r="1.4" fill="currentColor"/></svg></div>`;
    }
    if (p === 'cars') {
      return `<div class="erp-anime-motif" aria-hidden="true"><svg width="176" height="14" viewBox="0 0 176 14" fill="none"><path d="M6 10h24l12-4.5c14-3 36-3.5 58-2.2l26 3.7 16 1.5H170" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" opacity="0.72"/><path d="M36 11h104" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3 4" opacity="0.45"/></svg></div>`;
    }
    if (p === 'mecha') {
      return `<div class="erp-anime-motif" aria-hidden="true"><svg width="168" height="14" viewBox="0 0 168 14" fill="none"><path d="M8 7h46M114 7h46" stroke="currentColor" stroke-width="1" opacity="0.4"/><path d="M60 7l6-4h36l6 4-6 4H66z" stroke="currentColor" stroke-width="1.1" fill="currentColor" fill-opacity="0.12"/><path d="M84 3v8" stroke="currentColor" stroke-width="1" opacity="0.75"/></svg></div>`;
    }
    if (p === 'ninja') {
      return `<div class="erp-anime-motif" aria-hidden="true"><svg width="160" height="12" viewBox="0 0 160 12" fill="none"><path d="M18 6c26 0 38-3.5 62-3.5S116 6 142 6" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" opacity="0.5"/><circle cx="80" cy="6" r="2.2" fill="currentColor" opacity="0.8"/></svg></div>`;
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
    { id: 'apple', name: 'Apple', desc: 'Floating Glass UI', lightBar: '#eef4ff', darkBar: '#030712', swatch: 'linear-gradient(135deg,#e0e7ff,#93c5fd)', accent: '#007aff', isApple: true },
    { id: 'anime', name: 'Anime', desc: '4 Signature Themes', lightBar: '#12080e', darkBar: '#090609', swatch: 'linear-gradient(135deg,#12080e,#be123c)', accent: '#be123c', supportsWallpaper: true }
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
      id: 'cars',
      name: 'Cars · GT-R Night',
      fxName: '3x2 Obsidian Cockpit UI',
      icon: 'car',
      statusBar: '#07080d',
      accent: '#dc2626',
      css: artBg('cars', svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800"><rect width="400" height="800" fill="#07080d"/></svg>`))
    },
    {
      id: 'mecha',
      name: 'Mecha · Gundam HUD',
      fxName: 'NERV Tactical Ops Console',
      icon: 'shield',
      statusBar: '#040912',
      accent: '#0ea5e9',
      css: artBg('mecha', svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800"><rect width="400" height="800" fill="#040912"/></svg>`))
    },
    {
      id: 'swords',
      name: 'System · Awakened',
      fxName: 'Holo RPG Window & Orb Dock',
      icon: 'award',
      statusBar: '#05060e',
      accent: '#38bdf8',
      css: artBg('swords', svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800"><rect width="400" height="800" fill="#05060e"/></svg>`))
    },
    {
      id: 'ninja',
      name: 'Kage · Tokyo Noir',
      fxName: 'Editorial Split & Side Rail',
      icon: 'sparkles',
      statusBar: '#06080d',
      accent: '#10b981',
      css: artBg('ninja', svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800"><rect width="400" height="800" fill="#06080d"/></svg>`))
    }
  ];

  ERP.WALLPAPERS = ERP.ANIME_STYLES;

  ERP.APP_UPDATE = {
    versionCode: 15,
    versionName: '1.3.6',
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
    donut(segments, centerValue, centerLabel, size = 124) {
      const total = segments.reduce((s, x) => s + Math.max(0, x.value || 0), 0) || 1;
      const r = 44;
      const cx = 60;
      const cy = 60;
      const circ = 2 * Math.PI * r;
      let offset = 0;

      const arcs = segments.map((seg) => {
        const val = Math.max(0, seg.value || 0);
        const frac = val / total;
        const dash = frac * circ;
        const gap = circ - dash;
        const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${seg.color}" stroke-width="13"
          stroke-dasharray="${dash.toFixed(2)} ${gap.toFixed(2)}"
          stroke-dashoffset="${(-offset).toFixed(2)}"
          stroke-linecap="round"
          transform="rotate(-90 ${cx} ${cy})" />`;
        offset += dash;
        return el;
      }).join('');

      return `
        <div class="erp-chart-donut-wrap">
          <svg width="${size}" height="${size}" viewBox="0 0 120 120" class="erp-donut-svg" aria-hidden="true">
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--border)" stroke-width="13" opacity="0.55" />
            ${arcs}
            <text x="60" y="57" text-anchor="middle" class="erp-donut-val">${esc(centerValue)}</text>
            <text x="60" y="73" text-anchor="middle" class="erp-donut-lbl">${esc(centerLabel)}</text>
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
            faculty: uTags[1] ? cleanText(uTags[1]) : ''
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
      const active = parseGenericTable(doc.querySelector('#example1'));
      const allTables = doc.querySelectorAll('table');
      const inactive = allTables[1] ? parseGenericTable(allTables[1]) : { headers: [], rows: [] };
      const mapRow = (r) => ({
        id: r[0] ? r[0].text : '',
        name: r[2] ? r[2].text : (r[1] ? r[1].text : ''),
        department: r[3] ? r[3].text : '',
        role: r[4] ? r[4].text : ''
      });
      return {
        active: active.rows.map(mapRow),
        inactive: inactive.rows.map(mapRow)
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
    return Number.isFinite(n) ? n.toFixed(2) : '0.00';
  }
  function fmtAttCell(txt) {
    const m = String(txt == null ? '' : txt).trim().match(/^(\d+\.\d{3,})(\s*%?)$/);
    return m ? `${parseFloat(m[1]).toFixed(2)}${m[2]}` : String(txt == null ? '' : txt);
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

  ERP.UI = { esc, initials, avatarHtml, todayWeekdayName, parseCurrencyTotal, parseFirstAmount, renderScheduleCards, noticeKey, calloutText, calloutKey };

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
      const st = ctx.animeStyle || 'cars';
      const scheduleFeed = todaySlots.length
        ? renderScheduleCards(todaySlots, todayName, simMode)
        : `<div class="erp-empty" style="padding:14px 10px;"><div>No classes scheduled for <b>${esc(todayName)}</b>.</div>${mondayRow ? `<button class="erp-btn erp-btn-sm" style="margin-top:8px;" data-set-state="routineDay:MONDAY" data-route="routine">Preview Monday (${mondayRow.slots.length})</button>` : ''}</div>`;

      // THEME 1: CARS — Midnight GT-R Cockpit (Exact Reference Layout)
      if (st === 'cars') {
        const carArt = artFor('cars');
        const gtrTiles = [
          { label: 'Attendance', icon: 'check', attr: 'data-route="attendance"' },
          { label: 'Notices', icon: 'bell', attr: 'data-route="notice"' },
          { label: 'Timetable', icon: 'clock', attr: 'data-route="routine"' },
          { label: 'Marks', icon: 'award', attr: 'data-route="marks"' },
          { label: 'Profile', icon: 'user', attr: 'data-route="profile"' },
          { label: 'More', icon: 'grid', attr: 'data-open-modal="search"' }
        ];
        return `
          <section class="erp-gtr-hero">
            <div class="erp-car-dash-hood erp-gtr-showcase">
              ${carArt ? `<img class="erp-gtr-hero-img" src="${carArt}" alt="GT-R Night Showcase"/>` : ''}
              <div class="erp-gtr-hero-scrim"></div>
              <div class="erp-gtr-hero-top">
                <span class="erp-car-grill">SKIT // GT-R NIGHT</span>
                <span class="erp-gtr-day-tag">${esc(todayName.slice(0, 3))}</span>
              </div>
              <div class="erp-gtr-hero-copy">
                <div class="erp-gtr-hello">${esc(d.profileSummary.name || 'Student Portal')}</div>
                <h1 class="erp-gtr-metric">${esc(heroTitle)}</h1>
                <div class="erp-gtr-sub">${esc(heroSub)}</div>
              </div>
            </div>
          </section>

          <div class="erp-sheet erp-gtr-sheet">
            <button class="erp-gtr-notice-bar" type="button" ${latestNotice ? `data-open-notice="${esc(latestNotice.href || '#notice')}" data-title="${esc(latestNotice.title || 'Notice')}" data-date="${esc(latestNotice.date || '')}"` : 'data-route="notice"'}>
              <span class="erp-gtr-notice-ico">${ERP.icon('bell', 18)}</span>
              <span class="erp-gtr-notice-copy">
                <span class="erp-gtr-notice-k">Latest Notice</span>
                <span class="erp-gtr-notice-v">${esc((latestNotice && latestNotice.title) || `${activeNotices.length} circular notices available`)}</span>
              </span>
              <span class="erp-gtr-chev">${ERP.icon('chevronRight', 16)}</span>
            </button>

            <div class="erp-gtr-bento">
              ${gtrTiles.map((b) => `
                <button class="erp-gtr-tile" type="button" ${b.attr}>
                  <span class="erp-gtr-tile-ico">${ERP.icon(b.icon, 21)}</span>
                  <span class="erp-gtr-tile-lbl">${esc(b.label)}</span>
                </button>
              `).join('')}
            </div>

            <button class="erp-gtr-att-card" type="button" data-route="attendance">
              ${miniRingSvg(attNum, '#22c55e')}
              <span class="erp-gtr-att-copy">
                <span class="erp-gtr-att-title">Overall Attendance</span>
                <span class="erp-gtr-att-meta">${todaySlots.length} Classes Today · Fees: ${esc(dueText)}</span>
              </span>
              <span class="erp-gtr-chev">${ERP.icon('chevronRight', 16)}</span>
            </button>

            <div class="erp-card">
              <div class="erp-card-header">
                <h3 class="erp-card-title">${ERP.icon('clock', 16)} Live Schedule</h3>
                <button class="erp-btn erp-btn-sm" data-route="routine">Full Week</button>
              </div>
              ${scheduleFeed}
            </div>
          </div>
        `;
      }

      // THEME 2: MECHA — Gundam / NERV Orbital Command HUD
      if (st === 'mecha') {
        const mechaArt = artFor('mecha');
        const filledBars = Math.round((attNum / 100) * 10);
        return `
          <section class="erp-mecha-hud">
            <div class="erp-mecha-hazard-strip">
              <span class="erp-mecha-tag">UNIT // SKIT-01</span>
              <button class="erp-mecha-ticker" type="button" data-route="notice">
                [!] ${esc((latestNotice && latestNotice.title) || 'MAGI SYNC ACTIVE · VIEW DIRECTIVES')}
              </button>
            </div>

            <div class="erp-mecha-split">
              <button class="erp-mecha-unit-card" type="button" data-route="attendance">
                ${mechaArt ? `<img class="erp-mecha-unit-img" src="${mechaArt}" alt="Orbital Mecha Unit"/>` : ''}
                <div class="erp-mecha-unit-scrim"></div>
                <div class="erp-mecha-unit-hud">
                  <span class="erp-mecha-mono">SYNC RATIO // ${esc(attVal)}</span>
                  <div class="erp-mecha-seg-bar" aria-hidden="true">
                    ${Array.from({ length: 10 }, (_, idx) => `<i class="${idx < filledBars ? 'is-on' : ''}"></i>`).join('')}
                  </div>
                </div>
              </button>

              <div class="erp-mecha-right-col">
                <button class="erp-mecha-pod" type="button" data-route="routine">
                  <span class="erp-mecha-mono">MISSION // TODAY</span>
                  <span class="erp-mecha-pod-val">${esc(heroTitle)}</span>
                  <span class="erp-mecha-pod-sub">${esc(heroSub)}</span>
                </button>
                <button class="erp-mecha-pod" type="button" data-route="fees">
                  <span class="erp-mecha-mono">LOGISTICS // FEES</span>
                  <span class="erp-mecha-pod-val">${esc(dueText)}</span>
                  <span class="erp-mecha-pod-sub">${activeNotices.length} INTEL · ${msgCount} MSG</span>
                </button>
              </div>
            </div>

            <div class="erp-mecha-ops-deck">
              <button class="erp-mecha-op is-wide" type="button" data-route="routine">
                ${ERP.icon('clock', 18)}
                <span>TIMETABLE MATRIX (${todaySlots.length})</span>
              </button>
              <button class="erp-mecha-op" type="button" data-route="marks">
                ${ERP.icon('award', 17)}
                <span>MARKS</span>
              </button>
              <button class="erp-mecha-op" type="button" data-open-modal="search">
                ${ERP.icon('grid', 17)}
                <span>OPS</span>
              </button>
            </div>
          </section>

          <div class="erp-sheet erp-mecha-sheet">
            <div class="erp-card">
              <div class="erp-card-header">
                <h3 class="erp-card-title">${ERP.icon('shield', 16)} DEPLOYMENT TIMELINE (${esc(todayName.slice(0, 3))})</h3>
                <button class="erp-btn erp-btn-sm" data-route="routine">SECTOR MAP</button>
              </div>
              ${scheduleFeed}
            </div>
          </div>
        `;
      }

      // THEME 3: SWORDS — Solo Leveling [ SYSTEM ] Awakening UI
      if (st === 'swords') {
        const swordArt = artFor('swords');
        const hpWidth = Math.max(8, Math.min(100, attNum));
        const skills = [
          { id: 'routine', label: 'Quest Time Table', icon: 'clock' },
          { id: 'attendance', label: 'HP Attendance', icon: 'check' },
          { id: 'marks', label: 'Rank & Marks', icon: 'award' },
          { id: 'notice', label: 'Directives', icon: 'bell' },
          { id: 'fees', label: 'Treasury', icon: 'wallet' },
          { id: 'profile', label: 'Player Card', icon: 'user' }
        ];
        return `
          <section class="erp-sys-stage">
            <div class="erp-sys-window">
              <div class="erp-sys-head">
                <span class="erp-sys-bang">!</span>
                <span>SYSTEM // AWAKENED STATUS</span>
                <span class="erp-sys-lvl">${esc(todayName.slice(0, 3))}</span>
              </div>
              <div class="erp-sys-body">
                <div class="erp-sys-info">
                  <div class="erp-sys-player">${esc(d.profileSummary.name || 'PLAYER ONE')}</div>
                  <div class="erp-sys-job">${esc(d.profileSummary.subtitle || 'SKIT SYSTEM USER')}</div>
                  <div class="erp-sys-hp-label"><span>HP (ATTENDANCE)</span><b>${esc(attVal)}</b></div>
                  <div class="erp-sys-hp-track"><div class="erp-sys-hp-fill" style="width:${hpWidth}%;"></div></div>
                  <div class="erp-sys-mini-stats">
                    <span data-route="fees">GOLD: <b>${esc(dueText)}</b></span>
                    <span data-route="notice">QUESTS: <b>${activeNotices.length}</b></span>
                  </div>
                </div>
                ${swordArt ? `<div class="erp-sys-char-frame"><img src="${swordArt}" alt="Awakened Swordsman"/></div>` : ''}
              </div>
            </div>

            <div class="erp-sys-split">
              <button class="erp-sys-quest-box" type="button" data-route="routine">
                <span class="erp-sys-k">[ DAILY QUEST ]</span>
                <span class="erp-sys-v">${esc(heroTitle)}</span>
                <span class="erp-sys-s">${esc(heroSub)}</span>
              </button>
              <button class="erp-sys-quest-box" type="button" ${latestNotice ? `data-open-notice="${esc(latestNotice.href || '#notice')}" data-title="${esc(latestNotice.title || 'Notice')}" data-date="${esc(latestNotice.date || '')}"` : 'data-route="notice"'}>
                <span class="erp-sys-k">[ ! ] DIRECTIVE</span>
                <span class="erp-sys-v">${esc((latestNotice && latestNotice.title) || 'Check System Notices')}</span>
                <span class="erp-sys-s">Tap to inspect log</span>
              </button>
            </div>

            <div class="erp-sys-skill-rail">
              ${skills.map((sk) => `
                <button class="erp-sys-skill-pill" type="button" data-route="${esc(sk.id)}">
                  ${ERP.icon(sk.icon, 14)} <span>${esc(sk.label)}</span>
                </button>
              `).join('')}
              <button class="erp-sys-skill-pill is-accent" type="button" data-open-modal="search">
                ${ERP.icon('grid', 14)} <span>Skill Tree</span>
              </button>
            </div>
          </section>

          <div class="erp-sheet erp-sys-sheet">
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

      // THEME 4: NINJA — Tokyo Noir Editorial Asymmetric Split
      const ninjaArt = artFor('ninja');
      return `
        <section class="erp-noir-hero">
          <div class="erp-noir-split">
            <div class="erp-noir-left">
              <div class="erp-noir-kicker">TOKYO NOIR // ${esc(todayName.slice(0, 3))}</div>
              <button class="erp-noir-kpi-btn" type="button" data-route="attendance">
                <span class="erp-noir-kpi">${esc(attVal)}</span>
                <span class="erp-noir-kpi-lbl">Attendance Sync</span>
              </button>
              <button class="erp-noir-mini-card" type="button" data-route="routine">
                <b>${esc(heroTitle)}</b>
                <span>${esc(heroSub)}</span>
              </button>
              <div class="erp-noir-stat-row">
                <button class="erp-noir-chip" type="button" data-route="fees">Fees: ${esc(dueText)}</button>
                <button class="erp-noir-chip" type="button" data-route="notice">${activeNotices.length} Notices</button>
              </div>
            </div>
            ${ninjaArt ? `
              <button class="erp-noir-char-card" type="button" data-route="profile" aria-label="Profile">
                <img src="${ninjaArt}" alt="Tokyo Cyber Shinobi"/>
                <span class="erp-noir-char-name">${esc((d.profileSummary.name || 'Profile').split(' ')[0])}</span>
              </button>
            ` : ''}
          </div>

          <div class="erp-noir-pill-strip">
            <button class="erp-noir-pill" type="button" data-route="routine">${ERP.icon('clock', 14)} Schedule</button>
            <button class="erp-noir-pill" type="button" data-route="attendance">${ERP.icon('check', 14)} Attendance</button>
            <button class="erp-noir-pill" type="button" data-route="marks">${ERP.icon('award', 14)} Marks</button>
            <button class="erp-noir-pill" type="button" data-route="subject">${ERP.icon('book', 14)} Subjects</button>
            <button class="erp-noir-pill" type="button" data-route="laundry">${ERP.icon('shirt', 14)} Laundry</button>
            <button class="erp-noir-pill is-menu" type="button" data-open-modal="search">${ERP.icon('menu', 14)} Side Menu →</button>
          </div>
        </section>

        <div class="erp-sheet erp-noir-sheet">
          <div class="erp-card">
            <div class="erp-card-header">
              <h3 class="erp-card-title">${ERP.icon('clock', 16)} Tonight &amp; Today's Run</h3>
              <button class="erp-btn erp-btn-sm" data-route="routine">Week</button>
            </div>
            ${scheduleFeed}
          </div>
          ${activeNotices.length ? `
            <div class="erp-card">
              <div class="erp-card-header">
                <h3 class="erp-card-title">${ERP.icon('bell', 16)} Intel Feed (${activeNotices.length})</h3>
                <button class="erp-btn erp-btn-sm" data-route="notice">All</button>
              </div>
              <div class="erp-list">
                ${activeNotices.slice(0, 3).map((n) => `
                  <div class="erp-list-item clickable" data-open-notice="${esc(n.href || '#notice')}" data-title="${esc(n.title || 'Notice')}" data-date="${esc(n.date || '')}" data-notice-key="${esc(noticeKey(n))}">
                    <div class="erp-item-main"><div class="erp-item-title">${esc(n.title)}</div>${n.date ? `<div class="erp-item-meta">${esc(n.date)}</div>` : ''}</div>
                    ${ERP.icon('chevronRight', 15)}
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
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
      : `${targetPct}% target · ${esc(banner || 'Tap Calculate to compute classes needed or safe to bunk')}`;

    return `
      <section class="erp-navy-hero" style="padding-bottom:38px;">
        <div class="erp-navy-eyebrow">Attendance &amp; Bunk Calculator</div>
        <h1 class="erp-navy-metric">${esc(heroPctText)}</h1>
        ${!ctx.minimalMode && ERP.titleMotif ? ERP.titleMotif() : ''}
        <div class="erp-navy-sub" style="margin-bottom:0;">${esc(heroSubText)}</div>
      </section>

      <div class="erp-sheet">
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

            <div class="erp-grid erp-grid-2" style="margin-bottom:10px;">
              <div class="erp-form-group" style="margin:0;min-width:0;">
                <label class="erp-label">Target %</label>
                <input class="erp-input" type="number" min="1" max="100" value="${esc(targetPct)}" data-bind-input="attTarget">
              </div>
              <div class="erp-form-group" style="margin:0;min-width:0;">
                <label class="erp-label">Simulate</label>
                <div class="erp-tabs" style="margin:0;padding:0;">
                  <button class="erp-tab ${!isSummaryMode ? 'active' : ''}" style="padding:8px 8px;font-size:12px;flex:1;" data-set-state="attCalcMode:subject">Per Subject</button>
                  <button class="erp-tab ${isSummaryMode ? 'active' : ''}" style="padding:8px 8px;font-size:12px;flex:1;" data-set-state="attCalcMode:summary">Overall</button>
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
              <div class="erp-item-meta" style="margin-top:8px;">
                <span>Total Held: <b>${calcResult.summary.total}</b></span>
                <span>· Makeup Bonus: <b>${calcResult.summary.makeup}</b></span>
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
          ${d.pdfUrl ? `<a class="erp-btn erp-btn-primary erp-btn-block" href="${esc(d.pdfUrl)}" target="_blank" rel="noopener">${ERP.icon('download', 16)} ${esc(d.linkText || 'Download Form')}</a>` : `<span class="erp-pill">Available in Live Mode</span>`}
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
          ${d.pdfUrl ? `<a class="erp-btn erp-btn-primary erp-btn-block" href="${esc(d.pdfUrl)}" target="_blank" rel="noopener">${ERP.icon('download', 16)} Open Marksheet PDF</a>` : `<span class="erp-pill">Available in Live Mode</span>`}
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

    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header">
          <div><h1 class="erp-h1">Campus Wi-Fi</h1><p class="erp-subtitle">Sophos password reset</p></div>
          <a class="erp-btn erp-btn-primary erp-btn-sm" href="http://192.168.1.1:8090/" target="_blank" rel="noopener">LAN Login</a>
        </div>
        <div class="erp-card">
          <form data-erp-form="/wifi">
            <div class="erp-form-group"><label class="erp-label">Wi-Fi Username</label><input class="erp-input" type="text" name="username" value="${esc(uname)}" readonly></div>
            <div class="erp-form-group"><label class="erp-label">New Password</label><input class="erp-input" type="password" name="password" value="${esc(val)}" data-bind-input="wifiDraft" data-zone-target="wifi-rules" required placeholder="Enter Sophos password"></div>
            <button class="erp-btn erp-btn-primary erp-btn-block" type="submit">Reset Password</button>
          </form>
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
          <div class="erp-qr-inner">
            ${q.qrSrc
              ? `<img src="${esc(q.qrSrc)}" alt="Gate QR">`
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

  Views.renderDirectoryList = function (ctx, isStaff) {
    const dir = (isStaff ? ctx.data.staff : ctx.data.teacher) || { active: [], inactive: [] };
    const status = ctx.ui.dirStatus || 'active';
    const q = (ctx.ui.dirQ || '').toLowerCase();
    const list = (status === 'inactive' ? dir.inactive : dir.active) || [];
    const filtered = list.filter((p) => !q || `${p.name} ${p.department} ${p.role}`.toLowerCase().includes(q));
    return `
      <div class="erp-list">
        ${filtered.slice(0, 60).map((p) => `
          <div class="erp-list-item">
            ${avatarHtml('', p.name)}
            <div class="erp-item-main">
              <div class="erp-item-title">${esc(p.name)}</div>
              <div class="erp-item-meta">${esc(p.department)} · ${esc(p.role)}</div>
            </div>
          </div>
        `).join('') || `<div class="erp-card erp-empty">No matches.</div>`}
      </div>
      ${filtered.length > 60 ? `<p class="erp-subtitle" style="text-align:center;margin-top:8px;">Showing 60 of ${filtered.length}</p>` : ''}
    `;
  };

  Views.teacher = function (ctx, isStaff) {
    const dir = (isStaff ? ctx.data.staff : ctx.data.teacher) || { active: [], inactive: [] };
    const status = ctx.ui.dirStatus || 'active';
    const list = (status === 'inactive' ? dir.inactive : dir.active) || [];
    return `
      <div class="erp-sheet" style="border-radius:28px 28px 0 0;">
        <div class="erp-page-header">
          <div><h1 class="erp-h1">${isStaff ? 'Staff' : 'Teachers'}</h1><p class="erp-subtitle">${list.length} members</p></div>
          <button class="erp-btn erp-btn-sm" data-route="${isStaff ? 'teacher' : 'staff'}">${isStaff ? 'Teachers' : 'Staff'}</button>
        </div>
        <div class="erp-toolbar">
          <div class="erp-input-wrap erp-toolbar-grow">
            ${ERP.icon('search', 16)}
            <input class="erp-input" type="search" placeholder="Search name, dept..." value="${esc(ctx.ui.dirQ || '')}" data-bind-input="dirQ" data-zone-target="${isStaff ? 'staff-list' : 'teacher-list'}">
          </div>
          <div class="erp-tabs" style="margin:0;padding:0;">
            <button class="erp-tab ${status === 'active' ? 'active' : ''}" data-set-state="dirStatus:active">Active</button>
            <button class="erp-tab ${status === 'inactive' ? 'active' : ''}" data-set-state="dirStatus:inactive">Inactive</button>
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
      const saved = localStorage.getItem('skit_erp_anime_style') || 'swords';
      return ['swords', 'cars', 'mecha', 'ninja'].includes(saved) ? saved : 'swords';
    })(),
    wallpaperId: localStorage.getItem('skit_erp_wallpaper') || 'swords',
    customWallpaper: localStorage.getItem('skit_erp_custom_bg') || '',
    lighterMode: localStorage.getItem('skit_erp_lighter') === '1',
    minimalMode: localStorage.getItem('skit_erp_minimal') === '1',
    googleWorkspaceEnabled: localStorage.getItem('skit_erp_google_enabled') === '1',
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
      editTileSlot: 0
    }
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
    const wpId = State.wallpaperId || State.animeStyle || 'swords';
    if ((wpId === 'own' || wpId === 'custom') && State.customWallpaper) {
      return `url("${State.customWallpaper}")`;
    }
    const styles = ERP.ANIME_STYLES || ERP.WALLPAPERS || [];
    const found = styles.find((w) => w.id === State.animeStyle) || styles[0];
    return found ? found.css : '';
  }

  function applyTheme() {
    const resolved = getResolvedTheme();
    const palette = ['classic', 'apple', 'anime'].includes(State.themePalette) ? State.themePalette : 'classic';
    const animeStyle = ['swords', 'cars', 'mecha', 'ninja'].includes(State.animeStyle) ? State.animeStyle : 'swords';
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
      statusHex = resolved === 'dark' ? '#030712' : '#eef4ff';
      navHex = resolved === 'dark' ? '#070b18' : '#e0f2fe';
      lightStatus = resolved !== 'dark';
      lightNav = resolved !== 'dark';
    } else if (palette === 'anime') {
      const st = (ERP.ANIME_STYLES || []).find((s) => s.id === animeStyle);
      const navLight = { swords: '#eef4ff', cars: '#f1f3f7', mecha: '#edf3f8', ninja: '#f3f4f6' };
      const navDark = { swords: '#05060e', cars: '#07080d', mecha: '#040912', ninja: '#06080d' };
      statusHex = (st && st.statusBar) || '#07080d';
      navHex = resolved === 'dark' ? (navDark[animeStyle] || '#07080d') : (navLight[animeStyle] || '#f1f3f7');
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
    const animeAccents = { swords: '#e11d48', cars: '#ea580c', mecha: '#0284c7', ninja: '#7c3aed' };
    let bg = isDark ? '#000000' : '#f4f7fc';
    let cardBg = isDark ? '#0e1017' : '#ffffff';
    let border = isDark ? '#27272a' : '#e2e8f0';
    let accent = isDark ? '#3b82f6' : '#0066ff';

    if (pal === 'apple') {
      bg = isDark ? '#050a19' : '#eef4ff';
      cardBg = isDark ? 'rgba(17, 24, 42, 0.9)' : 'rgba(255, 255, 255, 0.92)';
      accent = isDark ? '#38bdf8' : '#007aff';
    } else if (pal === 'anime') {
      const sub = State.animeStyle || 'swords';
      const subCfg = {
        swords: { accent: '#0284c7', dAccent: '#38bdf8', lBg: '#eef4ff', dBg: '#05060e', dCard: '#0c1020', lBor: '#bfdbfe', dBor: 'rgba(56,189,248,0.36)' },
        cars: { accent: '#dc2626', dAccent: '#ef4444', lBg: '#f1f3f7', dBg: '#07080d', dCard: '#11121a', lBor: '#d1d5db', dBor: 'rgba(239,68,68,0.36)' },
        mecha: { accent: '#0369a1', dAccent: '#38bdf8', lBg: '#edf3f8', dBg: '#040912', dCard: '#0b1526', lBor: '#cbd5e1', dBor: 'rgba(56,189,248,0.34)' },
        ninja: { accent: '#059669', dAccent: '#34d399', lBg: '#f3f4f6', dBg: '#06080d', dCard: '#10121b', lBor: '#e2e8f0', dBor: 'rgba(52,211,153,0.32)' }
      }[sub] || { accent: '#be123c', dAccent: '#f43f5e', lBg: '#f8f5f0', dBg: '#090609', dCard: '#140c10', lBor: '#e7d5d8', dBor: 'rgba(244,63,94,0.28)' };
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

  async function loadRouteData(routeId, force = false) {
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

    if (!force && alreadyLoaded[routeId] && alreadyLoaded[routeId]()) return;

    const meta = routeMeta(routeId);
    if (!meta || !meta.erpPath || meta.erpPath.startsWith('#')) return;

    State.loading[routeId] = true;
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
        // Warm key routes silently in background for instant zero-delay tab switches
        if (State.isLive) {
          if (!State.data.routine) {
            ERP.Parser.fetchPage('/routine').then((r) => {
              State.data.routine = ERP.Parser.parseRoutine(r.doc);
              ERP.Schedule.syncAndroidNativeAlarms(State.data.routine, State.alertsEnabled, State.alertLeadMins);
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
              }).catch(() => {});
            }
          }, 160);
        }
        break;
      case 'routine':
        State.data.routine = ERP.Parser.parseRoutine(doc);
        ERP.Schedule.syncAndroidNativeAlarms(State.data.routine, State.alertsEnabled, State.alertLeadMins);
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
            render();
          }).catch(() => {});
        }
        if (State.ui.attCalcOpen) State.ui.attCalcResult = recomputeAttendanceCalc();
        break;
      case 'attendance-all':
        State.data.attendanceAll = ERP.Parser.parseAttendance(doc);
        if (State.ui.attCalcOpen) State.ui.attCalcResult = recomputeAttendanceCalc();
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
    const st = State.animeStyle || 'cars';
    const artUri = ((State.wallpaperId === 'own' || State.wallpaperId === 'custom') && State.customWallpaper)
      ? State.customWallpaper
      : (ERP.ANIME_ART && ERP.ANIME_ART[st]) || '';
    const menuTitles = {
      cars: ['GT-R LAUNCHER', `${hits.length} Cockpit Modules`],
      mecha: ['SYS // OPS CONSOLE', `${hits.length} Tactical Modules`],
      swords: ['[ SKILL INVENTORY ]', `${hits.length} Active Skills`],
      ninja: ['TOKYO NOIR RAIL', `${hits.length} Quick Routes`]
    };
    const [mTitle, mSub] = menuTitles[st] || ['All Apps', `${hits.length} modules`];

    const renderMenuTiles = () => {
      if (!isAnimeMenu || st === 'cars') {
        return `<div class="erp-app-grid">${hits.map((r) => `
          <button class="erp-app-tile" ${r.isActionModal ? `data-open-modal="${esc(r.isActionModal)}"` : `data-route="${esc(r.id)}"`}>
            ${ERP.icon(r.icon, 21)}
            <span>${esc(r.title)}</span>
          </button>`).join('')}</div>`;
      }
      if (st === 'mecha') {
        const cats = [...new Set(hits.map((r) => r.category))];
        return `<div class="erp-menu-ops-wrap">${cats.map((cat) => `
          <div class="erp-menu-ops-sec">
            <div class="erp-mecha-mono" style="margin-bottom:6px;">SEC // ${esc(cat.toUpperCase())}</div>
            <div class="erp-menu-ops-list">${hits.filter((r) => r.category === cat).map((r, i) => `
              <button class="erp-app-tile is-ops-row" ${r.isActionModal ? `data-open-modal="${esc(r.isActionModal)}"` : `data-route="${esc(r.id)}"`}>
                <span class="erp-ops-code">M${String(i + 1).padStart(2, '0')}</span>
                ${ERP.icon(r.icon, 18)}
                <span class="erp-ops-name">${esc(r.title)}</span>
                ${ERP.icon('chevronRight', 14)}
              </button>`).join('')}</div>
          </div>`).join('')}</div>`;
      }
      if (st === 'swords') {
        return `<div class="erp-menu-skill-grid">${hits.map((r) => `
          <button class="erp-app-tile is-skill-orb" ${r.isActionModal ? `data-open-modal="${esc(r.isActionModal)}"` : `data-route="${esc(r.id)}"`}>
            <span class="erp-skill-orb-ring">${ERP.icon(r.icon, 20)}</span>
            <span>${esc(r.title)}</span>
          </button>`).join('')}</div>`;
      }
      // ninja -> Right-edge sleek horizontal list rows
      const cats = [...new Set(hits.map((r) => r.category))];
      return `<div class="erp-menu-noir-list">${cats.map((cat) => `
        <div class="erp-menu-noir-sec">
          <div class="erp-noir-cat">${esc(cat)}</div>
          ${hits.filter((r) => r.category === cat).map((r) => `
            <button class="erp-app-tile is-noir-row" ${r.isActionModal ? `data-open-modal="${esc(r.isActionModal)}"` : `data-route="${esc(r.id)}"`}>
              <span class="erp-noir-row-ico">${ERP.icon(r.icon, 17)}</span>
              <span class="erp-noir-row-title">${esc(r.title)}</span>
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
        <span class="erp-nav-group-label" style="padding:0;">${isAnimeMenu ? esc(mTitle) : `All Apps (${hits.length})`}</span>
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
    return `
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
    return `
      <div class="erp-card" style="padding:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
          <div style="font-size:15px;font-weight:800;color:var(--text);">SKIT ERP++ Latest App</div>
          <span class="erp-pill primary">v${esc(info.latestVer)}</span>
        </div>
        <div style="font-size:12.5px;color:var(--text-muted);margin-bottom:10px;line-height:1.45;">
          ${esc(info.notes)}
        </div>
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
      const isSideRail = State.themePalette === 'anime' && State.animeStyle === 'ninja' && !State.minimalMode;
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
                ${(m.images || []).map((src) => `<img src="${esc(src)}" alt="Notice attachment" style="width:100%;height:auto;border-radius:12px;border:1px solid var(--border);margin-bottom:10px;">`).join('')}
                ${m.text ? `<p style="font-size:13.5px;color:var(--text-muted);">${esc(m.text)}</p>` : ''}
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
                  ${m.pdfUrl ? `<a class="erp-btn erp-btn-primary erp-btn-sm" href="${esc(m.pdfUrl)}" target="_blank" rel="noopener">PDF Preview</a>` : ''}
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
      const ready = !m.loading && !m.error && (m.kind === 'html' || m.kind === 'pdf');
      return `
        <div class="erp-modal-backdrop" data-close-backdrop>
          <div class="erp-modal">
            <div class="erp-modal-head">
              <div style="min-width:0;flex:1;">
                <h3 class="erp-card-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(m.receiptNo ? `Receipt ${m.receiptNo}` : 'Fee Receipt')}</h3>
                ${m.title || m.meta ? `<div style="font-size:11.5px;color:var(--text-subtle);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc([m.title, m.meta].filter(Boolean).join(' · '))}</div>` : ''}
              </div>
              <button class="erp-icon-btn erp-icon-btn-light" type="button" data-close-modal aria-label="Close">${ERP.icon('close', 18)}</button>
            </div>
            <div class="erp-modal-body" style="padding:12px;">
              ${m.loading ? `<div class="erp-empty">Loading receipt preview...</div>` : m.error ? `
                <div class="erp-card" style="text-align:center;">
                  <div style="color:var(--danger);font-weight:700;margin-bottom:8px;">Unable to load receipt preview</div>
                  <div style="font-size:12.5px;color:var(--text-subtle);margin-bottom:12px;">${esc(m.error)}</div>
                  <button class="erp-btn erp-btn-primary erp-btn-sm" type="button" data-open-receipt="${esc(m.url)}" data-receipt-no="${esc(m.receiptNo)}" data-receipt-title="${esc(m.title)}" data-receipt-meta="${esc(m.meta)}">Retry Preview</button>
                </div>
              ` : `
                <div class="erp-receipt-stage">
                  ${m.kind === 'pdf' && m.pageImages && m.pageImages.length ? `
                    <div class="erp-receipt-pages">
                      ${m.pageImages.map((src, i) => `<img class="erp-receipt-page-img" src="${esc(src)}" alt="Receipt page ${i + 1}">`).join('')}
                    </div>
                  ` : m.kind === 'pdf' && m.blobUrl ? `
                    <iframe class="erp-receipt-frame" title="Fee Receipt Preview" src="${esc(m.blobUrl)}"></iframe>
                  ` : `
                    <iframe class="erp-receipt-frame" title="Fee Receipt Preview" sandbox="allow-same-origin" srcdoc="${esc(m.htmlDoc || '')}"></iframe>
                  `}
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

  function buildPrintableReceiptHtml(rawHtml) {
    const cleaned = String(rawHtml || '')
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/\son(load|click|error)\s*=\s*(['"]).*?\2/gi, '');
    const injectHead = `<base href="https://erp.skit.ac.in/"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{background:#fff!important;color:#111!important;margin:0;padding:10px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;}img{max-width:100%;height:auto;}table{max-width:100%!important;width:100%!important;border-collapse:collapse;font-size:12px;}@media print{body{padding:0;}}</style>`;
    if (/<head[^>]*>/i.test(cleaned)) {
      return cleaned.replace(/<head[^>]*>/i, (m) => `${m}${injectHead}`);
    }
    return `<!DOCTYPE html><html><head>${injectHead}</head><body>${cleaned}</body></html>`;
  }

  async function openReceiptPreview({ url, receiptNo = '', title = '', meta = '' }) {
    if (!url) return toast('Receipt link not available for this entry.');
    closeModal();
    State.modal = {
      type: 'receipt',
      url,
      receiptNo,
      title,
      meta,
      loading: true,
      kind: '',
      htmlDoc: '',
      pdfBase64: '',
      pageImages: [],
      blobUrl: '',
      error: ''
    };
    render();

    try {
      const { contentType: ct, buffer: buf } = await ERP.Parser.fetchRaw(url);
      const head = new Uint8Array(buf.slice(0, 5));
      const isPdfMagic = head.length >= 4 && head[0] === 0x25 && head[1] === 0x50 && head[2] === 0x44 && head[3] === 0x46;
      const isPdf = ct.includes('application/pdf') || isPdfMagic;

      if (!State.modal || State.modal.type !== 'receipt' || State.modal.url !== url) return;

      if (isPdf) {
        const b64 = arrayBufferToBase64(buf);
        let pageImages = [];
        if (root.SKITAndroid && typeof root.SKITAndroid.renderPdfPagesJson === 'function') {
          try {
            pageImages = JSON.parse(root.SKITAndroid.renderPdfPagesJson(b64) || '[]');
          } catch (_) {
            pageImages = [];
          }
        }
        const blobUrl = !pageImages.length ? URL.createObjectURL(new Blob([buf], { type: 'application/pdf' })) : '';
        State.modal = { ...State.modal, loading: false, kind: 'pdf', pdfBase64: b64, pageImages, blobUrl };
      } else {
        const text = new TextDecoder('utf-8').decode(buf);
        State.modal = { ...State.modal, loading: false, kind: 'html', htmlDoc: buildPrintableReceiptHtml(text) };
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
    if (m.kind === 'html' && m.htmlDoc) {
      if (root.SKITAndroid && typeof root.SKITAndroid.saveHtmlAsPdfToDownloads === 'function') {
        root.SKITAndroid.saveHtmlAsPdfToDownloads(m.htmlDoc, `${base}.pdf`);
        return;
      }
      const url = URL.createObjectURL(new Blob([m.htmlDoc], { type: 'text/html' }));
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
    } else if (m.kind === 'html' && m.htmlDoc) {
      if (root.SKITAndroid && typeof root.SKITAndroid.shareHtmlAsPdf === 'function') {
        root.SKITAndroid.shareHtmlAsPdf(m.htmlDoc, `${base}.pdf`, shareTitle);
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
    const sub = pal === 'anime' ? (State.animeStyle || 'swords') : pal;
    if (State.minimalMode) {
      return `<span class="erp-av-label">${labelHtml}</span>`;
    }
    let stageSvg = '';
    if (sub === 'swords') {
      stageSvg = `
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle class="erp-av-sys-ring" cx="18" cy="18" r="15" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="10 4 3 4" opacity="0.88"/>
          <polygon class="erp-av-sys-core" points="18,4 29,18 18,32 7,18" stroke="#a78bfa" stroke-width="1.2" fill="rgba(56,189,248,0.16)" opacity="0.9"/>
        </svg>`;
    } else if (sub === 'cars') {
      stageSvg = `
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="14.5" stroke="rgba(239,68,68,0.38)" stroke-width="1.2"/>
          <circle cx="13" cy="22" r="3" stroke="#ef4444" stroke-width="1.2" opacity="0.85"/>
          <circle cx="23" cy="22" r="3" stroke="#ef4444" stroke-width="1.2" opacity="0.85"/>
          <g class="erp-av-needle">
            <line x1="18" y1="18" x2="26.5" y2="10.5" stroke="#ef4444" stroke-width="1.7" stroke-linecap="round"/>
            <circle cx="18" cy="18" r="2" fill="#f8fafc"/>
          </g>
        </svg>`;
    } else if (sub === 'mecha') {
      stageSvg = `
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle class="erp-av-radar" cx="18" cy="18" r="14.5" stroke="#38bdf8" stroke-width="1" stroke-dasharray="5 3 1.5 3" opacity="0.78"/>
          <path d="M7 11V7h4M25 7h4v4M7 25v4h4M25 29h4v-4" stroke="#eab308" stroke-width="1.1" stroke-linecap="square" opacity="0.7"/>
          <line class="erp-av-visor" x1="8" y1="18" x2="28" y2="18" stroke="#38bdf8" stroke-width="1.3" opacity="0.9"/>
        </svg>`;
    } else if (sub === 'ninja') {
      stageSvg = `
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle class="erp-av-chakra" cx="18" cy="18" r="14" stroke="#34d399" stroke-width="1" stroke-dasharray="2 4" opacity="0.72"/>
          <g class="erp-av-shuriken">
            <path d="M18 4.5 20 15.5 31.5 18 20 20.5 18 31.5 16 20.5 4.5 18 16 15.5Z" fill="rgba(226,232,240,0.22)" stroke="#34d399" stroke-width="1.1" stroke-linejoin="round"/>
            <circle cx="18" cy="18" r="2.5" fill="#06070b" stroke="#818cf8" stroke-width="1.1"/>
          </g>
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
    const updateBadge = (State.updateState && State.updateState.available) ? 1 : 0;
    const notifBadgeCount = (activeNotifList.length > 0 ? (activeNotifList.length + calloutsLen) : (State.shell.notifCount || 0)) + updateBadge;
    const isGoogleRoute = State.route === 'gmail' || State.route === 'classroom';
    mount.classList.toggle('is-workspace', isGoogleRoute);

    mount.innerHTML = `
      <header class="erp-topbar">
        <div class="erp-topbar-left">
          <button class="erp-top-avatar" data-av-theme="${esc((State.themePalette === 'anime') ? (State.animeStyle || 'swords') : (State.themePalette || 'classic'))}" data-route="profile" aria-label="Profile" title="Profile">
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
          updateRepo: State.updateRepo,
          updateState: State.updateState
        })}
      </main>

      <nav class="erp-bottomnav ${State.themePalette === 'anime' && !State.minimalMode ? `is-dock-${esc(State.animeStyle)}` : ''}" aria-label="Primary Mobile Navigation">
        ${(() => {
          const appsBtn = `
            <button class="erp-bottom-btn erp-dock-apps ${State.modal && State.modal.type === 'search' ? 'active' : ''}" data-open-modal="search">
              <span class="erp-bottom-icon">${ERP.icon(State.themePalette === 'anime' && State.animeStyle === 'swords' && !State.minimalMode ? 'sparkles' : (State.themePalette === 'anime' && State.animeStyle === 'ninja' && !State.minimalMode ? 'menu' : 'grid'), 20)}</span>
              <span>${State.themePalette === 'anime' && State.animeStyle === 'swords' && !State.minimalMode ? 'Skills' : (State.themePalette === 'anime' && State.animeStyle === 'ninja' && !State.minimalMode ? 'Menu' : (State.themePalette === 'anime' && State.animeStyle === 'mecha' && !State.minimalMode ? 'OPS' : 'Apps'))}</span>
            </button>
          `;
          const routeBtns = bottomRoutes.map((r) => {
            const lbl = r.title === 'Fee Statement' ? 'Fees' : (State.themePalette === 'anime' && State.animeStyle === 'mecha' && !State.minimalMode ? r.id.slice(0, 5).toUpperCase() : r.title);
            return `
              <button class="erp-bottom-btn ${State.route === r.id ? 'active' : ''}" data-route="${esc(r.id)}">
                <span class="erp-bottom-icon">${ERP.icon(r.icon, 20)}</span>
                <span>${esc(lbl)}</span>
              </button>
            `;
          });
          if (State.themePalette === 'anime' && State.animeStyle === 'swords' && !State.minimalMode && routeBtns.length >= 2) {
            const mid = Math.floor(routeBtns.length / 2);
            return [...routeBtns.slice(0, mid), appsBtn, ...routeBtns.slice(mid)].join('');
          }
          return [...routeBtns, appsBtn].join('');
        })()}
      </nav>

      ${renderModal()}
    `;

    if (showKatanaSlash && document.body) {
      spawnAnimeTransitionFx(State.animeStyle || 'swords');
    }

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
        const div = document.createElement('div');
        div.className = `erp-avatar ${img.getAttribute('data-fallback-cls') || ''}`;
        div.textContent = img.getAttribute('data-fallback-init') || 'S';
        img.replaceWith(div);
      }
    }, true);

    mount.addEventListener('click', async (e) => {
      if (e.target && e.target.hasAttribute && e.target.hasAttribute('data-close-backdrop')) {
        closeModal();
        return render();
      }
      const t = e.target.closest('[data-route],[data-google-nav],[data-check-update],[data-install-update],[data-download-latest],[data-share-app],[data-toggle-theme],[data-set-theme-mode],[data-set-palette],[data-set-anime-style],[data-set-wallpaper],[data-toggle-lighter],[data-toggle-minimal],[data-toggle-google-workspace],[data-delete-notice],[data-restore-notices],[data-open-modal],[data-close-modal],[data-set-state],[data-toggle-state],[data-copy],[data-open-notice],[data-open-msg],[data-open-receipt],[data-receipt-download],[data-receipt-share],[data-load-folder],[data-classic-toggle],[data-toggle-alerts],[data-toggle-alert-min],[data-select-tile-slot],[data-assign-tile],[data-reset-tiles],[data-refresh-route],[data-calc-attendance],[data-clear-att-calc],[data-clear-att-sub],[data-toggle-calc],[data-check-network]');
      if (!t) return;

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
      if (t.hasAttribute('data-set-anime-style')) {
        const styleId = t.getAttribute('data-set-anime-style') || 'swords';
        State.animeStyle = styleId;
        State.wallpaperId = styleId;
        const st = (ERP.ANIME_STYLES || []).find((s) => s.id === styleId);
        toast(st ? `Anime: ${st.name} · ${st.fxName}` : 'Anime style updated');
        render();
        if (!State.minimalMode && !State.lighterMode && State.themePalette === 'anime') spawnAnimeTransitionFx(styleId);
        return;
      }
      if (t.hasAttribute('data-set-wallpaper')) {
        State.wallpaperId = t.getAttribute('data-set-wallpaper') || State.animeStyle || 'swords';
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

      if (!State.isLive) {
        toast('Preview Mode: Form validated! Enable Live Mode on erp.skit.ac.in to submit.');
        return;
      }

      const action = form.getAttribute('data-erp-form');
      const url = new URL(action, 'https://erp.skit.ac.in').href;
      try {
        const res = await fetch(url, {
          method: 'POST',
          credentials: 'include',
          body: new FormData(form)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        toast('Submitted successfully!');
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

  function spawnAnimeTransitionFx(styleId) {
    if (typeof document === 'undefined' || !document.body) return;
    document.querySelectorAll('.erp-anime-fx').forEach((n) => { try { n.remove(); } catch (_) {} });
    const variant = Math.floor(Math.random() * 4);
    const el = document.createElement('div');
    el.className = 'erp-anime-fx';
    el.setAttribute('data-fx', styleId || 'swords');
    el.setAttribute('data-variant', String(variant));
    el.setAttribute('aria-hidden', 'true');

    if (styleId === 'swords') {
      el.innerHTML = `
        <div class="fx-sw-slash s1"></div>
        <div class="fx-sw-slash s2"></div>
        <div class="fx-sw-spark p1"></div>
        <div class="fx-sw-spark p2"></div>
        <div class="fx-sw-ring"></div>
      `;
    } else if (styleId === 'cars') {
      el.innerHTML = `
        <div class="fx-car-streak k1"></div>
        <div class="fx-car-streak k2"></div>
        <div class="fx-car-streak k3"></div>
        <div class="fx-car-sweep"></div>
      `;
    } else if (styleId === 'mecha') {
      el.innerHTML = `
        <div class="fx-mecha-scan"></div>
        <div class="fx-mecha-reticle"></div>
        <div class="fx-mecha-hex h1"></div>
        <div class="fx-mecha-hex h2"></div>
      `;
    } else {
      el.innerHTML = `
        <div class="fx-nin-veil"></div>
        <div class="fx-nin-streak t1"></div>
        <div class="fx-nin-streak t2"></div>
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
