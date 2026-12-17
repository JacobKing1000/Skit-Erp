(function () {
  var INLINE_CSS = ":root {\n  --studio-bg: #e2e8f0;\n  --navy: #040d2e;\n  --navy-2: #091747;\n  --navy-tile: rgba(255, 255, 255, 0.11);\n  --navy-border: rgba(255, 255, 255, 0.14);\n  --electric: #0066ff;\n  --electric-hover: #0052cc;\n  --electric-soft: #eaf2ff;\n  --bar-muted: #cbd5e1;\n\n  --bg: #f4f7fc;\n  --bg-elev: #ffffff;\n  --bg-soft: #f8fafd;\n  --bg-muted: #e6ecf5;\n  --text: #0b132b;\n  --text-muted: #475569;\n  --text-subtle: #64748b;\n  --border: #e5eaf3;\n\n  --primary: #0066ff;\n  --primary-hover: #0052cc;\n  --primary-soft: rgba(0, 102, 255, 0.1);\n  --accent: #0ea5e9;\n  --accent-soft: rgba(14, 165, 233, 0.12);\n  --danger: #ef4444;\n  --danger-soft: rgba(239, 68, 68, 0.12);\n  --warn: #f59e0b;\n  --warn-soft: rgba(245, 158, 11, 0.13);\n  --success: #10b981;\n  --success-soft: rgba(16, 185, 129, 0.13);\n\n  --shadow-phone: 0 24px 64px rgba(4, 13, 46, 0.22);\n  --shadow-sm: 0 2px 8px rgba(11, 19, 43, 0.05);\n  --shadow-md: 0 12px 28px rgba(11, 19, 43, 0.12);\n  --radius: 20px;\n  --radius-sm: 12px;\n  --bottombar-h: 72px;\n}\n\n[data-theme=\"dark\"] {\n  --studio-bg: #000000;\n  --navy: #000000;\n  --navy-2: #09090b;\n  --navy-tile: rgba(255, 255, 255, 0.08);\n  --navy-border: rgba(255, 255, 255, 0.13);\n  --bg: #000000;\n  --bg-elev: #0b0b0e;\n  --bg-soft: #141418;\n  --bg-muted: #1e1e24;\n  --text: #ffffff;\n  --text-muted: #d4d4d8;\n  --text-subtle: #a1a1aa;\n  --border: rgba(255, 255, 255, 0.11);\n  --electric-soft: rgba(0, 102, 255, 0.2);\n  --bar-muted: #27272a;\n  --shadow-phone: 0 24px 64px rgba(0, 0, 0, 0.85);\n  --shadow-sm: 0 2px 10px rgba(0, 0, 0, 0.45);\n  --shadow-md: 0 14px 32px rgba(0, 0, 0, 0.7);\n}\n\n[data-theme=\"dark\"] #skit-erp-plus-root {\n  border-color: #1c1c21;\n}\n\n[data-theme=\"dark\"] .erp-sheet {\n  border-top: 1px solid rgba(255, 255, 255, 0.11);\n}\n\n[data-theme=\"dark\"] .erp-card-dark {\n  background: linear-gradient(155deg, #0b0b0e, #000000);\n}\n\n[data-theme=\"dark\"] .erp-toast {\n  background: #141418;\n  border: 1px solid rgba(255, 255, 255, 0.14);\n}\n\nbody.skit-erp-plus-active > :not(#skit-erp-plus-root):not(.erp-toast-wrap):not(.erp-anime-slash):not(.erp-nyan-overlay) {\n  display: none !important;\n}\n\n.erp-sync-bar {\n  height: 2.5px;\n  width: 100%;\n  background: linear-gradient(90deg, transparent, var(--electric), #38bdf8, transparent);\n  background-size: 200% 100%;\n  animation: erpSyncSlide 1.1s linear infinite;\n}\n\n@keyframes erpSyncSlide {\n  0% { background-position: 200% 0; }\n  100% { background-position: -200% 0; }\n}\n\n#skit-erp-plus-root,\n#skit-erp-plus-root * {\n  box-sizing: border-box;\n  -webkit-tap-highlight-color: transparent;\n  scrollbar-width: none;\n  -ms-overflow-style: none;\n}\n\n#skit-erp-plus-root::-webkit-scrollbar,\n#skit-erp-plus-root *::-webkit-scrollbar,\nhtml::-webkit-scrollbar,\nbody::-webkit-scrollbar {\n  display: none;\n  width: 0;\n  height: 0;\n}\n\nhtml, body {\n  margin: 0;\n  padding: 0;\n  background: var(--studio-bg);\n  color: var(--text);\n  font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Display\", \"Segoe UI\", Roboto, \"Inter\", sans-serif;\n  line-height: 1.4;\n  overflow-x: hidden;\n}\n\n/* Phone-sized mobile app shell centered on larger viewports */\n#skit-erp-plus-root {\n  height: 100dvh;\n  width: 100%;\n  max-width: 440px;\n  margin: 0 auto;\n  background: var(--bg);\n  color: var(--text);\n  display: flex;\n  flex-direction: column;\n  position: relative;\n  overflow: hidden;\n  box-shadow: var(--shadow-phone);\n}\n\n#skit-erp-plus-root.is-wide {\n  max-width: 1020px;\n}\n\n@media (min-width: 520px) and (pointer: fine) and (min-height: 580px) {\n  body {\n    padding: 14px 0;\n  }\n  #skit-erp-plus-root {\n    height: calc(100dvh - 28px);\n    border-radius: 34px;\n    overflow: hidden;\n    border: 6px solid #0f172a;\n  }\n}\n\n/* Full-bleed responsive layout on touch devices & phone landscape */\n@media (pointer: coarse), (max-height: 580px) {\n  body {\n    padding: 0;\n  }\n  #skit-erp-plus-root {\n    max-width: 100%;\n    height: 100dvh;\n    border: none;\n    border-radius: 0;\n    box-shadow: none;\n  }\n}\n\n.erp-ico {\n  flex-shrink: 0;\n  display: inline-block;\n  vertical-align: middle;\n}\n\n/* Midnight Navy Top App Header (inspired by reference screenshot) */\n.erp-topbar {\n  background: var(--navy);\n  color: #ffffff;\n  padding: 14px 16px 10px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  flex-shrink: 0;\n}\n\n.erp-topbar-left {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n  flex: 1;\n}\n\n.erp-top-avatar {\n  position: relative;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  background: linear-gradient(135deg, #1d72ff, #0ea5e9);\n  color: #fff;\n  font-weight: 800;\n  font-size: 13px;\n  display: grid;\n  place-items: center;\n  border: 2px solid rgba(255, 255, 255, 0.25);\n  cursor: pointer;\n  flex-shrink: 0;\n  overflow: hidden;\n  padding: 0;\n}\n\n.erp-av-stage {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  z-index: 1;\n}\n\n.erp-av-stage svg {\n  width: 100%;\n  height: 100%;\n  display: block;\n}\n\n.erp-av-label {\n  position: relative;\n  z-index: 2;\n  font-size: 11px;\n  font-weight: 900;\n  letter-spacing: 0.02em;\n  line-height: 1;\n  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.92), 0 0 8px rgba(0, 0, 0, 0.78);\n  padding: 2px 4px;\n  border-radius: 6px;\n  background: rgba(8, 10, 18, 0.34);\n}\n\n.erp-top-avatar img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n\n.erp-top-title {\n  font-size: 16px;\n  font-weight: 700;\n  color: #ffffff;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.erp-topbar-actions {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-shrink: 0;\n}\n\n.erp-icon-btn {\n  position: relative;\n  width: 36px;\n  height: 36px;\n  border-radius: 12px;\n  border: 1px solid var(--navy-border);\n  background: var(--navy-tile);\n  color: #ffffff;\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n\n.erp-icon-btn:hover {\n  background: rgba(255, 255, 255, 0.2);\n}\n\n.erp-icon-btn-light {\n  border: 1px solid var(--border);\n  background: var(--bg-soft);\n  color: var(--text);\n}\n\n.erp-badge-count {\n  position: absolute;\n  top: -4px;\n  right: -4px;\n  min-width: 17px;\n  height: 17px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background: #ef4444;\n  color: #fff;\n  font-size: 10px;\n  font-weight: 800;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border: 2px solid var(--navy);\n}\n.erp-notif-btn.active {\n  background: var(--electric);\n  border-color: transparent;\n  color: #ffffff;\n}\n.erp-notif-badge {\n  position: absolute;\n  top: -4px;\n  right: -4px;\n  min-width: 16px;\n  height: 16px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background: #ef4444;\n  color: #ffffff;\n  font-size: 9.5px;\n  font-weight: 800;\n  line-height: 16px;\n  text-align: center;\n  border: 1.5px solid var(--navy);\n  pointer-events: none;\n}\n\n#skit-erp-plus-root.is-workspace .erp-main {\n  padding: 0 !important;\n  overflow: hidden !important;\n  display: flex;\n  flex-direction: column;\n}\n.erp-gwrap-shell {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  background: var(--bg);\n}\n.erp-gwrap-bar {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  padding: 5px 10px;\n  background: var(--bg-elev);\n  border-bottom: 1px solid var(--border);\n}\n.erp-gwrap-left {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  flex: 1;\n  overflow: hidden;\n}\n.erp-gwrap-title {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.erp-gwrap-zoom {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n}\n.erp-gwrap-zoom .erp-btn-sm {\n  padding: 4px 7px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.erp-gwrap-actions {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  flex-shrink: 0;\n}\n.erp-gwrap-bar .is-dim {\n  opacity: 0.45;\n  pointer-events: none;\n}\n.erp-gwrap-stage {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--bg);\n}\n[data-palette=\"apple\"] .erp-gwrap-bar {\n  background: rgba(255, 255, 255, 0.72);\n  backdrop-filter: blur(20px) saturate(180%);\n  -webkit-backdrop-filter: blur(20px) saturate(180%);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-gwrap-bar {\n  background: rgba(15, 23, 42, 0.76);\n}\n[data-palette=\"anime\"] .erp-gwrap-bar {\n  border-bottom: 1px solid var(--border);\n}\n@media (max-width: 480px) {\n  .erp-gwrap-actions .erp-pill {\n    display: none;\n  }\n}\n\n.erp-mode-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 9px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 700;\n  background: var(--navy-tile);\n  color: #dbeafe;\n  border: 1px solid var(--navy-border);\n  cursor: pointer;\n  white-space: nowrap;\n}\n\n.erp-mode-pill.is-live {\n  background: rgba(16, 185, 129, 0.22);\n  color: #6ee7b7;\n  border-color: rgba(16, 185, 129, 0.4);\n}\n\n.erp-mode-pill.is-offline {\n  background: rgba(239, 68, 68, 0.2);\n  color: #fca5a5;\n  border-color: rgba(239, 68, 68, 0.4);\n}\n\n.erp-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n}\n\n/* Main Scrollable Phone Stage */\n.erp-main {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  overflow-y: auto;\n  overflow-x: hidden;\n  -webkit-overflow-scrolling: touch;\n  background: var(--bg);\n  scrollbar-width: none;\n}\n\n/* Midnight Navy Hero Section above the curved sheet */\n.erp-navy-hero {\n  background: var(--navy);\n  color: #ffffff;\n  padding: 8px 18px 42px;\n  margin-bottom: -24px;\n  text-align: center;\n  flex-shrink: 0;\n}\n\n.erp-navy-eyebrow {\n  font-size: 12px;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.65);\n  margin-bottom: 4px;\n}\n\n.erp-navy-metric {\n  font-size: 30px;\n  font-weight: 800;\n  letter-spacing: -0.03em;\n  color: #ffffff;\n  margin: 0 0 4px;\n  font-variant-numeric: tabular-nums;\n}\n\n.erp-navy-sub {\n  font-size: 12.5px;\n  color: rgba(255, 255, 255, 0.72);\n  margin-bottom: 18px;\n}\n\n/* Reference-style 3-4 Square Translucent Quick Action Tiles */\n.erp-action-tiles {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 10px;\n  max-width: 360px;\n  margin: 0 auto;\n}\n\n.erp-action-tile {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  background: transparent;\n  border: none;\n  color: #ffffff;\n  font-size: 11.5px;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 0;\n}\n\n.erp-action-tile > span:last-child {\n  color: rgba(255, 255, 255, 0.92);\n}\n\n.erp-action-box {\n  width: 54px;\n  height: 54px;\n  border-radius: 16px;\n  background: var(--navy-tile);\n  border: 1px solid var(--navy-border);\n  display: grid;\n  place-items: center;\n  color: #ffffff;\n  transition: transform 0.12s ease, background 0.15s ease;\n}\n\n.erp-action-tile:hover .erp-action-box {\n  background: rgba(255, 255, 255, 0.2);\n  transform: translateY(-1px);\n}\n\n/* Curved Elevated White/Dark Sheet */\n.erp-sheet {\n  flex: 1;\n  position: relative;\n  z-index: 2;\n  background: var(--bg);\n  color: var(--text);\n  border-radius: 28px 28px 0 0;\n  padding: 18px 16px 24px;\n  min-width: 0;\n  box-shadow: 0 -28px 0 0 var(--navy);\n}\n\n.erp-navy-hero + .erp-sheet {\n  box-shadow: none;\n}\n\n/* Inner Page Header (for subpages inside sheet) */\n.erp-page-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-bottom: 14px;\n}\n\n.erp-h1 {\n  margin: 0;\n  font-size: 20px;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n}\n\n.erp-subtitle {\n  margin: 2px 0 0;\n  font-size: 12.5px;\n  color: var(--text-subtle);\n}\n\n/* Cards & Lists */\n.erp-card {\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  padding: 15px;\n  box-shadow: var(--shadow-sm);\n  margin-bottom: 12px;\n  min-width: 0;\n}\n\n.erp-card-dark {\n  background: linear-gradient(155deg, #091747, #040d2e);\n  color: #ffffff;\n  border: 1px solid var(--navy-border);\n  border-radius: var(--radius);\n  padding: 16px;\n  margin-bottom: 12px;\n}\n\n.erp-card-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 12px;\n}\n\n.erp-card-title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  gap: 7px;\n}\n\n.erp-list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.erp-list-item {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 11px;\n  padding: 12px 13px;\n  border-radius: 15px;\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n  min-width: 0;\n  font-family: inherit;\n  text-align: left;\n  color: var(--text);\n}\n\n.erp-list-item.is-featured {\n  background: var(--electric-soft);\n  border-color: rgba(0, 102, 255, 0.25);\n}\n\n/* Live Timetable Status Colors (Green = 10m before, Yellow = 2m before, Red = Started) */\n.erp-list-item.is-class-green {\n  background: rgba(16, 185, 129, 0.12);\n  border-color: rgba(16, 185, 129, 0.45);\n  box-shadow: inset 4px 0 0 #10b981;\n}\n.erp-list-item.is-class-yellow {\n  background: rgba(245, 158, 11, 0.14);\n  border-color: rgba(245, 158, 11, 0.5);\n  box-shadow: inset 4px 0 0 #f59e0b;\n}\n.erp-list-item.is-class-red {\n  background: rgba(239, 68, 68, 0.13);\n  border-color: rgba(239, 68, 68, 0.5);\n  box-shadow: inset 4px 0 0 #ef4444;\n}\n.erp-list-item.is-class-ended {\n  opacity: 0.62;\n}\n\n.erp-legend-pills {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-bottom: 10px;\n}\n\n.erp-legend-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 9px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 700;\n  background: var(--bg-soft);\n  border: 1px solid var(--border);\n  color: var(--text-muted);\n}\n\n.erp-dot-color {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  display: inline-block;\n}\n\n.erp-list-item.clickable {\n  cursor: pointer;\n}\n\n.erp-list-icon {\n  width: 38px;\n  height: 38px;\n  border-radius: 12px;\n  background: var(--bg-soft);\n  color: var(--electric);\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n  border: 1px solid var(--border);\n}\n\n.erp-item-main {\n  min-width: 0;\n  flex: 1;\n}\n\n.erp-item-title {\n  font-size: 13.5px;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0 0 2px;\n  word-break: break-word;\n}\n\n.erp-item-meta {\n  font-size: 12px;\n  color: var(--text-subtle);\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  align-items: center;\n  word-break: break-word;\n}\n\n/* Grids (phone-friendly 1-col or 2-col compact) */\n.erp-grid {\n  display: grid;\n  gap: 10px;\n}\n.erp-grid-2 {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.erp-grid-3 {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n@media (max-width: 400px) {\n  .erp-grid-3 {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n\n/* Signature Bottom Navigation Bar (like reference screenshot!) */\n.erp-bottomnav {\n  flex-shrink: 0;\n  z-index: 42;\n  height: calc(var(--bottombar-h) + env(safe-area-inset-bottom, 0px));\n  padding-bottom: env(safe-area-inset-bottom, 0px);\n  background: var(--bg-elev);\n  border-top: 1px solid var(--border);\n  display: grid;\n  grid-template-columns: repeat(5, 1fr);\n  align-items: center;\n  padding-inline: 8px;\n}\n\n.erp-bottom-btn {\n  border: none;\n  background: transparent;\n  color: var(--text-subtle);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 3px;\n  font-size: 10.5px;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 4px 0;\n}\n\n.erp-bottom-icon {\n  width: 40px;\n  height: 40px;\n  border-radius: 13px;\n  display: grid;\n  place-items: center;\n  transition: background 0.15s ease, color 0.15s ease, transform 0.12s ease;\n}\n\n.erp-bottom-btn.active .erp-bottom-icon {\n  background: var(--electric);\n  color: #ffffff;\n  box-shadow: 0 6px 16px rgba(0, 102, 255, 0.35);\n}\n\n.erp-bottom-btn.active {\n  color: var(--electric);\n}\n\n/* Overlay Slide-Over App Drawer */\n.erp-sidebar-backdrop {\n  display: none;\n}\n.erp-sidebar-backdrop.open {\n  display: block;\n  position: fixed;\n  inset: 0;\n  background: rgba(4, 10, 32, 0.72);\n  z-index: 80;\n}\n\n.erp-sidebar {\n  position: fixed;\n  top: 0;\n  left: 0;\n  bottom: 0;\n  width: min(86vw, 315px);\n  background: var(--bg-elev);\n  border-right: 1px solid var(--border);\n  z-index: 85;\n  display: flex;\n  flex-direction: column;\n  transform: translateX(-105%);\n  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);\n  box-shadow: var(--shadow-md);\n}\n\n.erp-sidebar.open {\n  transform: translateX(0);\n}\n\n.erp-sidebar-header {\n  padding: 14px;\n  background: var(--navy);\n  color: #fff;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.erp-sidebar-top-mobile {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n\n.erp-sidebar-nav {\n  flex: 1;\n  overflow-y: auto;\n  padding: 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n\n.erp-nav-group-label {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  color: var(--text-subtle);\n  padding: 0 8px 4px;\n}\n\n.erp-nav-item {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 9px 11px;\n  border-radius: 11px;\n  border: none;\n  background: transparent;\n  color: var(--text-muted);\n  font-size: 13.5px;\n  font-weight: 600;\n  text-align: left;\n  cursor: pointer;\n}\n\n.erp-nav-item:hover {\n  background: var(--bg-soft);\n  color: var(--text);\n}\n\n.erp-nav-item.active {\n  background: var(--electric-soft);\n  color: var(--electric);\n}\n\n.erp-sidebar-footer {\n  padding: 12px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n/* Charts & Graphic Components */\n.erp-chart-donut-wrap {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  flex-wrap: wrap;\n}\n\n.erp-donut-svg {\n  flex-shrink: 0;\n}\n\n.erp-donut-val {\n  font-size: 17px;\n  font-weight: 800;\n  fill: var(--text);\n}\n\n.erp-donut-lbl {\n  font-size: 10px;\n  font-weight: 600;\n  fill: var(--text-subtle);\n}\n\n.erp-chart-legend {\n  flex: 1;\n  min-width: 140px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.erp-legend-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12.5px;\n}\n\n.erp-legend-dot {\n  width: 10px;\n  height: 10px;\n  border-radius: 4px;\n  flex-shrink: 0;\n}\n\n.erp-legend-name {\n  color: var(--text-muted);\n  flex: 1;\n}\n\n.erp-legend-val {\n  font-weight: 700;\n  color: var(--text);\n}\n\n/* Vertical Column Chart */\n.erp-vbar-chart {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 8px;\n  padding-top: 16px;\n}\n\n.erp-vbar-col {\n  flex: 1;\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 5px;\n  min-width: 0;\n}\n\n.erp-vbar-num {\n  font-size: 10.5px;\n  font-weight: 700;\n  color: var(--text-subtle);\n}\n\n.erp-vbar-col.is-active .erp-vbar-num {\n  color: var(--electric);\n}\n\n.erp-vbar-track {\n  flex: 1;\n  width: 100%;\n  max-width: 26px;\n  border-radius: 8px;\n  background: var(--bg-soft);\n  display: flex;\n  align-items: flex-end;\n  overflow: hidden;\n}\n\n.erp-vbar-fill {\n  width: 100%;\n  border-radius: 8px;\n  transition: height 0.3s ease;\n}\n\n.erp-vbar-lbl {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-subtle);\n}\n\n.erp-vbar-col.is-active .erp-vbar-lbl {\n  color: var(--electric);\n}\n\n/* Horizontal Comparison Bars */\n.erp-hbar-list {\n  display: flex;\n  flex-direction: column;\n  gap: 11px;\n}\n\n.erp-hbar-top {\n  display: flex;\n  justify-content: space-between;\n  gap: 8px;\n  font-size: 12.5px;\n  margin-bottom: 5px;\n}\n\n.erp-hbar-name {\n  font-weight: 600;\n  color: var(--text);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.erp-hbar-val {\n  font-weight: 800;\n  color: var(--text);\n  flex-shrink: 0;\n}\n\n.erp-hbar-track {\n  position: relative;\n  width: 100%;\n  height: 9px;\n  border-radius: 999px;\n  background: var(--bg-muted);\n  overflow: visible;\n}\n\n.erp-hbar-fill {\n  height: 100%;\n  border-radius: 999px;\n}\n\n.erp-hbar-thresh {\n  position: absolute;\n  top: -3px;\n  bottom: -3px;\n  width: 2px;\n  background: var(--danger);\n  border-radius: 2px;\n}\n\n/* Day Timeline Strip */\n.erp-day-strip-wrap {\n  margin-bottom: 12px;\n}\n.erp-day-strip {\n  display: flex;\n  gap: 3px;\n  height: 10px;\n  border-radius: 999px;\n  overflow: hidden;\n  background: var(--bg-muted);\n}\n.erp-day-seg {\n  height: 100%;\n  border-radius: 4px;\n}\n.erp-day-strip-meta {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-top: 6px;\n  font-size: 11.5px;\n  color: var(--text-subtle);\n}\n.erp-dot-sm {\n  display: inline-block;\n  width: 8px;\n  height: 8px;\n  border-radius: 3px;\n  margin-right: 4px;\n}\n\n/* Buttons, Pills, Inputs, Tabs */\n.erp-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 10px 15px;\n  border-radius: 13px;\n  border: 1px solid var(--border);\n  background: var(--bg-elev);\n  color: var(--text);\n  font-size: 13px;\n  font-weight: 700;\n  font-family: inherit;\n  cursor: pointer;\n  text-decoration: none;\n  white-space: nowrap;\n}\n\n.erp-btn-primary {\n  background: var(--electric);\n  border-color: var(--electric);\n  color: #ffffff;\n  box-shadow: 0 6px 16px rgba(0, 102, 255, 0.25);\n}\n\n.erp-btn-danger {\n  background: var(--danger-soft);\n  border-color: transparent;\n  color: var(--danger);\n}\n\n.erp-btn-sm {\n  padding: 6px 11px;\n  font-size: 12px;\n  border-radius: 10px;\n}\n\n.erp-btn-block {\n  width: 100%;\n}\n\n.erp-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 9px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 700;\n  background: var(--bg-muted);\n  color: var(--text-muted);\n  white-space: nowrap;\n}\n.erp-pill.primary { background: var(--primary-soft); color: var(--primary); }\n.erp-pill.accent { background: var(--accent-soft); color: var(--accent); }\n.erp-pill.danger { background: var(--danger-soft); color: var(--danger); }\n.erp-pill.warn { background: var(--warn-soft); color: var(--warn); }\n.erp-pill.success { background: var(--success-soft); color: var(--success); }\n\n.erp-input-wrap {\n  position: relative;\n  display: flex;\n  align-items: center;\n}\n.erp-input-wrap .erp-ico {\n  position: absolute;\n  left: 11px;\n  color: var(--text-subtle);\n  pointer-events: none;\n}\n\n.erp-input,\n.erp-select,\n.erp-textarea {\n  width: 100%;\n  border: 1px solid var(--border);\n  background: var(--bg-soft);\n  color: var(--text);\n  border-radius: 12px;\n  padding: 10px 12px;\n  font-size: 14px;\n  font-family: inherit;\n  outline: none;\n}\n.erp-input-wrap .erp-input { padding-left: 34px; }\n.erp-input:focus, .erp-select:focus, .erp-textarea:focus {\n  border-color: var(--electric);\n  box-shadow: 0 0 0 3px var(--primary-soft);\n}\n\n.erp-tabs {\n  display: flex;\n  gap: 6px;\n  overflow-x: auto;\n  padding-bottom: 4px;\n  margin-bottom: 12px;\n  scrollbar-width: none;\n}\n.erp-tabs::-webkit-scrollbar { display: none; }\n\n.erp-tab {\n  padding: 7px 13px;\n  border-radius: 999px;\n  border: 1px solid var(--border);\n  background: var(--bg-elev);\n  color: var(--text-muted);\n  font-size: 12.5px;\n  font-weight: 700;\n  cursor: pointer;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.erp-tab.active {\n  background: var(--electric);\n  border-color: var(--electric);\n  color: #fff;\n}\n\n.erp-callout {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 11px 13px;\n  border-radius: 14px;\n  background: var(--danger-soft);\n  color: var(--danger);\n  font-size: 12.5px;\n  font-weight: 700;\n  cursor: pointer;\n  margin-bottom: 8px;\n}\n.erp-callout.info {\n  background: var(--electric-soft);\n  color: var(--electric);\n}\n\n/* Reference Screen 3: Midnight Navy QR Scanner / Gate Pass */\n.erp-qr-screen {\n  background: var(--navy);\n  color: #ffffff;\n  border-radius: 24px;\n  padding: 24px 18px;\n  text-align: center;\n}\n\n.erp-qr-viewfinder {\n  position: relative;\n  display: inline-block;\n  padding: 16px;\n  margin: 14px 0;\n}\n\n.erp-qr-corner {\n  position: absolute;\n  width: 24px;\n  height: 24px;\n  border-color: rgba(255, 255, 255, 0.75);\n  border-style: solid;\n}\n.erp-qr-corner.tl { top: 0; left: 0; border-width: 2.5px 0 0 2.5px; border-radius: 8px 0 0 0; }\n.erp-qr-corner.tr { top: 0; right: 0; border-width: 2.5px 2.5px 0 0; border-radius: 0 8px 0 0; }\n.erp-qr-corner.bl { bottom: 0; left: 0; border-width: 0 0 2.5px 2.5px; border-radius: 0 0 0 8px; }\n.erp-qr-corner.br { bottom: 0; right: 0; border-width: 0 2.5px 2.5px 0; border-radius: 0 0 8px 0; }\n\n.erp-qr-inner {\n  background: #ffffff;\n  color: #0b132b;\n  padding: 12px;\n  border-radius: 14px;\n  display: inline-block;\n}\n.erp-qr-inner img {\n  width: 190px;\n  height: 190px;\n  display: block;\n}\n\n/* Key-value & Forms & Tables */\n.erp-kv-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n@media (max-width: 380px) {\n  .erp-kv-grid { grid-template-columns: 1fr; }\n}\n.erp-kv {\n  padding: 10px 12px;\n  border-radius: 12px;\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n}\n.erp-kv-label { font-size: 10.5px; font-weight: 700; color: var(--text-subtle); text-transform: uppercase; }\n.erp-kv-val { font-size: 13px; font-weight: 700; color: var(--text); word-break: break-word; margin-top: 2px; }\n\n.erp-form-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px; }\n.erp-label { font-size: 12.5px; font-weight: 700; color: var(--text-muted); }\n\n.erp-table-wrap { width: 100%; overflow-x: auto; border-radius: 12px; border: 1px solid var(--border); }\n.erp-table { width: 100%; border-collapse: collapse; font-size: 12.5px; }\n.erp-table th, .erp-table td { padding: 9px 10px; text-align: left; border-bottom: 1px solid var(--border); }\n.erp-table th { background: var(--bg-soft); font-size: 11px; font-weight: 700; color: var(--text-subtle); }\n\n.erp-toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 12px; }\n.erp-toolbar-grow { flex: 1; min-width: 180px; }\n\n.erp-app-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 9px;\n}\n.erp-app-tile {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  gap: 7px;\n  padding: 13px 6px;\n  border-radius: 15px;\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n  color: var(--text);\n  font-size: 11.5px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.erp-app-tile:hover {\n  border-color: var(--electric);\n  background: var(--electric-soft);\n}\n\n.erp-avatar {\n  width: 42px;\n  height: 42px;\n  border-radius: 13px;\n  object-fit: cover;\n  background: var(--electric-soft);\n  color: var(--electric);\n  display: grid;\n  place-items: center;\n  font-weight: 800;\n  font-size: 14px;\n  flex-shrink: 0;\n}\n\n.erp-rating-row { display: flex; gap: 6px; flex-wrap: wrap; }\n.erp-rate-btn {\n  min-width: 38px; height: 34px; padding: 0 9px; border-radius: 9px;\n  border: 1px solid var(--border); background: var(--bg-soft); color: var(--text-muted);\n  font-weight: 700; font-size: 12.5px; cursor: pointer;\n}\n.erp-rate-btn.active { background: var(--electric); border-color: var(--electric); color: #fff; }\n\n.erp-video-box {\n  position: relative; width: 100%; padding-top: 56.25%; border-radius: 14px; overflow: hidden; background: #020617;\n}\n.erp-video-box iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }\n\n/* Modals & Toasts */\n.erp-modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(4, 13, 46, 0.56);\n  z-index: 100;\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n}\n\n.erp-modal {\n  background: var(--bg-elev);\n  border-top: 1px solid var(--border);\n  border-radius: 26px 26px 0 0;\n  width: min(440px, 100%);\n  max-height: 88dvh;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  box-shadow: var(--shadow-md);\n}\n\n.erp-modal-head {\n  padding: 14px 16px;\n  border-bottom: 1px solid var(--border);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n\n.erp-modal-body {\n  padding: 16px;\n  overflow-y: auto;\n  flex: 1;\n}\n\n.erp-modal-foot {\n  padding: 12px 16px calc(12px + env(safe-area-inset-bottom, 0px));\n  border-top: 1px solid var(--border);\n  background: var(--bg-elev);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.erp-receipt-stage {\n  background: #ffffff;\n  color: #0f172a;\n  border: 1px solid var(--border);\n  border-radius: 14px;\n  overflow: hidden;\n  min-height: 240px;\n}\n\n.erp-receipt-frame {\n  width: 100%;\n  height: 54dvh;\n  border: 0;\n  display: block;\n  background: #ffffff;\n}\n\n.erp-receipt-pages {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 8px;\n  background: #f1f5f9;\n}\n\n.erp-receipt-page-img {\n  width: 100%;\n  height: auto;\n  display: block;\n  border-radius: 8px;\n  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.08);\n  background: #ffffff;\n}\n\n.erp-toast-wrap {\n  position: fixed;\n  bottom: 84px;\n  left: 50%;\n  transform: translateX(-50%);\n  z-index: 120;\n  width: min(90vw, 380px);\n}\n.erp-toast {\n  background: var(--navy);\n  color: #fff;\n  padding: 11px 16px;\n  border-radius: 14px;\n  font-size: 13px;\n  font-weight: 700;\n  text-align: center;\n  box-shadow: var(--shadow-md);\n}\n.erp-empty { text-align: center; padding: 28px 14px; color: var(--text-subtle); font-size: 13.5px; }\n\n/* Settings, Theme Swatches, Switch, Notice Delete & Laundry Token Badges */\n.erp-theme-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n.erp-theme-card {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 11px;\n  border-radius: 14px;\n  border: 1.5px solid var(--border);\n  background: var(--bg-soft);\n  color: var(--text);\n  font-family: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.erp-theme-card.active {\n  border-color: var(--electric);\n  background: var(--electric-soft);\n}\n.erp-theme-swatch {\n  width: 28px;\n  height: 28px;\n  border-radius: 9px;\n  flex-shrink: 0;\n  border: 1px solid rgba(128, 128, 128, 0.25);\n  display: grid;\n  place-items: center;\n}\n.erp-theme-dot {\n  width: 11px;\n  height: 11px;\n  border-radius: 999px;\n  border: 1.5px solid rgba(255, 255, 255, 0.85);\n}\n.erp-switch {\n  position: relative;\n  width: 44px;\n  height: 26px;\n  border-radius: 999px;\n  border: none;\n  background: var(--bg-muted);\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: background 0.18s ease;\n  padding: 0;\n}\n.erp-switch::after {\n  content: \"\";\n  position: absolute;\n  top: 3px;\n  left: 3px;\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  background: #ffffff;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);\n  transition: transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n.erp-switch.is-on {\n  background: var(--electric);\n}\n.erp-switch.is-on::after {\n  transform: translateX(18px);\n}\n.erp-icon-del {\n  width: 32px;\n  height: 32px;\n  border-radius: 10px;\n  border: 1px solid transparent;\n  background: var(--danger-soft);\n  color: var(--danger);\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.erp-token-code {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 8px;\n  border-radius: 8px;\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 0.06em;\n  background: var(--electric-soft);\n  color: var(--electric);\n  border: 1px solid var(--primary-soft);\n  cursor: pointer;\n}\n\n/* Anime Signature Theme Picker Cards */\n.erp-wp-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 9px;\n}\n.erp-wp-card {\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  padding: 6px;\n  background: var(--bg-soft);\n  color: var(--text);\n  font-family: inherit;\n  cursor: pointer;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  text-align: left;\n  transition: border-color 0.2s ease, transform 0.16s ease, box-shadow 0.2s ease;\n}\n.erp-wp-card.active {\n  border-color: var(--electric);\n  background: var(--electric-soft);\n  box-shadow: 0 0 0 1px var(--electric), 0 8px 18px rgba(0, 0, 0, 0.14);\n}\n.erp-wp-thumb {\n  position: relative;\n  width: 100%;\n  height: 54px;\n  border-radius: 8px;\n  background-size: cover;\n  background-position: center;\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  overflow: hidden;\n}\n.erp-wp-icon {\n  position: absolute;\n  right: 6px;\n  bottom: 6px;\n  width: 24px;\n  height: 24px;\n  border-radius: 8px;\n  background: rgba(0, 0, 0, 0.62);\n  color: #ffffff;\n  display: grid;\n  place-items: center;\n  border: 1px solid rgba(255, 255, 255, 0.28);\n}\n.erp-wp-name {\n  font-size: 12px;\n  font-weight: 800;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  padding: 0 2px;\n}\n.erp-wp-sub {\n  font-size: 10.5px;\n  color: var(--text-subtle);\n  padding: 0 2px 2px;\n}\n.erp-anime-motif {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--electric);\n  margin: 4px auto 6px;\n  opacity: 0.92;\n}\n.erp-page-header .erp-anime-motif {\n  justify-content: flex-start;\n  margin: 4px 0 0;\n}\n\n/* =========================================================\n   APPLE THEME — FLOATING GLASS DASHBOARD & LIQUID GLASS UI\n   ========================================================= */\n[data-palette=\"apple\"] {\n  --studio-bg: #dbe6ff;\n  --navy: rgba(255, 255, 255, 0.68);\n  --navy-2: rgba(255, 255, 255, 0.8);\n  --navy-tile: rgba(255, 255, 255, 0.72);\n  --navy-border: rgba(255, 255, 255, 0.75);\n  --electric: #007aff;\n  --electric-hover: #0062cc;\n  --electric-soft: rgba(0, 122, 255, 0.13);\n  --bg: transparent;\n  --bg-elev: rgba(255, 255, 255, 0.7);\n  --bg-soft: rgba(255, 255, 255, 0.56);\n  --bg-muted: rgba(142, 142, 147, 0.18);\n  --text: #0b132b;\n  --text-muted: #334155;\n  --text-subtle: #64748b;\n  --border: rgba(255, 255, 255, 0.75);\n  --primary: #007aff;\n  --primary-hover: #0062cc;\n  --primary-soft: rgba(0, 122, 255, 0.13);\n  --success: #34c759;\n  --success-soft: rgba(52, 199, 89, 0.16);\n  --danger: #ff3b30;\n  --danger-soft: rgba(255, 59, 48, 0.14);\n  --warn: #ff9500;\n  --warn-soft: rgba(255, 149, 0, 0.16);\n  --shadow-sm: 0 8px 24px rgba(15, 23, 42, 0.06);\n  --shadow-md: 0 18px 42px rgba(15, 23, 42, 0.14);\n  --radius: 20px;\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] {\n  --studio-bg: #02040a;\n  --navy: rgba(24, 28, 42, 0.65);\n  --navy-2: rgba(32, 36, 54, 0.76);\n  --navy-tile: rgba(255, 255, 255, 0.09);\n  --navy-border: rgba(255, 255, 255, 0.16);\n  --electric: #0a84ff;\n  --electric-hover: #409cff;\n  --electric-soft: rgba(10, 132, 255, 0.22);\n  --bg: transparent;\n  --bg-elev: rgba(28, 28, 34, 0.66);\n  --bg-soft: rgba(42, 42, 50, 0.6);\n  --bg-muted: rgba(82, 82, 92, 0.45);\n  --text: #ffffff;\n  --text-muted: #e5e5ea;\n  --text-subtle: #98989f;\n  --border: rgba(255, 255, 255, 0.16);\n  --primary: #0a84ff;\n  --primary-soft: rgba(10, 132, 255, 0.22);\n  --success: #30d158;\n  --danger: #ff453a;\n  --warn: #ff9f0a;\n}\n[data-palette=\"apple\"] #skit-erp-plus-root {\n  font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Display\", \"SF Pro Text\", \"Helvetica Neue\", sans-serif;\n  background:\n    radial-gradient(circle at 15% 12%, rgba(56, 189, 248, 0.34), transparent 46%),\n    radial-gradient(circle at 86% 24%, rgba(168, 85, 247, 0.24), transparent 48%),\n    radial-gradient(circle at 45% 88%, rgba(59, 130, 246, 0.26), transparent 52%),\n    linear-gradient(160deg, #eef4ff 0%, #f5f3ff 50%, #e0f2fe 100%);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] #skit-erp-plus-root {\n  background:\n    radial-gradient(circle at 18% 12%, rgba(10, 132, 255, 0.28), transparent 46%),\n    radial-gradient(circle at 84% 28%, rgba(139, 92, 246, 0.22), transparent 48%),\n    radial-gradient(circle at 42% 86%, rgba(14, 165, 233, 0.18), transparent 52%),\n    linear-gradient(160deg, #030712 0%, #070b18 55%, #0b0716 100%);\n}\n[data-palette=\"apple\"] .erp-topbar {\n  background: rgba(255, 255, 255, 0.62);\n  backdrop-filter: blur(22px) saturate(185%);\n  -webkit-backdrop-filter: blur(22px) saturate(185%);\n  color: var(--text);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.65);\n  padding: 12px 16px 10px;\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-topbar {\n  background: rgba(22, 24, 34, 0.66);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.12);\n}\n[data-palette=\"apple\"] .erp-top-title {\n  color: var(--text);\n  font-weight: 700;\n  letter-spacing: -0.02em;\n}\n[data-palette=\"apple\"] .erp-icon-btn {\n  background: rgba(120, 120, 128, 0.14);\n  border: 1px solid rgba(255, 255, 255, 0.4);\n  color: var(--electric);\n  border-radius: 999px;\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-icon-btn {\n  border-color: rgba(255, 255, 255, 0.14);\n}\n[data-palette=\"apple\"] .erp-mode-pill {\n  background: rgba(120, 120, 128, 0.14);\n  border: 1px solid rgba(255, 255, 255, 0.4);\n  color: var(--text-muted);\n}\n[data-palette=\"apple\"] .erp-mode-pill.is-live {\n  background: var(--success-soft);\n  color: var(--success);\n  border-color: rgba(52, 199, 89, 0.35);\n}\n[data-palette=\"apple\"] .erp-mode-pill.is-offline {\n  background: var(--danger-soft);\n  color: var(--danger);\n  border-color: rgba(255, 59, 48, 0.35);\n}\n[data-palette=\"apple\"] .erp-main {\n  background: transparent;\n}\n/* Floating Glass Dashboard Card */\n[data-palette=\"apple\"] .erp-navy-hero {\n  background: rgba(255, 255, 255, 0.62);\n  backdrop-filter: blur(26px) saturate(190%);\n  -webkit-backdrop-filter: blur(26px) saturate(190%);\n  color: var(--text);\n  margin: 12px 14px 10px;\n  padding: 18px 16px !important;\n  border-radius: 26px;\n  border: 1px solid rgba(255, 255, 255, 0.78);\n  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.7);\n  text-align: left;\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-navy-hero {\n  background: rgba(26, 28, 40, 0.64);\n  border-color: rgba(255, 255, 255, 0.16);\n  box-shadow: 0 16px 38px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14);\n}\n[data-palette=\"apple\"] .erp-navy-eyebrow {\n  color: var(--text-subtle);\n  text-transform: uppercase;\n  font-size: 11px;\n  letter-spacing: 0.06em;\n}\n[data-palette=\"apple\"] .erp-navy-metric {\n  color: var(--text);\n  font-size: 25px;\n  letter-spacing: -0.03em;\n}\n[data-palette=\"apple\"] .erp-navy-sub {\n  color: var(--text-subtle);\n  margin-bottom: 14px;\n}\n[data-palette=\"apple\"] .erp-navy-hero .erp-btn:not(.erp-btn-primary) {\n  background: var(--bg-elev) !important;\n  color: var(--electric) !important;\n  border-color: var(--border) !important;\n}\n[data-palette=\"apple\"] .erp-action-tiles {\n  max-width: 100%;\n  gap: 10px;\n}\n[data-palette=\"apple\"] .erp-action-tile {\n  color: var(--text);\n}\n[data-palette=\"apple\"] .erp-action-tile > span:last-child {\n  color: var(--text-muted);\n  font-weight: 600;\n}\n[data-palette=\"apple\"] .erp-action-box {\n  background: rgba(255, 255, 255, 0.78);\n  color: var(--electric);\n  border: 1px solid rgba(255, 255, 255, 0.85);\n  border-radius: 16px;\n  box-shadow: 0 4px 14px rgba(0, 122, 255, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-action-box {\n  background: rgba(255, 255, 255, 0.1);\n  border-color: rgba(255, 255, 255, 0.16);\n  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.14);\n}\n[data-palette=\"apple\"] .erp-sheet {\n  background: transparent;\n  border-radius: 0 !important;\n  box-shadow: none;\n  border-top: none;\n  padding: 6px 14px 20px;\n}\n[data-palette=\"apple\"] .erp-card,\n[data-palette=\"apple\"] .erp-list-item,\n[data-palette=\"apple\"] .erp-app-tile,\n[data-palette=\"apple\"] .erp-tab {\n  background: rgba(255, 255, 255, 0.82);\n  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.65);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-card,\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-list-item,\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-app-tile,\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-tab {\n  background: rgba(32, 34, 46, 0.84);\n  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.12);\n}\n[data-palette=\"apple\"] .erp-tab.active {\n  background: var(--electric);\n  color: #ffffff;\n}\n[data-palette=\"apple\"] .erp-modal {\n  background: rgba(248, 250, 255, 0.96);\n  box-shadow: 0 -10px 36px rgba(15, 23, 42, 0.16);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-modal {\n  background: rgba(24, 26, 36, 0.96);\n}\n[data-palette=\"apple\"] .erp-card-dark,\n[data-palette=\"apple\"] .erp-qr-screen {\n  background: linear-gradient(160deg, rgba(28, 28, 36, 0.88), rgba(10, 12, 20, 0.92));\n  backdrop-filter: blur(22px);\n  border-radius: 22px;\n}\n[data-palette=\"apple\"] .erp-switch.is-on {\n  background: var(--success);\n}\n/* Floating Glass Pill Bottom Dock */\n[data-palette=\"apple\"] .erp-bottomnav {\n  margin: 0 12px calc(10px + env(safe-area-inset-bottom, 0px));\n  padding: 0 8px;\n  height: 62px;\n  border-radius: 26px;\n  background: rgba(255, 255, 255, 0.72);\n  backdrop-filter: blur(26px) saturate(190%);\n  -webkit-backdrop-filter: blur(26px) saturate(190%);\n  border: 1px solid rgba(255, 255, 255, 0.78);\n  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.75);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-bottomnav {\n  background: rgba(24, 26, 36, 0.76);\n  border-color: rgba(255, 255, 255, 0.16);\n  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.12);\n}\n[data-palette=\"apple\"] .erp-bottom-icon {\n  width: 46px;\n  height: 30px;\n  border-radius: 999px;\n}\n[data-palette=\"apple\"] .erp-bottom-btn.active .erp-bottom-icon {\n  background: var(--electric-soft);\n  color: var(--electric);\n  box-shadow: none;\n}\n[data-palette=\"apple\"] .erp-toast {\n  background: rgba(24, 26, 36, 0.88);\n  backdrop-filter: blur(20px);\n  border-radius: 999px;\n  padding: 10px 18px;\n}\n\n/* =========================================================\n   ANIME STUDIO COLLECTION — 4 DISTINCT LUXURY UI PARADIGMS\n   1. Swords  -> Crimson Lacquer & Damascus Atelier\n   2. Cars    -> Apex Carbon Motorsport Cockpit\n   3. Mecha   -> Aegis Orbital Aerospace HUD\n   4. Ninja   -> Kage Obsidian Stealth Minimal\n   ========================================================= */\n\n/* Shared structural wallpaper & transition baseline */\n[data-palette=\"anime\"] #skit-erp-plus-root {\n  background-color: #06070c;\n  background-image: var(--erp-wallpaper);\n  background-size: cover;\n  background-position: center bottom;\n}\n[data-palette=\"anime\"] .erp-main {\n  background: transparent;\n}\n[data-palette=\"anime\"] .erp-navy-hero {\n  background: linear-gradient(180deg, rgba(5, 6, 12, 0.62) 0%, rgba(5, 6, 12, 0.16) 100%);\n  border-bottom: none;\n}\n[data-palette=\"anime\"] .erp-navy-metric,\n[data-palette=\"anime\"] .erp-navy-eyebrow,\n[data-palette=\"anime\"] .erp-navy-sub {\n  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.88);\n}\n[data-palette=\"anime\"] .erp-btn,\n[data-palette=\"anime\"] .erp-tab,\n[data-palette=\"anime\"] .erp-pill,\n[data-palette=\"anime\"] .erp-mode-pill {\n  font-weight: 600;\n  letter-spacing: 0.01em;\n}\n[data-palette=\"anime\"] .erp-card,\n[data-palette=\"anime\"] .erp-list-item,\n[data-palette=\"anime\"] .erp-app-tile,\n[data-palette=\"anime\"] .erp-kv,\n[data-palette=\"anime\"] .erp-modal {\n  border-radius: 14px;\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n  transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.16s ease;\n}\n[data-palette=\"anime\"] .erp-app-tile {\n  background: var(--bg-elev);\n  color: var(--text);\n}\n[data-palette=\"anime\"] .erp-app-tile .erp-ico {\n  display: block;\n  flex-shrink: 0;\n  color: var(--text);\n  stroke: currentColor;\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-card,\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-list-item,\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-app-tile,\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-kv {\n  background: linear-gradient(175deg, rgba(255, 255, 255, 0.048) 0%, rgba(11, 13, 21, 0.84) 36%, rgba(8, 9, 15, 0.90) 100%);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.11), var(--shadow-sm);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-modal {\n  background: rgba(11, 13, 21, 0.96);\n  box-shadow: 0 -10px 32px rgba(0, 0, 0, 0.72), 0 0 18px var(--electric-soft);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-tabs {\n  background: rgba(11, 13, 21, 0.88);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 999px;\n  padding: 3px;\n}\n[data-palette=\"anime\"] .erp-list-item.clickable:active,\n[data-palette=\"anime\"] .erp-app-tile:active,\n[data-palette=\"anime\"] .erp-btn:active {\n  transform: scale3d(0.97, 0.97, 1);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-donut-svg circle[stroke-dasharray] {\n  filter: drop-shadow(0 0 6px var(--electric));\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-avatar,\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-avatar-lg {\n  border: 2px solid var(--electric);\n  box-shadow: 0 0 18px var(--electric-soft), 0 0 0 3px rgba(255, 255, 255, 0.08);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-tab.active {\n  background: linear-gradient(135deg, var(--electric), var(--electric-hover));\n  color: #ffffff;\n  border-color: var(--electric);\n  box-shadow: 0 2px 12px var(--electric-soft);\n}\n\n/* ---------------------------------------------------------\n   1. SWORDS — SOLO LEVELING [ SYSTEM ] AWAKENED HOLO UI\n   --------------------------------------------------------- */\n[data-palette=\"anime\"],\n[data-palette=\"anime\"][data-anime-style=\"swords\"] {\n  --studio-bg: #05060e;\n  --navy: rgba(8, 12, 26, 0.78);\n  --navy-2: rgba(14, 20, 42, 0.84);\n  --navy-tile: rgba(56, 189, 248, 0.12);\n  --navy-border: rgba(56, 189, 248, 0.42);\n  --electric: #0284c7;\n  --electric-hover: #0369a1;\n  --electric-soft: rgba(56, 189, 248, 0.28);\n  --primary: #0284c7;\n  --primary-hover: #0369a1;\n  --primary-soft: rgba(56, 189, 248, 0.24);\n  --accent: #818cf8;\n  --bg: transparent;\n  --bg-elev: rgba(244, 248, 255, 0.92);\n  --bg-soft: rgba(235, 243, 255, 0.86);\n  --bg-muted: rgba(219, 234, 254, 0.76);\n  --border: rgba(56, 189, 248, 0.34);\n  --text: #0b132b;\n  --text-muted: #334155;\n  --text-subtle: #64748b;\n  --shadow-sm: 0 4px 16px rgba(15, 23, 42, 0.12);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"],\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"swords\"] {\n  --studio-bg: #04050c;\n  --navy: rgba(7, 10, 24, 0.82);\n  --navy-2: rgba(12, 16, 36, 0.88);\n  --electric: #38bdf8;\n  --electric-hover: #6366f1;\n  --electric-soft: rgba(56, 189, 248, 0.32);\n  --primary: #38bdf8;\n  --primary-soft: rgba(56, 189, 248, 0.28);\n  --accent: #a78bfa;\n  --bg-elev: rgba(9, 13, 28, 0.88);\n  --bg-soft: rgba(13, 18, 38, 0.84);\n  --bg-muted: rgba(24, 30, 60, 0.78);\n  --border: rgba(56, 189, 248, 0.44);\n  --text: #f0f9ff;\n  --text-muted: #bae6fd;\n  --text-subtle: #94a3b8;\n  --shadow-sm: 0 8px 24px rgba(0, 0, 0, 0.56), 0 0 18px rgba(56, 189, 248, 0.16);\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-topbar {\n  background: linear-gradient(180deg, rgba(5, 7, 16, 0.94), rgba(5, 7, 16, 0.72));\n  backdrop-filter: blur(8px);\n  border-bottom: 1px solid rgba(56, 189, 248, 0.35);\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-sheet {\n  background: linear-gradient(180deg, rgba(240, 247, 255, 0.26) 0%, rgba(240, 247, 255, 0.68) 100%);\n  border-radius: 18px 18px 0 0 !important;\n  border-top: 1px solid rgba(56, 189, 248, 0.38);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-sheet {\n  background: linear-gradient(180deg, rgba(4, 6, 14, 0.14) 0%, rgba(4, 6, 14, 0.58) 55%, rgba(4, 6, 14, 0.82) 100%);\n  border-top: 1px solid rgba(56, 189, 248, 0.4);\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-btn,\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-tab {\n  border-radius: 10px;\n}\n/* Floating Holographic Island Capsule Dock + Center Raised Diamond [ Skills ] Orb */\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-bottomnav.is-dock-swords {\n  margin: 0 12px calc(10px + env(safe-area-inset-bottom, 0px));\n  height: 60px;\n  border-radius: 18px;\n  background: rgba(8, 12, 26, 0.92);\n  backdrop-filter: blur(8px);\n  border: 1px solid rgba(56, 189, 248, 0.45);\n  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55), 0 0 18px rgba(56, 189, 248, 0.22);\n  overflow: visible;\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-bottomnav .erp-bottom-btn {\n  color: #94a3b8;\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-bottomnav .erp-bottom-btn.active {\n  color: #38bdf8;\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-bottomnav.is-dock-swords .erp-dock-apps .erp-bottom-icon {\n  width: 44px;\n  height: 44px;\n  margin-top: -16px;\n  border-radius: 14px;\n  transform: rotate(45deg);\n  background: linear-gradient(135deg, #0284c7, #6366f1);\n  color: #ffffff;\n  border: 1.5px solid #bae6fd;\n  box-shadow: 0 0 18px rgba(56, 189, 248, 0.55);\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-bottomnav.is-dock-swords .erp-dock-apps .erp-bottom-icon svg {\n  transform: rotate(-45deg);\n}\n\n/* Custom Swords [ SYSTEM ] Dashboard Components */\n.erp-sys-stage {\n  padding: 10px 14px 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.erp-sys-window {\n  border-radius: 14px;\n  background: rgba(7, 11, 24, 0.88);\n  border: 1px solid rgba(56, 189, 248, 0.48);\n  box-shadow: inset 0 0 22px rgba(56, 189, 248, 0.14), 0 8px 24px rgba(0, 0, 0, 0.45);\n  overflow: hidden;\n  color: #f0f9ff;\n}\n.erp-sys-head {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 7px 12px;\n  font-size: 10.5px;\n  font-weight: 800;\n  letter-spacing: 0.12em;\n  background: rgba(56, 189, 248, 0.12);\n  border-bottom: 1px solid rgba(56, 189, 248, 0.28);\n  color: #7dd3fc;\n}\n.erp-sys-bang {\n  width: 16px;\n  height: 16px;\n  border-radius: 4px;\n  border: 1px solid #38bdf8;\n  display: grid;\n  place-items: center;\n  color: #ffffff;\n  font-size: 10px;\n}\n.erp-sys-lvl {\n  margin-left: auto;\n  color: #a78bfa;\n}\n.erp-sys-body {\n  display: grid;\n  grid-template-columns: 1fr 94px;\n  gap: 10px;\n  padding: 12px;\n  align-items: center;\n}\n.erp-sys-player {\n  font-size: 17px;\n  font-weight: 900;\n  color: #ffffff;\n  letter-spacing: 0.01em;\n}\n.erp-sys-job {\n  font-size: 11px;\n  color: #93c5fd;\n  margin: 2px 0 8px;\n}\n.erp-sys-hp-label {\n  display: flex;\n  justify-content: space-between;\n  font-size: 10.5px;\n  color: #bae6fd;\n  margin-bottom: 4px;\n}\n.erp-sys-hp-track {\n  height: 8px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.1);\n  overflow: hidden;\n  border: 1px solid rgba(56, 189, 248, 0.35);\n}\n.erp-sys-hp-fill {\n  height: 100%;\n  border-radius: 999px;\n  background: linear-gradient(90deg, #0ea5e9, #38bdf8, #a855f7);\n  box-shadow: 0 0 10px #38bdf8;\n}\n.erp-sys-mini-stats {\n  display: flex;\n  gap: 12px;\n  margin-top: 8px;\n  font-size: 11px;\n  color: #cbd5e1;\n}\n.erp-sys-mini-stats b {\n  color: #38bdf8;\n}\n.erp-sys-char-frame {\n  width: 94px;\n  height: 118px;\n  border-radius: 12px;\n  overflow: hidden;\n  border: 1px solid rgba(56, 189, 248, 0.55);\n  box-shadow: 0 0 16px rgba(56, 189, 248, 0.32);\n}\n.erp-sys-char-frame img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center 15%;\n  display: block;\n}\n.erp-sys-split {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n.erp-sys-quest-box {\n  border-radius: 12px;\n  padding: 10px 11px;\n  background: rgba(9, 13, 28, 0.86);\n  border: 1px solid rgba(129, 140, 248, 0.42);\n  color: #f8fafc;\n  text-align: left;\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  cursor: pointer;\n}\n.erp-sys-k { font-size: 9.5px; font-weight: 800; color: #38bdf8; letter-spacing: 0.08em; }\n.erp-sys-v { font-size: 12.5px; font-weight: 800; color: #ffffff; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }\n.erp-sys-s { font-size: 10.5px; color: #94a3b8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.erp-sys-skill-rail {\n  display: flex;\n  gap: 7px;\n  overflow-x: auto;\n  padding-bottom: 2px;\n}\n.erp-sys-skill-pill {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 12px;\n  border-radius: 999px;\n  background: rgba(9, 13, 28, 0.86);\n  border: 1px solid rgba(56, 189, 248, 0.36);\n  color: #e0f2fe;\n  font-size: 11.5px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.erp-sys-skill-pill.is-accent {\n  background: linear-gradient(135deg, #0284c7, #6366f1);\n  border-color: #7dd3fc;\n  color: #ffffff;\n}\n/* Swords Skill Orb Apps Menu */\n.erp-menu-skill-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 10px;\n}\n.erp-app-tile.is-skill-orb {\n  border-radius: 16px;\n  background: rgba(9, 13, 28, 0.9);\n  border: 1px solid rgba(56, 189, 248, 0.32);\n  padding: 12px 6px;\n}\n.erp-skill-orb-ring {\n  width: 44px;\n  height: 44px;\n  border-radius: 50%;\n  display: grid;\n  place-items: center;\n  background: radial-gradient(circle, rgba(56, 189, 248, 0.24), rgba(99, 102, 241, 0.14));\n  border: 1.5px solid rgba(56, 189, 248, 0.58);\n  color: #bae6fd;\n  box-shadow: 0 0 12px rgba(56, 189, 248, 0.24);\n}\n\n/* ---------------------------------------------------------\n   2. CARS — GT-R MIDNIGHT OBSIDIAN & CRIMSON HALO GLASS (Reference UI)\n   --------------------------------------------------------- */\n[data-palette=\"anime\"][data-anime-style=\"cars\"] {\n  --studio-bg: #07080d;\n  --navy: rgba(10, 11, 18, 0.78);\n  --navy-2: rgba(18, 20, 30, 0.84);\n  --navy-tile: rgba(255, 255, 255, 0.1);\n  --navy-border: rgba(239, 68, 68, 0.38);\n  --electric: #dc2626;\n  --electric-hover: #991b1b;\n  --electric-soft: rgba(220, 38, 38, 0.28);\n  --primary: #dc2626;\n  --primary-hover: #991b1b;\n  --primary-soft: rgba(220, 38, 38, 0.24);\n  --accent: #22c55e;\n  --bg: transparent;\n  --bg-elev: rgba(255, 255, 255, 0.9);\n  --bg-soft: rgba(241, 244, 248, 0.84);\n  --bg-muted: rgba(226, 232, 240, 0.74);\n  --border: rgba(220, 38, 38, 0.28);\n  --text: #0f172a;\n  --text-muted: #475569;\n  --text-subtle: #64748b;\n  --shadow-sm: 0 6px 18px rgba(15, 23, 42, 0.1);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"cars\"] {\n  --studio-bg: #05060a;\n  --navy: rgba(8, 10, 16, 0.82);\n  --navy-2: rgba(15, 17, 26, 0.88);\n  --electric: #ef4444;\n  --electric-hover: #b91c1c;\n  --electric-soft: rgba(239, 68, 68, 0.32);\n  --primary: #ef4444;\n  --primary-soft: rgba(239, 68, 68, 0.28);\n  --accent: #22c55e;\n  --bg-elev: rgba(11, 13, 21, 0.88);\n  --bg-soft: rgba(16, 18, 28, 0.84);\n  --bg-muted: rgba(26, 30, 44, 0.78);\n  --border: rgba(239, 68, 68, 0.38);\n  --text: #f8fafc;\n  --text-muted: #cbd5e1;\n  --text-subtle: #94a3b8;\n  --shadow-sm: 0 6px 22px rgba(0, 0, 0, 0.54), 0 0 14px rgba(239, 68, 68, 0.16);\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-topbar {\n  background: linear-gradient(180deg, rgba(7, 8, 13, 0.92), rgba(7, 8, 13, 0.7));\n  backdrop-filter: blur(8px);\n  border-bottom: 1px solid rgba(239, 68, 68, 0.3);\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-navy-metric {\n  font-variant-numeric: tabular-nums;\n  letter-spacing: -0.02em;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-sheet {\n  background: linear-gradient(180deg, rgba(241, 244, 248, 0.24) 0%, rgba(241, 244, 248, 0.68) 100%);\n  border-radius: 20px 20px 0 0 !important;\n  border-top: 1px solid rgba(220, 38, 38, 0.28);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-sheet {\n  background: linear-gradient(180deg, rgba(6, 7, 12, 0.12) 0%, rgba(6, 7, 12, 0.54) 55%, rgba(6, 7, 12, 0.8) 100%);\n  border-top: 1px solid rgba(239, 68, 68, 0.36);\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-btn,\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-tab {\n  border-radius: 999px;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-bottomnav {\n  background: rgba(9, 11, 18, 0.94);\n  backdrop-filter: blur(8px);\n  border-top: 1px solid rgba(239, 68, 68, 0.42);\n  color: #cbd5e1;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-bottom-btn {\n  color: #94a3b8;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-bottom-btn.active {\n  color: #ef4444;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-bottom-btn.active .erp-bottom-icon {\n  border-radius: 12px;\n  border: 1px solid rgba(239, 68, 68, 0.55);\n  box-shadow: 0 0 14px rgba(239, 68, 68, 0.35);\n}\n\n/* Custom GT-R Cockpit Dashboard Components (Exact Reference Image Layout) */\n.erp-gtr-hero {\n  padding: 8px 14px 4px;\n}\n.erp-gtr-showcase {\n  position: relative;\n  height: 158px;\n  border-radius: 16px;\n  overflow: hidden;\n  padding: 12px 14px;\n  margin-bottom: 6px;\n  background: #07080d;\n  border: 1px solid rgba(239, 68, 68, 0.42);\n  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.55), 0 0 16px rgba(239, 68, 68, 0.18);\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n}\n.erp-gtr-hero-img {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center 74%;\n}\n.erp-gtr-hero-scrim {\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(90deg, rgba(6, 7, 13, 0.88) 0%, rgba(6, 7, 13, 0.42) 55%, rgba(6, 7, 13, 0.18) 100%),\n              linear-gradient(180deg, rgba(6, 7, 13, 0.4) 0%, rgba(6, 7, 13, 0.72) 100%);\n}\n.erp-gtr-hero-top, .erp-gtr-hero-copy {\n  position: relative;\n  z-index: 2;\n}\n.erp-gtr-hero-top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.erp-car-grill {\n  font-size: 9px;\n  font-weight: 800;\n  letter-spacing: 0.16em;\n  color: #fecaca;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: rgba(220, 38, 38, 0.25);\n  border: 1px solid rgba(239, 68, 68, 0.45);\n}\n.erp-gtr-day-tag {\n  font-size: 10px;\n  font-weight: 800;\n  color: #e2e8f0;\n  padding: 2px 8px;\n  border-radius: 999px;\n  background: rgba(15, 23, 42, 0.72);\n  border: 1px solid rgba(255, 255, 255, 0.15);\n}\n.erp-gtr-hello { font-size: 11px; color: #fca5a5; font-weight: 700; }\n.erp-gtr-metric { font-size: 19px; font-weight: 900; color: #ffffff; margin: 2px 0; line-height: 1.2; text-shadow: 0 2px 8px rgba(0,0,0,0.85); }\n.erp-gtr-sub { font-size: 11.5px; color: #cbd5e1; }\n.erp-gtr-notice-bar {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 11px;\n  padding: 11px 13px;\n  margin-bottom: 10px;\n  border-radius: 14px;\n  background: linear-gradient(175deg, rgba(255, 255, 255, 0.05), rgba(11, 13, 21, 0.88));\n  border: 1px solid rgba(239, 68, 68, 0.42);\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.42);\n  color: #ffffff;\n  text-align: left;\n  cursor: pointer;\n}\n.erp-gtr-notice-ico {\n  width: 36px;\n  height: 36px;\n  border-radius: 10px;\n  display: grid;\n  place-items: center;\n  background: rgba(220, 38, 38, 0.22);\n  color: #f87171;\n  border: 1px solid rgba(239, 68, 68, 0.4);\n  flex-shrink: 0;\n}\n.erp-gtr-notice-copy { flex: 1; min-width: 0; display: flex; flex-direction: column; }\n.erp-gtr-notice-k { font-size: 11.5px; font-weight: 800; color: #ffffff; }\n.erp-gtr-notice-v { font-size: 11px; color: #cbd5e1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.erp-gtr-chev { color: #ef4444; flex-shrink: 0; }\n.erp-gtr-bento {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 9px;\n  margin-bottom: 10px;\n}\n.erp-gtr-tile {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  padding: 13px 6px;\n  border-radius: 14px;\n  background: linear-gradient(175deg, rgba(255, 255, 255, 0.05), rgba(11, 13, 21, 0.88));\n  border: 1px solid rgba(239, 68, 68, 0.34);\n  color: #f8fafc;\n  cursor: pointer;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.09), 0 6px 16px rgba(0, 0, 0, 0.4);\n}\n.erp-gtr-tile-ico { color: #ffffff; }\n.erp-gtr-tile-lbl { font-size: 11.5px; font-weight: 700; }\n.erp-gtr-att-card {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 13px;\n  margin-bottom: 12px;\n  border-radius: 14px;\n  background: linear-gradient(175deg, rgba(255, 255, 255, 0.05), rgba(11, 13, 21, 0.88));\n  border: 1px solid rgba(239, 68, 68, 0.38);\n  color: #ffffff;\n  text-align: left;\n  cursor: pointer;\n}\n.erp-gtr-att-copy { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }\n.erp-gtr-att-title { font-size: 13.5px; font-weight: 800; color: #ffffff; }\n.erp-gtr-att-meta { font-size: 11.5px; color: #94a3b8; }\n\n/* ---------------------------------------------------------\n   3. MECHA — GUNDAM / EVANGELION NERV TACTICAL HUD\n   --------------------------------------------------------- */\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] {\n  --studio-bg: #040a14;\n  --navy: rgba(6, 15, 29, 0.8);\n  --navy-2: rgba(11, 29, 54, 0.86);\n  --navy-tile: rgba(56, 189, 248, 0.12);\n  --navy-border: rgba(56, 189, 248, 0.38);\n  --electric: #0284c7;\n  --electric-hover: #0369a1;\n  --electric-soft: rgba(2, 132, 199, 0.24);\n  --primary: #0284c7;\n  --primary-hover: #0369a1;\n  --primary-soft: rgba(2, 132, 199, 0.22);\n  --accent: #f59e0b;\n  --bg: transparent;\n  --bg-elev: rgba(244, 249, 255, 0.9);\n  --bg-soft: rgba(235, 243, 252, 0.84);\n  --bg-muted: rgba(219, 234, 254, 0.74);\n  --border: rgba(2, 132, 199, 0.3);\n  --text: #0b1726;\n  --text-muted: #334e68;\n  --text-subtle: #627d98;\n  --shadow-sm: 0 4px 16px rgba(6, 24, 44, 0.1);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"mecha\"] {\n  --studio-bg: #030711;\n  --navy: rgba(5, 12, 24, 0.84);\n  --navy-2: rgba(9, 24, 45, 0.9);\n  --electric: #38bdf8;\n  --electric-hover: #0284c7;\n  --electric-soft: rgba(56, 189, 248, 0.28);\n  --primary: #38bdf8;\n  --primary-soft: rgba(56, 189, 248, 0.26);\n  --accent: #f59e0b;\n  --bg-elev: rgba(8, 15, 28, 0.88);\n  --bg-soft: rgba(12, 22, 40, 0.84);\n  --bg-muted: rgba(18, 37, 64, 0.78);\n  --border: rgba(56, 189, 248, 0.38);\n  --text: #eff6ff;\n  --text-muted: #bae6fd;\n  --text-subtle: #7dd3fc;\n  --shadow-sm: 0 6px 22px rgba(0, 0, 0, 0.54), 0 0 14px rgba(56, 189, 248, 0.16);\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-topbar {\n  background: linear-gradient(180deg, rgba(4, 11, 22, 0.92), rgba(4, 11, 22, 0.7));\n  backdrop-filter: blur(8px);\n  border-bottom: 1px solid rgba(56, 189, 248, 0.34);\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-sheet {\n  background: linear-gradient(180deg, rgba(237, 243, 248, 0.24) 0%, rgba(237, 243, 248, 0.68) 100%);\n  border-radius: 6px 6px 0 0 !important;\n  border-top: 1px solid rgba(56, 189, 248, 0.36);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-sheet {\n  background: linear-gradient(180deg, rgba(4, 9, 18, 0.14) 0%, rgba(4, 9, 18, 0.56) 55%, rgba(4, 9, 18, 0.8) 100%);\n  border-top: 1px solid rgba(56, 189, 248, 0.4);\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-card,\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-list-item,\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-modal {\n  border-radius: 6px;\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-btn,\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-tab {\n  border-radius: 4px;\n}\n/* NERV Angular Targeting Dock */\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-bottomnav.is-dock-mecha {\n  background: rgba(5, 11, 22, 0.94);\n  backdrop-filter: blur(8px);\n  border-top: 1.5px solid rgba(56, 189, 248, 0.42);\n  color: #bae6fd;\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-bottomnav .erp-bottom-btn {\n  color: #7dd3fc;\n  font-size: 9.5px;\n  letter-spacing: 0.08em;\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-bottomnav .erp-bottom-btn.active {\n  color: #f59e0b;\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-bottomnav.is-dock-mecha .erp-bottom-btn.active .erp-bottom-icon {\n  border-radius: 4px;\n  border: 1.5px solid #38bdf8;\n  background: rgba(56, 189, 248, 0.16);\n  box-shadow: inset 0 0 8px rgba(56, 189, 248, 0.35), 0 0 10px rgba(245, 158, 11, 0.35);\n}\n\n/* Custom Mecha Gundam HUD Components */\n.erp-mecha-hud {\n  padding: 10px 14px 8px;\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n}\n.erp-mecha-hazard-strip {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 10px;\n  border-radius: 4px;\n  background: rgba(6, 14, 28, 0.9);\n  border: 1px solid rgba(245, 158, 11, 0.45);\n  border-left: 4px solid #f59e0b;\n}\n.erp-mecha-tag {\n  font-size: 9px;\n  font-weight: 800;\n  letter-spacing: 0.12em;\n  color: #fbbf24;\n  flex-shrink: 0;\n}\n.erp-mecha-ticker {\n  flex: 1;\n  min-width: 0;\n  background: transparent;\n  border: none;\n  color: #e0f2fe;\n  font-size: 11px;\n  font-weight: 700;\n  text-align: left;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  cursor: pointer;\n  padding: 0;\n}\n.erp-mecha-split {\n  display: grid;\n  grid-template-columns: 1.18fr 1fr;\n  gap: 8px;\n}\n.erp-mecha-unit-card {\n  position: relative;\n  min-height: 148px;\n  border-radius: 4px;\n  clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px));\n  overflow: hidden;\n  background: #050d1a;\n  border: 1px solid rgba(56, 189, 248, 0.48);\n  padding: 0;\n  cursor: pointer;\n}\n.erp-mecha-unit-img {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center 45%;\n}\n.erp-mecha-unit-scrim {\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(180deg, rgba(4, 9, 18, 0.1) 30%, rgba(4, 9, 18, 0.92) 100%);\n}\n.erp-mecha-unit-hud {\n  position: absolute;\n  left: 8px;\n  right: 8px;\n  bottom: 8px;\n  z-index: 2;\n  text-align: left;\n}\n.erp-mecha-mono {\n  display: block;\n  font-size: 9.5px;\n  font-weight: 800;\n  letter-spacing: 0.1em;\n  color: #38bdf8;\n}\n.erp-mecha-seg-bar {\n  display: grid;\n  grid-template-columns: repeat(10, 1fr);\n  gap: 2.5px;\n  margin-top: 4px;\n}\n.erp-mecha-seg-bar i {\n  display: block;\n  height: 6px;\n  background: rgba(255, 255, 255, 0.14);\n  border-radius: 1px;\n}\n.erp-mecha-seg-bar i.is-on {\n  background: #38bdf8;\n  box-shadow: 0 0 6px #38bdf8;\n}\n.erp-mecha-right-col {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.erp-mecha-pod {\n  flex: 1;\n  border-radius: 4px;\n  background: rgba(7, 15, 28, 0.9);\n  border: 1px solid rgba(56, 189, 248, 0.36);\n  padding: 9px 10px;\n  text-align: left;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  gap: 2px;\n  cursor: pointer;\n}\n.erp-mecha-pod-val { font-size: 12.5px; font-weight: 800; color: #ffffff; line-height: 1.2; }\n.erp-mecha-pod-sub { font-size: 10px; color: #94a3b8; }\n.erp-mecha-ops-deck {\n  display: grid;\n  grid-template-columns: 1.75fr 0.9fr 0.9fr;\n  gap: 8px;\n}\n.erp-mecha-op {\n  border-radius: 4px;\n  background: rgba(7, 16, 30, 0.9);\n  border: 1px solid rgba(56, 189, 248, 0.38);\n  color: #e0f2fe;\n  padding: 10px 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  font-size: 11px;\n  font-weight: 800;\n  cursor: pointer;\n}\n.erp-mecha-op.is-wide {\n  border-left: 3px solid #f59e0b;\n  justify-content: flex-start;\n  padding-left: 11px;\n}\n/* Mecha Sector Tactical Apps Console */\n.erp-menu-ops-wrap { display: flex; flex-direction: column; gap: 14px; }\n.erp-menu-ops-list { display: flex; flex-direction: column; gap: 6px; }\n.erp-app-tile.is-ops-row {\n  flex-direction: row;\n  justify-content: flex-start;\n  gap: 10px;\n  padding: 10px 12px;\n  border-radius: 5px;\n  background: rgba(7, 15, 28, 0.92);\n  border: 1px solid rgba(56, 189, 248, 0.32);\n  text-align: left;\n}\n.erp-ops-code {\n  font-size: 10px;\n  font-weight: 800;\n  color: #f59e0b;\n  padding: 2px 6px;\n  border: 1px solid rgba(245, 158, 11, 0.45);\n  border-radius: 3px;\n}\n.erp-ops-name { flex: 1; font-size: 12.5px; font-weight: 700; color: #f0f9ff; }\n\n/* ---------------------------------------------------------\n   4. NINJA — TOKYO NOIR EDITORIAL SPLIT & RIGHT-EDGE SIDE RAIL\n   --------------------------------------------------------- */\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] {\n  --studio-bg: #06080d;\n  --navy: rgba(10, 13, 20, 0.8);\n  --navy-2: rgba(18, 22, 34, 0.86);\n  --navy-tile: rgba(255, 255, 255, 0.09);\n  --navy-border: rgba(52, 211, 153, 0.32);\n  --electric: #059669;\n  --electric-hover: #047857;\n  --electric-soft: rgba(5, 150, 105, 0.24);\n  --primary: #059669;\n  --primary-hover: #047857;\n  --primary-soft: rgba(5, 150, 105, 0.22);\n  --accent: #818cf8;\n  --bg: transparent;\n  --bg-elev: rgba(250, 251, 252, 0.9);\n  --bg-soft: rgba(242, 244, 247, 0.84);\n  --bg-muted: rgba(226, 232, 240, 0.74);\n  --border: rgba(16, 185, 129, 0.28);\n  --text: #111827;\n  --text-muted: #4b5563;\n  --text-subtle: #6b7280;\n  --shadow-sm: 0 8px 24px rgba(15, 23, 42, 0.08);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"ninja\"] {\n  --studio-bg: #050609;\n  --navy: rgba(8, 10, 16, 0.84);\n  --navy-2: rgba(14, 17, 26, 0.9);\n  --electric: #34d399;\n  --electric-hover: #059669;\n  --electric-soft: rgba(52, 211, 153, 0.28);\n  --primary: #34d399;\n  --primary-soft: rgba(52, 211, 153, 0.24);\n  --accent: #818cf8;\n  --bg-elev: rgba(10, 12, 19, 0.88);\n  --bg-soft: rgba(15, 18, 28, 0.84);\n  --bg-muted: rgba(24, 28, 42, 0.78);\n  --border: rgba(52, 211, 153, 0.34);\n  --text: #f3f4f6;\n  --text-muted: #cbd5e1;\n  --text-subtle: #94a3b8;\n  --shadow-sm: 0 8px 26px rgba(0, 0, 0, 0.54), 0 0 14px rgba(52, 211, 153, 0.14);\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-topbar {\n  background: linear-gradient(180deg, rgba(7, 9, 14, 0.92), rgba(7, 9, 14, 0.7));\n  backdrop-filter: blur(8px);\n  border-bottom: 1px solid rgba(52, 211, 153, 0.26);\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-sheet {\n  background: linear-gradient(180deg, rgba(243, 244, 247, 0.24) 0%, rgba(243, 244, 247, 0.68) 100%);\n  border-radius: 20px 20px 0 0 !important;\n  border-top: 1px solid rgba(16, 185, 129, 0.3);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-sheet {\n  background: linear-gradient(180deg, rgba(6, 7, 12, 0.12) 0%, rgba(6, 7, 12, 0.54) 55%, rgba(6, 7, 12, 0.8) 100%);\n  border-top: 1px solid rgba(52, 211, 153, 0.34);\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-btn,\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-tab,\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-pill {\n  border-radius: 999px;\n}\n/* Asymmetric Stealth Orb Dock + Elongated Menu Pill */\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-bottomnav.is-dock-ninja {\n  margin: 0 10px calc(10px + env(safe-area-inset-bottom, 0px));\n  height: 58px;\n  padding: 0 8px;\n  gap: 6px;\n  background: rgba(9, 11, 17, 0.94);\n  backdrop-filter: blur(8px);\n  border: 1px solid rgba(52, 211, 153, 0.34);\n  border-radius: 26px 10px 26px 10px;\n  color: #cbd5e1;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-bottomnav.is-dock-ninja .erp-bottom-btn:not(.erp-dock-apps) span:last-child {\n  display: none;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-bottomnav .erp-bottom-btn {\n  color: #94a3b8;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-bottomnav .erp-bottom-btn.active {\n  color: #34d399;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-bottomnav.is-dock-ninja .erp-dock-apps {\n  flex: 1.5;\n  flex-direction: row;\n  gap: 6px;\n  height: 40px;\n  border-radius: 999px;\n  background: linear-gradient(135deg, #059669, #10b981);\n  color: #04120c;\n  font-weight: 800;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-bottomnav.is-dock-ninja .erp-dock-apps .erp-bottom-icon {\n  width: auto;\n  height: auto;\n  background: transparent;\n  color: #04120c;\n}\n/* Custom Tokyo Noir Split Hero & Right Side-Rail Drawer */\n.erp-noir-hero {\n  padding: 10px 14px 8px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.erp-noir-split {\n  display: grid;\n  grid-template-columns: 1.25fr 0.95fr;\n  gap: 10px;\n  align-items: stretch;\n}\n.erp-noir-left {\n  border-left: 3px solid #34d399;\n  padding-left: 11px;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 6px;\n}\n.erp-noir-kicker { font-size: 10px; font-weight: 800; letter-spacing: 0.14em; color: #34d399; }\n.erp-noir-kpi-btn { background: transparent; border: none; padding: 0; text-align: left; cursor: pointer; display: flex; flex-direction: column; }\n.erp-noir-kpi { font-size: 30px; font-weight: 900; color: #ffffff; line-height: 1; text-shadow: 0 2px 12px rgba(0,0,0,0.85); }\n.erp-noir-kpi-lbl { font-size: 11px; color: #94a3b8; margin-top: 2px; }\n.erp-noir-mini-card {\n  border-radius: 12px;\n  background: rgba(10, 13, 21, 0.86);\n  border: 1px solid rgba(52, 211, 153, 0.28);\n  padding: 8px 10px;\n  text-align: left;\n  color: #f8fafc;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  cursor: pointer;\n}\n.erp-noir-mini-card b { font-size: 12px; }\n.erp-noir-mini-card span { font-size: 10.5px; color: #94a3b8; }\n.erp-noir-stat-row { display: flex; gap: 6px; flex-wrap: wrap; }\n.erp-noir-chip {\n  padding: 5px 9px;\n  border-radius: 999px;\n  background: rgba(10, 13, 21, 0.84);\n  border: 1px solid rgba(255, 255, 255, 0.14);\n  color: #cbd5e1;\n  font-size: 10.5px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.erp-noir-char-card {\n  position: relative;\n  border-radius: 20px;\n  overflow: hidden;\n  border: 1px solid rgba(52, 211, 153, 0.45);\n  background: #06080d;\n  padding: 0;\n  min-height: 164px;\n  cursor: pointer;\n  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.52), 0 0 16px rgba(52, 211, 153, 0.18);\n}\n.erp-noir-char-card img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center 22%;\n  display: block;\n}\n.erp-noir-char-name {\n  position: absolute;\n  left: 8px;\n  right: 8px;\n  bottom: 8px;\n  padding: 4px 8px;\n  border-radius: 999px;\n  background: rgba(6, 8, 13, 0.82);\n  border: 1px solid rgba(52, 211, 153, 0.4);\n  color: #34d399;\n  font-size: 10.5px;\n  font-weight: 800;\n  text-align: center;\n}\n.erp-noir-pill-strip {\n  display: flex;\n  gap: 7px;\n  overflow-x: auto;\n  padding: 2px 0;\n}\n.erp-noir-pill {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 7px 12px;\n  border-radius: 999px;\n  background: rgba(10, 13, 21, 0.88);\n  border: 1px solid rgba(255, 255, 255, 0.14);\n  color: #e2e8f0;\n  font-size: 11.5px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.erp-noir-pill.is-menu {\n  background: linear-gradient(135deg, #059669, #10b981);\n  border-color: #34d399;\n  color: #04120c;\n}\n\n/* Ninja Right-Edge Slide-In Side Drawer */\n.erp-modal-backdrop.is-side-rail {\n  align-items: stretch;\n  justify-content: flex-end;\n}\n.erp-modal.is-side-rail {\n  width: min(86vw, 336px);\n  height: 100%;\n  max-height: 100dvh;\n  border-radius: 24px 0 0 24px;\n  border-left: 1.5px solid rgba(52, 211, 153, 0.42);\n}\n#skit-erp-plus-root.is-modal-anim .erp-modal.is-side-rail {\n  animation: erpNoirDrawerIn 0.24s cubic-bezier(0.175, 0.885, 0.32, 1.1) both;\n}\n@keyframes erpNoirDrawerIn {\n  from { opacity: 0.2; transform: translate3d(100%, 0, 0); }\n  to { opacity: 1; transform: translate3d(0, 0, 0); }\n}\n.erp-menu-noir-list { display: flex; flex-direction: column; gap: 14px; }\n.erp-menu-noir-sec { display: flex; flex-direction: column; gap: 6px; }\n.erp-noir-cat { font-size: 10.5px; font-weight: 800; letter-spacing: 0.08em; color: #34d399; text-transform: uppercase; }\n.erp-app-tile.is-noir-row {\n  flex-direction: row;\n  justify-content: flex-start;\n  gap: 10px;\n  padding: 10px 12px;\n  border-radius: 12px;\n  background: rgba(14, 17, 26, 0.9);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  text-align: left;\n}\n.erp-noir-row-ico { color: #34d399; display: grid; place-items: center; }\n.erp-noir-row-title { flex: 1; font-size: 12.5px; font-weight: 700; color: #f8fafc; }\n\n/* Shared Apps Menu Artwork Banner */\n.erp-menu-banner {\n  position: relative;\n  height: 78px;\n  border-radius: 14px;\n  overflow: hidden;\n  margin-bottom: 12px;\n  border: 1px solid var(--border);\n}\n.erp-menu-banner img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center 24%;\n}\n.erp-menu-banner.is-cars img {\n  object-position: center 74%;\n}\n.erp-menu-banner-scrim {\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(90deg, rgba(6, 8, 14, 0.9) 0%, rgba(6, 8, 14, 0.35) 65%, transparent 100%);\n}\n.erp-menu-banner-copy {\n  position: absolute;\n  left: 12px;\n  bottom: 10px;\n  z-index: 2;\n  display: flex;\n  flex-direction: column;\n}\n.erp-menu-banner-copy b { font-size: 13.5px; font-weight: 900; color: #ffffff; }\n.erp-menu-banner-copy span { font-size: 10.5px; color: #cbd5e1; }\n\n/* ---------------------------------------------------------\n   GPU-COMPOSITED 60/120FPS SIGNATURE MOTION FX (clip-path & transform)\n   --------------------------------------------------------- */\n.erp-anime-fx {\n  position: fixed;\n  inset: 0;\n  z-index: 110;\n  pointer-events: none;\n  overflow: hidden;\n  transform: translateZ(0);\n}\n\n/* SWORDS — Razor Blade Slash Gleam (GPU transform only) */\n.erp-anime-fx[data-fx=\"swords\"] .fx-sw-slash {\n  position: absolute;\n  left: -25%;\n  width: 150%;\n  height: 5px;\n  background: linear-gradient(90deg, transparent 0%, #f43f5e 22%, #ffffff 50%, #fbbf24 78%, transparent 100%);\n  box-shadow: 0 0 14px #f43f5e;\n  will-change: transform, opacity;\n}\n.erp-anime-fx[data-fx=\"swords\"] .s1 { top: 44%; animation: fxSlashDiag 0.32s cubic-bezier(0.175, 0.885, 0.32, 1.15) forwards; }\n.erp-anime-fx[data-fx=\"swords\"] .s2 { top: 51%; height: 2px; opacity: 0; animation: fxSlashCounter 0.34s 0.04s cubic-bezier(0.175, 0.885, 0.32, 1.15) forwards; }\n.erp-anime-fx[data-fx=\"swords\"][data-variant=\"1\"] .s1 { top: 36%; animation: fxSlashArch 0.32s ease-out forwards; }\n.erp-anime-fx[data-fx=\"swords\"][data-variant=\"2\"] .s1 { top: 32%; }\n.erp-anime-fx[data-fx=\"swords\"][data-variant=\"2\"] .s2 { top: 60%; }\n.erp-anime-fx[data-fx=\"swords\"][data-variant=\"3\"] .s1 { top: 48%; animation: fxSlashVert 0.32s ease-out forwards; }\n.erp-anime-fx .fx-sw-spark {\n  position: absolute;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: #fef08a;\n  will-change: transform, opacity;\n}\n.erp-anime-fx[data-fx=\"swords\"] .p1 { top: 44%; left: 46%; animation: fxSparkA 0.34s ease-out forwards; }\n.erp-anime-fx[data-fx=\"swords\"] .p2 { top: 50%; left: 54%; background: #fda4af; animation: fxSparkB 0.34s ease-out forwards; }\n.erp-anime-fx[data-fx=\"swords\"] .fx-sw-ring {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 64px;\n  height: 64px;\n  margin: -32px 0 0 -32px;\n  border-radius: 50%;\n  border: 1.5px solid rgba(251, 113, 133, 0.78);\n  will-change: transform, opacity;\n  animation: fxRingBurst 0.34s ease-out forwards;\n}\n\n/* CARS — Scarlet GT-R Wind-Tunnel Velocity Streaks */\n.erp-anime-fx .fx-car-streak {\n  position: absolute;\n  left: -30%;\n  width: 150%;\n  height: 3px;\n  background: linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.7) 25%, #ef4444 58%, #ffffff 78%, transparent);\n  will-change: transform, opacity;\n}\n.erp-anime-fx[data-fx=\"cars\"] .k1 { top: 26%; animation: fxAeroTrail 0.32s cubic-bezier(0.22, 1, 0.36, 1) forwards; }\n.erp-anime-fx[data-fx=\"cars\"] .k2 { top: 52%; animation: fxAeroTrail 0.34s 0.04s cubic-bezier(0.22, 1, 0.36, 1) forwards; }\n.erp-anime-fx[data-fx=\"cars\"] .k3 { top: 76%; animation: fxAeroTrail 0.34s 0.07s cubic-bezier(0.22, 1, 0.36, 1) forwards; }\n.erp-anime-fx .fx-car-sweep {\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(105deg, transparent 35%, rgba(239, 68, 68, 0.14) 50%, transparent 65%);\n  will-change: transform, opacity;\n  animation: fxTelemetryWipe 0.34s ease-out forwards;\n}\n\n/* MECHA — Aerospace Orbital LIDAR Scan & Reticle */\n.erp-anime-fx .fx-mecha-scan {\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 0;\n  height: 3px;\n  background: linear-gradient(90deg, transparent, #38bdf8 30%, #ffffff 50%, #eab308 75%, transparent);\n  will-change: transform, opacity;\n  animation: fxHudScan 0.34s cubic-bezier(0.22, 1, 0.36, 1) forwards;\n}\n.erp-anime-fx[data-fx=\"mecha\"] .fx-mecha-reticle {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 56px;\n  height: 56px;\n  margin: -28px 0 0 -28px;\n  border-radius: 50%;\n  border: 1.5px dashed rgba(56, 189, 248, 0.85);\n  will-change: transform, opacity;\n  animation: fxGundamLockSpin 0.35s ease-out forwards;\n}\n.erp-anime-fx[data-fx=\"mecha\"] .fx-mecha-hex {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 96px;\n  height: 96px;\n  margin: -48px 0 0 -48px;\n  border-radius: 8px;\n  border: 1.5px solid rgba(56, 189, 248, 0.58);\n  will-change: transform, opacity;\n  animation: fxRingBurst 0.35s ease-out forwards;\n}\n.erp-anime-fx[data-fx=\"mecha\"] .h2 { width: 64px; height: 64px; margin: -32px 0 0 -32px; border-color: rgba(234, 179, 8, 0.65); animation-delay: 0.04s; }\n\n/* NINJA — Emerald Moonlight Eclipse Veil */\n.erp-anime-fx .fx-nin-veil {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 130px;\n  height: 130px;\n  margin: -65px 0 0 -65px;\n  border-radius: 50%;\n  background: radial-gradient(circle, rgba(52, 211, 153, 0.24), rgba(99, 102, 241, 0.1) 55%, transparent 72%);\n  will-change: transform, opacity;\n  animation: fxRingBurst 0.36s ease-out forwards;\n}\n.erp-anime-fx .fx-nin-streak {\n  position: absolute;\n  left: -20%;\n  width: 140%;\n  height: 2px;\n  background: linear-gradient(90deg, transparent, #34d399, #818cf8, transparent);\n  will-change: transform, opacity;\n}\n.erp-anime-fx[data-fx=\"ninja\"] .t1 { top: 38%; animation: fxAeroTrail 0.34s ease-out forwards; }\n.erp-anime-fx[data-fx=\"ninja\"] .t2 { top: 60%; animation: fxAeroTrail 0.36s 0.04s ease-out forwards; }\n\n@keyframes fxSlashDiag {\n  0% { opacity: 0.95; transform: rotate(-18deg) translate3d(-28%, 0, 0) scaleX(0.15); }\n  55% { opacity: 1; transform: rotate(-18deg) translate3d(6%, 0, 0) scaleX(1.05); }\n  100% { opacity: 0; transform: rotate(-18deg) translate3d(48%, 0, 0) scaleX(0.5); }\n}\n@keyframes fxSlashCounter {\n  0% { opacity: 0.95; transform: rotate(18deg) translate3d(32%, 0, 0) scaleX(0.15); }\n  55% { opacity: 1; transform: rotate(18deg) translate3d(-6%, 0, 0) scaleX(1.05); }\n  100% { opacity: 0; transform: rotate(18deg) translate3d(-48%, 0, 0) scaleX(0.5); }\n}\n@keyframes fxSlashArch {\n  0% { opacity: 0.95; transform: rotate(-8deg) scaleX(0.2); }\n  55% { opacity: 1; transform: rotate(10deg) scaleX(1.05); }\n  100% { opacity: 0; transform: rotate(20deg) translate3d(0, -28px, 0) scaleX(0.6); }\n}\n@keyframes fxSlashVert {\n  0% { opacity: 0.95; transform: rotate(-76deg) translate3d(-35%, 0, 0) scaleX(0.2); }\n  55% { opacity: 1; transform: rotate(-76deg) translate3d(8%, 0, 0) scaleX(1.05); }\n  100% { opacity: 0; transform: rotate(-76deg) translate3d(45%, 0, 0) scaleX(0.5); }\n}\n@keyframes fxSparkA { 0% { opacity: 1; transform: translate3d(0,0,0) scale(1); } 100% { opacity: 0; transform: translate3d(-50px,-40px,0) scale(0.2); } }\n@keyframes fxSparkB { 0% { opacity: 1; transform: translate3d(0,0,0) scale(1); } 100% { opacity: 0; transform: translate3d(55px,38px,0) scale(0.2); } }\n@keyframes fxRingBurst { 0% { opacity: 0.9; transform: scale3d(0.45,0.45,1); } 100% { opacity: 0; transform: scale3d(2.3,2.3,1); } }\n@keyframes fxAeroTrail {\n  0% { opacity: 0; transform: translate3d(-35%, 0, 0) scaleX(0.35); }\n  45% { opacity: 0.95; transform: translate3d(0%, 0, 0) scaleX(1); }\n  100% { opacity: 0; transform: translate3d(38%, 0, 0) scaleX(0.6); }\n}\n@keyframes fxTelemetryWipe {\n  0% { opacity: 0; transform: translate3d(-40%, 0, 0); }\n  40% { opacity: 1; }\n  100% { opacity: 0; transform: translate3d(45%, 0, 0); }\n}\n@keyframes fxHudScan {\n  0% { opacity: 0.9; transform: translate3d(0, 10vh, 0); }\n  80% { opacity: 0.85; transform: translate3d(0, 82vh, 0); }\n  100% { opacity: 0; transform: translate3d(0, 95vh, 0); }\n}\n@keyframes fxGundamLockSpin {\n  0% { opacity: 0.9; transform: scale3d(0.65,0.65,1) rotate(-45deg); }\n  55% { opacity: 1; transform: scale3d(1.1,1.1,1) rotate(12deg); }\n  100% { opacity: 0; transform: scale3d(1.3,1.3,1) rotate(45deg); }\n}\n@keyframes erpClipSlashIn {\n  0% { opacity: 0.2; clip-path: polygon(0 0, 0 0, 0 100%, 0 100%); transform: translate3d(-12px, 0, 0); }\n  100% { opacity: 1; clip-path: polygon(0 0, 125% 0, 105% 100%, 0 100%); transform: translate3d(0, 0, 0); }\n}\n@keyframes erpApexGlide {\n  0% { opacity: 0.15; transform: translate3d(20px, 0, 0) scale3d(0.985, 0.985, 1); }\n  100% { opacity: 1; transform: translate3d(0, 0, 0) scale3d(1, 1, 1); }\n}\n@keyframes erpOrbitalSnap {\n  0% { opacity: 0.15; clip-path: inset(12% 4% 12% 4% round 14px); transform: scale3d(0.97, 0.97, 1); }\n  100% { opacity: 1; clip-path: inset(0 0 0 0 round 0px); transform: scale3d(1, 1, 1); }\n}\n@keyframes erpStealthFade {\n  0% { opacity: 0; clip-path: circle(8% at 50% 50%); transform: translate3d(0, 8px, 0); }\n  100% { opacity: 1; clip-path: circle(125% at 50% 50%); transform: translate3d(0, 0, 0); }\n}\n\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-navy-hero,\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-sys-stage,\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-gtr-hero,\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-mecha-hud,\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-noir-hero,\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet,\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-qr-screen {\n  animation: erpClipSlashIn 0.24s cubic-bezier(0.175, 0.885, 0.32, 1.15) both;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-gtr-hero,\n[data-palette=\"anime\"][data-anime-style=\"cars\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet {\n  animation: erpApexGlide 0.22s cubic-bezier(0.175, 0.885, 0.32, 1.18) both;\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-mecha-hud,\n[data-palette=\"anime\"][data-anime-style=\"mecha\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet {\n  animation: erpOrbitalSnap 0.23s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-noir-hero,\n[data-palette=\"anime\"][data-anime-style=\"ninja\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet {\n  animation: erpStealthFade 0.26s cubic-bezier(0.175, 0.885, 0.32, 1.15) both;\n}\n\n/* =========================================================\n   PREMIUM & SNAPPIER ANIMATIONS (BASE THEME + ALL THEMES)\n   ========================================================= */\n@keyframes erpPageEnter {\n  from {\n    opacity: 0;\n    transform: translateY(10px) scale(0.992);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes erpCardIn {\n  from {\n    opacity: 0;\n    transform: translateY(8px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes erpModalIn {\n  from {\n    opacity: 0;\n    transform: translateY(28px) scale(0.985);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes erpBackdropIn {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}\n@keyframes erpToastIn {\n  from {\n    opacity: 0;\n    transform: translateY(12px) scale(0.95);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes erpPulseDot {\n  0%, 100% { transform: scale(1); opacity: 1; }\n  50% { transform: scale(1.35); opacity: 0.65; }\n}\n\n.erp-btn,\n.erp-action-tile,\n.erp-action-box,\n.erp-app-tile,\n.erp-list-item.clickable,\n.erp-bottom-btn,\n.erp-bottom-icon,\n.erp-theme-card,\n.erp-wp-card,\n.erp-tab,\n.erp-icon-btn,\n.erp-icon-del,\n.erp-token-code,\n.erp-mode-pill {\n  transition: transform 0.13s cubic-bezier(0.2, 0.9, 0.3, 1), background-color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, opacity 0.15s ease;\n}\n\n.erp-btn:active,\n.erp-app-tile:active,\n.erp-list-item.clickable:active,\n.erp-theme-card:active,\n.erp-wp-card:active,\n.erp-tab:active,\n.erp-icon-btn:active,\n.erp-icon-del:active,\n.erp-token-code:active,\n.erp-mode-pill:active,\n.erp-bottom-btn:active {\n  transform: scale(0.955);\n}\n.erp-action-tile:active .erp-action-box {\n  transform: scale(0.92);\n}\n.erp-bottom-btn.active .erp-bottom-icon {\n  transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.18s ease, box-shadow 0.2s ease;\n}\n\n.erp-mode-pill.is-live .erp-dot {\n  animation: erpPulseDot 2.2s ease-in-out infinite;\n}\n\n#skit-erp-plus-root.is-route-anim .erp-main > .erp-navy-hero,\n#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet,\n#skit-erp-plus-root.is-route-anim .erp-main > .erp-qr-screen {\n  animation: erpPageEnter 0.22s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-card:nth-child(1),\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-list > .erp-list-item:nth-child(1) {\n  animation: erpCardIn 0.22s cubic-bezier(0.22, 1, 0.36, 1) 0.02s both;\n}\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-card:nth-child(2),\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-list > .erp-list-item:nth-child(2) {\n  animation: erpCardIn 0.24s cubic-bezier(0.22, 1, 0.36, 1) 0.05s both;\n}\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-card:nth-child(3),\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-list > .erp-list-item:nth-child(3) {\n  animation: erpCardIn 0.26s cubic-bezier(0.22, 1, 0.36, 1) 0.08s both;\n}\n\n#skit-erp-plus-root.is-modal-anim .erp-modal-backdrop {\n  animation: erpBackdropIn 0.15s ease-out both;\n}\n#skit-erp-plus-root.is-modal-anim .erp-modal {\n  animation: erpModalIn 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n.erp-toast {\n  animation: erpToastIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n\n#skit-erp-plus-root.is-minimal * {\n  animation-duration: 0.01ms !important;\n}\n\n/* Minimal Mode — ultra clean, flat, essential options only */\n#skit-erp-plus-root.is-minimal .erp-navy-hero {\n  padding: 8px 16px 14px !important;\n  margin-bottom: 0 !important;\n  text-align: left;\n  border-radius: 0 !important;\n}\n#skit-erp-plus-root.is-minimal .erp-navy-eyebrow {\n  font-size: 11px;\n  margin-bottom: 4px;\n  opacity: 0.82;\n}\n#skit-erp-plus-root.is-minimal .erp-navy-metric {\n  font-size: 18px;\n  margin-bottom: 2px;\n}\n#skit-erp-plus-root.is-minimal .erp-navy-sub {\n  margin-bottom: 0;\n  font-size: 12px;\n}\n#skit-erp-plus-root.is-minimal .erp-action-tiles {\n  display: none !important;\n}\n.erp-min-info-card {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.erp-min-stats {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 6px;\n}\n.erp-min-stat {\n  background: var(--bg-soft);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  padding: 7px 10px;\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 8px;\n  min-width: 0;\n}\n.erp-min-k {\n  font-size: 11px;\n  color: var(--text-subtle);\n  font-weight: 600;\n}\n.erp-min-v {\n  font-size: 12.5px;\n  font-weight: 700;\n  color: var(--text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.erp-min-notices {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.erp-min-note {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  font-size: 11.5px;\n  padding: 6px 9px;\n  border-radius: 8px;\n  background: var(--bg-soft);\n  border: 1px solid var(--border);\n  color: var(--text-muted);\n}\n.erp-min-note.is-warn {\n  background: var(--warn-soft);\n  border-color: var(--warn);\n  color: var(--text);\n  font-weight: 600;\n}\n.erp-min-note-title {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.erp-min-note-date {\n  font-size: 10.5px;\n  color: var(--text-subtle);\n  flex-shrink: 0;\n}\n#skit-erp-plus-root.is-minimal .erp-sheet {\n  border-radius: 0 !important;\n  padding: 10px 12px 16px;\n  box-shadow: none;\n}\n#skit-erp-plus-root.is-minimal .erp-card {\n  border-radius: 10px;\n  padding: 10px 12px;\n  box-shadow: none;\n  margin-bottom: 8px;\n}\n#skit-erp-plus-root.is-minimal .erp-list-item {\n  border-radius: 10px;\n  padding: 8px 10px;\n  box-shadow: none;\n}\n#skit-erp-plus-root.is-minimal .erp-list-icon,\n#skit-erp-plus-root.is-minimal .erp-day-strip-wrap,\n#skit-erp-plus-root.is-minimal .erp-subtitle {\n  display: none;\n}\n#skit-erp-plus-root.is-minimal .erp-bottomnav {\n  grid-template-columns: repeat(2, 1fr);\n  height: calc(50px + env(safe-area-inset-bottom, 0px));\n  margin: 0 !important;\n  border-radius: 0 !important;\n}\n#skit-erp-plus-root.is-minimal .erp-bottom-icon {\n  width: 28px;\n  height: 24px;\n  border-radius: 6px;\n  box-shadow: none !important;\n}\n\n/* Nyan Cat Easter Egg Overlay (Pure space, high-craft pixel/SVG cat, wavy rainbow & 4.5s cosmic warp return) */\n.erp-nyan-overlay {\n  position: fixed;\n  inset: 0;\n  z-index: 200;\n  background: radial-gradient(circle at 55% 42%, #0d3b7a 0%, #071e4b 48%, #02081c 100%);\n  color: #ffffff;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 20px 18px;\n  overflow: hidden;\n  user-select: none;\n  -webkit-user-select: none;\n  touch-action: none;\n  animation: erpBackdropIn 0.25s ease-out both;\n}\n.erp-nyan-stars {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  overflow: hidden;\n}\n.erp-nyan-star {\n  position: absolute;\n  border-radius: 999px;\n  background: #ffffff;\n  box-shadow: 0 0 8px rgba(255, 255, 255, 0.9);\n  transition: width 0.15s ease;\n}\n.erp-nyan-cross {\n  position: absolute;\n  width: 14px;\n  height: 14px;\n  opacity: 0.9;\n}\n.erp-nyan-cross::before,\n.erp-nyan-cross::after {\n  content: \"\";\n  position: absolute;\n  background: #ffffff;\n  border-radius: 2px;\n  box-shadow: 0 0 8px rgba(186, 230, 253, 0.9);\n}\n.erp-nyan-cross::before { left: 6px; top: 0; width: 2px; height: 14px; }\n.erp-nyan-cross::after { top: 6px; left: 0; height: 2px; width: 14px; }\n.erp-nyan-stage {\n  position: relative;\n  z-index: 2;\n  width: 100%;\n  max-width: 440px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 24px;\n}\n.erp-nyan-runner {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  height: 150px;\n  will-change: transform;\n}\n.erp-nyan-rainbow-svg {\n  width: 66%;\n  height: 76px;\n  margin-right: -18px;\n  filter: drop-shadow(0 0 14px rgba(255, 255, 255, 0.35)) drop-shadow(0 0 26px rgba(244, 114, 182, 0.35));\n  transform-origin: right center;\n  flex-shrink: 0;\n}\n.erp-nyan-cat {\n  position: relative;\n  z-index: 2;\n  flex-shrink: 0;\n  filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.5)) drop-shadow(0 0 14px rgba(255, 119, 183, 0.35));\n}\n.erp-nyan-card {\n  position: relative;\n  z-index: 3;\n  width: 100%;\n  max-width: 350px;\n  background: rgba(5, 12, 38, 0.86);\n  border: 2px solid rgba(244, 114, 182, 0.78);\n  border-radius: 22px;\n  padding: 18px 20px;\n  text-align: center;\n  box-shadow: 0 18px 46px rgba(0, 0, 0, 0.6), 0 0 28px rgba(56, 189, 248, 0.4);\n  animation: erpToastIn 0.36s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n\n/* Heavy 4.5s Cosmic Warp Portal Return Transition */\n.erp-nyan-warp {\n  position: absolute;\n  inset: 0;\n  z-index: 10;\n  pointer-events: none;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  opacity: 0;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-warp {\n  opacity: 1;\n}\n.erp-nyan-ring {\n  position: absolute;\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  border: 4px solid #38bdf8;\n  box-shadow: 0 0 36px #f472b6, inset 0 0 28px #38bdf8;\n  opacity: 0;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-ring.r1 {\n  animation: erpWarpRing 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-ring.r2 {\n  border-color: #f472b6;\n  animation: erpWarpRing 1.7s cubic-bezier(0.16, 1, 0.3, 1) 0.55s forwards;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-ring.r3 {\n  border-color: #facc15;\n  animation: erpWarpRing 1.9s cubic-bezier(0.16, 1, 0.3, 1) 1.05s forwards;\n}\n.erp-nyan-flash-core {\n  position: absolute;\n  width: 140px;\n  height: 140px;\n  border-radius: 50%;\n  background: radial-gradient(circle, #ffffff 0%, #38bdf8 35%, #ec4899 65%, transparent 100%);\n  opacity: 0;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-flash-core {\n  animation: erpWarpFlash 4.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;\n}\n.erp-nyan-overlay.is-fading {\n  animation: erpWarpFadeOut 1.1s ease-out forwards;\n}\n#skit-erp-plus-root.is-cosmic-return {\n  animation: erpCosmicDashIn 1.5s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n\n@keyframes erpWarpRing {\n  0% { opacity: 0.95; transform: scale(0.2) rotate(0deg); }\n  100% { opacity: 0; transform: scale(14) rotate(180deg); }\n}\n@keyframes erpWarpFlash {\n  0% { opacity: 0; transform: scale(0.2); }\n  35% { opacity: 0.92; transform: scale(3.5); }\n  65% { opacity: 1; transform: scale(14); }\n  100% { opacity: 0; transform: scale(18); }\n}\n@keyframes erpWarpFadeOut {\n  0% { opacity: 1; }\n  100% { opacity: 0; }\n}\n@keyframes erpCosmicDashIn {\n  0% {\n    opacity: 0.2;\n    transform: scale(1.22);\n    filter: blur(12px) saturate(1.8);\n  }\n  60% {\n    opacity: 1;\n    transform: scale(0.985);\n    filter: blur(0px) saturate(1.15);\n  }\n  100% {\n    opacity: 1;\n    transform: scale(1);\n    filter: blur(0px) saturate(1);\n  }\n}\n\n/* Compact phone landscape ergonomics (placed at end to override base rules cleanly) */\n@media (orientation: landscape) and (max-height: 560px) {\n  .erp-topbar {\n    padding: 8px calc(14px + env(safe-area-inset-right, 0px)) 6px calc(14px + env(safe-area-inset-left, 0px));\n  }\n  .erp-top-avatar {\n    width: 30px;\n    height: 30px;\n    font-size: 11px;\n  }\n  .erp-icon-btn {\n    width: 32px;\n    height: 32px;\n  }\n  .erp-navy-hero {\n    padding: 4px 16px 32px;\n  }\n  .erp-navy-metric {\n    font-size: 20px;\n  }\n  .erp-navy-sub {\n    font-size: 11.5px;\n    margin-bottom: 10px;\n  }\n  .erp-action-tiles {\n    max-width: 440px;\n    gap: 14px;\n  }\n  .erp-action-box {\n    width: 44px;\n    height: 44px;\n    border-radius: 13px;\n  }\n  .erp-sheet {\n    padding: 14px calc(16px + env(safe-area-inset-right, 0px)) 20px calc(16px + env(safe-area-inset-left, 0px));\n  }\n  .erp-app-grid {\n    grid-template-columns: repeat(5, minmax(0, 1fr));\n  }\n  .erp-kv-grid {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n  .erp-bottomnav {\n    height: calc(54px + env(safe-area-inset-bottom, 0px));\n  }\n  .erp-bottom-btn {\n    flex-direction: row;\n    gap: 6px;\n    font-size: 11.5px;\n  }\n  .erp-bottom-icon {\n    width: 32px;\n    height: 32px;\n    border-radius: 10px;\n  }\n  .erp-modal {\n    width: min(620px, 100%);\n    max-height: 92dvh;\n  }\n  .erp-modal-foot {\n    padding: 8px 14px calc(8px + env(safe-area-inset-bottom, 0px));\n  }\n  .erp-receipt-frame {\n    height: 46dvh;\n  }\n}\n\n/* =========================================================================\n   Theme-Synced Animated Top-Left Profile Avatar (~1s-1.8s loops)\n   ========================================================================= */\n.erp-top-avatar[data-av-theme=\"classic\"] {\n  background: radial-gradient(circle at 30% 25%, #2563eb, #0b1e46 80%);\n  border-color: rgba(147, 197, 253, 0.65);\n  box-shadow: 0 0 12px rgba(37, 99, 235, 0.4);\n}\n.erp-top-avatar[data-av-theme=\"apple\"] {\n  background: linear-gradient(145deg, rgba(255, 255, 255, 0.45), rgba(56, 189, 248, 0.28) 52%, rgba(168, 85, 247, 0.28));\n  backdrop-filter: blur(16px) saturate(185%);\n  -webkit-backdrop-filter: blur(16px) saturate(185%);\n  border: 1.5px solid rgba(255, 255, 255, 0.72);\n  color: #0f172a;\n  box-shadow: 0 4px 14px rgba(14, 165, 233, 0.26), inset 0 1px 1px rgba(255, 255, 255, 0.8);\n}\n[data-theme=\"dark\"] .erp-top-avatar[data-av-theme=\"apple\"] {\n  background: linear-gradient(145deg, rgba(30, 41, 59, 0.78), rgba(56, 189, 248, 0.24) 55%, rgba(139, 92, 246, 0.28));\n  border-color: rgba(255, 255, 255, 0.28);\n  color: #f8fafc;\n}\n.erp-top-avatar[data-av-theme=\"apple\"] .erp-av-label {\n  background: rgba(15, 23, 42, 0.24);\n  color: #ffffff;\n}\n.erp-top-avatar[data-av-theme=\"swords\"] {\n  background: radial-gradient(circle at 35% 30%, #1e1b4b, #05060e 84%);\n  border: 1px solid rgba(56, 189, 248, 0.65);\n  box-shadow: 0 4px 12px rgba(56, 189, 248, 0.32);\n}\n.erp-top-avatar[data-av-theme=\"cars\"] {\n  background: radial-gradient(circle at 35% 30%, #2a0a10, #07080d 86%);\n  border: 1px solid rgba(239, 68, 68, 0.62);\n  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);\n}\n.erp-top-avatar[data-av-theme=\"mecha\"] {\n  background: radial-gradient(circle at 35% 30%, #082038, #040912 86%);\n  border: 1px solid rgba(56, 189, 248, 0.55);\n  box-shadow: 0 4px 12px rgba(56, 189, 248, 0.25);\n}\n.erp-top-avatar[data-av-theme=\"ninja\"] {\n  background: radial-gradient(circle at 35% 30%, #111827, #06070b 86%);\n  border: 1px solid rgba(52, 211, 153, 0.48);\n  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.24);\n}\n\n#skit-erp-plus-root.is-minimal .erp-av-stage {\n  display: none;\n}\n\n/* Swords crossing continuously every 1s */\n.erp-av-sword-l {\n  transform-origin: 11px 25px;\n  animation: erpAvSwordL 1s cubic-bezier(0.32, 0.9, 0.45, 1) infinite;\n}\n.erp-av-sword-r {\n  transform-origin: 25px 25px;\n  animation: erpAvSwordR 1s cubic-bezier(0.32, 0.9, 0.45, 1) infinite;\n}\n.erp-av-clash-spark {\n  transform-origin: 18px 18px;\n  animation: erpAvSpark 1s ease-out infinite;\n}\n\n/* Cars Sport Chrono tachometer needle sweep */\n.erp-av-needle {\n  transform-origin: 18px 18px;\n  animation: erpAvTachNeedle 1.1s cubic-bezier(0.35, 0.9, 0.3, 1) infinite;\n}\n\n/* Mecha radar & LIDAR sweep */\n.erp-av-radar {\n  transform-origin: 18px 18px;\n  animation: erpAvSpinMedium 2.4s linear infinite;\n}\n.erp-av-visor {\n  animation: erpAvLidar 1.2s ease-in-out infinite alternate;\n}\n\n/* Ninja precision rotor & chakra */\n.erp-av-shuriken {\n  transform-origin: 18px 18px;\n  animation: erpAvSpinMedium 1s linear infinite;\n}\n.erp-av-chakra {\n  transform-origin: 18px 18px;\n  animation: erpAvPulseScale 1.2s ease-in-out infinite alternate;\n}\n\n/* Apple glass shimmer & orbit */\n.erp-av-apple-ring {\n  transform-origin: 18px 18px;\n  animation: erpAvSpinMedium 2.6s linear infinite;\n}\n.erp-av-apple-sheen {\n  animation: erpAvSheen 1.8s ease-in-out infinite;\n}\n\n/* Classic orbital pulse */\n.erp-av-classic-ring {\n  transform-origin: 18px 18px;\n  animation: erpAvSpinMedium 2s linear infinite;\n}\n.erp-av-classic-pulse {\n  transform-origin: 18px 18px;\n  animation: erpAvPulseScale 1.2s ease-in-out infinite alternate;\n}\n\n@keyframes erpAvSwordL {\n  0%, 100% { transform: rotate(-24deg) translate(-1.5px, 1px); }\n  45%, 56% { transform: rotate(6deg) translate(1px, -1px); }\n}\n@keyframes erpAvSwordR {\n  0%, 100% { transform: rotate(24deg) translate(1.5px, 1px); }\n  45%, 56% { transform: rotate(-6deg) translate(-1px, -1px); }\n}\n@keyframes erpAvSpark {\n  0%, 38% { opacity: 0; transform: scale(0.2); }\n  48% { opacity: 0.95; transform: scale(1.1); }\n  72%, 100% { opacity: 0; transform: scale(0.2); }\n}\n@keyframes erpAvTachNeedle {\n  0% { transform: rotate(-55deg); }\n  55% { transform: rotate(42deg); }\n  75% { transform: rotate(28deg); }\n  100% { transform: rotate(-55deg); }\n}\n@keyframes erpAvLidar {\n  0% { transform: translateY(-6px); opacity: 0.5; }\n  100% { transform: translateY(6px); opacity: 1; }\n}\n@keyframes erpAvSpinMedium {\n  from { transform: rotate(0deg); }\n  to { transform: rotate(360deg); }\n}\n@keyframes erpAvPulseScale {\n  from { transform: scale(0.9); opacity: 0.5; }\n  to { transform: scale(1.04); opacity: 0.95; }\n}\n@keyframes erpAvSheen {\n  0% { transform: translateX(-22px) rotate(25deg); opacity: 0; }\n  45% { opacity: 0.55; }\n  100% { transform: translateX(30px) rotate(25deg); opacity: 0; }\n}\n";

// === bg-art.js ===
(function (root) {
  var ERP = (root.SKIT_ERP = root.SKIT_ERP || {});
  ERP.ANIME_ART = {
    cars: 'data:image/jpeg;base64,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',
    mecha: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAcFBgYGBQcGBgYICAcJCxIMCwoKCxcQEQ0SGxccHBoXGhkdISokHR8oIBkaJTIlKCwtLzAvHSM0ODQuNyouLy7/2wBDAQgICAsKCxYMDBYuHhoeLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi7/wAARCAQAAkADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD579KKKKsgKKDRQAUUUUAFFFFABRRRQAe9HWiigApKWigA4ooooGFHfpRQKBCUvaiigA9qQUUtACUo6UUUAFJ+FKaDQAUde1JS0AJRRRQAo5FB60dqOaAClpBS0AJRRQKAFpKWkoAX60UlFABR7UUUAFL0NJRQAd6KB1ooAWikpTQAUlLSUAFFFLQAUhpTSUAFHUUUtACUv0pPxozQAUUUUDCiig+9Ahe1Aoo7UAHaiijpQAUfhQaWgApaSigBwpwNNFKKAIqKKKAD60GjvRQAUUUUAFJS0dqAEzS0Ud6AEpaKKACiiigBRSH9KKDQAlLSUvrQMKKBQaBCGl70UUAJR1pe9IaACg9aKKADrS0YpKBi0UUUCCilpKAFFFFJQAtFJRQAUtJQKAFNJRQKACiiigAoooFAB9aKKBQAUtFJQAfhRS0lABS0nNFABRRRQAUtFFACUGjNJ1oAKXtSYpe9AxKWiigBaTNFFAhaKKKAAUtJSigAoFFFAC04U0U4UARdqKPwooGFJRRQIWikooAWiiigAo70UlAC0UnFFAC0UlFAC0UUdqAEoopaBhRRRQIKKKOKBhRSdaD0oAKO9FFAC0cUlL05oEBopKWgAooozQAUUcUCgAopKKAFooooGGaDR3ooEFHejvRQAUUfWigAoopaACkpaBQAUnWlo6UAJS0ZzSUABooooAKWko7UAFJRRQMWiiigQUUUe1AxaSjNHFAC0UlLQIKWkFAoAWlpPpS/hQAo6UopBSigCIdKKXrSUAFHaj+VFABRxR9aKACiiigAooooAKKOlFABRSUUAFFFLQMKKKUUCCijrSUAFFFFABSUvaigBDS0UUDDAoNFJQAtFBoxQIKBQO1BoAKBRRQAUUdqKAFxSUpoFACUUtJQAUUUtACUtJS0AJRS0ZoAT8aBS0nfNAxaKKSgQUUUUAGKKWkoAKKPWg0AFFFHagAooFFAAaKKKBh9KKKUUCCjijtRQAUopKUUAFLSUtACilHNJSigCKiiigAoo/SigAooooAM0Gj8KKADPeiiigAooooASilooGJR+FLRQIP6UtJS0AFGKSlNAxKKWkP0oEFFFFABRRRQAcUUUUAFFFFABRRRQAUUUUAJS4paAKAEpaKKACiiigAooFLQAlHtRRQAUlLRQAlFLSGgAooooAKKKWgBKWikoAKKKKAExRS0cUAFHNH4UGgA+lFFAoAKXPHtRR3oAKKKBQACl4xRSigAoopaAAUopKdQBCOlFHajNABSikooAWkoooAKKBRQAdaKKKAAUUUUAHeiigUAL2oooxQAUUUUAFFJS0AFJSmk7UAFFFFACikoooAKKKKACijmjtQAtJRRQAc0tJSmgBD9aUUYooAKKKKACiigUALzRRRxQAlFBooAKKKKACiiigA/Giij8qACkpaKACkpaSgAFGKKKACloxSUALSUUnWgBcUtJRigBaCMUlL/ACoAKO9FKKAFo+lBoFAC0UUdaACnCminigCEHNJS9qSgAo7UUUAFLRRQAlFFFAwpaKKBBSUtJQAUopKWgYUUGkoEFFFFAxaKOaKBAaSlNJQAUUdaKACkpaKACiij6UAFFFLQAlLRRQAUdqSl7UAFFL2pD0oAKKKKAFFFFFABSUfWl+tACUY9qXApaAG4op30oNADaKWg0AJRRRQAUUUUAJRRRQAGiiigBaSg0UABFHeiigBaKKKACgUlKKBiilo7UUCCilpOKACilpAc0AOFOWmCnigCGigdKKBhSUtJ+FABS0lLQAlAopRQAUUUUCEo70HrRQMKXikpaBCUUtJQMMCijFLQACiiigQUlLSGgYUUlFAC0UCigQEUfhS49qMUDCijtRQIKKKAKADFKKMUUAFFFGKAAijGKMUtACUUtJ1oAKBS4pPwoAWikpcUAFFFFABx60Uv4UmKAE70lOxSUAJQelFL2oATFJinYpKACiikoAKKKMUDCjvRR1oELRRRQMBSigdaWgAFLRRQIKKKKACkpelFAC06kHNLQBDRRRQMDRRRQAUUUUCCilpKACiiigBKWiigAoooNAxKKKWgQUUUUAFFAooASlopelAxtHTpS0d+9AgpBS0UAHNH0oFLQAlFLiigBMUtFLQAnelooFACUtGKAKBicUtLQBQITFGKXFFADaWilxmgYlBpSKMUCEo5o70UAFFFA+lAC02looATFHFKePekoAKPxpcUUANoxTsUYoAbiilxRQMSilxSUCDFKBQKWgBMYp1JS0AFJS0lABS0UCgBaKKSgBRThTRSigCKg0UlAxaKKKAFopKWgQlFFFAC02nUnagAHvRx60d+tBoAKOaQUtABRRRQAdqKWkoABRRRQAUd6KKACiij8KACijFLQAAU4gUgxQelAAaSiigApQPakAp1ABRRilxQA2gU7FGKAEop2BSUCEopcUYFAxO9FLijFAXEoxSke9GKAG4NLS4oxmgLiUlLijpQFwpKWigBDQBxS4ooATiloooEFFFFABRRQaAG0nelNJ3oGPHSgUCigApaTrRQIKKWkoGFFLRQACiikoAWlpKBQBHSUtFAxKWk6UtABS/jSUUCFpKKO1ABS0UlABS4xRSd6ACiilNACYpaSigApKWkoAWikpaAClApKWgBKWg0uKAE/Glo7UUAJRR7UUAFGKO9OA4oAKWk5o7UALS0lLQIWik+lLQFhKUCilouAmOlJjinUYoENpaDRinYBKKKAaQwNFLSd6ADBopaKAGminGmmgAFKRxSUGgEJRxRS8dKAEzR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',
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
    versionCode: 11,
    versionName: '1.3.2',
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

  function checkPreClassNotifications(routine, alertsEnabled, onInAppNotify) {
    if (!alertsEnabled || !routine || !routine.length) return;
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
      // Trigger 4 minutes before class starts (0 < diff <= 4)
      if (diff > 0 && diff <= 4) {
        const key = `skit_erp_notified_${dateStamp}_${slot.time}_${slot.subject}`;
        if (localStorage.getItem(key)) return;
        localStorage.setItem(key, '1');

        const title = `Next Class in ${diff} min: ${slot.subject}`;
        const body = `Venue: ${slot.room || 'Check Timetable'} · ${slot.time}${slot.faculty ? ` (${slot.faculty})` : ''}`;
        fireSystemNotification(title, body, key);
        if (typeof onInAppNotify === 'function') onInAppNotify(`${title} (${slot.room || 'Venue TBA'})`);
      }
    });
  }

  function syncAndroidNativeAlarms(routine, alertsEnabled) {
    if (!root.SKITAndroid || typeof root.SKITAndroid.scheduleClassAlert !== 'function') return;
    if (!alertsEnabled || !routine || !routine.length) return;
    const todayName = getRealTodayName();
    const todayRow = routine.find((r) => r.day.toUpperCase() === todayName);
    if (!todayRow) return;

    const now = new Date();
    const nowMs = now.getTime();
    todayRow.slots.forEach((slot, idx) => {
      const range = parseTimeRange(slot.time);
      if (!range) return;
      const startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), Math.floor(range.startMin / 60), range.startMin % 60, 0, 0);
      const triggerAtMs = startDate.getTime() - 4 * 60 * 1000;
      if (triggerAtMs > nowMs) {
        const title = `Next Class in 4 min: ${slot.subject}`;
        const body = `Venue: ${slot.room || 'Check Timetable'} · ${slot.time}${slot.faculty ? ` (${slot.faculty})` : ''}`;
        try {
          root.SKITAndroid.scheduleClassAlert(title, body, triggerAtMs, 2000 + idx);
        } catch (_) {}
      }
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
      const percentage = newTotal > 0 ? (newPresent / newTotal) * 100 : 0;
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
    const aggPct = aggTotal > 0 ? (aggPresent / aggTotal) * 100 : 0;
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
    const simMode = ctx.ui.simClock || 'live';
    const expanded = !!ctx.ui.routineAlertsExpanded;

    return `
      <div class="erp-card" style="padding:12px 14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;">
            <span style="display:inline-flex;align-items:center;gap:4px;">
              <i class="erp-dot-color" style="background:#10b981"></i>
              <i class="erp-dot-color" style="background:#f59e0b"></i>
              <i class="erp-dot-color" style="background:#ef4444"></i>
            </span>
            <span style="font-size:12.5px;font-weight:700;color:var(--text);">Live Status &amp; 4-Min Venue Alerts</span>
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
              Lock-screen notification fires <b>4 min before every class</b> with subject &amp; venue (${perm === 'granted' ? 'Notification permission granted' : perm === 'denied' ? 'Blocked in browser settings' : 'Tap Enable Alerts to allow'}).
            </p>

            <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between;">
              <div class="erp-tabs" style="margin:0;padding:0;">
                ${[['live', 'Live Clock'], ['10m', 'Test 10m'], ['2m', 'Test 2m'], ['started', 'Test Live']].map(([id, lbl]) => `
                  <button class="erp-tab ${simMode === id ? 'active' : ''}" style="padding:5px 10px;font-size:11px;" data-set-state="simClock:${id}">${lbl}</button>
                `).join('')}
              </div>
              <button class="erp-btn erp-btn-sm" data-test-notif>Test Lock-Screen Alert</button>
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
    const attVal = attMatch ? `${attMatch[1]}%` : '--';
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
      ? `${calcResult.summary.percentage.toFixed(1)}%`
      : (aggMatch ? `${aggPct}%` : 'N/A');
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

            <button class="erp-btn erp-btn-primary erp-btn-block" type="button" data-calc-attendance>Update Calculation</button>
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
                `${calcResult.summary.percentage.toFixed(1)}%`,
                `${calcResult.summary.present}/${calcResult.summary.total}`
              ) : `<div style="font-size:20px;font-weight:800;margin-bottom:4px;">${calcResult.summary.percentage.toFixed(1)}% <span style="font-size:12.5px;font-weight:600;color:var(--text-subtle);">(${calcResult.summary.present}/${calcResult.summary.total})</span></div>`}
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
                      display: `${s.percentage.toFixed(1)}%`,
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
                      <span class="erp-pill ${s.action.actionType === 'TO_TAKE' ? 'danger' : 'success'}">${s.percentage.toFixed(1)}%</span>
                    </div>
                    <div class="erp-item-meta" style="margin-bottom:8px;">
                      <span style="font-weight:700;color:${s.action.actionType === 'TO_TAKE' ? 'var(--danger)' : 'var(--success)'}">${esc(s.action.label)}</span>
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
              ${ERP.Charts.donut(
                [
                  { label: 'Present', value: aggPct || 0, display: `${aggPct}%`, color: aggPct >= 75 ? '#10b981' : '#f59e0b' },
                  { label: 'Remaining', value: Math.max(0, 100 - aggPct), display: `${Math.max(0, 100 - aggPct)}%`, color: '#cbd5e1' }
                ],
                aggMatch ? `${aggPct}%` : '—',
                'Target 75%'
              )}
            </div>
          ` : ''}
          <div class="erp-card">
            ${table.rows.length ? `
              <div class="erp-table-wrap"><table class="erp-table">
                <thead><tr>${table.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
                <tbody>${table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c.text)}</td>`).join('')}</tr>`).join('')}</tbody>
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
                  <div class="erp-item-title">4-Min Class Venue Alerts</div>
                  <div class="erp-item-meta">Lock-screen notification before each class</div>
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
          const repoVal = ctx.updateRepo || upMeta.defaultRepo || '';
          const rem = u.remote || null;
          const pct = Math.max(0, Math.min(100, Number(u.progress) || 0));
          return `
            <div class="erp-card">
              <div class="erp-card-header">
                <h3 class="erp-card-title">${ERP.icon('download', 16)} App Updates</h3>
                <span class="erp-pill ${u.available ? 'primary' : ''}">v${esc(upMeta.versionName)}${u.available && rem ? ` → v${esc(rem.versionName)}` : ''}</span>
              </div>
              <div class="erp-list" style="margin-bottom:10px;">
                <div class="erp-list-item">
                  <div class="erp-item-main">
                    <div class="erp-item-title">${u.available && rem ? `Update Available: v${esc(rem.versionName)}` : (u.checking ? 'Checking repository...' : 'Check GitHub Repo for Updates')}</div>
                    <div class="erp-item-meta">${esc(u.statusText || (rem && rem.notes) || (repoVal ? `Source: ${repoVal}` : 'Set GitHub repo (owner/repo) to receive live app updates'))}</div>
                  </div>
                  <button class="erp-btn erp-btn-sm ${u.checking ? '' : 'erp-btn-primary'}" type="button" data-check-update ${u.checking ? 'disabled' : ''}>${u.checking ? 'Checking...' : 'Check Now'}</button>
                </div>
              </div>
              ${u.available ? `
                <button class="erp-btn erp-btn-primary erp-btn-block" type="button" data-install-update style="margin-bottom:10px;">
                  ${ERP.icon('download', 15)} Download Update v${esc((rem && rem.versionName) || '')}
                </button>
              ` : ''}
              <div style="display:flex;gap:8px;align-items:center;">
                <input id="erp-update-repo-input" class="erp-input" type="text" placeholder="username/SKIT-ERP-Plus" value="${esc(repoVal)}" data-bind-input="updateRepoDraft" style="flex:1;">
                <button class="erp-btn erp-btn-sm" type="button" data-save-update-repo>Save Repo</button>
              </div>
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
    document.documentElement.classList.toggle('is-minimal', !!State.minimalMode);

    localStorage.setItem('skit_erp_theme_mode', State.themeMode);
    localStorage.setItem('skit_erp_theme', resolved);
    localStorage.setItem('skit_erp_theme_palette', palette);
    localStorage.setItem('skit_erp_anime_style', animeStyle);
    localStorage.setItem('skit_erp_wallpaper', State.wallpaperId || '');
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
    const repoSlug = parseRepoSpec(State.updateRepo || (ERP.APP_UPDATE && ERP.APP_UPDATE.defaultRepo));
    if (!repoSlug) {
      if (manual) toast('Enter your GitHub repo (owner/repo) in Settings -> App Updates');
      State.updateState = { ...State.updateState, checking: false, statusText: 'Repository not configured yet.' };
      if (manual) render();
      return null;
    }
    const branch = (ERP.APP_UPDATE && ERP.APP_UPDATE.branch) || 'main';
    const curCode = Number((ERP.APP_UPDATE && ERP.APP_UPDATE.versionCode) || 1);
    const curName = String((ERP.APP_UPDATE && ERP.APP_UPDATE.versionName) || '1.0.0');
    State.updateState = { ...State.updateState, checking: true, statusText: 'Checking GitHub repository...' };
    if (manual) render();
    try {
      const url = `https://raw.githubusercontent.com/${repoSlug}/${branch}/version.json?t=${Date.now()}`;
      const res = await fetch(url, { cache: 'no-store' });
      if (!res || !res.ok) throw new Error(`HTTP ${(res && res.status) || 'error'}`);
      const data = await res.json();
      const remoteCode = Number(data.versionCode || 0);
      const remoteName = String(data.versionName || '');
      const isNewer = (remoteCode > curCode) || (remoteCode === curCode && remoteName && remoteName !== curName);
      const apkUrl = data.apkUrl || `https://github.com/${repoSlug}/raw/${branch}/SKIT-ERP-Plus.apk`;
      const remObj = {
        versionCode: remoteCode,
        versionName: remoteName || `Build ${remoteCode}`,
        apkUrl,
        notes: data.notes || data.releaseNotes || 'New update available from GitHub.',
        publishedAt: data.publishedAt || ''
      };
      if (isNewer) {
        State.updateState = {
          ...State.updateState,
          checking: false,
          available: true,
          status: 'available',
          statusText: `Update v${remObj.versionName} ready to install`,
          remote: remObj
        };
        if (State.updateState.notifiedVersion !== remObj.versionName) {
          State.updateState.notifiedVersion = remObj.versionName;
          toast(`Update v${remObj.versionName} available — tap Bell to install!`);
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
    State.updateState = { ...u, status: 'available', progress: 100, statusText: 'Opening download in browser — tap Open & Update when done.' };
    render();
    if (root.SKITAndroid && typeof root.SKITAndroid.openExternalUrl === 'function') {
      try {
        root.SKITAndroid.openExternalUrl(u.remote.apkUrl);
        return;
      } catch (_) {}
    }
    window.open(u.remote.apkUrl, '_blank', 'noopener');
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
  function setOnlineState(online) {
    const next = !!online;
    if (State.isOnline !== next) {
      State.isOnline = next;
      render();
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
              ERP.Schedule.syncAndroidNativeAlarms(State.data.routine, State.alertsEnabled);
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
        ERP.Schedule.syncAndroidNativeAlarms(State.data.routine, State.alertsEnabled);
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
    loadRouteData(routeId);
    const mainEl = document.querySelector('#skit-erp-plus-root .erp-main');
    if (mainEl) mainEl.scrollTo({ top: 0, behavior: 'smooth' });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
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
          <div style="font-size:12px;color:var(--text-muted);margin-bottom:8px;">${esc(rem.notes || 'Tap below to download the latest APK update from GitHub in your browser.')}</div>
          <button class="erp-btn erp-btn-primary erp-btn-sm erp-btn-block" type="button" data-install-update>
            ${ERP.icon('download', 14)} Download Update v${esc(rem.versionName)}
          </button>
        </div>
      ` : ''}

      <div class="erp-card" style="padding:11px 13px;margin-bottom:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="min-width:0;">
            <div class="erp-item-title" style="font-size:13.5px;">4-Min Class Venue Alerts</div>
            <div class="erp-item-meta">${State.alertsEnabled ? 'Active · Notifies 4 min before each class' : 'Paused · Tap switch to enable'}</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
            <button class="erp-btn erp-btn-sm" type="button" data-test-notif>Test</button>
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

  function renderModal() {
    if (!State.modal) return '';
    const m = State.modal;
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
          <circle cx="18" cy="18" r="15" stroke="rgba(253,164,175,0.22)" stroke-width="0.9"/>
          <g class="erp-av-sword-l">
            <path d="M9.5 27.5L25.5 8.5" stroke="#f8fafc" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M8.5 23.5L12.5 26.8" stroke="#eab308" stroke-width="1.4" stroke-linecap="round"/>
          </g>
          <g class="erp-av-sword-r">
            <path d="M26.5 27.5L10.5 8.5" stroke="#f43f5e" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M27.5 23.5L23.5 26.8" stroke="#eab308" stroke-width="1.4" stroke-linecap="round"/>
          </g>
          <circle class="erp-av-clash-spark" cx="18" cy="18" r="2.6" fill="#fef08a"/>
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
    if ((routeChanged || tabChanged) && !State.minimalMode) {
      routeAnimUntil = nowTs + 280;
      setTimeout(() => {
        const m = document.getElementById('skit-erp-plus-root');
        if (m && Date.now() >= routeAnimUntil) m.classList.remove('is-route-anim');
      }, 290);
    }
    const curModalType = State.modal ? State.modal.type : null;
    const modalChanged = !!curModalType && curModalType !== lastAnimModal;
    if (modalChanged && !State.minimalMode) {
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
    mount.classList.toggle('is-route-anim', !State.minimalMode && nowTs < routeAnimUntil);
    mount.classList.toggle('is-modal-anim', !State.minimalMode && nowTs < modalAnimUntil);
    const showKatanaSlash = (routeChanged || tabChanged) && State.themePalette === 'anime' && !State.minimalMode;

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
          heroTiles: State.heroTiles,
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
      const t = e.target.closest('[data-route],[data-google-nav],[data-check-update],[data-install-update],[data-save-update-repo],[data-toggle-theme],[data-set-theme-mode],[data-set-palette],[data-set-anime-style],[data-set-wallpaper],[data-toggle-minimal],[data-toggle-google-workspace],[data-delete-notice],[data-restore-notices],[data-open-modal],[data-close-modal],[data-set-state],[data-toggle-state],[data-copy],[data-open-notice],[data-open-msg],[data-open-receipt],[data-receipt-download],[data-receipt-share],[data-load-folder],[data-classic-toggle],[data-toggle-alerts],[data-test-notif],[data-select-tile-slot],[data-assign-tile],[data-reset-tiles],[data-refresh-route],[data-calc-attendance],[data-toggle-calc],[data-check-network]');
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
          toast(perm === 'granted' ? '4-min pre-class venue alerts enabled!' : 'In-app alerts ON (allow browser notifications for lock screen)');
        } else {
          State.alertsEnabled = false;
          localStorage.setItem('skit_erp_alerts', '0');
          toast('4-min class alerts paused.');
        }
        return render();
      }
      if (t.hasAttribute('data-test-notif')) {
        const perm = await ERP.Schedule.requestAlertPermission();
        const routine = State.data.routine || [];
        const todayName = ERP.UI.todayWeekdayName();
        const row = routine.find((r) => r.day.toUpperCase() === todayName) || routine[0];
        const sampleSlot = (row && row.slots[0]) || { subject: 'Next Scheduled Class', room: 'Check Timetable', time: 'Upcoming', faculty: '' };
        const title = `Next Class in 4 min: ${sampleSlot.subject}`;
        const body = `Venue: ${sampleSlot.room || 'TBA'} · ${sampleSlot.time}`;
        const sent = await ERP.Schedule.fireSystemNotification(title, body, `test-${Date.now()}`);
        toast(sent ? `Lock-screen alert sent (${sampleSlot.room})!` : `${title} — ${body}`);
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
        if (!State.minimalMode && State.themePalette === 'anime') spawnAnimeTransitionFx(styleId);
        return;
      }
      if (t.hasAttribute('data-set-wallpaper')) {
        State.wallpaperId = t.getAttribute('data-set-wallpaper') || State.animeStyle || 'swords';
        const wp = (ERP.ANIME_STYLES || []).find((w) => w.id === State.wallpaperId);
        toast(`Wallpaper: ${wp ? wp.name : 'Own'}`);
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
      if (t.hasAttribute('data-save-update-repo')) {
        const inp = document.getElementById('erp-update-repo-input');
        const rawVal = (inp && inp.value) || State.ui.updateRepoDraft || '';
        const slug = parseRepoSpec(rawVal);
        if (!slug) {
          toast('Enter valid GitHub repo like username/repo or full URL');
          return;
        }
        State.updateRepo = slug;
        localStorage.setItem('skit_erp_update_repo', slug);
        toast(`Saved update repo: ${slug}`);
        await checkForAppUpdate(true);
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
        if (State.themeMode === 'auto') syncSysTheme();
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

    // Start 15s live ticker for Green/Yellow/Red class colors + 4-min lock-screen notifications + 2.5m session keep-alive
    if (State.isLive && !root.__SKIT_TICKER__) {
      let kaCounter = 0;
      const tick = () => {
        checkConnectivity();
        kaCounter += 1;
        if (kaCounter >= 10) {
          kaCounter = 0;
          keepSessionAlive(true);
        }
        const routine = State.data.routine || [];
        ERP.Schedule.checkPreClassNotifications(routine, State.alertsEnabled, (msg) => toast(msg));
        if ((State.route === 'dashboard' || State.route === 'routine') && !State.modal) {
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
