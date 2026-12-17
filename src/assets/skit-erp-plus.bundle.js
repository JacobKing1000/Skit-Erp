(function () {
  var INLINE_CSS = ":root {\n  --studio-bg: #e2e8f0;\n  --navy: #040d2e;\n  --navy-2: #091747;\n  --navy-tile: rgba(255, 255, 255, 0.11);\n  --navy-border: rgba(255, 255, 255, 0.14);\n  --electric: #0066ff;\n  --electric-hover: #0052cc;\n  --electric-soft: #eaf2ff;\n  --bar-muted: #cbd5e1;\n\n  --bg: #f4f7fc;\n  --bg-elev: #ffffff;\n  --bg-soft: #f8fafd;\n  --bg-muted: #e6ecf5;\n  --text: #0b132b;\n  --text-muted: #475569;\n  --text-subtle: #64748b;\n  --border: #e5eaf3;\n\n  --primary: #0066ff;\n  --primary-hover: #0052cc;\n  --primary-soft: rgba(0, 102, 255, 0.1);\n  --accent: #0ea5e9;\n  --accent-soft: rgba(14, 165, 233, 0.12);\n  --danger: #ef4444;\n  --danger-soft: rgba(239, 68, 68, 0.12);\n  --warn: #f59e0b;\n  --warn-soft: rgba(245, 158, 11, 0.13);\n  --success: #10b981;\n  --success-soft: rgba(16, 185, 129, 0.13);\n\n  --shadow-phone: 0 24px 64px rgba(4, 13, 46, 0.22);\n  --shadow-sm: 0 2px 8px rgba(11, 19, 43, 0.05);\n  --shadow-md: 0 12px 28px rgba(11, 19, 43, 0.12);\n  --radius: 20px;\n  --radius-sm: 12px;\n  --bottombar-h: 72px;\n}\n\n[data-theme=\"dark\"] {\n  --studio-bg: #000000;\n  --navy: #000000;\n  --navy-2: #09090b;\n  --navy-tile: rgba(255, 255, 255, 0.08);\n  --navy-border: rgba(255, 255, 255, 0.13);\n  --bg: #000000;\n  --bg-elev: #0b0b0e;\n  --bg-soft: #141418;\n  --bg-muted: #1e1e24;\n  --text: #ffffff;\n  --text-muted: #d4d4d8;\n  --text-subtle: #a1a1aa;\n  --border: rgba(255, 255, 255, 0.11);\n  --electric-soft: rgba(0, 102, 255, 0.2);\n  --bar-muted: #27272a;\n  --shadow-phone: 0 24px 64px rgba(0, 0, 0, 0.85);\n  --shadow-sm: 0 2px 10px rgba(0, 0, 0, 0.45);\n  --shadow-md: 0 14px 32px rgba(0, 0, 0, 0.7);\n}\n\n[data-theme=\"dark\"] #skit-erp-plus-root {\n  border-color: #1c1c21;\n}\n\n[data-theme=\"dark\"] .erp-sheet {\n  border-top: 1px solid rgba(255, 255, 255, 0.11);\n}\n\n[data-theme=\"dark\"] .erp-card-dark {\n  background: linear-gradient(155deg, #0b0b0e, #000000);\n}\n\n[data-theme=\"dark\"] .erp-toast {\n  background: #141418;\n  border: 1px solid rgba(255, 255, 255, 0.14);\n}\n\nbody.skit-erp-plus-active > :not(#skit-erp-plus-root):not(.erp-toast-wrap):not(.erp-anime-slash):not(.erp-nyan-overlay) {\n  display: none !important;\n}\n\n.erp-sync-bar {\n  height: 2.5px;\n  width: 100%;\n  background: linear-gradient(90deg, transparent, var(--electric), #38bdf8, transparent);\n  background-size: 200% 100%;\n  animation: erpSyncSlide 1.1s linear infinite;\n}\n\n@keyframes erpSyncSlide {\n  0% { background-position: 200% 0; }\n  100% { background-position: -200% 0; }\n}\n\n#skit-erp-plus-root,\n#skit-erp-plus-root * {\n  box-sizing: border-box;\n  -webkit-tap-highlight-color: transparent;\n  scrollbar-width: none;\n  -ms-overflow-style: none;\n}\n\n#skit-erp-plus-root::-webkit-scrollbar,\n#skit-erp-plus-root *::-webkit-scrollbar,\nhtml::-webkit-scrollbar,\nbody::-webkit-scrollbar {\n  display: none;\n  width: 0;\n  height: 0;\n}\n\nhtml, body {\n  margin: 0;\n  padding: 0;\n  background: var(--studio-bg);\n  color: var(--text);\n  font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Display\", \"Segoe UI\", Roboto, \"Inter\", sans-serif;\n  line-height: 1.4;\n  overflow-x: hidden;\n}\n\n/* Phone-sized mobile app shell centered on larger viewports */\n#skit-erp-plus-root {\n  height: 100dvh;\n  width: 100%;\n  max-width: 440px;\n  margin: 0 auto;\n  background: var(--bg);\n  color: var(--text);\n  display: flex;\n  flex-direction: column;\n  position: relative;\n  overflow: hidden;\n  box-shadow: var(--shadow-phone);\n}\n\n#skit-erp-plus-root.is-wide {\n  max-width: 1020px;\n}\n\n@media (min-width: 520px) and (pointer: fine) and (min-height: 580px) {\n  body {\n    padding: 14px 0;\n  }\n  #skit-erp-plus-root {\n    height: calc(100dvh - 28px);\n    border-radius: 34px;\n    overflow: hidden;\n    border: 6px solid #0f172a;\n  }\n}\n\n/* Full-bleed responsive layout on touch devices & phone landscape */\n@media (pointer: coarse), (max-height: 580px) {\n  body {\n    padding: 0;\n  }\n  #skit-erp-plus-root {\n    max-width: 100%;\n    height: 100dvh;\n    border: none;\n    border-radius: 0;\n    box-shadow: none;\n  }\n}\n\n.erp-ico {\n  flex-shrink: 0;\n  display: inline-block;\n  vertical-align: middle;\n}\n\n/* Midnight Navy Top App Header (inspired by reference screenshot) */\n.erp-topbar {\n  background: var(--navy);\n  color: #ffffff;\n  padding: 14px 16px 10px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  flex-shrink: 0;\n}\n\n.erp-topbar-left {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n  flex: 1;\n}\n\n.erp-top-avatar {\n  position: relative;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  background: linear-gradient(135deg, #1d72ff, #0ea5e9);\n  color: #fff;\n  font-weight: 800;\n  font-size: 13px;\n  display: grid;\n  place-items: center;\n  border: 2px solid rgba(255, 255, 255, 0.25);\n  cursor: pointer;\n  flex-shrink: 0;\n  overflow: hidden;\n  padding: 0;\n}\n\n.erp-av-stage {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  z-index: 1;\n}\n\n.erp-av-stage svg {\n  width: 100%;\n  height: 100%;\n  display: block;\n}\n\n.erp-av-label {\n  position: relative;\n  z-index: 2;\n  font-size: 11px;\n  font-weight: 900;\n  letter-spacing: 0.02em;\n  line-height: 1;\n  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.92), 0 0 8px rgba(0, 0, 0, 0.78);\n  padding: 2px 4px;\n  border-radius: 6px;\n  background: rgba(8, 10, 18, 0.34);\n}\n\n.erp-top-avatar img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n\n.erp-top-title {\n  font-size: 16px;\n  font-weight: 700;\n  color: #ffffff;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.erp-topbar-actions {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-shrink: 0;\n}\n\n.erp-icon-btn {\n  position: relative;\n  width: 36px;\n  height: 36px;\n  border-radius: 12px;\n  border: 1px solid var(--navy-border);\n  background: var(--navy-tile);\n  color: #ffffff;\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n\n.erp-icon-btn:hover {\n  background: rgba(255, 255, 255, 0.2);\n}\n\n.erp-icon-btn-light {\n  border: 1px solid var(--border);\n  background: var(--bg-soft);\n  color: var(--text);\n}\n\n.erp-badge-count {\n  position: absolute;\n  top: -4px;\n  right: -4px;\n  min-width: 17px;\n  height: 17px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background: #ef4444;\n  color: #fff;\n  font-size: 10px;\n  font-weight: 800;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border: 2px solid var(--navy);\n}\n.erp-notif-btn.active {\n  background: var(--electric);\n  border-color: transparent;\n  color: #ffffff;\n}\n.erp-notif-badge {\n  position: absolute;\n  top: -4px;\n  right: -4px;\n  min-width: 16px;\n  height: 16px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background: #ef4444;\n  color: #ffffff;\n  font-size: 9.5px;\n  font-weight: 800;\n  line-height: 16px;\n  text-align: center;\n  border: 1.5px solid var(--navy);\n  pointer-events: none;\n}\n\n#skit-erp-plus-root.is-workspace .erp-main {\n  padding: 0 !important;\n  overflow: hidden !important;\n  display: flex;\n  flex-direction: column;\n}\n.erp-gwrap-shell {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  background: var(--bg);\n}\n.erp-gwrap-bar {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  padding: 5px 10px;\n  background: var(--bg-elev);\n  border-bottom: 1px solid var(--border);\n}\n.erp-gwrap-left {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  flex: 1;\n  overflow: hidden;\n}\n.erp-gwrap-title {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.erp-gwrap-zoom {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n}\n.erp-gwrap-zoom .erp-btn-sm {\n  padding: 4px 7px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.erp-gwrap-actions {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  flex-shrink: 0;\n}\n.erp-gwrap-bar .is-dim {\n  opacity: 0.45;\n  pointer-events: none;\n}\n.erp-gwrap-stage {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--bg);\n}\n[data-palette=\"apple\"] .erp-gwrap-bar {\n  background: rgba(255, 255, 255, 0.72);\n  backdrop-filter: blur(20px) saturate(180%);\n  -webkit-backdrop-filter: blur(20px) saturate(180%);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-gwrap-bar {\n  background: rgba(15, 23, 42, 0.76);\n}\n[data-palette=\"anime\"] .erp-gwrap-bar {\n  border-bottom: 1px solid var(--border);\n}\n@media (max-width: 480px) {\n  .erp-gwrap-actions .erp-pill {\n    display: none;\n  }\n}\n\n.erp-mode-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 9px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 700;\n  background: var(--navy-tile);\n  color: #dbeafe;\n  border: 1px solid var(--navy-border);\n  cursor: pointer;\n  white-space: nowrap;\n}\n\n.erp-mode-pill.is-live {\n  background: rgba(16, 185, 129, 0.22);\n  color: #6ee7b7;\n  border-color: rgba(16, 185, 129, 0.4);\n}\n\n.erp-mode-pill.is-offline {\n  background: rgba(239, 68, 68, 0.2);\n  color: #fca5a5;\n  border-color: rgba(239, 68, 68, 0.4);\n}\n\n.erp-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n}\n\n/* Main Scrollable Phone Stage */\n.erp-main {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  overflow-y: auto;\n  overflow-x: hidden;\n  -webkit-overflow-scrolling: touch;\n  background: var(--bg);\n  scrollbar-width: none;\n}\n\n/* Midnight Navy Hero Section above the curved sheet */\n.erp-navy-hero {\n  background: var(--navy);\n  color: #ffffff;\n  padding: 8px 18px 42px;\n  margin-bottom: -24px;\n  text-align: center;\n  flex-shrink: 0;\n}\n\n.erp-navy-eyebrow {\n  font-size: 12px;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.65);\n  margin-bottom: 4px;\n}\n\n.erp-navy-metric {\n  font-size: 30px;\n  font-weight: 800;\n  letter-spacing: -0.03em;\n  color: #ffffff;\n  margin: 0 0 4px;\n  font-variant-numeric: tabular-nums;\n}\n\n.erp-navy-sub {\n  font-size: 12.5px;\n  color: rgba(255, 255, 255, 0.72);\n  margin-bottom: 18px;\n}\n\n/* Reference-style 3-4 Square Translucent Quick Action Tiles */\n.erp-action-tiles {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 10px;\n  max-width: 360px;\n  margin: 0 auto;\n}\n\n.erp-action-tile {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  background: transparent;\n  border: none;\n  color: #ffffff;\n  font-size: 11.5px;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 0;\n}\n\n.erp-action-tile > span:last-child {\n  color: rgba(255, 255, 255, 0.92);\n}\n\n.erp-action-box {\n  width: 54px;\n  height: 54px;\n  border-radius: 16px;\n  background: var(--navy-tile);\n  border: 1px solid var(--navy-border);\n  display: grid;\n  place-items: center;\n  color: #ffffff;\n  transition: transform 0.12s ease, background 0.15s ease;\n}\n\n.erp-action-tile:hover .erp-action-box {\n  background: rgba(255, 255, 255, 0.2);\n  transform: translateY(-1px);\n}\n\n/* Curved Elevated White/Dark Sheet */\n.erp-sheet {\n  flex: 1;\n  position: relative;\n  z-index: 2;\n  background: var(--bg);\n  color: var(--text);\n  border-radius: 28px 28px 0 0;\n  padding: 18px 16px 24px;\n  min-width: 0;\n  box-shadow: 0 -28px 0 0 var(--navy);\n}\n\n.erp-navy-hero + .erp-sheet {\n  box-shadow: none;\n}\n\n/* Inner Page Header (for subpages inside sheet) */\n.erp-page-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-bottom: 14px;\n}\n\n.erp-h1 {\n  margin: 0;\n  font-size: 20px;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n}\n\n.erp-subtitle {\n  margin: 2px 0 0;\n  font-size: 12.5px;\n  color: var(--text-subtle);\n}\n\n/* Cards & Lists */\n.erp-card {\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  padding: 15px;\n  box-shadow: var(--shadow-sm);\n  margin-bottom: 12px;\n  min-width: 0;\n}\n\n.erp-card-dark {\n  background: linear-gradient(155deg, #091747, #040d2e);\n  color: #ffffff;\n  border: 1px solid var(--navy-border);\n  border-radius: var(--radius);\n  padding: 16px;\n  margin-bottom: 12px;\n}\n\n.erp-card-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 12px;\n}\n\n.erp-card-title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  gap: 7px;\n}\n\n.erp-list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.erp-list-item {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 11px;\n  padding: 12px 13px;\n  border-radius: 15px;\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n  min-width: 0;\n  font-family: inherit;\n  text-align: left;\n  color: var(--text);\n}\n\n.erp-list-item.is-featured {\n  background: var(--electric-soft);\n  border-color: rgba(0, 102, 255, 0.25);\n}\n\n/* Live Timetable Status Colors (Green = 10m before, Yellow = 2m before, Red = Started) */\n.erp-list-item.is-class-green {\n  background: rgba(16, 185, 129, 0.12);\n  border-color: rgba(16, 185, 129, 0.45);\n  box-shadow: inset 4px 0 0 #10b981;\n}\n.erp-list-item.is-class-yellow {\n  background: rgba(245, 158, 11, 0.14);\n  border-color: rgba(245, 158, 11, 0.5);\n  box-shadow: inset 4px 0 0 #f59e0b;\n}\n.erp-list-item.is-class-red {\n  background: rgba(239, 68, 68, 0.13);\n  border-color: rgba(239, 68, 68, 0.5);\n  box-shadow: inset 4px 0 0 #ef4444;\n}\n.erp-list-item.is-class-ended {\n  opacity: 0.62;\n}\n\n.erp-legend-pills {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-bottom: 10px;\n}\n\n.erp-legend-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 9px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 700;\n  background: var(--bg-soft);\n  border: 1px solid var(--border);\n  color: var(--text-muted);\n}\n\n.erp-dot-color {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  display: inline-block;\n}\n\n.erp-list-item.clickable {\n  cursor: pointer;\n}\n\n.erp-list-icon {\n  width: 38px;\n  height: 38px;\n  border-radius: 12px;\n  background: var(--bg-soft);\n  color: var(--electric);\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n  border: 1px solid var(--border);\n}\n\n.erp-item-main {\n  min-width: 0;\n  flex: 1;\n}\n\n.erp-item-title {\n  font-size: 13.5px;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0 0 2px;\n  word-break: break-word;\n}\n\n.erp-item-meta {\n  font-size: 12px;\n  color: var(--text-subtle);\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  align-items: center;\n  word-break: break-word;\n}\n\n/* Grids (phone-friendly 1-col or 2-col compact) */\n.erp-grid {\n  display: grid;\n  gap: 10px;\n}\n.erp-grid-2 {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.erp-grid-3 {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n@media (max-width: 400px) {\n  .erp-grid-3 {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n\n/* Signature Bottom Navigation Bar (like reference screenshot!) */\n.erp-bottomnav {\n  flex-shrink: 0;\n  z-index: 42;\n  height: calc(var(--bottombar-h) + env(safe-area-inset-bottom, 0px));\n  padding-bottom: env(safe-area-inset-bottom, 0px);\n  background: var(--bg-elev);\n  border-top: 1px solid var(--border);\n  display: grid;\n  grid-template-columns: repeat(5, 1fr);\n  align-items: center;\n  padding-inline: 8px;\n}\n\n.erp-bottom-btn {\n  border: none;\n  background: transparent;\n  color: var(--text-subtle);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 3px;\n  font-size: 10.5px;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 4px 0;\n}\n\n.erp-bottom-icon {\n  width: 40px;\n  height: 40px;\n  border-radius: 13px;\n  display: grid;\n  place-items: center;\n  transition: background 0.15s ease, color 0.15s ease, transform 0.12s ease;\n}\n\n.erp-bottom-btn.active .erp-bottom-icon {\n  background: var(--electric);\n  color: #ffffff;\n  box-shadow: 0 6px 16px rgba(0, 102, 255, 0.35);\n}\n\n.erp-bottom-btn.active {\n  color: var(--electric);\n}\n\n/* Overlay Slide-Over App Drawer */\n.erp-sidebar-backdrop {\n  display: none;\n}\n.erp-sidebar-backdrop.open {\n  display: block;\n  position: fixed;\n  inset: 0;\n  background: rgba(4, 10, 32, 0.72);\n  z-index: 80;\n}\n\n.erp-sidebar {\n  position: fixed;\n  top: 0;\n  left: 0;\n  bottom: 0;\n  width: min(86vw, 315px);\n  background: var(--bg-elev);\n  border-right: 1px solid var(--border);\n  z-index: 85;\n  display: flex;\n  flex-direction: column;\n  transform: translateX(-105%);\n  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);\n  box-shadow: var(--shadow-md);\n}\n\n.erp-sidebar.open {\n  transform: translateX(0);\n}\n\n.erp-sidebar-header {\n  padding: 14px;\n  background: var(--navy);\n  color: #fff;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.erp-sidebar-top-mobile {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n\n.erp-sidebar-nav {\n  flex: 1;\n  overflow-y: auto;\n  padding: 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n\n.erp-nav-group-label {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  color: var(--text-subtle);\n  padding: 0 8px 4px;\n}\n\n.erp-nav-item {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 9px 11px;\n  border-radius: 11px;\n  border: none;\n  background: transparent;\n  color: var(--text-muted);\n  font-size: 13.5px;\n  font-weight: 600;\n  text-align: left;\n  cursor: pointer;\n}\n\n.erp-nav-item:hover {\n  background: var(--bg-soft);\n  color: var(--text);\n}\n\n.erp-nav-item.active {\n  background: var(--electric-soft);\n  color: var(--electric);\n}\n\n.erp-sidebar-footer {\n  padding: 12px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n/* Charts & Graphic Components */\n.erp-chart-donut-wrap {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  flex-wrap: wrap;\n}\n\n.erp-donut-svg {\n  flex-shrink: 0;\n}\n\n.erp-donut-val {\n  font-size: 17px;\n  font-weight: 800;\n  fill: var(--text);\n}\n\n.erp-donut-lbl {\n  font-size: 10px;\n  font-weight: 600;\n  fill: var(--text-subtle);\n}\n\n.erp-chart-legend {\n  flex: 1;\n  min-width: 140px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.erp-legend-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12.5px;\n}\n\n.erp-legend-dot {\n  width: 10px;\n  height: 10px;\n  border-radius: 4px;\n  flex-shrink: 0;\n}\n\n.erp-legend-name {\n  color: var(--text-muted);\n  flex: 1;\n}\n\n.erp-legend-val {\n  font-weight: 700;\n  color: var(--text);\n}\n\n/* Vertical Column Chart */\n.erp-vbar-chart {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 8px;\n  padding-top: 16px;\n}\n\n.erp-vbar-col {\n  flex: 1;\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 5px;\n  min-width: 0;\n}\n\n.erp-vbar-num {\n  font-size: 10.5px;\n  font-weight: 700;\n  color: var(--text-subtle);\n}\n\n.erp-vbar-col.is-active .erp-vbar-num {\n  color: var(--electric);\n}\n\n.erp-vbar-track {\n  flex: 1;\n  width: 100%;\n  max-width: 26px;\n  border-radius: 8px;\n  background: var(--bg-soft);\n  display: flex;\n  align-items: flex-end;\n  overflow: hidden;\n}\n\n.erp-vbar-fill {\n  width: 100%;\n  border-radius: 8px;\n  transition: height 0.3s ease;\n}\n\n.erp-vbar-lbl {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-subtle);\n}\n\n.erp-vbar-col.is-active .erp-vbar-lbl {\n  color: var(--electric);\n}\n\n/* Horizontal Comparison Bars */\n.erp-hbar-list {\n  display: flex;\n  flex-direction: column;\n  gap: 11px;\n}\n\n.erp-hbar-top {\n  display: flex;\n  justify-content: space-between;\n  gap: 8px;\n  font-size: 12.5px;\n  margin-bottom: 5px;\n}\n\n.erp-hbar-name {\n  font-weight: 600;\n  color: var(--text);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.erp-hbar-val {\n  font-weight: 800;\n  color: var(--text);\n  flex-shrink: 0;\n}\n\n.erp-hbar-track {\n  position: relative;\n  width: 100%;\n  height: 9px;\n  border-radius: 999px;\n  background: var(--bg-muted);\n  overflow: visible;\n}\n\n.erp-hbar-fill {\n  height: 100%;\n  border-radius: 999px;\n}\n\n.erp-hbar-thresh {\n  position: absolute;\n  top: -3px;\n  bottom: -3px;\n  width: 2px;\n  background: var(--danger);\n  border-radius: 2px;\n}\n\n/* Day Timeline Strip */\n.erp-day-strip-wrap {\n  margin-bottom: 12px;\n}\n.erp-day-strip {\n  display: flex;\n  gap: 3px;\n  height: 10px;\n  border-radius: 999px;\n  overflow: hidden;\n  background: var(--bg-muted);\n}\n.erp-day-seg {\n  height: 100%;\n  border-radius: 4px;\n}\n.erp-day-strip-meta {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-top: 6px;\n  font-size: 11.5px;\n  color: var(--text-subtle);\n}\n.erp-dot-sm {\n  display: inline-block;\n  width: 8px;\n  height: 8px;\n  border-radius: 3px;\n  margin-right: 4px;\n}\n\n/* Buttons, Pills, Inputs, Tabs */\n.erp-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 10px 15px;\n  border-radius: 13px;\n  border: 1px solid var(--border);\n  background: var(--bg-elev);\n  color: var(--text);\n  font-size: 13px;\n  font-weight: 700;\n  font-family: inherit;\n  cursor: pointer;\n  text-decoration: none;\n  white-space: nowrap;\n}\n\n.erp-btn-primary {\n  background: var(--electric);\n  border-color: var(--electric);\n  color: #ffffff;\n  box-shadow: 0 6px 16px rgba(0, 102, 255, 0.25);\n}\n\n.erp-btn-danger {\n  background: var(--danger-soft);\n  border-color: transparent;\n  color: var(--danger);\n}\n\n.erp-btn-sm {\n  padding: 6px 11px;\n  font-size: 12px;\n  border-radius: 10px;\n}\n\n.erp-btn-block {\n  width: 100%;\n}\n\n.erp-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 9px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 700;\n  background: var(--bg-muted);\n  color: var(--text-muted);\n  white-space: nowrap;\n}\n.erp-pill.primary { background: var(--primary-soft); color: var(--primary); }\n.erp-pill.accent { background: var(--accent-soft); color: var(--accent); }\n.erp-pill.danger { background: var(--danger-soft); color: var(--danger); }\n.erp-pill.warn { background: var(--warn-soft); color: var(--warn); }\n.erp-pill.success { background: var(--success-soft); color: var(--success); }\n\n.erp-input-wrap {\n  position: relative;\n  display: flex;\n  align-items: center;\n}\n.erp-input-wrap .erp-ico {\n  position: absolute;\n  left: 11px;\n  color: var(--text-subtle);\n  pointer-events: none;\n}\n\n.erp-input,\n.erp-select,\n.erp-textarea {\n  width: 100%;\n  border: 1px solid var(--border);\n  background: var(--bg-soft);\n  color: var(--text);\n  border-radius: 12px;\n  padding: 10px 12px;\n  font-size: 14px;\n  font-family: inherit;\n  outline: none;\n}\n.erp-input-wrap .erp-input { padding-left: 34px; }\n.erp-input:focus, .erp-select:focus, .erp-textarea:focus {\n  border-color: var(--electric);\n  box-shadow: 0 0 0 3px var(--primary-soft);\n}\n\n.erp-tabs {\n  display: flex;\n  gap: 6px;\n  overflow-x: auto;\n  padding-bottom: 4px;\n  margin-bottom: 12px;\n  scrollbar-width: none;\n}\n.erp-tabs::-webkit-scrollbar { display: none; }\n\n.erp-tab {\n  padding: 7px 13px;\n  border-radius: 999px;\n  border: 1px solid var(--border);\n  background: var(--bg-elev);\n  color: var(--text-muted);\n  font-size: 12.5px;\n  font-weight: 700;\n  cursor: pointer;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.erp-tab.active {\n  background: var(--electric);\n  border-color: var(--electric);\n  color: #fff;\n}\n\n.erp-callout {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 11px 13px;\n  border-radius: 14px;\n  background: var(--danger-soft);\n  color: var(--danger);\n  font-size: 12.5px;\n  font-weight: 700;\n  cursor: pointer;\n  margin-bottom: 8px;\n}\n.erp-callout.info {\n  background: var(--electric-soft);\n  color: var(--electric);\n}\n\n/* Reference Screen 3: Midnight Navy QR Scanner / Gate Pass */\n.erp-qr-screen {\n  background: var(--navy);\n  color: #ffffff;\n  border-radius: 24px;\n  padding: 24px 18px;\n  text-align: center;\n}\n\n.erp-qr-viewfinder {\n  position: relative;\n  display: inline-block;\n  padding: 16px;\n  margin: 14px 0;\n}\n\n.erp-qr-corner {\n  position: absolute;\n  width: 24px;\n  height: 24px;\n  border-color: rgba(255, 255, 255, 0.75);\n  border-style: solid;\n}\n.erp-qr-corner.tl { top: 0; left: 0; border-width: 2.5px 0 0 2.5px; border-radius: 8px 0 0 0; }\n.erp-qr-corner.tr { top: 0; right: 0; border-width: 2.5px 2.5px 0 0; border-radius: 0 8px 0 0; }\n.erp-qr-corner.bl { bottom: 0; left: 0; border-width: 0 0 2.5px 2.5px; border-radius: 0 0 0 8px; }\n.erp-qr-corner.br { bottom: 0; right: 0; border-width: 0 2.5px 2.5px 0; border-radius: 0 0 8px 0; }\n\n.erp-qr-inner {\n  background: #ffffff;\n  color: #0b132b;\n  padding: 12px;\n  border-radius: 14px;\n  display: inline-block;\n}\n.erp-qr-inner img {\n  width: 190px;\n  height: 190px;\n  display: block;\n}\n\n/* Key-value & Forms & Tables */\n.erp-kv-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n@media (max-width: 380px) {\n  .erp-kv-grid { grid-template-columns: 1fr; }\n}\n.erp-kv {\n  padding: 10px 12px;\n  border-radius: 12px;\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n}\n.erp-kv-label { font-size: 10.5px; font-weight: 700; color: var(--text-subtle); text-transform: uppercase; }\n.erp-kv-val { font-size: 13px; font-weight: 700; color: var(--text); word-break: break-word; margin-top: 2px; }\n\n.erp-form-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px; }\n.erp-label { font-size: 12.5px; font-weight: 700; color: var(--text-muted); }\n\n.erp-table-wrap { width: 100%; overflow-x: auto; border-radius: 12px; border: 1px solid var(--border); }\n.erp-table { width: 100%; border-collapse: collapse; font-size: 12.5px; }\n.erp-table th, .erp-table td { padding: 9px 10px; text-align: left; border-bottom: 1px solid var(--border); }\n.erp-table th { background: var(--bg-soft); font-size: 11px; font-weight: 700; color: var(--text-subtle); }\n\n.erp-toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 12px; }\n.erp-toolbar-grow { flex: 1; min-width: 180px; }\n\n.erp-app-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 9px;\n}\n.erp-app-tile {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  gap: 7px;\n  padding: 13px 6px;\n  border-radius: 15px;\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n  color: var(--text);\n  font-size: 11.5px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.erp-app-tile:hover {\n  border-color: var(--electric);\n  background: var(--electric-soft);\n}\n\n.erp-avatar {\n  width: 42px;\n  height: 42px;\n  border-radius: 13px;\n  object-fit: cover;\n  background: var(--electric-soft);\n  color: var(--electric);\n  display: grid;\n  place-items: center;\n  font-weight: 800;\n  font-size: 14px;\n  flex-shrink: 0;\n}\n\n.erp-rating-row { display: flex; gap: 6px; flex-wrap: wrap; }\n.erp-rate-btn {\n  min-width: 38px; height: 34px; padding: 0 9px; border-radius: 9px;\n  border: 1px solid var(--border); background: var(--bg-soft); color: var(--text-muted);\n  font-weight: 700; font-size: 12.5px; cursor: pointer;\n}\n.erp-rate-btn.active { background: var(--electric); border-color: var(--electric); color: #fff; }\n\n.erp-video-box {\n  position: relative; width: 100%; padding-top: 56.25%; border-radius: 14px; overflow: hidden; background: #020617;\n}\n.erp-video-box iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }\n\n/* Modals & Toasts */\n.erp-modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(4, 13, 46, 0.56);\n  z-index: 100;\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n}\n\n.erp-modal {\n  background: var(--bg-elev);\n  border-top: 1px solid var(--border);\n  border-radius: 26px 26px 0 0;\n  width: min(440px, 100%);\n  max-height: 88dvh;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  box-shadow: var(--shadow-md);\n}\n\n.erp-modal-head {\n  padding: 14px 16px;\n  border-bottom: 1px solid var(--border);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n\n.erp-modal-body {\n  padding: 16px;\n  overflow-y: auto;\n  flex: 1;\n}\n\n.erp-modal-foot {\n  padding: 12px 16px calc(12px + env(safe-area-inset-bottom, 0px));\n  border-top: 1px solid var(--border);\n  background: var(--bg-elev);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.erp-receipt-stage {\n  background: #ffffff;\n  color: #0f172a;\n  border: 1px solid var(--border);\n  border-radius: 14px;\n  overflow: hidden;\n  min-height: 240px;\n}\n\n.erp-receipt-frame {\n  width: 100%;\n  height: 54dvh;\n  border: 0;\n  display: block;\n  background: #ffffff;\n}\n\n.erp-receipt-pages {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 8px;\n  background: #f1f5f9;\n}\n\n.erp-receipt-page-img {\n  width: 100%;\n  height: auto;\n  display: block;\n  border-radius: 8px;\n  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.08);\n  background: #ffffff;\n}\n\n.erp-toast-wrap {\n  position: fixed;\n  bottom: 84px;\n  left: 50%;\n  transform: translateX(-50%);\n  z-index: 120;\n  width: min(90vw, 380px);\n}\n.erp-toast {\n  background: var(--navy);\n  color: #fff;\n  padding: 11px 16px;\n  border-radius: 14px;\n  font-size: 13px;\n  font-weight: 700;\n  text-align: center;\n  box-shadow: var(--shadow-md);\n}\n.erp-empty { text-align: center; padding: 28px 14px; color: var(--text-subtle); font-size: 13.5px; }\n\n/* Settings, Theme Swatches, Switch, Notice Delete & Laundry Token Badges */\n.erp-theme-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n.erp-theme-card {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 11px;\n  border-radius: 14px;\n  border: 1.5px solid var(--border);\n  background: var(--bg-soft);\n  color: var(--text);\n  font-family: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.erp-theme-card.active {\n  border-color: var(--electric);\n  background: var(--electric-soft);\n}\n.erp-theme-swatch {\n  width: 28px;\n  height: 28px;\n  border-radius: 9px;\n  flex-shrink: 0;\n  border: 1px solid rgba(128, 128, 128, 0.25);\n  display: grid;\n  place-items: center;\n}\n.erp-theme-dot {\n  width: 11px;\n  height: 11px;\n  border-radius: 999px;\n  border: 1.5px solid rgba(255, 255, 255, 0.85);\n}\n.erp-switch {\n  position: relative;\n  width: 44px;\n  height: 26px;\n  border-radius: 999px;\n  border: none;\n  background: var(--bg-muted);\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: background 0.18s ease;\n  padding: 0;\n}\n.erp-switch::after {\n  content: \"\";\n  position: absolute;\n  top: 3px;\n  left: 3px;\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  background: #ffffff;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);\n  transition: transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n.erp-switch.is-on {\n  background: var(--electric);\n}\n.erp-switch.is-on::after {\n  transform: translateX(18px);\n}\n.erp-icon-del {\n  width: 32px;\n  height: 32px;\n  border-radius: 10px;\n  border: 1px solid transparent;\n  background: var(--danger-soft);\n  color: var(--danger);\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.erp-token-code {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 8px;\n  border-radius: 8px;\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 0.06em;\n  background: var(--electric-soft);\n  color: var(--electric);\n  border: 1px solid var(--primary-soft);\n  cursor: pointer;\n}\n\n/* Anime Signature Theme Picker Cards */\n.erp-wp-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 9px;\n}\n.erp-wp-card {\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  padding: 6px;\n  background: var(--bg-soft);\n  color: var(--text);\n  font-family: inherit;\n  cursor: pointer;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  text-align: left;\n  transition: border-color 0.2s ease, transform 0.16s ease, box-shadow 0.2s ease;\n}\n.erp-wp-card.active {\n  border-color: var(--electric);\n  background: var(--electric-soft);\n  box-shadow: 0 0 0 1px var(--electric), 0 8px 18px rgba(0, 0, 0, 0.14);\n}\n.erp-wp-thumb {\n  position: relative;\n  width: 100%;\n  height: 54px;\n  border-radius: 8px;\n  background-size: cover;\n  background-position: center;\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  overflow: hidden;\n}\n.erp-wp-icon {\n  position: absolute;\n  right: 6px;\n  bottom: 6px;\n  width: 24px;\n  height: 24px;\n  border-radius: 8px;\n  background: rgba(0, 0, 0, 0.62);\n  color: #ffffff;\n  display: grid;\n  place-items: center;\n  border: 1px solid rgba(255, 255, 255, 0.28);\n}\n.erp-wp-name {\n  font-size: 12px;\n  font-weight: 800;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  padding: 0 2px;\n}\n.erp-wp-sub {\n  font-size: 10.5px;\n  color: var(--text-subtle);\n  padding: 0 2px 2px;\n}\n.erp-anime-motif {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--electric);\n  margin: 4px auto 6px;\n  opacity: 0.92;\n}\n.erp-page-header .erp-anime-motif {\n  justify-content: flex-start;\n  margin: 4px 0 0;\n}\n\n/* =========================================================\n   APPLE THEME — FLOATING GLASS DASHBOARD & LIQUID GLASS UI\n   ========================================================= */\n[data-palette=\"apple\"] {\n  --studio-bg: #dbe6ff;\n  --navy: rgba(255, 255, 255, 0.68);\n  --navy-2: rgba(255, 255, 255, 0.8);\n  --navy-tile: rgba(255, 255, 255, 0.72);\n  --navy-border: rgba(255, 255, 255, 0.75);\n  --electric: #007aff;\n  --electric-hover: #0062cc;\n  --electric-soft: rgba(0, 122, 255, 0.13);\n  --bg: transparent;\n  --bg-elev: rgba(255, 255, 255, 0.7);\n  --bg-soft: rgba(255, 255, 255, 0.56);\n  --bg-muted: rgba(142, 142, 147, 0.18);\n  --text: #0b132b;\n  --text-muted: #334155;\n  --text-subtle: #64748b;\n  --border: rgba(255, 255, 255, 0.75);\n  --primary: #007aff;\n  --primary-hover: #0062cc;\n  --primary-soft: rgba(0, 122, 255, 0.13);\n  --success: #34c759;\n  --success-soft: rgba(52, 199, 89, 0.16);\n  --danger: #ff3b30;\n  --danger-soft: rgba(255, 59, 48, 0.14);\n  --warn: #ff9500;\n  --warn-soft: rgba(255, 149, 0, 0.16);\n  --shadow-sm: 0 8px 24px rgba(15, 23, 42, 0.06);\n  --shadow-md: 0 18px 42px rgba(15, 23, 42, 0.14);\n  --radius: 20px;\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] {\n  --studio-bg: #02040a;\n  --navy: rgba(24, 28, 42, 0.65);\n  --navy-2: rgba(32, 36, 54, 0.76);\n  --navy-tile: rgba(255, 255, 255, 0.09);\n  --navy-border: rgba(255, 255, 255, 0.16);\n  --electric: #0a84ff;\n  --electric-hover: #409cff;\n  --electric-soft: rgba(10, 132, 255, 0.22);\n  --bg: transparent;\n  --bg-elev: rgba(28, 28, 34, 0.66);\n  --bg-soft: rgba(42, 42, 50, 0.6);\n  --bg-muted: rgba(82, 82, 92, 0.45);\n  --text: #ffffff;\n  --text-muted: #e5e5ea;\n  --text-subtle: #98989f;\n  --border: rgba(255, 255, 255, 0.16);\n  --primary: #0a84ff;\n  --primary-soft: rgba(10, 132, 255, 0.22);\n  --success: #30d158;\n  --danger: #ff453a;\n  --warn: #ff9f0a;\n}\n[data-palette=\"apple\"] #skit-erp-plus-root {\n  font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Display\", \"SF Pro Text\", \"Helvetica Neue\", sans-serif;\n  background:\n    radial-gradient(circle at 15% 12%, rgba(56, 189, 248, 0.34), transparent 46%),\n    radial-gradient(circle at 86% 24%, rgba(168, 85, 247, 0.24), transparent 48%),\n    radial-gradient(circle at 45% 88%, rgba(59, 130, 246, 0.26), transparent 52%),\n    linear-gradient(160deg, #eef4ff 0%, #f5f3ff 50%, #e0f2fe 100%);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] #skit-erp-plus-root {\n  background:\n    radial-gradient(circle at 18% 12%, rgba(10, 132, 255, 0.28), transparent 46%),\n    radial-gradient(circle at 84% 28%, rgba(139, 92, 246, 0.22), transparent 48%),\n    radial-gradient(circle at 42% 86%, rgba(14, 165, 233, 0.18), transparent 52%),\n    linear-gradient(160deg, #030712 0%, #070b18 55%, #0b0716 100%);\n}\n[data-palette=\"apple\"] .erp-topbar {\n  background: rgba(255, 255, 255, 0.62);\n  backdrop-filter: blur(22px) saturate(185%);\n  -webkit-backdrop-filter: blur(22px) saturate(185%);\n  color: var(--text);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.65);\n  padding: 12px 16px 10px;\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-topbar {\n  background: rgba(22, 24, 34, 0.66);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.12);\n}\n[data-palette=\"apple\"] .erp-top-title {\n  color: var(--text);\n  font-weight: 700;\n  letter-spacing: -0.02em;\n}\n[data-palette=\"apple\"] .erp-icon-btn {\n  background: rgba(120, 120, 128, 0.14);\n  border: 1px solid rgba(255, 255, 255, 0.4);\n  color: var(--electric);\n  border-radius: 999px;\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-icon-btn {\n  border-color: rgba(255, 255, 255, 0.14);\n}\n[data-palette=\"apple\"] .erp-mode-pill {\n  background: rgba(120, 120, 128, 0.14);\n  border: 1px solid rgba(255, 255, 255, 0.4);\n  color: var(--text-muted);\n}\n[data-palette=\"apple\"] .erp-mode-pill.is-live {\n  background: var(--success-soft);\n  color: var(--success);\n  border-color: rgba(52, 199, 89, 0.35);\n}\n[data-palette=\"apple\"] .erp-mode-pill.is-offline {\n  background: var(--danger-soft);\n  color: var(--danger);\n  border-color: rgba(255, 59, 48, 0.35);\n}\n[data-palette=\"apple\"] .erp-main {\n  background: transparent;\n}\n/* Floating Glass Dashboard Card */\n[data-palette=\"apple\"] .erp-navy-hero {\n  background: rgba(255, 255, 255, 0.62);\n  backdrop-filter: blur(26px) saturate(190%);\n  -webkit-backdrop-filter: blur(26px) saturate(190%);\n  color: var(--text);\n  margin: 12px 14px 10px;\n  padding: 18px 16px !important;\n  border-radius: 26px;\n  border: 1px solid rgba(255, 255, 255, 0.78);\n  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.7);\n  text-align: left;\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-navy-hero {\n  background: rgba(26, 28, 40, 0.64);\n  border-color: rgba(255, 255, 255, 0.16);\n  box-shadow: 0 16px 38px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14);\n}\n[data-palette=\"apple\"] .erp-navy-eyebrow {\n  color: var(--text-subtle);\n  text-transform: uppercase;\n  font-size: 11px;\n  letter-spacing: 0.06em;\n}\n[data-palette=\"apple\"] .erp-navy-metric {\n  color: var(--text);\n  font-size: 25px;\n  letter-spacing: -0.03em;\n}\n[data-palette=\"apple\"] .erp-navy-sub {\n  color: var(--text-subtle);\n  margin-bottom: 14px;\n}\n[data-palette=\"apple\"] .erp-navy-hero .erp-btn:not(.erp-btn-primary) {\n  background: var(--bg-elev) !important;\n  color: var(--electric) !important;\n  border-color: var(--border) !important;\n}\n[data-palette=\"apple\"] .erp-action-tiles {\n  max-width: 100%;\n  gap: 10px;\n}\n[data-palette=\"apple\"] .erp-action-tile {\n  color: var(--text);\n}\n[data-palette=\"apple\"] .erp-action-tile > span:last-child {\n  color: var(--text-muted);\n  font-weight: 600;\n}\n[data-palette=\"apple\"] .erp-action-box {\n  background: rgba(255, 255, 255, 0.78);\n  color: var(--electric);\n  border: 1px solid rgba(255, 255, 255, 0.85);\n  border-radius: 16px;\n  box-shadow: 0 4px 14px rgba(0, 122, 255, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-action-box {\n  background: rgba(255, 255, 255, 0.1);\n  border-color: rgba(255, 255, 255, 0.16);\n  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.14);\n}\n[data-palette=\"apple\"] .erp-sheet {\n  background: transparent;\n  border-radius: 0 !important;\n  box-shadow: none;\n  border-top: none;\n  padding: 6px 14px 20px;\n}\n[data-palette=\"apple\"] .erp-card,\n[data-palette=\"apple\"] .erp-list-item,\n[data-palette=\"apple\"] .erp-app-tile,\n[data-palette=\"apple\"] .erp-tab {\n  background: rgba(255, 255, 255, 0.82);\n  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.65);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-card,\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-list-item,\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-app-tile,\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-tab {\n  background: rgba(32, 34, 46, 0.84);\n  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.12);\n}\n[data-palette=\"apple\"] .erp-tab.active {\n  background: var(--electric);\n  color: #ffffff;\n}\n[data-palette=\"apple\"] .erp-modal {\n  background: rgba(248, 250, 255, 0.96);\n  box-shadow: 0 -10px 36px rgba(15, 23, 42, 0.16);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-modal {\n  background: rgba(24, 26, 36, 0.96);\n}\n[data-palette=\"apple\"] .erp-card-dark,\n[data-palette=\"apple\"] .erp-qr-screen {\n  background: linear-gradient(160deg, rgba(28, 28, 36, 0.88), rgba(10, 12, 20, 0.92));\n  backdrop-filter: blur(22px);\n  border-radius: 22px;\n}\n[data-palette=\"apple\"] .erp-switch.is-on {\n  background: var(--success);\n}\n/* Floating Glass Pill Bottom Dock */\n[data-palette=\"apple\"] .erp-bottomnav {\n  margin: 0 12px calc(10px + env(safe-area-inset-bottom, 0px));\n  padding: 0 8px;\n  height: 62px;\n  border-radius: 26px;\n  background: rgba(255, 255, 255, 0.72);\n  backdrop-filter: blur(26px) saturate(190%);\n  -webkit-backdrop-filter: blur(26px) saturate(190%);\n  border: 1px solid rgba(255, 255, 255, 0.78);\n  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.75);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-bottomnav {\n  background: rgba(24, 26, 36, 0.76);\n  border-color: rgba(255, 255, 255, 0.16);\n  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.12);\n}\n[data-palette=\"apple\"] .erp-bottom-icon {\n  width: 46px;\n  height: 30px;\n  border-radius: 999px;\n}\n[data-palette=\"apple\"] .erp-bottom-btn.active .erp-bottom-icon {\n  background: var(--electric-soft);\n  color: var(--electric);\n  box-shadow: none;\n}\n[data-palette=\"apple\"] .erp-toast {\n  background: rgba(24, 26, 36, 0.88);\n  backdrop-filter: blur(20px);\n  border-radius: 999px;\n  padding: 10px 18px;\n}\n\n/* =========================================================\n   ANIME STUDIO COLLECTION — 4 DISTINCT LUXURY UI PARADIGMS\n   1. Swords  -> Crimson Lacquer & Damascus Atelier\n   2. Cars    -> Apex Carbon Motorsport Cockpit\n   3. Mecha   -> Aegis Orbital Aerospace HUD\n   4. Ninja   -> Kage Obsidian Stealth Minimal\n   ========================================================= */\n\n/* Shared structural wallpaper & transition baseline */\n[data-palette=\"anime\"] #skit-erp-plus-root {\n  background-color: #06070c;\n  background-image: var(--erp-wallpaper);\n  background-size: cover;\n  background-position: center bottom;\n}\n[data-palette=\"anime\"] .erp-main {\n  background: transparent;\n}\n[data-palette=\"anime\"] .erp-navy-hero {\n  background: linear-gradient(180deg, rgba(5, 6, 12, 0.62) 0%, rgba(5, 6, 12, 0.16) 100%);\n  border-bottom: none;\n}\n[data-palette=\"anime\"] .erp-navy-metric,\n[data-palette=\"anime\"] .erp-navy-eyebrow,\n[data-palette=\"anime\"] .erp-navy-sub {\n  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.88);\n}\n[data-palette=\"anime\"] .erp-btn,\n[data-palette=\"anime\"] .erp-tab,\n[data-palette=\"anime\"] .erp-pill,\n[data-palette=\"anime\"] .erp-mode-pill {\n  font-weight: 600;\n  letter-spacing: 0.01em;\n}\n[data-palette=\"anime\"] .erp-card,\n[data-palette=\"anime\"] .erp-list-item,\n[data-palette=\"anime\"] .erp-app-tile,\n[data-palette=\"anime\"] .erp-kv,\n[data-palette=\"anime\"] .erp-modal {\n  border-radius: 14px;\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n  transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.16s ease;\n}\n[data-palette=\"anime\"] .erp-app-tile {\n  background: var(--bg-elev);\n  color: var(--text);\n}\n[data-palette=\"anime\"] .erp-app-tile .erp-ico {\n  display: block;\n  flex-shrink: 0;\n  color: var(--text);\n  stroke: currentColor;\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-card,\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-list-item,\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-app-tile,\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-kv {\n  background: linear-gradient(175deg, rgba(255, 255, 255, 0.048) 0%, rgba(11, 13, 21, 0.84) 36%, rgba(8, 9, 15, 0.90) 100%);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.11), var(--shadow-sm);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-modal {\n  background: rgba(11, 13, 21, 0.96);\n  box-shadow: 0 -10px 32px rgba(0, 0, 0, 0.72), 0 0 18px var(--electric-soft);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-tabs {\n  background: rgba(11, 13, 21, 0.88);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 999px;\n  padding: 3px;\n}\n[data-palette=\"anime\"] .erp-list-item.clickable:active,\n[data-palette=\"anime\"] .erp-app-tile:active,\n[data-palette=\"anime\"] .erp-btn:active {\n  transform: scale3d(0.97, 0.97, 1);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-donut-svg circle[stroke-dasharray] {\n  filter: drop-shadow(0 0 6px var(--electric));\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-avatar,\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-avatar-lg {\n  border: 2px solid var(--electric);\n  box-shadow: 0 0 18px var(--electric-soft), 0 0 0 3px rgba(255, 255, 255, 0.08);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"] .erp-tab.active {\n  background: linear-gradient(135deg, var(--electric), var(--electric-hover));\n  color: #ffffff;\n  border-color: var(--electric);\n  box-shadow: 0 2px 12px var(--electric-soft);\n}\n\n/* ---------------------------------------------------------\n   1. SWORDS — CRIMSON ROSE OBSIDIAN GLASS (Matched to Reference Card UI)\n   --------------------------------------------------------- */\n[data-palette=\"anime\"],\n[data-palette=\"anime\"][data-anime-style=\"swords\"] {\n  --studio-bg: #0c0609;\n  --navy: rgba(12, 6, 9, 0.76);\n  --navy-2: rgba(24, 9, 15, 0.82);\n  --navy-tile: rgba(255, 255, 255, 0.1);\n  --navy-border: rgba(244, 63, 94, 0.36);\n  --electric: #e11d48;\n  --electric-hover: #be123c;\n  --electric-soft: rgba(225, 29, 72, 0.28);\n  --primary: #e11d48;\n  --primary-hover: #be123c;\n  --primary-soft: rgba(225, 29, 72, 0.24);\n  --accent: #f59e0b;\n  --bg: transparent;\n  --bg-elev: rgba(255, 252, 249, 0.9);\n  --bg-soft: rgba(248, 244, 240, 0.84);\n  --bg-muted: rgba(241, 229, 226, 0.74);\n  --border: rgba(225, 29, 72, 0.28);\n  --text: #1c1215;\n  --text-muted: #523b42;\n  --text-subtle: #82666e;\n  --shadow-sm: 0 4px 16px rgba(28, 18, 21, 0.1);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"],\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"swords\"] {\n  --studio-bg: #070406;\n  --navy: rgba(10, 6, 9, 0.8);\n  --navy-2: rgba(20, 9, 14, 0.86);\n  --electric: #f43f5e;\n  --electric-hover: #be123c;\n  --electric-soft: rgba(244, 63, 94, 0.3);\n  --primary: #f43f5e;\n  --primary-soft: rgba(244, 63, 94, 0.28);\n  --accent: #fbbf24;\n  --bg-elev: rgba(14, 10, 14, 0.88);\n  --bg-soft: rgba(19, 13, 19, 0.84);\n  --bg-muted: rgba(34, 16, 24, 0.78);\n  --border: rgba(244, 63, 94, 0.38);\n  --text: #faf5f6;\n  --text-muted: #e5d4d8;\n  --text-subtle: #a89098;\n  --shadow-sm: 0 6px 20px rgba(0, 0, 0, 0.5), 0 0 12px rgba(244, 63, 94, 0.14);\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-topbar {\n  background: linear-gradient(180deg, rgba(10, 6, 9, 0.92), rgba(10, 6, 9, 0.7));\n  backdrop-filter: blur(8px);\n  border-bottom: 1px solid rgba(251, 113, 133, 0.25);\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-sheet {\n  background: linear-gradient(180deg, rgba(248, 245, 240, 0.26) 0%, rgba(248, 245, 240, 0.68) 100%);\n  border-radius: 20px 20px 0 0 !important;\n  border-top: 1px solid rgba(225, 29, 72, 0.3);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-sheet {\n  background: linear-gradient(180deg, rgba(7, 4, 6, 0.14) 0%, rgba(7, 4, 6, 0.56) 55%, rgba(7, 4, 6, 0.8) 100%);\n  border-top: 1px solid rgba(244, 63, 94, 0.36);\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-action-box {\n  border-radius: 14px;\n  border: 1px solid rgba(244, 63, 94, 0.42);\n  background: linear-gradient(170deg, rgba(255, 255, 255, 0.06), rgba(16, 10, 14, 0.82));\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 6px 16px rgba(0, 0, 0, 0.38), 0 0 10px rgba(244, 63, 94, 0.16);\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-btn,\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-tab {\n  border-radius: 999px;\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-bottomnav {\n  background: rgba(10, 8, 12, 0.92);\n  backdrop-filter: blur(8px);\n  border-top: 1px solid rgba(244, 63, 94, 0.38);\n  color: #e5d4d8;\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-bottom-btn {\n  color: #b8a3ab;\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-bottom-btn.active {\n  color: #fb7185;\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-bottom-btn.active .erp-bottom-icon {\n  border-radius: 12px;\n  border: 1px solid rgba(244, 63, 94, 0.52);\n  box-shadow: 0 0 12px rgba(244, 63, 94, 0.32);\n}\n\n/* ---------------------------------------------------------\n   2. CARS — GT-R MIDNIGHT OBSIDIAN & CRIMSON HALO GLASS\n   --------------------------------------------------------- */\n[data-palette=\"anime\"][data-anime-style=\"cars\"] {\n  --studio-bg: #07080d;\n  --navy: rgba(10, 11, 18, 0.76);\n  --navy-2: rgba(18, 20, 30, 0.82);\n  --navy-tile: rgba(255, 255, 255, 0.1);\n  --navy-border: rgba(239, 68, 68, 0.38);\n  --electric: #dc2626;\n  --electric-hover: #991b1b;\n  --electric-soft: rgba(220, 38, 38, 0.28);\n  --primary: #dc2626;\n  --primary-hover: #991b1b;\n  --primary-soft: rgba(220, 38, 38, 0.24);\n  --accent: #38bdf8;\n  --bg: transparent;\n  --bg-elev: rgba(255, 255, 255, 0.9);\n  --bg-soft: rgba(241, 244, 248, 0.84);\n  --bg-muted: rgba(226, 232, 240, 0.74);\n  --border: rgba(220, 38, 38, 0.28);\n  --text: #0f172a;\n  --text-muted: #475569;\n  --text-subtle: #64748b;\n  --shadow-sm: 0 6px 18px rgba(15, 23, 42, 0.1);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"cars\"] {\n  --studio-bg: #05060a;\n  --navy: rgba(8, 10, 16, 0.8);\n  --navy-2: rgba(15, 17, 26, 0.86);\n  --electric: #ef4444;\n  --electric-hover: #b91c1c;\n  --electric-soft: rgba(239, 68, 68, 0.3);\n  --primary: #ef4444;\n  --primary-soft: rgba(239, 68, 68, 0.28);\n  --accent: #22c55e;\n  --bg-elev: rgba(11, 13, 21, 0.88);\n  --bg-soft: rgba(16, 18, 28, 0.84);\n  --bg-muted: rgba(26, 30, 44, 0.78);\n  --border: rgba(239, 68, 68, 0.38);\n  --text: #f8fafc;\n  --text-muted: #cbd5e1;\n  --text-subtle: #94a3b8;\n  --shadow-sm: 0 6px 22px rgba(0, 0, 0, 0.52), 0 0 14px rgba(239, 68, 68, 0.16);\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-topbar {\n  background: linear-gradient(180deg, rgba(7, 8, 13, 0.92), rgba(7, 8, 13, 0.7));\n  backdrop-filter: blur(8px);\n  border-bottom: 1px solid rgba(239, 68, 68, 0.3);\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-navy-metric {\n  font-variant-numeric: tabular-nums;\n  letter-spacing: -0.02em;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-sheet {\n  background: linear-gradient(180deg, rgba(241, 244, 248, 0.24) 0%, rgba(241, 244, 248, 0.68) 100%);\n  border-radius: 20px 20px 0 0 !important;\n  border-top: 1px solid rgba(220, 38, 38, 0.28);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-sheet {\n  background: linear-gradient(180deg, rgba(6, 7, 12, 0.12) 0%, rgba(6, 7, 12, 0.54) 55%, rgba(6, 7, 12, 0.8) 100%);\n  border-top: 1px solid rgba(239, 68, 68, 0.36);\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-action-box {\n  border-radius: 14px;\n  background: linear-gradient(170deg, rgba(255, 255, 255, 0.06), rgba(11, 13, 21, 0.84));\n  border: 1px solid rgba(239, 68, 68, 0.42);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 6px 16px rgba(0, 0, 0, 0.4), 0 0 12px rgba(239, 68, 68, 0.18);\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-btn,\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-tab {\n  border-radius: 999px;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-bottomnav {\n  background: rgba(9, 11, 18, 0.92);\n  backdrop-filter: blur(8px);\n  border-top: 1px solid rgba(239, 68, 68, 0.4);\n  color: #cbd5e1;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-bottom-btn {\n  color: #94a3b8;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-bottom-btn.active {\n  color: #ef4444;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-bottom-btn.active .erp-bottom-icon {\n  border-radius: 12px;\n  border: 1px solid rgba(239, 68, 68, 0.55);\n  box-shadow: 0 0 14px rgba(239, 68, 68, 0.35);\n}\n\n/* Precision Motorsport Telemetry Cluster around Dashboard top metrics */\n.erp-car-dash-hood {\n  position: relative;\n  border-radius: 14px;\n  padding: 11px 14px 10px;\n  margin-bottom: 12px;\n  background: rgba(9, 11, 18, 0.8);\n  border: 1px solid rgba(239, 68, 68, 0.38);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 8px 22px rgba(0, 0, 0, 0.45), 0 0 14px rgba(239, 68, 68, 0.14);\n}\n.erp-car-hood-trim {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 6px;\n}\n.erp-car-hl {\n  width: 26px;\n  height: 3px;\n  border-radius: 999px;\n  background: linear-gradient(90deg, #fecaca, #ef4444);\n  box-shadow: 0 0 8px rgba(239, 68, 68, 0.78);\n}\n.erp-car-hl.right {\n  background: linear-gradient(270deg, #fecaca, #ef4444);\n}\n.erp-car-grill {\n  font-size: 9px;\n  font-weight: 700;\n  letter-spacing: 0.18em;\n  color: #e2e8f0;\n  padding: 2px 9px;\n  border-radius: 999px;\n  background: rgba(239, 68, 68, 0.14);\n  border: 1px solid rgba(239, 68, 68, 0.34);\n}\n.erp-car-wheelbar {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-top: 7px;\n}\n.erp-car-w {\n  width: 10px;\n  height: 3px;\n  border-radius: 2px;\n  background: #22c55e;\n  opacity: 0.82;\n}\n.erp-car-rpm {\n  flex: 1;\n  height: 2.5px;\n  border-radius: 999px;\n  background: linear-gradient(90deg, #22c55e 0%, #38bdf8 48%, #f59e0b 78%, #ef4444 100%);\n  opacity: 0.9;\n}\n\n/* ---------------------------------------------------------\n   3. MECHA — AEGIS ORBITAL OBSIDIAN GLASS (Matched to Reference Card UI)\n   --------------------------------------------------------- */\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] {\n  --studio-bg: #040a14;\n  --navy: rgba(6, 15, 29, 0.76);\n  --navy-2: rgba(11, 29, 54, 0.82);\n  --navy-tile: rgba(56, 189, 248, 0.12);\n  --navy-border: rgba(56, 189, 248, 0.36);\n  --electric: #0284c7;\n  --electric-hover: #0369a1;\n  --electric-soft: rgba(2, 132, 199, 0.24);\n  --primary: #0284c7;\n  --primary-hover: #0369a1;\n  --primary-soft: rgba(2, 132, 199, 0.22);\n  --accent: #eab308;\n  --bg: transparent;\n  --bg-elev: rgba(244, 249, 255, 0.9);\n  --bg-soft: rgba(235, 243, 252, 0.84);\n  --bg-muted: rgba(219, 234, 254, 0.74);\n  --border: rgba(2, 132, 199, 0.28);\n  --text: #0b1726;\n  --text-muted: #334e68;\n  --text-subtle: #627d98;\n  --shadow-sm: 0 4px 16px rgba(6, 24, 44, 0.1);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"mecha\"] {\n  --studio-bg: #030711;\n  --navy: rgba(5, 12, 24, 0.8);\n  --navy-2: rgba(9, 24, 45, 0.86);\n  --electric: #38bdf8;\n  --electric-hover: #0284c7;\n  --electric-soft: rgba(56, 189, 248, 0.28);\n  --primary: #38bdf8;\n  --primary-soft: rgba(56, 189, 248, 0.26);\n  --accent: #eab308;\n  --bg-elev: rgba(8, 15, 28, 0.88);\n  --bg-soft: rgba(12, 22, 40, 0.84);\n  --bg-muted: rgba(18, 37, 64, 0.78);\n  --border: rgba(56, 189, 248, 0.36);\n  --text: #eff6ff;\n  --text-muted: #bae6fd;\n  --text-subtle: #7dd3fc;\n  --shadow-sm: 0 6px 22px rgba(0, 0, 0, 0.52), 0 0 14px rgba(56, 189, 248, 0.15);\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-topbar {\n  background: linear-gradient(180deg, rgba(4, 11, 22, 0.92), rgba(4, 11, 22, 0.7));\n  backdrop-filter: blur(8px);\n  border-bottom: 1px solid rgba(56, 189, 248, 0.3);\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-sheet {\n  background: linear-gradient(180deg, rgba(237, 243, 248, 0.24) 0%, rgba(237, 243, 248, 0.68) 100%);\n  border-radius: 20px 20px 0 0 !important;\n  border-top: 1px solid rgba(56, 189, 248, 0.34);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-sheet {\n  background: linear-gradient(180deg, rgba(4, 9, 18, 0.14) 0%, rgba(4, 9, 18, 0.56) 55%, rgba(4, 9, 18, 0.8) 100%);\n  border-top: 1px solid rgba(56, 189, 248, 0.38);\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-action-box {\n  border-radius: 14px;\n  border: 1px solid rgba(56, 189, 248, 0.42);\n  background: linear-gradient(170deg, rgba(255, 255, 255, 0.06), rgba(8, 18, 34, 0.84));\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 6px 16px rgba(0, 0, 0, 0.38), 0 0 12px rgba(56, 189, 248, 0.16);\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-btn,\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-tab {\n  border-radius: 999px;\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-bottomnav {\n  background: rgba(6, 13, 25, 0.92);\n  backdrop-filter: blur(8px);\n  border-top: 1px solid rgba(56, 189, 248, 0.38);\n  color: #bae6fd;\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-bottom-btn {\n  color: #7dd3fc;\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-bottom-btn.active {\n  color: #38bdf8;\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-bottom-btn.active .erp-bottom-icon {\n  border-radius: 12px;\n  border: 1px solid rgba(56, 189, 248, 0.52);\n  box-shadow: 0 0 14px rgba(56, 189, 248, 0.32);\n}\n\n/* ---------------------------------------------------------\n   4. NINJA — KYOTO EMERALD OBSIDIAN GLASS (Matched to Reference Card UI)\n   --------------------------------------------------------- */\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] {\n  --studio-bg: #06080d;\n  --navy: rgba(10, 13, 20, 0.76);\n  --navy-2: rgba(18, 22, 34, 0.82);\n  --navy-tile: rgba(255, 255, 255, 0.09);\n  --navy-border: rgba(52, 211, 153, 0.32);\n  --electric: #059669;\n  --electric-hover: #047857;\n  --electric-soft: rgba(5, 150, 105, 0.24);\n  --primary: #059669;\n  --primary-hover: #047857;\n  --primary-soft: rgba(5, 150, 105, 0.22);\n  --accent: #6366f1;\n  --bg: transparent;\n  --bg-elev: rgba(250, 251, 252, 0.9);\n  --bg-soft: rgba(242, 244, 247, 0.84);\n  --bg-muted: rgba(226, 232, 240, 0.74);\n  --border: rgba(16, 185, 129, 0.28);\n  --text: #111827;\n  --text-muted: #4b5563;\n  --text-subtle: #6b7280;\n  --shadow-sm: 0 8px 24px rgba(15, 23, 42, 0.08);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"ninja\"] {\n  --studio-bg: #050609;\n  --navy: rgba(8, 10, 16, 0.8);\n  --navy-2: rgba(14, 17, 26, 0.86);\n  --electric: #34d399;\n  --electric-hover: #059669;\n  --electric-soft: rgba(52, 211, 153, 0.28);\n  --primary: #34d399;\n  --primary-soft: rgba(52, 211, 153, 0.24);\n  --accent: #818cf8;\n  --bg-elev: rgba(10, 12, 19, 0.88);\n  --bg-soft: rgba(15, 18, 28, 0.84);\n  --bg-muted: rgba(24, 28, 42, 0.78);\n  --border: rgba(52, 211, 153, 0.34);\n  --text: #f3f4f6;\n  --text-muted: #cbd5e1;\n  --text-subtle: #94a3b8;\n  --shadow-sm: 0 8px 26px rgba(0, 0, 0, 0.52), 0 0 14px rgba(52, 211, 153, 0.14);\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-topbar {\n  background: linear-gradient(180deg, rgba(7, 9, 14, 0.92), rgba(7, 9, 14, 0.7));\n  backdrop-filter: blur(8px);\n  border-bottom: 1px solid rgba(52, 211, 153, 0.26);\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-sheet {\n  background: linear-gradient(180deg, rgba(243, 244, 247, 0.24) 0%, rgba(243, 244, 247, 0.68) 100%);\n  border-radius: 20px 20px 0 0 !important;\n  border-top: 1px solid rgba(16, 185, 129, 0.3);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-sheet {\n  background: linear-gradient(180deg, rgba(6, 7, 12, 0.12) 0%, rgba(6, 7, 12, 0.54) 55%, rgba(6, 7, 12, 0.8) 100%);\n  border-top: 1px solid rgba(52, 211, 153, 0.34);\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-action-box {\n  border-radius: 14px;\n  background: linear-gradient(170deg, rgba(255, 255, 255, 0.06), rgba(10, 14, 22, 0.84));\n  border: 1px solid rgba(52, 211, 153, 0.38);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 6px 16px rgba(0, 0, 0, 0.4), 0 0 12px rgba(52, 211, 153, 0.16);\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-btn,\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-tab,\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-pill {\n  border-radius: 999px;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-bottomnav {\n  background: rgba(9, 11, 17, 0.92);\n  backdrop-filter: blur(8px);\n  border-top: 1px solid rgba(52, 211, 153, 0.34);\n  color: #cbd5e1;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-bottom-btn {\n  color: #94a3b8;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-bottom-btn.active {\n  color: #34d399;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-bottom-btn.active .erp-bottom-icon {\n  border-radius: 12px;\n  border: 1px solid rgba(52, 211, 153, 0.48);\n  box-shadow: 0 0 14px rgba(52, 211, 153, 0.3);\n}\n\n/* ---------------------------------------------------------\n   GPU-COMPOSITED 60/120FPS SIGNATURE MOTION FX (clip-path & transform)\n   --------------------------------------------------------- */\n.erp-anime-fx {\n  position: fixed;\n  inset: 0;\n  z-index: 110;\n  pointer-events: none;\n  overflow: hidden;\n  transform: translateZ(0);\n}\n\n/* SWORDS — Razor Blade Slash Gleam (GPU transform only) */\n.erp-anime-fx[data-fx=\"swords\"] .fx-sw-slash {\n  position: absolute;\n  left: -25%;\n  width: 150%;\n  height: 5px;\n  background: linear-gradient(90deg, transparent 0%, #f43f5e 22%, #ffffff 50%, #fbbf24 78%, transparent 100%);\n  box-shadow: 0 0 14px #f43f5e;\n  will-change: transform, opacity;\n}\n.erp-anime-fx[data-fx=\"swords\"] .s1 { top: 44%; animation: fxSlashDiag 0.32s cubic-bezier(0.175, 0.885, 0.32, 1.15) forwards; }\n.erp-anime-fx[data-fx=\"swords\"] .s2 { top: 51%; height: 2px; opacity: 0; animation: fxSlashCounter 0.34s 0.04s cubic-bezier(0.175, 0.885, 0.32, 1.15) forwards; }\n.erp-anime-fx[data-fx=\"swords\"][data-variant=\"1\"] .s1 { top: 36%; animation: fxSlashArch 0.32s ease-out forwards; }\n.erp-anime-fx[data-fx=\"swords\"][data-variant=\"2\"] .s1 { top: 32%; }\n.erp-anime-fx[data-fx=\"swords\"][data-variant=\"2\"] .s2 { top: 60%; }\n.erp-anime-fx[data-fx=\"swords\"][data-variant=\"3\"] .s1 { top: 48%; animation: fxSlashVert 0.32s ease-out forwards; }\n.erp-anime-fx .fx-sw-spark {\n  position: absolute;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: #fef08a;\n  will-change: transform, opacity;\n}\n.erp-anime-fx[data-fx=\"swords\"] .p1 { top: 44%; left: 46%; animation: fxSparkA 0.34s ease-out forwards; }\n.erp-anime-fx[data-fx=\"swords\"] .p2 { top: 50%; left: 54%; background: #fda4af; animation: fxSparkB 0.34s ease-out forwards; }\n.erp-anime-fx[data-fx=\"swords\"] .fx-sw-ring {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 64px;\n  height: 64px;\n  margin: -32px 0 0 -32px;\n  border-radius: 50%;\n  border: 1.5px solid rgba(251, 113, 133, 0.78);\n  will-change: transform, opacity;\n  animation: fxRingBurst 0.34s ease-out forwards;\n}\n\n/* CARS — Scarlet GT-R Wind-Tunnel Velocity Streaks */\n.erp-anime-fx .fx-car-streak {\n  position: absolute;\n  left: -30%;\n  width: 150%;\n  height: 3px;\n  background: linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.7) 25%, #ef4444 58%, #ffffff 78%, transparent);\n  will-change: transform, opacity;\n}\n.erp-anime-fx[data-fx=\"cars\"] .k1 { top: 26%; animation: fxAeroTrail 0.32s cubic-bezier(0.22, 1, 0.36, 1) forwards; }\n.erp-anime-fx[data-fx=\"cars\"] .k2 { top: 52%; animation: fxAeroTrail 0.34s 0.04s cubic-bezier(0.22, 1, 0.36, 1) forwards; }\n.erp-anime-fx[data-fx=\"cars\"] .k3 { top: 76%; animation: fxAeroTrail 0.34s 0.07s cubic-bezier(0.22, 1, 0.36, 1) forwards; }\n.erp-anime-fx .fx-car-sweep {\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(105deg, transparent 35%, rgba(239, 68, 68, 0.14) 50%, transparent 65%);\n  will-change: transform, opacity;\n  animation: fxTelemetryWipe 0.34s ease-out forwards;\n}\n\n/* MECHA — Aerospace Orbital LIDAR Scan & Reticle */\n.erp-anime-fx .fx-mecha-scan {\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 0;\n  height: 3px;\n  background: linear-gradient(90deg, transparent, #38bdf8 30%, #ffffff 50%, #eab308 75%, transparent);\n  will-change: transform, opacity;\n  animation: fxHudScan 0.34s cubic-bezier(0.22, 1, 0.36, 1) forwards;\n}\n.erp-anime-fx[data-fx=\"mecha\"] .fx-mecha-reticle {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 56px;\n  height: 56px;\n  margin: -28px 0 0 -28px;\n  border-radius: 50%;\n  border: 1.5px dashed rgba(56, 189, 248, 0.85);\n  will-change: transform, opacity;\n  animation: fxGundamLockSpin 0.35s ease-out forwards;\n}\n.erp-anime-fx[data-fx=\"mecha\"] .fx-mecha-hex {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 96px;\n  height: 96px;\n  margin: -48px 0 0 -48px;\n  border-radius: 8px;\n  border: 1.5px solid rgba(56, 189, 248, 0.58);\n  will-change: transform, opacity;\n  animation: fxRingBurst 0.35s ease-out forwards;\n}\n.erp-anime-fx[data-fx=\"mecha\"] .h2 { width: 64px; height: 64px; margin: -32px 0 0 -32px; border-color: rgba(234, 179, 8, 0.65); animation-delay: 0.04s; }\n\n/* NINJA — Emerald Moonlight Eclipse Veil */\n.erp-anime-fx .fx-nin-veil {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 130px;\n  height: 130px;\n  margin: -65px 0 0 -65px;\n  border-radius: 50%;\n  background: radial-gradient(circle, rgba(52, 211, 153, 0.24), rgba(99, 102, 241, 0.1) 55%, transparent 72%);\n  will-change: transform, opacity;\n  animation: fxRingBurst 0.36s ease-out forwards;\n}\n.erp-anime-fx .fx-nin-streak {\n  position: absolute;\n  left: -20%;\n  width: 140%;\n  height: 2px;\n  background: linear-gradient(90deg, transparent, #34d399, #818cf8, transparent);\n  will-change: transform, opacity;\n}\n.erp-anime-fx[data-fx=\"ninja\"] .t1 { top: 38%; animation: fxAeroTrail 0.34s ease-out forwards; }\n.erp-anime-fx[data-fx=\"ninja\"] .t2 { top: 60%; animation: fxAeroTrail 0.36s 0.04s ease-out forwards; }\n\n@keyframes fxSlashDiag {\n  0% { opacity: 0.95; transform: rotate(-18deg) translate3d(-28%, 0, 0) scaleX(0.15); }\n  55% { opacity: 1; transform: rotate(-18deg) translate3d(6%, 0, 0) scaleX(1.05); }\n  100% { opacity: 0; transform: rotate(-18deg) translate3d(48%, 0, 0) scaleX(0.5); }\n}\n@keyframes fxSlashCounter {\n  0% { opacity: 0.95; transform: rotate(18deg) translate3d(32%, 0, 0) scaleX(0.15); }\n  55% { opacity: 1; transform: rotate(18deg) translate3d(-6%, 0, 0) scaleX(1.05); }\n  100% { opacity: 0; transform: rotate(18deg) translate3d(-48%, 0, 0) scaleX(0.5); }\n}\n@keyframes fxSlashArch {\n  0% { opacity: 0.95; transform: rotate(-8deg) scaleX(0.2); }\n  55% { opacity: 1; transform: rotate(10deg) scaleX(1.05); }\n  100% { opacity: 0; transform: rotate(20deg) translate3d(0, -28px, 0) scaleX(0.6); }\n}\n@keyframes fxSlashVert {\n  0% { opacity: 0.95; transform: rotate(-76deg) translate3d(-35%, 0, 0) scaleX(0.2); }\n  55% { opacity: 1; transform: rotate(-76deg) translate3d(8%, 0, 0) scaleX(1.05); }\n  100% { opacity: 0; transform: rotate(-76deg) translate3d(45%, 0, 0) scaleX(0.5); }\n}\n@keyframes fxSparkA { 0% { opacity: 1; transform: translate3d(0,0,0) scale(1); } 100% { opacity: 0; transform: translate3d(-50px,-40px,0) scale(0.2); } }\n@keyframes fxSparkB { 0% { opacity: 1; transform: translate3d(0,0,0) scale(1); } 100% { opacity: 0; transform: translate3d(55px,38px,0) scale(0.2); } }\n@keyframes fxRingBurst { 0% { opacity: 0.9; transform: scale3d(0.45,0.45,1); } 100% { opacity: 0; transform: scale3d(2.3,2.3,1); } }\n@keyframes fxAeroTrail {\n  0% { opacity: 0; transform: translate3d(-35%, 0, 0) scaleX(0.35); }\n  45% { opacity: 0.95; transform: translate3d(0%, 0, 0) scaleX(1); }\n  100% { opacity: 0; transform: translate3d(38%, 0, 0) scaleX(0.6); }\n}\n@keyframes fxTelemetryWipe {\n  0% { opacity: 0; transform: translate3d(-40%, 0, 0); }\n  40% { opacity: 1; }\n  100% { opacity: 0; transform: translate3d(45%, 0, 0); }\n}\n@keyframes fxHudScan {\n  0% { opacity: 0.9; transform: translate3d(0, 10vh, 0); }\n  80% { opacity: 0.85; transform: translate3d(0, 82vh, 0); }\n  100% { opacity: 0; transform: translate3d(0, 95vh, 0); }\n}\n@keyframes fxGundamLockSpin {\n  0% { opacity: 0.9; transform: scale3d(0.65,0.65,1) rotate(-45deg); }\n  55% { opacity: 1; transform: scale3d(1.1,1.1,1) rotate(12deg); }\n  100% { opacity: 0; transform: scale3d(1.3,1.3,1) rotate(45deg); }\n}\n@keyframes erpClipSlashIn {\n  0% { opacity: 0.2; clip-path: polygon(0 0, 0 0, 0 100%, 0 100%); transform: translate3d(-12px, 0, 0); }\n  100% { opacity: 1; clip-path: polygon(0 0, 125% 0, 105% 100%, 0 100%); transform: translate3d(0, 0, 0); }\n}\n@keyframes erpApexGlide {\n  0% { opacity: 0.15; transform: translate3d(20px, 0, 0) scale3d(0.985, 0.985, 1); }\n  100% { opacity: 1; transform: translate3d(0, 0, 0) scale3d(1, 1, 1); }\n}\n@keyframes erpOrbitalSnap {\n  0% { opacity: 0.15; clip-path: inset(12% 4% 12% 4% round 14px); transform: scale3d(0.97, 0.97, 1); }\n  100% { opacity: 1; clip-path: inset(0 0 0 0 round 0px); transform: scale3d(1, 1, 1); }\n}\n@keyframes erpStealthFade {\n  0% { opacity: 0; clip-path: circle(8% at 50% 50%); transform: translate3d(0, 8px, 0); }\n  100% { opacity: 1; clip-path: circle(125% at 50% 50%); transform: translate3d(0, 0, 0); }\n}\n\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-navy-hero,\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet,\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-qr-screen {\n  animation: erpClipSlashIn 0.24s cubic-bezier(0.175, 0.885, 0.32, 1.15) both;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet {\n  animation: erpApexGlide 0.22s cubic-bezier(0.175, 0.885, 0.32, 1.18) both;\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet {\n  animation: erpOrbitalSnap 0.23s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet {\n  animation: erpStealthFade 0.26s cubic-bezier(0.175, 0.885, 0.32, 1.15) both;\n}\n\n/* =========================================================\n   PREMIUM & SNAPPIER ANIMATIONS (BASE THEME + ALL THEMES)\n   ========================================================= */\n@keyframes erpPageEnter {\n  from {\n    opacity: 0;\n    transform: translateY(10px) scale(0.992);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes erpCardIn {\n  from {\n    opacity: 0;\n    transform: translateY(8px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes erpModalIn {\n  from {\n    opacity: 0;\n    transform: translateY(28px) scale(0.985);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes erpBackdropIn {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}\n@keyframes erpToastIn {\n  from {\n    opacity: 0;\n    transform: translateY(12px) scale(0.95);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes erpPulseDot {\n  0%, 100% { transform: scale(1); opacity: 1; }\n  50% { transform: scale(1.35); opacity: 0.65; }\n}\n\n.erp-btn,\n.erp-action-tile,\n.erp-action-box,\n.erp-app-tile,\n.erp-list-item.clickable,\n.erp-bottom-btn,\n.erp-bottom-icon,\n.erp-theme-card,\n.erp-wp-card,\n.erp-tab,\n.erp-icon-btn,\n.erp-icon-del,\n.erp-token-code,\n.erp-mode-pill {\n  transition: transform 0.13s cubic-bezier(0.2, 0.9, 0.3, 1), background-color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, opacity 0.15s ease;\n}\n\n.erp-btn:active,\n.erp-app-tile:active,\n.erp-list-item.clickable:active,\n.erp-theme-card:active,\n.erp-wp-card:active,\n.erp-tab:active,\n.erp-icon-btn:active,\n.erp-icon-del:active,\n.erp-token-code:active,\n.erp-mode-pill:active,\n.erp-bottom-btn:active {\n  transform: scale(0.955);\n}\n.erp-action-tile:active .erp-action-box {\n  transform: scale(0.92);\n}\n.erp-bottom-btn.active .erp-bottom-icon {\n  transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.18s ease, box-shadow 0.2s ease;\n}\n\n.erp-mode-pill.is-live .erp-dot {\n  animation: erpPulseDot 2.2s ease-in-out infinite;\n}\n\n#skit-erp-plus-root.is-route-anim .erp-main > .erp-navy-hero,\n#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet,\n#skit-erp-plus-root.is-route-anim .erp-main > .erp-qr-screen {\n  animation: erpPageEnter 0.22s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-card:nth-child(1),\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-list > .erp-list-item:nth-child(1) {\n  animation: erpCardIn 0.22s cubic-bezier(0.22, 1, 0.36, 1) 0.02s both;\n}\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-card:nth-child(2),\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-list > .erp-list-item:nth-child(2) {\n  animation: erpCardIn 0.24s cubic-bezier(0.22, 1, 0.36, 1) 0.05s both;\n}\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-card:nth-child(3),\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-list > .erp-list-item:nth-child(3) {\n  animation: erpCardIn 0.26s cubic-bezier(0.22, 1, 0.36, 1) 0.08s both;\n}\n\n#skit-erp-plus-root.is-modal-anim .erp-modal-backdrop {\n  animation: erpBackdropIn 0.15s ease-out both;\n}\n#skit-erp-plus-root.is-modal-anim .erp-modal {\n  animation: erpModalIn 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n.erp-toast {\n  animation: erpToastIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n\n#skit-erp-plus-root.is-minimal * {\n  animation-duration: 0.01ms !important;\n}\n\n/* Minimal Mode — ultra clean, flat, essential options only */\n#skit-erp-plus-root.is-minimal .erp-navy-hero {\n  padding: 8px 16px 14px !important;\n  margin-bottom: 0 !important;\n  text-align: left;\n  border-radius: 0 !important;\n}\n#skit-erp-plus-root.is-minimal .erp-navy-eyebrow {\n  font-size: 11px;\n  margin-bottom: 4px;\n  opacity: 0.82;\n}\n#skit-erp-plus-root.is-minimal .erp-navy-metric {\n  font-size: 18px;\n  margin-bottom: 2px;\n}\n#skit-erp-plus-root.is-minimal .erp-navy-sub {\n  margin-bottom: 0;\n  font-size: 12px;\n}\n#skit-erp-plus-root.is-minimal .erp-action-tiles {\n  display: none !important;\n}\n.erp-min-info-card {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.erp-min-stats {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 6px;\n}\n.erp-min-stat {\n  background: var(--bg-soft);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  padding: 7px 10px;\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 8px;\n  min-width: 0;\n}\n.erp-min-k {\n  font-size: 11px;\n  color: var(--text-subtle);\n  font-weight: 600;\n}\n.erp-min-v {\n  font-size: 12.5px;\n  font-weight: 700;\n  color: var(--text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.erp-min-notices {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.erp-min-note {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  font-size: 11.5px;\n  padding: 6px 9px;\n  border-radius: 8px;\n  background: var(--bg-soft);\n  border: 1px solid var(--border);\n  color: var(--text-muted);\n}\n.erp-min-note.is-warn {\n  background: var(--warn-soft);\n  border-color: var(--warn);\n  color: var(--text);\n  font-weight: 600;\n}\n.erp-min-note-title {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.erp-min-note-date {\n  font-size: 10.5px;\n  color: var(--text-subtle);\n  flex-shrink: 0;\n}\n#skit-erp-plus-root.is-minimal .erp-sheet {\n  border-radius: 0 !important;\n  padding: 10px 12px 16px;\n  box-shadow: none;\n}\n#skit-erp-plus-root.is-minimal .erp-card {\n  border-radius: 10px;\n  padding: 10px 12px;\n  box-shadow: none;\n  margin-bottom: 8px;\n}\n#skit-erp-plus-root.is-minimal .erp-list-item {\n  border-radius: 10px;\n  padding: 8px 10px;\n  box-shadow: none;\n}\n#skit-erp-plus-root.is-minimal .erp-list-icon,\n#skit-erp-plus-root.is-minimal .erp-day-strip-wrap,\n#skit-erp-plus-root.is-minimal .erp-subtitle {\n  display: none;\n}\n#skit-erp-plus-root.is-minimal .erp-bottomnav {\n  grid-template-columns: repeat(2, 1fr);\n  height: calc(50px + env(safe-area-inset-bottom, 0px));\n  margin: 0 !important;\n  border-radius: 0 !important;\n}\n#skit-erp-plus-root.is-minimal .erp-bottom-icon {\n  width: 28px;\n  height: 24px;\n  border-radius: 6px;\n  box-shadow: none !important;\n}\n\n/* Nyan Cat Easter Egg Overlay (Pure space, high-craft pixel/SVG cat, wavy rainbow & 4.5s cosmic warp return) */\n.erp-nyan-overlay {\n  position: fixed;\n  inset: 0;\n  z-index: 200;\n  background: radial-gradient(circle at 55% 42%, #0d3b7a 0%, #071e4b 48%, #02081c 100%);\n  color: #ffffff;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 20px 18px;\n  overflow: hidden;\n  user-select: none;\n  -webkit-user-select: none;\n  touch-action: none;\n  animation: erpBackdropIn 0.25s ease-out both;\n}\n.erp-nyan-stars {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  overflow: hidden;\n}\n.erp-nyan-star {\n  position: absolute;\n  border-radius: 999px;\n  background: #ffffff;\n  box-shadow: 0 0 8px rgba(255, 255, 255, 0.9);\n  transition: width 0.15s ease;\n}\n.erp-nyan-cross {\n  position: absolute;\n  width: 14px;\n  height: 14px;\n  opacity: 0.9;\n}\n.erp-nyan-cross::before,\n.erp-nyan-cross::after {\n  content: \"\";\n  position: absolute;\n  background: #ffffff;\n  border-radius: 2px;\n  box-shadow: 0 0 8px rgba(186, 230, 253, 0.9);\n}\n.erp-nyan-cross::before { left: 6px; top: 0; width: 2px; height: 14px; }\n.erp-nyan-cross::after { top: 6px; left: 0; height: 2px; width: 14px; }\n.erp-nyan-stage {\n  position: relative;\n  z-index: 2;\n  width: 100%;\n  max-width: 440px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 24px;\n}\n.erp-nyan-runner {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  height: 150px;\n  will-change: transform;\n}\n.erp-nyan-rainbow-svg {\n  width: 66%;\n  height: 76px;\n  margin-right: -18px;\n  filter: drop-shadow(0 0 14px rgba(255, 255, 255, 0.35)) drop-shadow(0 0 26px rgba(244, 114, 182, 0.35));\n  transform-origin: right center;\n  flex-shrink: 0;\n}\n.erp-nyan-cat {\n  position: relative;\n  z-index: 2;\n  flex-shrink: 0;\n  filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.5)) drop-shadow(0 0 14px rgba(255, 119, 183, 0.35));\n}\n.erp-nyan-card {\n  position: relative;\n  z-index: 3;\n  width: 100%;\n  max-width: 350px;\n  background: rgba(5, 12, 38, 0.86);\n  border: 2px solid rgba(244, 114, 182, 0.78);\n  border-radius: 22px;\n  padding: 18px 20px;\n  text-align: center;\n  box-shadow: 0 18px 46px rgba(0, 0, 0, 0.6), 0 0 28px rgba(56, 189, 248, 0.4);\n  animation: erpToastIn 0.36s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n\n/* Heavy 4.5s Cosmic Warp Portal Return Transition */\n.erp-nyan-warp {\n  position: absolute;\n  inset: 0;\n  z-index: 10;\n  pointer-events: none;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  opacity: 0;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-warp {\n  opacity: 1;\n}\n.erp-nyan-ring {\n  position: absolute;\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  border: 4px solid #38bdf8;\n  box-shadow: 0 0 36px #f472b6, inset 0 0 28px #38bdf8;\n  opacity: 0;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-ring.r1 {\n  animation: erpWarpRing 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-ring.r2 {\n  border-color: #f472b6;\n  animation: erpWarpRing 1.7s cubic-bezier(0.16, 1, 0.3, 1) 0.55s forwards;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-ring.r3 {\n  border-color: #facc15;\n  animation: erpWarpRing 1.9s cubic-bezier(0.16, 1, 0.3, 1) 1.05s forwards;\n}\n.erp-nyan-flash-core {\n  position: absolute;\n  width: 140px;\n  height: 140px;\n  border-radius: 50%;\n  background: radial-gradient(circle, #ffffff 0%, #38bdf8 35%, #ec4899 65%, transparent 100%);\n  opacity: 0;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-flash-core {\n  animation: erpWarpFlash 4.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;\n}\n.erp-nyan-overlay.is-fading {\n  animation: erpWarpFadeOut 1.1s ease-out forwards;\n}\n#skit-erp-plus-root.is-cosmic-return {\n  animation: erpCosmicDashIn 1.5s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n\n@keyframes erpWarpRing {\n  0% { opacity: 0.95; transform: scale(0.2) rotate(0deg); }\n  100% { opacity: 0; transform: scale(14) rotate(180deg); }\n}\n@keyframes erpWarpFlash {\n  0% { opacity: 0; transform: scale(0.2); }\n  35% { opacity: 0.92; transform: scale(3.5); }\n  65% { opacity: 1; transform: scale(14); }\n  100% { opacity: 0; transform: scale(18); }\n}\n@keyframes erpWarpFadeOut {\n  0% { opacity: 1; }\n  100% { opacity: 0; }\n}\n@keyframes erpCosmicDashIn {\n  0% {\n    opacity: 0.2;\n    transform: scale(1.22);\n    filter: blur(12px) saturate(1.8);\n  }\n  60% {\n    opacity: 1;\n    transform: scale(0.985);\n    filter: blur(0px) saturate(1.15);\n  }\n  100% {\n    opacity: 1;\n    transform: scale(1);\n    filter: blur(0px) saturate(1);\n  }\n}\n\n/* Compact phone landscape ergonomics (placed at end to override base rules cleanly) */\n@media (orientation: landscape) and (max-height: 560px) {\n  .erp-topbar {\n    padding: 8px calc(14px + env(safe-area-inset-right, 0px)) 6px calc(14px + env(safe-area-inset-left, 0px));\n  }\n  .erp-top-avatar {\n    width: 30px;\n    height: 30px;\n    font-size: 11px;\n  }\n  .erp-icon-btn {\n    width: 32px;\n    height: 32px;\n  }\n  .erp-navy-hero {\n    padding: 4px 16px 32px;\n  }\n  .erp-navy-metric {\n    font-size: 20px;\n  }\n  .erp-navy-sub {\n    font-size: 11.5px;\n    margin-bottom: 10px;\n  }\n  .erp-action-tiles {\n    max-width: 440px;\n    gap: 14px;\n  }\n  .erp-action-box {\n    width: 44px;\n    height: 44px;\n    border-radius: 13px;\n  }\n  .erp-sheet {\n    padding: 14px calc(16px + env(safe-area-inset-right, 0px)) 20px calc(16px + env(safe-area-inset-left, 0px));\n  }\n  .erp-app-grid {\n    grid-template-columns: repeat(5, minmax(0, 1fr));\n  }\n  .erp-kv-grid {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n  .erp-bottomnav {\n    height: calc(54px + env(safe-area-inset-bottom, 0px));\n  }\n  .erp-bottom-btn {\n    flex-direction: row;\n    gap: 6px;\n    font-size: 11.5px;\n  }\n  .erp-bottom-icon {\n    width: 32px;\n    height: 32px;\n    border-radius: 10px;\n  }\n  .erp-modal {\n    width: min(620px, 100%);\n    max-height: 92dvh;\n  }\n  .erp-modal-foot {\n    padding: 8px 14px calc(8px + env(safe-area-inset-bottom, 0px));\n  }\n  .erp-receipt-frame {\n    height: 46dvh;\n  }\n}\n\n/* =========================================================================\n   Theme-Synced Animated Top-Left Profile Avatar (~1s-1.8s loops)\n   ========================================================================= */\n.erp-top-avatar[data-av-theme=\"classic\"] {\n  background: radial-gradient(circle at 30% 25%, #2563eb, #0b1e46 80%);\n  border-color: rgba(147, 197, 253, 0.65);\n  box-shadow: 0 0 12px rgba(37, 99, 235, 0.4);\n}\n.erp-top-avatar[data-av-theme=\"apple\"] {\n  background: linear-gradient(145deg, rgba(255, 255, 255, 0.45), rgba(56, 189, 248, 0.28) 52%, rgba(168, 85, 247, 0.28));\n  backdrop-filter: blur(16px) saturate(185%);\n  -webkit-backdrop-filter: blur(16px) saturate(185%);\n  border: 1.5px solid rgba(255, 255, 255, 0.72);\n  color: #0f172a;\n  box-shadow: 0 4px 14px rgba(14, 165, 233, 0.26), inset 0 1px 1px rgba(255, 255, 255, 0.8);\n}\n[data-theme=\"dark\"] .erp-top-avatar[data-av-theme=\"apple\"] {\n  background: linear-gradient(145deg, rgba(30, 41, 59, 0.78), rgba(56, 189, 248, 0.24) 55%, rgba(139, 92, 246, 0.28));\n  border-color: rgba(255, 255, 255, 0.28);\n  color: #f8fafc;\n}\n.erp-top-avatar[data-av-theme=\"apple\"] .erp-av-label {\n  background: rgba(15, 23, 42, 0.24);\n  color: #ffffff;\n}\n.erp-top-avatar[data-av-theme=\"swords\"] {\n  background: radial-gradient(circle at 35% 30%, #4c0519, #10060a 84%);\n  border: 1px solid rgba(251, 113, 133, 0.55);\n  box-shadow: 0 4px 12px rgba(190, 18, 60, 0.3);\n}\n.erp-top-avatar[data-av-theme=\"cars\"] {\n  background: radial-gradient(circle at 35% 30%, #171b24, #07080b 86%);\n  border: 1px solid rgba(255, 90, 31, 0.55);\n  box-shadow: 0 4px 12px rgba(255, 90, 31, 0.25);\n}\n.erp-top-avatar[data-av-theme=\"mecha\"] {\n  background: radial-gradient(circle at 35% 30%, #082038, #040912 86%);\n  border: 1px solid rgba(56, 189, 248, 0.55);\n  box-shadow: 0 4px 12px rgba(56, 189, 248, 0.25);\n}\n.erp-top-avatar[data-av-theme=\"ninja\"] {\n  background: radial-gradient(circle at 35% 30%, #111827, #06070b 86%);\n  border: 1px solid rgba(52, 211, 153, 0.48);\n  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.24);\n}\n\n#skit-erp-plus-root.is-minimal .erp-av-stage {\n  display: none;\n}\n\n/* Swords crossing continuously every 1s */\n.erp-av-sword-l {\n  transform-origin: 11px 25px;\n  animation: erpAvSwordL 1s cubic-bezier(0.32, 0.9, 0.45, 1) infinite;\n}\n.erp-av-sword-r {\n  transform-origin: 25px 25px;\n  animation: erpAvSwordR 1s cubic-bezier(0.32, 0.9, 0.45, 1) infinite;\n}\n.erp-av-clash-spark {\n  transform-origin: 18px 18px;\n  animation: erpAvSpark 1s ease-out infinite;\n}\n\n/* Cars Sport Chrono tachometer needle sweep */\n.erp-av-needle {\n  transform-origin: 18px 18px;\n  animation: erpAvTachNeedle 1.1s cubic-bezier(0.35, 0.9, 0.3, 1) infinite;\n}\n\n/* Mecha radar & LIDAR sweep */\n.erp-av-radar {\n  transform-origin: 18px 18px;\n  animation: erpAvSpinMedium 2.4s linear infinite;\n}\n.erp-av-visor {\n  animation: erpAvLidar 1.2s ease-in-out infinite alternate;\n}\n\n/* Ninja precision rotor & chakra */\n.erp-av-shuriken {\n  transform-origin: 18px 18px;\n  animation: erpAvSpinMedium 1s linear infinite;\n}\n.erp-av-chakra {\n  transform-origin: 18px 18px;\n  animation: erpAvPulseScale 1.2s ease-in-out infinite alternate;\n}\n\n/* Apple glass shimmer & orbit */\n.erp-av-apple-ring {\n  transform-origin: 18px 18px;\n  animation: erpAvSpinMedium 2.6s linear infinite;\n}\n.erp-av-apple-sheen {\n  animation: erpAvSheen 1.8s ease-in-out infinite;\n}\n\n/* Classic orbital pulse */\n.erp-av-classic-ring {\n  transform-origin: 18px 18px;\n  animation: erpAvSpinMedium 2s linear infinite;\n}\n.erp-av-classic-pulse {\n  transform-origin: 18px 18px;\n  animation: erpAvPulseScale 1.2s ease-in-out infinite alternate;\n}\n\n@keyframes erpAvSwordL {\n  0%, 100% { transform: rotate(-24deg) translate(-1.5px, 1px); }\n  45%, 56% { transform: rotate(6deg) translate(1px, -1px); }\n}\n@keyframes erpAvSwordR {\n  0%, 100% { transform: rotate(24deg) translate(1.5px, 1px); }\n  45%, 56% { transform: rotate(-6deg) translate(-1px, -1px); }\n}\n@keyframes erpAvSpark {\n  0%, 38% { opacity: 0; transform: scale(0.2); }\n  48% { opacity: 0.95; transform: scale(1.1); }\n  72%, 100% { opacity: 0; transform: scale(0.2); }\n}\n@keyframes erpAvTachNeedle {\n  0% { transform: rotate(-55deg); }\n  55% { transform: rotate(42deg); }\n  75% { transform: rotate(28deg); }\n  100% { transform: rotate(-55deg); }\n}\n@keyframes erpAvLidar {\n  0% { transform: translateY(-6px); opacity: 0.5; }\n  100% { transform: translateY(6px); opacity: 1; }\n}\n@keyframes erpAvSpinMedium {\n  from { transform: rotate(0deg); }\n  to { transform: rotate(360deg); }\n}\n@keyframes erpAvPulseScale {\n  from { transform: scale(0.9); opacity: 0.5; }\n  to { transform: scale(1.04); opacity: 0.95; }\n}\n@keyframes erpAvSheen {\n  0% { transform: translateX(-22px) rotate(25deg); opacity: 0; }\n  45% { opacity: 0.55; }\n  100% { transform: translateX(30px) rotate(25deg); opacity: 0; }\n}\n";

// === bg-art.js ===
(function (root) {
  var ERP = (root.SKIT_ERP = root.SKIT_ERP || {});
  ERP.ANIME_ART = {
    swords: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAcFBgYGBQcGBgYICAcJCxIMCwoKCxcQEQ0SGxccHBoXGhkdISokHR8oIBkaJTIlKCwtLzAvHSM0ODQuNyouLy7/2wBDAQgICAsKCxYMDBYuHhoeLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi7/wAARCAQAAkADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD5+JzRSUtamYUUUUAFFFFABRRRQAUUUUAFLSUUALRSUtAC0UlLQAUUUUAFFFFAB+FFFFABRRRQAUUUUAFJS0UAFFHpRTEBoopKBhRRRQAdKKKKBBRS0UAFFJS0AFFFFAC0lFFAC0lFFABS0lFABSUtJSAO9FFFABRRSUALRRRQAUlLSGgBKKWkoAKKKKBhRRRQAUUUUALRRRQAUtJS0AFFFFAhtLRRQMKKSloAKKKWgBKKWkoAKKKKQBRS0UAJRS0UAFFFFMBaKKKACiiikAUUUlAC0UUUwCiiigAooooAKKKKYgNJS0UAJRS96KAEooooAKKKKACloooGFFFGaBBRRRQAUUtFACUUUUAFJS0UgEopaSgBKKKKAClpKWgAooooASilpKAEooooGFFFFABRRRQAUtFFABS0lLQIKKKKAEooooGFFFLQAUUUlAC0lLRQAUUCikAUUUUAFFBooAKKKKAFopKWgAooooAKKKKYBRQaKACiikoAWikooAWikooELRRRTABRRRQAUn4UUUDCiiimAtFHeikAUUUfSgQUUUUDCiiigQtJRRQAUUUUAFJS0lIApKdSGgBKWkpaACiikoAWg0lLQAlJRRQMKDRS0AJ2oopRQACilooEFFFFABRRQKAEooo+lABS0UUDCiiigAoopaAEooopAFLSUUALiiiigAopaSgAooooAKKKKACiiimAUUUlABmiiigApaSlFAgooooAKKKKACiiloASilpcUwGYpQKXFL2oAQ0gFOxRQAYoxS0UAJikpaKAEopaQ0AJRRiigYUUtFAhKKDRxQMKSlooASilpKQgooooAKKKKAEooNFABRRRQACloFFABRRRQAUUUUAFLSUUAJRRRQAUtJS0DCiiigAooooAKKKKQBS0UUwCiiigYUUUUCCiiigBKWkpaACkoooC4UlLRQISloooAKWjiigAoooFMBaSlzRQAUUUtAABRRRQACilFH4UAFGKBS0AAoNFIaAA0lBooAKSlpKACilooASilNJQAUYooFABRS0hoASg0UUAJRS8UUgEoooNABSUtFACUUtFABRRRQAUUUtACUUtJQAUUUtADaKKKBhRRRQAUtJRQAtJRRQAUUUUALRSUtAC0UlLQFwoopKAYtJmikoELRSUtABRR+NFABRRRQAUUUtACUtFFABS0UUwDFLSUtABSUUtABilpKX8aAFopBRQAtFFJQAGiiigBKKDRQAUlFFABRRxS0AGaKSloAKSlpKAFoNJQaACkoooAKKKKAAUhopaQCUUUUAFFFFABRRRQAtFFJQAtFJRQAUtFFADaKKKBhRRRQAUd6Wk/GgAooooAKKKKACiiigQtFFJQAUUUUDCiiigQUopKWgAooooAKKKWgAooopgFLSUtABS0lFABRRRQAtFJS0AFLSUUAKKKKKAFpKKKACiikoAKSlooASiiigAooooAKKKWgAoopKACiiigAoopKACiiigAooooAKKKSkAtFHFFMAooFFABRRRSASloooAKKMUtADaKXFGKBjaWloxTAQ0lLRikISilxSUDCilooASilxRigQlFLRQAlFFFABRRS0AHeilooASilxRQAUUUUwCilxRigBKWjFLigBKKWkoAKKKMUAFFLRQAUdaKXFAB0paSgUAFFFGKACiijFABSYpaKADFJilpcUANxSU4ikoATFFLRQAlFLSYoAWiiigANJilpKACgUUUAFJS0UAJRRS4pAJRRiigAopaKYCUUuKMUgEpaMUUAFLQKKYCGiiigBKKWikAlFLikpgJRS0UhiUUUUxBRRRSAKKKKACkpaMUxhSiiigQtGKKKAExSgUUuKAEpcUUUAGKKKKACilooASilopgJRS0UgEopeKMUAFFGKKYBSigClxQAlFLSGgApKWigBKWgUtACEUUtJQACg0tJQAmKSnGkpAJRS0UAJSiiigBKSlooAKMUUUAFJS0UAJRRRQAUUtFACYopelFACUUtJQAtFFFABS0lFABRS0UAJRilooASkpTRQA3FBpTSUAFFFFABRiiigAoopaAEpaKKACiiloASlopaAEApe9KKKAEooo+tMA5opaKAEpaMUtACUUUUAFBFLSUAJRS0YoABRS0UAFLSUtAgpKWjFACUYpaMUAJilxRRigAooooASkp2KQ0AJRijFFAxKKWikAlFGKKAEpaKWgAxSUtFAhKKMUUDEo6iloxxQAmKXFFLQISilpKBhijFLRQAmKKKKACiiigAopaMUAFJS0UANNIacRSUAJRilooATFGDS8UUAJijFFFABRRS0AJS0YooASloxRQAClopaACiiigBDRS0UwCijmigBaSiloABRigUtACUGiloASiiloAKKMUuKAEoopRQAUUtFAhKKWigBKKWkoAKSnUmKAEpKXFJQAUhpaKAEooooGFBpaKAG0tLijFIBKKKKACigUUAFGKKKBBRS0UDEpaKKAEopaKAEooooAKSlooAWiiigBDRQaKACkpaSgAoxRRQAmKKX8aKAEooooASloooAKKKWgApaSjFAC0UUtACUUtAFMBKKWloAbS0fhRQAUCjFGKAFooooAKKKKAAUtFFABRS0UCEpaBS0DCjFFLQISkxTqKAG0UtH4UAJSUtJQAUlLQaBiUlLRQITFFLRigYlLRilxQAUlLRQIQikxTqSgYn40UtJikAUUtFAhKKKMUDCloooEFJS0lABRRRQMKKKWgQYpOKU0mKBhRRRQAUlLRQAmKMUopcUANxRinUhoAbijFOooAbiinUYoAbijFLRQAUUUuKACiiimAGigiloASloooAKSlooASloooAKKKWgQlKKKKBhRRRQIWgUYpaAClFJzS0AFFLSUAGKSlooGFJRS0CEpDS0UAJRilpKAEopaDQAlFLiigBKKXFFACUUtJigAoxS0UAJSUppKACiiigBKKWikMKKKKBBRRRQMKKKKYBRRSgUAJRRiikAmKKWigAooooAKWjHvRQAUlOoAoAbijFPxRQAzFLS4oxQAyjFOxRigBuKMU7HvRigBtLS4pMUwA0UUUAHWiiigQUUUUAFFFFIAzRQaWgApaBS0wExS4oooAKKKKAFooooAKKKMUAFFFLQAlFFFABSUoooASlpaSgBKMUtJQAlGKdRigBKKXHvSUAFJS0UAJRS96SgApDS0lACUUtFIBKKXHvSGmAUUUYoAKKXFGKQBijFLilxQA2lpcUYoAQ0lLSUDCijiigAooxRQAUUUUALTqaKdQIKKAaKADFGKUUtMBuKMU7FGKAGYoxS80mKQCUUtGaYDaKDS80AJikpaDQAlFFLSASiiigApaSlpgLRRzS0AFFFFABSgUUtABj3oxRS0AJRRS0AJS0UUAJRRRQAlLRS0AJRS49qSkAlFLiimAUUtFACYpKdSGgBtFLRQAUUUUgEpKWg0wEpKWigBKKOaKACilxSUALRRinYpAAFKBQKUUwAikp1GKAI8UU4ikxQMbRS4ooASilooATFGKWigQUUUtACU4UgFOAoAXFGKWigBKKWkoAMUmKWigYzFIRT6DQIjxzRTiKTBoASkIp2KMUANpKfijFAxlGOadijFACYpcUtLQITFLiiloATFFOooASiloNACUtJS4oASloxRQAUUUtACUUtFACUUtFACUYpaKAEoopaAEpcUU4DNADcUYqTFIRQBEaKcymm0AJRS0lABRS4pKACkpaKAG4pcUuKMUAJijFOoxQAgFOxSgU4CgBuKUCnbaAKAExS7adiloAhpMU6jFADCKKd3pKAG0YpaKBjcUuKXFGKAEopaMUCAU6kFLQMWjFAp1AhuKKdRigBuKMU7FGKBjMUYp2KMUCGEUmKdijFAxtFOxRigQ2kp+KTFADaMU7FGKBjaWlxS4oENoxS0UDD6UUUtAhMUUtFACUtFFAxKWiigQlLRRQAUUUtAMSilxRigBKKdikxQAlFLiigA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',
    cars: 'data:image/jpeg;base64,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',
    mecha: 'data:image/jpeg;base64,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NJQAUUdaKACkpaKACiij6UAFFFLQAlLRRQAUdqSl7UAFFL2pD0oAKKKKAFFFFFABSUfWl+tACUY9qXApaAG4op30oNADaKWg0AJRRRQAUUUUAJRRRQAGiiigBaSg0UABFHeiigBaKKKACgUlKKBiilo7UUCCilpOKACilpAc0AOFOWmCnigCGigdKKBhSUtJ+FABS0lLQAlAopRQAUUUUCEo70HrRQMKXikpaBCUUtJQMMCijFLQACiiigQUlLSGgYUUlFAC0UCigQEUfhS49qMUDCijtRQIKKKAKADFKKMUUAFFFGKAAijGKMUtACUUtJ1oAKBS4pPwoAWikpcUAFFFFABx60Uv4UmKAE70lOxSUAJQelFL2oATFJinYpKACiikoAKKKMUDCjvRR1oELRRRQMBSigdaWgAFLRRQIKKKKACkpelFAC06kHNLQBDRRRQMDRRRQAUUUUCCilpKACiiigBKWiigAoooNAxKKKWgQUUUUAFFAooASlopelAxtHTpS0d+9AgpBS0UAHNH0oFLQAlFLiigBMUtFLQAnelooFACUtGKAKBicUtLQBQITFGKXFFADaWilxmgYlBpSKMUCEo5o70UAFFFA+lAC02looATFHFKePekoAKPxpcUUANoxTsUYoAbiilxRQMSilxSUCDFKBQKWgBMYp1JS0AFJS0lABS0UCgBaKKSgBRThTRSigCKg0UlAxaKKKAFopKWgQlFFFAC02nUnagAHvRx60d+tBoAKOaQUtABRRRQAdqKWkoABRRRQAUd6KKACiij8KACijFLQAAU4gUgxQelAAaSiigApQPakAp1ABRRilxQA2gU7FGKAEop2BSUCEopcUYFAxO9FLijFAXEoxSke9GKAG4NLS4oxmgLiUlLijpQFwpKWigBDQBxS4ooATiloooEFFFFABRRQaAG0nelNJ3oGPHSgUCigApaTrRQIKKWkoGFFLRQACiikoAWlpKBQBHSUtFAxKWk6UtABS/jSUUCFpKKO1ABS0UlABS4xRSd6ACiilNACYpaSigApKWkoAWikpaAClApKWgBKWg0uKAE/Glo7UUAJRR7UUAFGKO9OA4oAKWk5o7UALS0lLQIWik+lLQFhKUCilouAmOlJjinUYoENpaDRinYBKKKAaQwNFLSd6ADBopaKAGminGmmgAFKRxSUGgEJRxRS8dKAEzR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',
    ninja: 'data:image/jpeg;base64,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KwtjJNV2gcscE4q8ZMDpQrqfalZDuZboytgikwRVqdsP2xVZmyeKkYUd6SigYtJS0rMWIyegAH0oENxRilNJQMMe1FFFAC96KSigQUUUUDCikpaACjtRSUALRRRQAtFJRQAtJjiiigQmKUAYJzj29aKXNAxKABg5NFFACUv8qKKACkpaBQAUZoooADSYpaMHNACUUo+lGKACjFLRQAmKPelooENo4oo/GgYlKOTR3pR0oASilxSUAKKePamCpB1oEQ0UpooGA24OQc9sUUDrzQaAFApCKKCaAHo3apVCkVAKcDjnpQIkK9ai21Jvz1pwOaAICuKNhq1tBFIUGKAuVOh6VYiJxjrSMgp8YGOKAJ1FL0NMLkU5WDcjg1QiYYIpQKYGA70b8daYiT6UEE00vjHpUuOKYiJ+B0zWc7PkmtKQdsj6VXfaPQ1LGijyetFSyhSMrUNSWLRSUtAC8UlHSloASjFLSkYOMigBtLilpKAExRS0YoASloxS4oAbRTsUYoAbiilxRQAlGBS0UAJiilxSUAJS0oBJwAST0FH1oASijFFABRRRQAUtJS0CCjiiigAoOMnaOPeiigAooooAOKKKKACiloxQAfhSUfjRmgBtApaSgYtGKSloEJS0lLTGFSLim05RSERGkpaSgYtFFJQAtFFFACU4N2NJSUAPPFKjAHrTQe1JQIs+YCKiaTJPJxUYPFPVQepoATe3rn60rOAxKBgvoTk0MmO9MoGSiUkYJo34qLFHNMRIZW7daswFmTJIJ9KpgU+Nip4pAy2wf+EH6GllkOwAEhhUfnkDHNRF807isSBweSxBpCr/ADENwaYh5zirC7euKAIPKwuagIwcVpMF8v5SM+lZ7/epDQ2lAzSU5CAeelAxwSkZSp5qZcN0NOKZHNAir26UvelcbWIoFAxMUUuKKBCYpaBSge9ACUUuKXFADcUUuKXFADcUmKdijHpQA2inYpMe1ADaKWgg0DD3HBpKWigBKOnY4pad8zKFJJVeg9KAI6XBp4X2pcYoAZtoxxTifyptAhKKKOKAClpKXtQAUmKWkoAKBilxShSegoASlOMDGc980rLimmgBKKKM5oASiiloATmk5p1FACUoH5UAU/igBoqSMEmhVz2qdFC0AUaKKKBgaSlooASilooAKSlopgFFJS0AAooooAOvU0UUp69qACjFAopCFoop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'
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
      id: 'swords',
      name: 'Swords · Atelier',
      fxName: 'Crimson Damascus UI',
      icon: 'award',
      statusBar: '#0d070a',
      accent: '#e11d48',
      css: artBg('swords', svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800"><rect width="400" height="800" fill="#0d070a"/></svg>`))
    },
    {
      id: 'cars',
      name: 'Cars · GT-R Night',
      fxName: 'Obsidian Crimson UI',
      icon: 'car',
      statusBar: '#07080d',
      accent: '#dc2626',
      css: artBg('cars', svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800"><rect width="400" height="800" fill="#07080d"/></svg>`))
    },
    {
      id: 'mecha',
      name: 'Mecha · Orbital',
      fxName: 'Cobalt Hangar HUD',
      icon: 'shield',
      statusBar: '#040912',
      accent: '#0ea5e9',
      css: artBg('mecha', svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800"><rect width="400" height="800" fill="#040912"/></svg>`))
    },
    {
      id: 'ninja',
      name: 'Ninja · Kyoto',
      fxName: 'Emerald Stealth UI',
      icon: 'sparkles',
      statusBar: '#06080d',
      accent: '#10b981',
      css: artBg('ninja', svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800"><rect width="400" height="800" fill="#06080d"/></svg>`))
    }
  ];

  ERP.WALLPAPERS = ERP.ANIME_STYLES;

  ERP.APP_UPDATE = {
    versionCode: 8,
    versionName: '1.2.5',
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

  const Parser = {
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
        res = await fetch(url, { credentials: 'include' });
      } catch (err) {
        if (typeof ERP.setOnline === 'function') ERP.setOnline(false);
        throw err;
      }
      if (typeof ERP.setOnline === 'function') ERP.setOnline(true);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const html = await res.text();
      if (res.url && res.url.includes('/signin/index')) {
        throw new Error('SESSION_EXPIRED');
      }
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
      if (res.url && res.url.includes('/signin/index')) {
        throw new Error('SESSION_EXPIRED');
      }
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
        throw new Error('SESSION_EXPIRED');
      }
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
    const dueTotal = (d.dueFees || []).reduce((sum, f) => sum + parseFirstAmount(f.amount || f.due || f.title || ''), 0);
    const dueText = (d.dueFees && d.dueFees.length) ? (dueTotal > 0 ? `Rs. ${dueTotal.toLocaleString('en-IN')}` : `${d.dueFees.length} due`) : 'Clear';
    const msgCount = (d.recentMessages || []).length;
    const eyebrowSub = d.profileSummary.subtitle ? ` · ${d.profileSummary.subtitle}` : '';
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
              ${u.status === 'downloading' || u.status === 'installing' ? `
                <div style="margin-bottom:10px;">
                  <div class="erp-progress-track" style="height:8px;border-radius:999px;background:var(--bg-muted);overflow:hidden;">
                    <div style="height:100%;width:${pct}%;background:var(--electric);transition:width 0.2s ease;"></div>
                  </div>
                  <div style="font-size:11.5px;color:var(--text-subtle);margin-top:4px;">${pct}% · ${esc(u.statusText || 'Downloading update...')}</div>
                </div>
              ` : ''}
              ${u.available ? `
                <button class="erp-btn erp-btn-primary erp-btn-block" type="button" data-install-update style="margin-bottom:10px;">
                  ${ERP.icon('download', 15)} ${u.status === 'permission' ? 'Allow &amp; Install Update' : (u.status === 'downloading' ? 'Downloading...' : `Download &amp; Install v${esc((rem && rem.versionName) || '')}`)}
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
      const navLight = { swords: '#f8f5f0', cars: '#eef1f5', mecha: '#edf3f8', ninja: '#f3f4f6' };
      const navDark = { swords: '#090609', cars: '#08090c', mecha: '#040912', ninja: '#06070b' };
      statusHex = (st && st.statusBar) || '#11070c';
      navHex = resolved === 'dark' ? (navDark[animeStyle] || '#090609') : (navLight[animeStyle] || '#f8f5f0');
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
        swords: { accent: '#be123c', dAccent: '#f43f5e', lBg: '#f8f5f0', dBg: '#090609', dCard: '#140c10', lBor: '#e7d5d8', dBor: 'rgba(244,63,94,0.34)' },
        cars: { accent: '#dc2626', dAccent: '#ef4444', lBg: '#f1f3f7', dBg: '#07080d', dCard: '#11121a', lBor: '#d1d5db', dBor: 'rgba(239,68,68,0.34)' },
        mecha: { accent: '#0369a1', dAccent: '#38bdf8', lBg: '#edf3f8', dBg: '#040912', dCard: '#0b1526', lBor: '#cbd5e1', dBor: 'rgba(56,189,248,0.30)' },
        ninja: { accent: '#059669', dAccent: '#34d399', lBg: '#f3f4f6', dBg: '#06080d', dCard: '#10121b', lBor: '#e2e8f0', dBor: 'rgba(52,211,153,0.28)' }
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
    if (root.SKITAndroid && typeof root.SKITAndroid.downloadAndInstallUpdate === 'function') {
      if (u.status === 'permission' && typeof root.SKITAndroid.installPendingUpdate === 'function') {
        root.SKITAndroid.installPendingUpdate();
        return;
      }
      State.updateState = { ...u, status: 'downloading', progress: 2, statusText: 'Starting download...' };
      render();
      try {
        root.SKITAndroid.downloadAndInstallUpdate(u.remote.apkUrl, u.remote.versionName || '');
      } catch (err) {
        toast('Could not launch updater');
      }
    } else {
      window.open(u.remote.apkUrl, '_blank', 'noopener');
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
    return `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;flex-wrap:wrap;">
        <span class="erp-nav-group-label" style="padding:0;">All Apps (${hits.length})</span>
        <div style="display:flex;align-items:center;gap:6px;">
          <button class="erp-btn erp-btn-sm" data-route="settings">${ERP.icon('settings', 14)} Settings</button>
          ${!State.minimalMode ? `<button class="erp-btn erp-btn-primary erp-btn-sm" data-open-modal="edit-shortcuts">${ERP.icon('grid', 14)} Edit Icons</button>` : ''}
        </div>
      </div>
      <div class="erp-app-grid">
        ${hits.map((r) => `
          <button class="erp-app-tile" ${r.isActionModal ? `data-open-modal="${esc(r.isActionModal)}"` : `data-route="${esc(r.id)}"`}>
            ${ERP.icon(r.icon, 21)}
            <span>${esc(r.title)}</span>
          </button>
        `).join('')}
      </div>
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
          <div style="font-size:12px;color:var(--text-muted);margin-bottom:8px;">${esc(rem.notes || 'Tap below to download and install the latest build from GitHub.')}</div>
          ${up.status === 'downloading' ? `<div style="font-size:11.5px;font-weight:700;color:var(--electric);margin-bottom:8px;">Downloading... ${Number(up.progress) || 0}%</div>` : ''}
          <button class="erp-btn erp-btn-primary erp-btn-sm erp-btn-block" type="button" data-install-update>
            ${ERP.icon('download', 14)} ${up.status === 'permission' ? 'Allow &amp; Install Update' : (up.status === 'downloading' ? 'Downloading...' : 'Download &amp; Install Update')}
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
      return `
        <div class="erp-modal-backdrop" data-close-backdrop>
          <div class="erp-modal">
            <div class="erp-modal-head">
              <div class="erp-input-wrap" style="flex:1;">
                ${ERP.icon('search', 16)}
                <input id="erp-cmd-input" class="erp-input" type="search" placeholder="Jump to any ERP module or action..." value="${esc(State.ui.cmdQ || '')}" data-bind-input="cmdQ" data-zone-target="cmd-results">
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

      <nav class="erp-bottomnav" aria-label="Primary Mobile Navigation">
        ${bottomRoutes.map((r) => `
          <button class="erp-bottom-btn ${State.route === r.id ? 'active' : ''}" data-route="${esc(r.id)}">
            <span class="erp-bottom-icon">${ERP.icon(r.icon, 20)}</span>
            <span>${esc(r.title === 'Fee Statement' ? 'Fees' : r.title)}</span>
          </button>
        `).join('')}
        <button class="erp-bottom-btn ${State.modal && State.modal.type === 'search' ? 'active' : ''}" data-open-modal="search">
          <span class="erp-bottom-icon">${ERP.icon('grid', 20)}</span>
          <span>Apps</span>
        </button>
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

    // Network online/offline listeners + active connectivity probe
    if (!root.__SKIT_NET_BOUND__) {
      root.__SKIT_NET_BOUND__ = true;
      window.addEventListener('online', () => { checkConnectivity(); });
      window.addEventListener('offline', () => { setOnlineState(false); });
      document.addEventListener('visibilitychange', () => { if (!document.hidden) checkConnectivity(); });
      window.addEventListener('focus', () => { checkConnectivity(); });
      window.addEventListener('resize', () => { if (State.route === 'gmail' || State.route === 'classroom') syncNativeGoogleView(); });
    }
    checkConnectivity();
    if (!root.__SKIT_UPDATER_INIT__) {
      root.__SKIT_UPDATER_INIT__ = true;
      setTimeout(() => { checkForAppUpdate(false); }, 1800);
    }

    // Start 15s live ticker for Green/Yellow/Red class colors + 4-min lock-screen notifications
    if (State.isLive && !root.__SKIT_TICKER__) {
      const tick = () => {
        checkConnectivity();
    if (!root.__SKIT_UPDATER_INIT__) {
      root.__SKIT_UPDATER_INIT__ = true;
      setTimeout(() => { checkForAppUpdate(false); }, 1800);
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
