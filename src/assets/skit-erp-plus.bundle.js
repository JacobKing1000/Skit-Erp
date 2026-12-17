(function () {
  var INLINE_CSS = ":root {\n  --studio-bg: #e2e8f0;\n  --navy: #040d2e;\n  --navy-2: #091747;\n  --navy-tile: rgba(255, 255, 255, 0.11);\n  --navy-border: rgba(255, 255, 255, 0.14);\n  --electric: #0066ff;\n  --electric-hover: #0052cc;\n  --electric-soft: #eaf2ff;\n  --bar-muted: #cbd5e1;\n\n  --bg: #f4f7fc;\n  --bg-elev: #ffffff;\n  --bg-soft: #f8fafd;\n  --bg-muted: #e6ecf5;\n  --text: #0b132b;\n  --text-muted: #475569;\n  --text-subtle: #64748b;\n  --border: #e5eaf3;\n\n  --primary: #0066ff;\n  --primary-hover: #0052cc;\n  --primary-soft: rgba(0, 102, 255, 0.1);\n  --accent: #0ea5e9;\n  --accent-soft: rgba(14, 165, 233, 0.12);\n  --danger: #ef4444;\n  --danger-soft: rgba(239, 68, 68, 0.12);\n  --warn: #f59e0b;\n  --warn-soft: rgba(245, 158, 11, 0.13);\n  --success: #10b981;\n  --success-soft: rgba(16, 185, 129, 0.13);\n\n  --shadow-phone: 0 24px 64px rgba(4, 13, 46, 0.22);\n  --shadow-sm: 0 2px 8px rgba(11, 19, 43, 0.05);\n  --shadow-md: 0 12px 28px rgba(11, 19, 43, 0.12);\n  --radius: 20px;\n  --radius-sm: 12px;\n  --bottombar-h: 72px;\n}\n\n[data-theme=\"dark\"] {\n  --studio-bg: #000000;\n  --navy: #000000;\n  --navy-2: #09090b;\n  --navy-tile: rgba(255, 255, 255, 0.08);\n  --navy-border: rgba(255, 255, 255, 0.13);\n  --bg: #000000;\n  --bg-elev: #0b0b0e;\n  --bg-soft: #141418;\n  --bg-muted: #1e1e24;\n  --text: #ffffff;\n  --text-muted: #d4d4d8;\n  --text-subtle: #a1a1aa;\n  --border: rgba(255, 255, 255, 0.11);\n  --electric-soft: rgba(0, 102, 255, 0.2);\n  --bar-muted: #27272a;\n  --shadow-phone: 0 24px 64px rgba(0, 0, 0, 0.85);\n  --shadow-sm: 0 2px 10px rgba(0, 0, 0, 0.45);\n  --shadow-md: 0 14px 32px rgba(0, 0, 0, 0.7);\n}\n\n[data-theme=\"dark\"] #skit-erp-plus-root {\n  border-color: #1c1c21;\n}\n\n[data-theme=\"dark\"] .erp-sheet {\n  border-top: 1px solid rgba(255, 255, 255, 0.11);\n}\n\n[data-theme=\"dark\"] .erp-card-dark {\n  background: linear-gradient(155deg, #0b0b0e, #000000);\n}\n\n[data-theme=\"dark\"] .erp-toast {\n  background: #141418;\n  border: 1px solid rgba(255, 255, 255, 0.14);\n}\n\nbody.skit-erp-plus-active > :not(#skit-erp-plus-root):not(.erp-toast-wrap):not(.erp-anime-slash):not(.erp-nyan-overlay) {\n  display: none !important;\n}\n\n.erp-sync-bar {\n  height: 2.5px;\n  width: 100%;\n  background: linear-gradient(90deg, transparent, var(--electric), #38bdf8, transparent);\n  background-size: 200% 100%;\n  animation: erpSyncSlide 1.1s linear infinite;\n}\n\n@keyframes erpSyncSlide {\n  0% { background-position: 200% 0; }\n  100% { background-position: -200% 0; }\n}\n\n#skit-erp-plus-root,\n#skit-erp-plus-root * {\n  box-sizing: border-box;\n  -webkit-tap-highlight-color: transparent;\n  scrollbar-width: none;\n  -ms-overflow-style: none;\n}\n\n#skit-erp-plus-root::-webkit-scrollbar,\n#skit-erp-plus-root *::-webkit-scrollbar,\nhtml::-webkit-scrollbar,\nbody::-webkit-scrollbar {\n  display: none;\n  width: 0;\n  height: 0;\n}\n\nhtml, body {\n  margin: 0;\n  padding: 0;\n  background: var(--studio-bg);\n  color: var(--text);\n  font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Display\", \"Segoe UI\", Roboto, \"Inter\", sans-serif;\n  line-height: 1.4;\n  overflow-x: hidden;\n}\n\n/* Phone-sized mobile app shell centered on larger viewports */\n#skit-erp-plus-root {\n  height: 100dvh;\n  width: 100%;\n  max-width: 440px;\n  margin: 0 auto;\n  background: var(--bg);\n  color: var(--text);\n  display: flex;\n  flex-direction: column;\n  position: relative;\n  overflow: hidden;\n  box-shadow: var(--shadow-phone);\n}\n\n#skit-erp-plus-root.is-wide {\n  max-width: 1020px;\n}\n\n@media (min-width: 520px) and (pointer: fine) and (min-height: 580px) {\n  body {\n    padding: 14px 0;\n  }\n  #skit-erp-plus-root {\n    height: calc(100dvh - 28px);\n    border-radius: 34px;\n    overflow: hidden;\n    border: 6px solid #0f172a;\n  }\n}\n\n/* Full-bleed responsive layout on touch devices & phone landscape */\n@media (pointer: coarse), (max-height: 580px) {\n  body {\n    padding: 0;\n  }\n  #skit-erp-plus-root {\n    max-width: 100%;\n    height: 100dvh;\n    border: none;\n    border-radius: 0;\n    box-shadow: none;\n  }\n}\n\n.erp-ico {\n  flex-shrink: 0;\n  display: inline-block;\n  vertical-align: middle;\n}\n\n/* Midnight Navy Top App Header (inspired by reference screenshot) */\n.erp-topbar {\n  background: var(--navy);\n  color: #ffffff;\n  padding: 14px 16px 10px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  flex-shrink: 0;\n}\n\n.erp-topbar-left {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n  flex: 1;\n}\n\n.erp-top-avatar {\n  position: relative;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  background: linear-gradient(135deg, #1d72ff, #0ea5e9);\n  color: #fff;\n  font-weight: 800;\n  font-size: 13px;\n  display: grid;\n  place-items: center;\n  border: 2px solid rgba(255, 255, 255, 0.25);\n  cursor: pointer;\n  flex-shrink: 0;\n  overflow: hidden;\n  padding: 0;\n}\n\n.erp-av-stage {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  z-index: 1;\n}\n\n.erp-av-stage svg {\n  width: 100%;\n  height: 100%;\n  display: block;\n}\n\n.erp-av-label {\n  position: relative;\n  z-index: 2;\n  font-size: 11px;\n  font-weight: 900;\n  letter-spacing: 0.02em;\n  line-height: 1;\n  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.92), 0 0 8px rgba(0, 0, 0, 0.78);\n  padding: 2px 4px;\n  border-radius: 6px;\n  background: rgba(8, 10, 18, 0.34);\n}\n\n.erp-top-avatar img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n\n.erp-top-title {\n  font-size: 16px;\n  font-weight: 700;\n  color: #ffffff;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.erp-topbar-actions {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-shrink: 0;\n}\n\n.erp-icon-btn {\n  position: relative;\n  width: 36px;\n  height: 36px;\n  border-radius: 12px;\n  border: 1px solid var(--navy-border);\n  background: var(--navy-tile);\n  color: #ffffff;\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n\n.erp-icon-btn:hover {\n  background: rgba(255, 255, 255, 0.2);\n}\n\n.erp-icon-btn-light {\n  border: 1px solid var(--border);\n  background: var(--bg-soft);\n  color: var(--text);\n}\n\n.erp-badge-count {\n  position: absolute;\n  top: -4px;\n  right: -4px;\n  min-width: 17px;\n  height: 17px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background: #ef4444;\n  color: #fff;\n  font-size: 10px;\n  font-weight: 800;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border: 2px solid var(--navy);\n}\n.erp-notif-btn.active {\n  background: var(--electric);\n  border-color: transparent;\n  color: #ffffff;\n}\n.erp-notif-badge {\n  position: absolute;\n  top: -4px;\n  right: -4px;\n  min-width: 16px;\n  height: 16px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background: #ef4444;\n  color: #ffffff;\n  font-size: 9.5px;\n  font-weight: 800;\n  line-height: 16px;\n  text-align: center;\n  border: 1.5px solid var(--navy);\n  pointer-events: none;\n}\n\n#skit-erp-plus-root.is-workspace .erp-main {\n  padding: 0 !important;\n  overflow: hidden !important;\n  display: flex;\n  flex-direction: column;\n}\n.erp-gwrap-shell {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  background: var(--bg);\n}\n.erp-gwrap-bar {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  padding: 5px 10px;\n  background: var(--bg-elev);\n  border-bottom: 1px solid var(--border);\n}\n.erp-gwrap-left {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  flex: 1;\n  overflow: hidden;\n}\n.erp-gwrap-title {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.erp-gwrap-zoom {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n}\n.erp-gwrap-zoom .erp-btn-sm {\n  padding: 4px 7px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.erp-gwrap-actions {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  flex-shrink: 0;\n}\n.erp-gwrap-bar .is-dim {\n  opacity: 0.45;\n  pointer-events: none;\n}\n.erp-gwrap-stage {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--bg);\n}\n[data-palette=\"apple\"] .erp-gwrap-bar {\n  background: rgba(255, 255, 255, 0.72);\n  backdrop-filter: blur(20px) saturate(180%);\n  -webkit-backdrop-filter: blur(20px) saturate(180%);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-gwrap-bar {\n  background: rgba(15, 23, 42, 0.76);\n}\n[data-palette=\"anime\"] .erp-gwrap-bar {\n  border-bottom: 1px solid var(--border);\n}\n@media (max-width: 480px) {\n  .erp-gwrap-actions .erp-pill {\n    display: none;\n  }\n}\n\n.erp-mode-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 9px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 700;\n  background: var(--navy-tile);\n  color: #dbeafe;\n  border: 1px solid var(--navy-border);\n  cursor: pointer;\n  white-space: nowrap;\n}\n\n.erp-mode-pill.is-live {\n  background: rgba(16, 185, 129, 0.22);\n  color: #6ee7b7;\n  border-color: rgba(16, 185, 129, 0.4);\n}\n\n.erp-mode-pill.is-offline {\n  background: rgba(239, 68, 68, 0.2);\n  color: #fca5a5;\n  border-color: rgba(239, 68, 68, 0.4);\n}\n\n.erp-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n}\n\n/* Main Scrollable Phone Stage */\n.erp-main {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  overflow-y: auto;\n  overflow-x: hidden;\n  -webkit-overflow-scrolling: touch;\n  background: var(--bg);\n  scrollbar-width: none;\n}\n\n/* Midnight Navy Hero Section above the curved sheet */\n.erp-navy-hero {\n  background: var(--navy);\n  color: #ffffff;\n  padding: 8px 18px 42px;\n  margin-bottom: -24px;\n  text-align: center;\n  flex-shrink: 0;\n}\n\n.erp-navy-eyebrow {\n  font-size: 12px;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.65);\n  margin-bottom: 4px;\n}\n\n.erp-navy-metric {\n  font-size: 30px;\n  font-weight: 800;\n  letter-spacing: -0.03em;\n  color: #ffffff;\n  margin: 0 0 4px;\n  font-variant-numeric: tabular-nums;\n}\n\n.erp-navy-sub {\n  font-size: 12.5px;\n  color: rgba(255, 255, 255, 0.72);\n  margin-bottom: 18px;\n}\n\n/* Reference-style 3-4 Square Translucent Quick Action Tiles */\n.erp-action-tiles {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 10px;\n  max-width: 360px;\n  margin: 0 auto;\n}\n\n.erp-action-tile {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  background: transparent;\n  border: none;\n  color: #ffffff;\n  font-size: 11.5px;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 0;\n}\n\n.erp-action-tile > span:last-child {\n  color: rgba(255, 255, 255, 0.92);\n}\n\n.erp-action-box {\n  width: 54px;\n  height: 54px;\n  border-radius: 16px;\n  background: var(--navy-tile);\n  border: 1px solid var(--navy-border);\n  display: grid;\n  place-items: center;\n  color: #ffffff;\n  transition: transform 0.12s ease, background 0.15s ease;\n}\n\n.erp-action-tile:hover .erp-action-box {\n  background: rgba(255, 255, 255, 0.2);\n  transform: translateY(-1px);\n}\n\n/* Curved Elevated White/Dark Sheet */\n.erp-sheet {\n  flex: 1;\n  position: relative;\n  z-index: 2;\n  background: var(--bg);\n  color: var(--text);\n  border-radius: 28px 28px 0 0;\n  padding: 18px 16px 24px;\n  min-width: 0;\n  box-shadow: 0 -28px 0 0 var(--navy);\n}\n\n.erp-navy-hero + .erp-sheet {\n  box-shadow: none;\n}\n\n/* Inner Page Header (for subpages inside sheet) */\n.erp-page-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-bottom: 14px;\n}\n\n.erp-h1 {\n  margin: 0;\n  font-size: 20px;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n}\n\n.erp-subtitle {\n  margin: 2px 0 0;\n  font-size: 12.5px;\n  color: var(--text-subtle);\n}\n\n/* Cards & Lists */\n.erp-card {\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  padding: 15px;\n  box-shadow: var(--shadow-sm);\n  margin-bottom: 12px;\n  min-width: 0;\n}\n\n.erp-card-dark {\n  background: linear-gradient(155deg, #091747, #040d2e);\n  color: #ffffff;\n  border: 1px solid var(--navy-border);\n  border-radius: var(--radius);\n  padding: 16px;\n  margin-bottom: 12px;\n}\n\n.erp-card-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 12px;\n}\n\n.erp-card-title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  gap: 7px;\n}\n\n.erp-list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.erp-list-item {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 11px;\n  padding: 12px 13px;\n  border-radius: 15px;\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n  min-width: 0;\n  font-family: inherit;\n  text-align: left;\n  color: var(--text);\n}\n\n.erp-list-item.is-featured {\n  background: var(--electric-soft);\n  border-color: rgba(0, 102, 255, 0.25);\n}\n\n/* Live Timetable Status Colors (Green = 10m before, Yellow = 2m before, Red = Started) */\n.erp-list-item.is-class-green {\n  background: rgba(16, 185, 129, 0.12);\n  border-color: rgba(16, 185, 129, 0.45);\n  box-shadow: inset 4px 0 0 #10b981;\n}\n.erp-list-item.is-class-yellow {\n  background: rgba(245, 158, 11, 0.14);\n  border-color: rgba(245, 158, 11, 0.5);\n  box-shadow: inset 4px 0 0 #f59e0b;\n}\n.erp-list-item.is-class-red {\n  background: rgba(239, 68, 68, 0.13);\n  border-color: rgba(239, 68, 68, 0.5);\n  box-shadow: inset 4px 0 0 #ef4444;\n}\n.erp-list-item.is-class-ended {\n  opacity: 0.62;\n}\n\n.erp-legend-pills {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-bottom: 10px;\n}\n\n.erp-legend-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 9px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 700;\n  background: var(--bg-soft);\n  border: 1px solid var(--border);\n  color: var(--text-muted);\n}\n\n.erp-dot-color {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  display: inline-block;\n}\n\n.erp-list-item.clickable {\n  cursor: pointer;\n}\n\n.erp-list-icon {\n  width: 38px;\n  height: 38px;\n  border-radius: 12px;\n  background: var(--bg-soft);\n  color: var(--electric);\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n  border: 1px solid var(--border);\n}\n\n.erp-item-main {\n  min-width: 0;\n  flex: 1;\n}\n\n.erp-item-title {\n  font-size: 13.5px;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0 0 2px;\n  word-break: break-word;\n}\n\n.erp-item-meta {\n  font-size: 12px;\n  color: var(--text-subtle);\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  align-items: center;\n  word-break: break-word;\n}\n\n/* Grids (phone-friendly 1-col or 2-col compact) */\n.erp-grid {\n  display: grid;\n  gap: 10px;\n}\n.erp-grid-2 {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.erp-grid-3 {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n@media (max-width: 400px) {\n  .erp-grid-3 {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n\n/* Signature Bottom Navigation Bar (like reference screenshot!) */\n.erp-bottomnav {\n  flex-shrink: 0;\n  z-index: 42;\n  height: calc(var(--bottombar-h) + env(safe-area-inset-bottom, 0px));\n  padding-bottom: env(safe-area-inset-bottom, 0px);\n  background: var(--bg-elev);\n  border-top: 1px solid var(--border);\n  display: grid;\n  grid-template-columns: repeat(5, 1fr);\n  align-items: center;\n  padding-inline: 8px;\n}\n\n.erp-bottom-btn {\n  border: none;\n  background: transparent;\n  color: var(--text-subtle);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 3px;\n  font-size: 10.5px;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 4px 0;\n}\n\n.erp-bottom-icon {\n  width: 40px;\n  height: 40px;\n  border-radius: 13px;\n  display: grid;\n  place-items: center;\n  transition: background 0.15s ease, color 0.15s ease, transform 0.12s ease;\n}\n\n.erp-bottom-btn.active .erp-bottom-icon {\n  background: var(--electric);\n  color: #ffffff;\n  box-shadow: 0 6px 16px rgba(0, 102, 255, 0.35);\n}\n\n.erp-bottom-btn.active {\n  color: var(--electric);\n}\n\n/* Overlay Slide-Over App Drawer */\n.erp-sidebar-backdrop {\n  display: none;\n}\n.erp-sidebar-backdrop.open {\n  display: block;\n  position: fixed;\n  inset: 0;\n  background: rgba(4, 13, 46, 0.65);\n  z-index: 80;\n  backdrop-filter: blur(3px);\n}\n\n.erp-sidebar {\n  position: fixed;\n  top: 0;\n  left: 0;\n  bottom: 0;\n  width: min(86vw, 315px);\n  background: var(--bg-elev);\n  border-right: 1px solid var(--border);\n  z-index: 85;\n  display: flex;\n  flex-direction: column;\n  transform: translateX(-105%);\n  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);\n  box-shadow: var(--shadow-md);\n}\n\n.erp-sidebar.open {\n  transform: translateX(0);\n}\n\n.erp-sidebar-header {\n  padding: 14px;\n  background: var(--navy);\n  color: #fff;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.erp-sidebar-top-mobile {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n\n.erp-sidebar-nav {\n  flex: 1;\n  overflow-y: auto;\n  padding: 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n\n.erp-nav-group-label {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  color: var(--text-subtle);\n  padding: 0 8px 4px;\n}\n\n.erp-nav-item {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 9px 11px;\n  border-radius: 11px;\n  border: none;\n  background: transparent;\n  color: var(--text-muted);\n  font-size: 13.5px;\n  font-weight: 600;\n  text-align: left;\n  cursor: pointer;\n}\n\n.erp-nav-item:hover {\n  background: var(--bg-soft);\n  color: var(--text);\n}\n\n.erp-nav-item.active {\n  background: var(--electric-soft);\n  color: var(--electric);\n}\n\n.erp-sidebar-footer {\n  padding: 12px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n/* Charts & Graphic Components */\n.erp-chart-donut-wrap {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  flex-wrap: wrap;\n}\n\n.erp-donut-svg {\n  flex-shrink: 0;\n}\n\n.erp-donut-val {\n  font-size: 17px;\n  font-weight: 800;\n  fill: var(--text);\n}\n\n.erp-donut-lbl {\n  font-size: 10px;\n  font-weight: 600;\n  fill: var(--text-subtle);\n}\n\n.erp-chart-legend {\n  flex: 1;\n  min-width: 140px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.erp-legend-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12.5px;\n}\n\n.erp-legend-dot {\n  width: 10px;\n  height: 10px;\n  border-radius: 4px;\n  flex-shrink: 0;\n}\n\n.erp-legend-name {\n  color: var(--text-muted);\n  flex: 1;\n}\n\n.erp-legend-val {\n  font-weight: 700;\n  color: var(--text);\n}\n\n/* Vertical Column Chart */\n.erp-vbar-chart {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 8px;\n  padding-top: 16px;\n}\n\n.erp-vbar-col {\n  flex: 1;\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 5px;\n  min-width: 0;\n}\n\n.erp-vbar-num {\n  font-size: 10.5px;\n  font-weight: 700;\n  color: var(--text-subtle);\n}\n\n.erp-vbar-col.is-active .erp-vbar-num {\n  color: var(--electric);\n}\n\n.erp-vbar-track {\n  flex: 1;\n  width: 100%;\n  max-width: 26px;\n  border-radius: 8px;\n  background: var(--bg-soft);\n  display: flex;\n  align-items: flex-end;\n  overflow: hidden;\n}\n\n.erp-vbar-fill {\n  width: 100%;\n  border-radius: 8px;\n  transition: height 0.3s ease;\n}\n\n.erp-vbar-lbl {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-subtle);\n}\n\n.erp-vbar-col.is-active .erp-vbar-lbl {\n  color: var(--electric);\n}\n\n/* Horizontal Comparison Bars */\n.erp-hbar-list {\n  display: flex;\n  flex-direction: column;\n  gap: 11px;\n}\n\n.erp-hbar-top {\n  display: flex;\n  justify-content: space-between;\n  gap: 8px;\n  font-size: 12.5px;\n  margin-bottom: 5px;\n}\n\n.erp-hbar-name {\n  font-weight: 600;\n  color: var(--text);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.erp-hbar-val {\n  font-weight: 800;\n  color: var(--text);\n  flex-shrink: 0;\n}\n\n.erp-hbar-track {\n  position: relative;\n  width: 100%;\n  height: 9px;\n  border-radius: 999px;\n  background: var(--bg-muted);\n  overflow: visible;\n}\n\n.erp-hbar-fill {\n  height: 100%;\n  border-radius: 999px;\n}\n\n.erp-hbar-thresh {\n  position: absolute;\n  top: -3px;\n  bottom: -3px;\n  width: 2px;\n  background: var(--danger);\n  border-radius: 2px;\n}\n\n/* Day Timeline Strip */\n.erp-day-strip-wrap {\n  margin-bottom: 12px;\n}\n.erp-day-strip {\n  display: flex;\n  gap: 3px;\n  height: 10px;\n  border-radius: 999px;\n  overflow: hidden;\n  background: var(--bg-muted);\n}\n.erp-day-seg {\n  height: 100%;\n  border-radius: 4px;\n}\n.erp-day-strip-meta {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-top: 6px;\n  font-size: 11.5px;\n  color: var(--text-subtle);\n}\n.erp-dot-sm {\n  display: inline-block;\n  width: 8px;\n  height: 8px;\n  border-radius: 3px;\n  margin-right: 4px;\n}\n\n/* Buttons, Pills, Inputs, Tabs */\n.erp-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 10px 15px;\n  border-radius: 13px;\n  border: 1px solid var(--border);\n  background: var(--bg-elev);\n  color: var(--text);\n  font-size: 13px;\n  font-weight: 700;\n  font-family: inherit;\n  cursor: pointer;\n  text-decoration: none;\n  white-space: nowrap;\n}\n\n.erp-btn-primary {\n  background: var(--electric);\n  border-color: var(--electric);\n  color: #ffffff;\n  box-shadow: 0 6px 16px rgba(0, 102, 255, 0.25);\n}\n\n.erp-btn-danger {\n  background: var(--danger-soft);\n  border-color: transparent;\n  color: var(--danger);\n}\n\n.erp-btn-sm {\n  padding: 6px 11px;\n  font-size: 12px;\n  border-radius: 10px;\n}\n\n.erp-btn-block {\n  width: 100%;\n}\n\n.erp-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 9px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 700;\n  background: var(--bg-muted);\n  color: var(--text-muted);\n  white-space: nowrap;\n}\n.erp-pill.primary { background: var(--primary-soft); color: var(--primary); }\n.erp-pill.accent { background: var(--accent-soft); color: var(--accent); }\n.erp-pill.danger { background: var(--danger-soft); color: var(--danger); }\n.erp-pill.warn { background: var(--warn-soft); color: var(--warn); }\n.erp-pill.success { background: var(--success-soft); color: var(--success); }\n\n.erp-input-wrap {\n  position: relative;\n  display: flex;\n  align-items: center;\n}\n.erp-input-wrap .erp-ico {\n  position: absolute;\n  left: 11px;\n  color: var(--text-subtle);\n  pointer-events: none;\n}\n\n.erp-input,\n.erp-select,\n.erp-textarea {\n  width: 100%;\n  border: 1px solid var(--border);\n  background: var(--bg-soft);\n  color: var(--text);\n  border-radius: 12px;\n  padding: 10px 12px;\n  font-size: 14px;\n  font-family: inherit;\n  outline: none;\n}\n.erp-input-wrap .erp-input { padding-left: 34px; }\n.erp-input:focus, .erp-select:focus, .erp-textarea:focus {\n  border-color: var(--electric);\n  box-shadow: 0 0 0 3px var(--primary-soft);\n}\n\n.erp-tabs {\n  display: flex;\n  gap: 6px;\n  overflow-x: auto;\n  padding-bottom: 4px;\n  margin-bottom: 12px;\n  scrollbar-width: none;\n}\n.erp-tabs::-webkit-scrollbar { display: none; }\n\n.erp-tab {\n  padding: 7px 13px;\n  border-radius: 999px;\n  border: 1px solid var(--border);\n  background: var(--bg-elev);\n  color: var(--text-muted);\n  font-size: 12.5px;\n  font-weight: 700;\n  cursor: pointer;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.erp-tab.active {\n  background: var(--electric);\n  border-color: var(--electric);\n  color: #fff;\n}\n\n.erp-callout {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 11px 13px;\n  border-radius: 14px;\n  background: var(--danger-soft);\n  color: var(--danger);\n  font-size: 12.5px;\n  font-weight: 700;\n  cursor: pointer;\n  margin-bottom: 8px;\n}\n.erp-callout.info {\n  background: var(--electric-soft);\n  color: var(--electric);\n}\n\n/* Reference Screen 3: Midnight Navy QR Scanner / Gate Pass */\n.erp-qr-screen {\n  background: var(--navy);\n  color: #ffffff;\n  border-radius: 24px;\n  padding: 24px 18px;\n  text-align: center;\n}\n\n.erp-qr-viewfinder {\n  position: relative;\n  display: inline-block;\n  padding: 16px;\n  margin: 14px 0;\n}\n\n.erp-qr-corner {\n  position: absolute;\n  width: 24px;\n  height: 24px;\n  border-color: rgba(255, 255, 255, 0.75);\n  border-style: solid;\n}\n.erp-qr-corner.tl { top: 0; left: 0; border-width: 2.5px 0 0 2.5px; border-radius: 8px 0 0 0; }\n.erp-qr-corner.tr { top: 0; right: 0; border-width: 2.5px 2.5px 0 0; border-radius: 0 8px 0 0; }\n.erp-qr-corner.bl { bottom: 0; left: 0; border-width: 0 0 2.5px 2.5px; border-radius: 0 0 0 8px; }\n.erp-qr-corner.br { bottom: 0; right: 0; border-width: 0 2.5px 2.5px 0; border-radius: 0 0 8px 0; }\n\n.erp-qr-inner {\n  background: #ffffff;\n  color: #0b132b;\n  padding: 12px;\n  border-radius: 14px;\n  display: inline-block;\n}\n.erp-qr-inner img {\n  width: 190px;\n  height: 190px;\n  display: block;\n}\n\n/* Key-value & Forms & Tables */\n.erp-kv-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n@media (max-width: 380px) {\n  .erp-kv-grid { grid-template-columns: 1fr; }\n}\n.erp-kv {\n  padding: 10px 12px;\n  border-radius: 12px;\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n}\n.erp-kv-label { font-size: 10.5px; font-weight: 700; color: var(--text-subtle); text-transform: uppercase; }\n.erp-kv-val { font-size: 13px; font-weight: 700; color: var(--text); word-break: break-word; margin-top: 2px; }\n\n.erp-form-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px; }\n.erp-label { font-size: 12.5px; font-weight: 700; color: var(--text-muted); }\n\n.erp-table-wrap { width: 100%; overflow-x: auto; border-radius: 12px; border: 1px solid var(--border); }\n.erp-table { width: 100%; border-collapse: collapse; font-size: 12.5px; }\n.erp-table th, .erp-table td { padding: 9px 10px; text-align: left; border-bottom: 1px solid var(--border); }\n.erp-table th { background: var(--bg-soft); font-size: 11px; font-weight: 700; color: var(--text-subtle); }\n\n.erp-toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 12px; }\n.erp-toolbar-grow { flex: 1; min-width: 180px; }\n\n.erp-app-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 9px;\n}\n.erp-app-tile {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  gap: 7px;\n  padding: 13px 6px;\n  border-radius: 15px;\n  background: var(--bg-elev);\n  border: 1px solid var(--border);\n  color: var(--text);\n  font-size: 11.5px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.erp-app-tile:hover {\n  border-color: var(--electric);\n  background: var(--electric-soft);\n}\n\n.erp-avatar {\n  width: 42px;\n  height: 42px;\n  border-radius: 13px;\n  object-fit: cover;\n  background: var(--electric-soft);\n  color: var(--electric);\n  display: grid;\n  place-items: center;\n  font-weight: 800;\n  font-size: 14px;\n  flex-shrink: 0;\n}\n\n.erp-rating-row { display: flex; gap: 6px; flex-wrap: wrap; }\n.erp-rate-btn {\n  min-width: 38px; height: 34px; padding: 0 9px; border-radius: 9px;\n  border: 1px solid var(--border); background: var(--bg-soft); color: var(--text-muted);\n  font-weight: 700; font-size: 12.5px; cursor: pointer;\n}\n.erp-rate-btn.active { background: var(--electric); border-color: var(--electric); color: #fff; }\n\n.erp-video-box {\n  position: relative; width: 100%; padding-top: 56.25%; border-radius: 14px; overflow: hidden; background: #020617;\n}\n.erp-video-box iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }\n\n/* Modals & Toasts */\n.erp-modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(4, 13, 46, 0.56);\n  z-index: 100;\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n}\n\n.erp-modal {\n  background: var(--bg-elev);\n  border-top: 1px solid var(--border);\n  border-radius: 26px 26px 0 0;\n  width: min(440px, 100%);\n  max-height: 88dvh;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  box-shadow: var(--shadow-md);\n}\n\n.erp-modal-head {\n  padding: 14px 16px;\n  border-bottom: 1px solid var(--border);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n\n.erp-modal-body {\n  padding: 16px;\n  overflow-y: auto;\n  flex: 1;\n}\n\n.erp-modal-foot {\n  padding: 12px 16px calc(12px + env(safe-area-inset-bottom, 0px));\n  border-top: 1px solid var(--border);\n  background: var(--bg-elev);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.erp-receipt-stage {\n  background: #ffffff;\n  color: #0f172a;\n  border: 1px solid var(--border);\n  border-radius: 14px;\n  overflow: hidden;\n  min-height: 240px;\n}\n\n.erp-receipt-frame {\n  width: 100%;\n  height: 54dvh;\n  border: 0;\n  display: block;\n  background: #ffffff;\n}\n\n.erp-receipt-pages {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 8px;\n  background: #f1f5f9;\n}\n\n.erp-receipt-page-img {\n  width: 100%;\n  height: auto;\n  display: block;\n  border-radius: 8px;\n  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.08);\n  background: #ffffff;\n}\n\n.erp-toast-wrap {\n  position: fixed;\n  bottom: 84px;\n  left: 50%;\n  transform: translateX(-50%);\n  z-index: 120;\n  width: min(90vw, 380px);\n}\n.erp-toast {\n  background: var(--navy);\n  color: #fff;\n  padding: 11px 16px;\n  border-radius: 14px;\n  font-size: 13px;\n  font-weight: 700;\n  text-align: center;\n  box-shadow: var(--shadow-md);\n}\n.erp-empty { text-align: center; padding: 28px 14px; color: var(--text-subtle); font-size: 13.5px; }\n\n/* Settings, Theme Swatches, Switch, Notice Delete & Laundry Token Badges */\n.erp-theme-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n.erp-theme-card {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 11px;\n  border-radius: 14px;\n  border: 1.5px solid var(--border);\n  background: var(--bg-soft);\n  color: var(--text);\n  font-family: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.erp-theme-card.active {\n  border-color: var(--electric);\n  background: var(--electric-soft);\n}\n.erp-theme-swatch {\n  width: 28px;\n  height: 28px;\n  border-radius: 9px;\n  flex-shrink: 0;\n  border: 1px solid rgba(128, 128, 128, 0.25);\n  display: grid;\n  place-items: center;\n}\n.erp-theme-dot {\n  width: 11px;\n  height: 11px;\n  border-radius: 999px;\n  border: 1.5px solid rgba(255, 255, 255, 0.85);\n}\n.erp-switch {\n  position: relative;\n  width: 44px;\n  height: 26px;\n  border-radius: 999px;\n  border: none;\n  background: var(--bg-muted);\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: background 0.18s ease;\n  padding: 0;\n}\n.erp-switch::after {\n  content: \"\";\n  position: absolute;\n  top: 3px;\n  left: 3px;\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  background: #ffffff;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);\n  transition: transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n.erp-switch.is-on {\n  background: var(--electric);\n}\n.erp-switch.is-on::after {\n  transform: translateX(18px);\n}\n.erp-icon-del {\n  width: 32px;\n  height: 32px;\n  border-radius: 10px;\n  border: 1px solid transparent;\n  background: var(--danger-soft);\n  color: var(--danger);\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.erp-token-code {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 8px;\n  border-radius: 8px;\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 0.06em;\n  background: var(--electric-soft);\n  color: var(--electric);\n  border: 1px solid var(--primary-soft);\n  cursor: pointer;\n}\n\n/* Anime Signature Theme Picker Cards */\n.erp-wp-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 9px;\n}\n.erp-wp-card {\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  padding: 6px;\n  background: var(--bg-soft);\n  color: var(--text);\n  font-family: inherit;\n  cursor: pointer;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  text-align: left;\n  transition: border-color 0.2s ease, transform 0.16s ease, box-shadow 0.2s ease;\n}\n.erp-wp-card.active {\n  border-color: var(--electric);\n  background: var(--electric-soft);\n  box-shadow: 0 0 0 1px var(--electric), 0 8px 18px rgba(0, 0, 0, 0.14);\n}\n.erp-wp-thumb {\n  position: relative;\n  width: 100%;\n  height: 54px;\n  border-radius: 8px;\n  background-size: cover;\n  background-position: center;\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  overflow: hidden;\n}\n.erp-wp-icon {\n  position: absolute;\n  right: 6px;\n  bottom: 6px;\n  width: 24px;\n  height: 24px;\n  border-radius: 8px;\n  background: rgba(0, 0, 0, 0.62);\n  color: #ffffff;\n  display: grid;\n  place-items: center;\n  border: 1px solid rgba(255, 255, 255, 0.28);\n}\n.erp-wp-name {\n  font-size: 12px;\n  font-weight: 800;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  padding: 0 2px;\n}\n.erp-wp-sub {\n  font-size: 10.5px;\n  color: var(--text-subtle);\n  padding: 0 2px 2px;\n}\n.erp-anime-motif {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--electric);\n  margin: 4px auto 6px;\n  opacity: 0.92;\n}\n.erp-page-header .erp-anime-motif {\n  justify-content: flex-start;\n  margin: 4px 0 0;\n}\n\n/* =========================================================\n   APPLE THEME — FLOATING GLASS DASHBOARD & LIQUID GLASS UI\n   ========================================================= */\n[data-palette=\"apple\"] {\n  --studio-bg: #dbe6ff;\n  --navy: rgba(255, 255, 255, 0.68);\n  --navy-2: rgba(255, 255, 255, 0.8);\n  --navy-tile: rgba(255, 255, 255, 0.72);\n  --navy-border: rgba(255, 255, 255, 0.75);\n  --electric: #007aff;\n  --electric-hover: #0062cc;\n  --electric-soft: rgba(0, 122, 255, 0.13);\n  --bg: transparent;\n  --bg-elev: rgba(255, 255, 255, 0.7);\n  --bg-soft: rgba(255, 255, 255, 0.56);\n  --bg-muted: rgba(142, 142, 147, 0.18);\n  --text: #0b132b;\n  --text-muted: #334155;\n  --text-subtle: #64748b;\n  --border: rgba(255, 255, 255, 0.75);\n  --primary: #007aff;\n  --primary-hover: #0062cc;\n  --primary-soft: rgba(0, 122, 255, 0.13);\n  --success: #34c759;\n  --success-soft: rgba(52, 199, 89, 0.16);\n  --danger: #ff3b30;\n  --danger-soft: rgba(255, 59, 48, 0.14);\n  --warn: #ff9500;\n  --warn-soft: rgba(255, 149, 0, 0.16);\n  --shadow-sm: 0 8px 24px rgba(15, 23, 42, 0.06);\n  --shadow-md: 0 18px 42px rgba(15, 23, 42, 0.14);\n  --radius: 20px;\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] {\n  --studio-bg: #02040a;\n  --navy: rgba(24, 28, 42, 0.65);\n  --navy-2: rgba(32, 36, 54, 0.76);\n  --navy-tile: rgba(255, 255, 255, 0.09);\n  --navy-border: rgba(255, 255, 255, 0.16);\n  --electric: #0a84ff;\n  --electric-hover: #409cff;\n  --electric-soft: rgba(10, 132, 255, 0.22);\n  --bg: transparent;\n  --bg-elev: rgba(28, 28, 34, 0.66);\n  --bg-soft: rgba(42, 42, 50, 0.6);\n  --bg-muted: rgba(82, 82, 92, 0.45);\n  --text: #ffffff;\n  --text-muted: #e5e5ea;\n  --text-subtle: #98989f;\n  --border: rgba(255, 255, 255, 0.16);\n  --primary: #0a84ff;\n  --primary-soft: rgba(10, 132, 255, 0.22);\n  --success: #30d158;\n  --danger: #ff453a;\n  --warn: #ff9f0a;\n}\n[data-palette=\"apple\"] #skit-erp-plus-root {\n  font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Display\", \"SF Pro Text\", \"Helvetica Neue\", sans-serif;\n  background:\n    radial-gradient(circle at 15% 12%, rgba(56, 189, 248, 0.34), transparent 46%),\n    radial-gradient(circle at 86% 24%, rgba(168, 85, 247, 0.24), transparent 48%),\n    radial-gradient(circle at 45% 88%, rgba(59, 130, 246, 0.26), transparent 52%),\n    linear-gradient(160deg, #eef4ff 0%, #f5f3ff 50%, #e0f2fe 100%);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] #skit-erp-plus-root {\n  background:\n    radial-gradient(circle at 18% 12%, rgba(10, 132, 255, 0.28), transparent 46%),\n    radial-gradient(circle at 84% 28%, rgba(139, 92, 246, 0.22), transparent 48%),\n    radial-gradient(circle at 42% 86%, rgba(14, 165, 233, 0.18), transparent 52%),\n    linear-gradient(160deg, #030712 0%, #070b18 55%, #0b0716 100%);\n}\n[data-palette=\"apple\"] .erp-topbar {\n  background: rgba(255, 255, 255, 0.62);\n  backdrop-filter: blur(22px) saturate(185%);\n  -webkit-backdrop-filter: blur(22px) saturate(185%);\n  color: var(--text);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.65);\n  padding: 12px 16px 10px;\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-topbar {\n  background: rgba(22, 24, 34, 0.66);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.12);\n}\n[data-palette=\"apple\"] .erp-top-title {\n  color: var(--text);\n  font-weight: 700;\n  letter-spacing: -0.02em;\n}\n[data-palette=\"apple\"] .erp-icon-btn {\n  background: rgba(120, 120, 128, 0.14);\n  border: 1px solid rgba(255, 255, 255, 0.4);\n  color: var(--electric);\n  border-radius: 999px;\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-icon-btn {\n  border-color: rgba(255, 255, 255, 0.14);\n}\n[data-palette=\"apple\"] .erp-mode-pill {\n  background: rgba(120, 120, 128, 0.14);\n  border: 1px solid rgba(255, 255, 255, 0.4);\n  color: var(--text-muted);\n}\n[data-palette=\"apple\"] .erp-mode-pill.is-live {\n  background: var(--success-soft);\n  color: var(--success);\n  border-color: rgba(52, 199, 89, 0.35);\n}\n[data-palette=\"apple\"] .erp-mode-pill.is-offline {\n  background: var(--danger-soft);\n  color: var(--danger);\n  border-color: rgba(255, 59, 48, 0.35);\n}\n[data-palette=\"apple\"] .erp-main {\n  background: transparent;\n}\n/* Floating Glass Dashboard Card */\n[data-palette=\"apple\"] .erp-navy-hero {\n  background: rgba(255, 255, 255, 0.62);\n  backdrop-filter: blur(26px) saturate(190%);\n  -webkit-backdrop-filter: blur(26px) saturate(190%);\n  color: var(--text);\n  margin: 12px 14px 10px;\n  padding: 18px 16px !important;\n  border-radius: 26px;\n  border: 1px solid rgba(255, 255, 255, 0.78);\n  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.7);\n  text-align: left;\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-navy-hero {\n  background: rgba(26, 28, 40, 0.64);\n  border-color: rgba(255, 255, 255, 0.16);\n  box-shadow: 0 16px 38px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14);\n}\n[data-palette=\"apple\"] .erp-navy-eyebrow {\n  color: var(--text-subtle);\n  text-transform: uppercase;\n  font-size: 11px;\n  letter-spacing: 0.06em;\n}\n[data-palette=\"apple\"] .erp-navy-metric {\n  color: var(--text);\n  font-size: 25px;\n  letter-spacing: -0.03em;\n}\n[data-palette=\"apple\"] .erp-navy-sub {\n  color: var(--text-subtle);\n  margin-bottom: 14px;\n}\n[data-palette=\"apple\"] .erp-navy-hero .erp-btn:not(.erp-btn-primary) {\n  background: var(--bg-elev) !important;\n  color: var(--electric) !important;\n  border-color: var(--border) !important;\n}\n[data-palette=\"apple\"] .erp-action-tiles {\n  max-width: 100%;\n  gap: 10px;\n}\n[data-palette=\"apple\"] .erp-action-tile {\n  color: var(--text);\n}\n[data-palette=\"apple\"] .erp-action-tile > span:last-child {\n  color: var(--text-muted);\n  font-weight: 600;\n}\n[data-palette=\"apple\"] .erp-action-box {\n  background: rgba(255, 255, 255, 0.78);\n  color: var(--electric);\n  border: 1px solid rgba(255, 255, 255, 0.85);\n  border-radius: 16px;\n  box-shadow: 0 4px 14px rgba(0, 122, 255, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-action-box {\n  background: rgba(255, 255, 255, 0.1);\n  border-color: rgba(255, 255, 255, 0.16);\n  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.14);\n}\n[data-palette=\"apple\"] .erp-sheet {\n  background: transparent;\n  border-radius: 0 !important;\n  box-shadow: none;\n  border-top: none;\n  padding: 6px 14px 20px;\n}\n[data-palette=\"apple\"] .erp-card,\n[data-palette=\"apple\"] .erp-list-item,\n[data-palette=\"apple\"] .erp-app-tile,\n[data-palette=\"apple\"] .erp-tab {\n  background: rgba(255, 255, 255, 0.82);\n  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.65);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-card,\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-list-item,\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-app-tile,\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-tab {\n  background: rgba(32, 34, 46, 0.84);\n  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.12);\n}\n[data-palette=\"apple\"] .erp-tab.active {\n  background: var(--electric);\n  color: #ffffff;\n}\n[data-palette=\"apple\"] .erp-modal {\n  background: rgba(248, 250, 255, 0.96);\n  box-shadow: 0 -10px 36px rgba(15, 23, 42, 0.16);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-modal {\n  background: rgba(24, 26, 36, 0.96);\n}\n[data-palette=\"apple\"] .erp-card-dark,\n[data-palette=\"apple\"] .erp-qr-screen {\n  background: linear-gradient(160deg, rgba(28, 28, 36, 0.88), rgba(10, 12, 20, 0.92));\n  backdrop-filter: blur(22px);\n  border-radius: 22px;\n}\n[data-palette=\"apple\"] .erp-switch.is-on {\n  background: var(--success);\n}\n/* Floating Glass Pill Bottom Dock */\n[data-palette=\"apple\"] .erp-bottomnav {\n  margin: 0 12px calc(10px + env(safe-area-inset-bottom, 0px));\n  padding: 0 8px;\n  height: 62px;\n  border-radius: 26px;\n  background: rgba(255, 255, 255, 0.72);\n  backdrop-filter: blur(26px) saturate(190%);\n  -webkit-backdrop-filter: blur(26px) saturate(190%);\n  border: 1px solid rgba(255, 255, 255, 0.78);\n  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.75);\n}\n[data-theme=\"dark\"][data-palette=\"apple\"] .erp-bottomnav {\n  background: rgba(24, 26, 36, 0.76);\n  border-color: rgba(255, 255, 255, 0.16);\n  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.12);\n}\n[data-palette=\"apple\"] .erp-bottom-icon {\n  width: 46px;\n  height: 30px;\n  border-radius: 999px;\n}\n[data-palette=\"apple\"] .erp-bottom-btn.active .erp-bottom-icon {\n  background: var(--electric-soft);\n  color: var(--electric);\n  box-shadow: none;\n}\n[data-palette=\"apple\"] .erp-toast {\n  background: rgba(24, 26, 36, 0.88);\n  backdrop-filter: blur(20px);\n  border-radius: 999px;\n  padding: 10px 18px;\n}\n\n/* =========================================================\n   ANIME STUDIO COLLECTION — 4 DISTINCT LUXURY UI PARADIGMS\n   1. Swords  -> Crimson Lacquer & Damascus Atelier\n   2. Cars    -> Apex Carbon Motorsport Cockpit\n   3. Mecha   -> Aegis Orbital Aerospace HUD\n   4. Ninja   -> Kage Obsidian Stealth Minimal\n   ========================================================= */\n\n/* Shared structural wallpaper & transition baseline */\n[data-palette=\"anime\"] #skit-erp-plus-root {\n  background-color: #090609;\n  background-image: var(--erp-wallpaper);\n  background-size: cover;\n  background-position: center;\n}\n[data-palette=\"anime\"] .erp-main {\n  background: transparent;\n}\n[data-palette=\"anime\"] .erp-btn,\n[data-palette=\"anime\"] .erp-tab,\n[data-palette=\"anime\"] .erp-pill,\n[data-palette=\"anime\"] .erp-mode-pill {\n  font-weight: 600;\n  letter-spacing: 0.01em;\n}\n[data-palette=\"anime\"] .erp-card {\n  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s ease, border-color 0.2s ease;\n}\n[data-palette=\"anime\"] .erp-list-item.clickable:active,\n[data-palette=\"anime\"] .erp-app-tile:active,\n[data-palette=\"anime\"] .erp-btn:active {\n  transform: scale(0.98);\n}\n\n/* ---------------------------------------------------------\n   1. SWORDS — CRIMSON LACQUER & DAMASCUS ATELIER\n   --------------------------------------------------------- */\n[data-palette=\"anime\"],\n[data-palette=\"anime\"][data-anime-style=\"swords\"] {\n  --studio-bg: #11070c;\n  --navy: rgba(16, 7, 11, 0.94);\n  --navy-2: rgba(38, 10, 22, 0.92);\n  --navy-tile: rgba(255, 255, 255, 0.09);\n  --navy-border: rgba(251, 113, 133, 0.28);\n  --electric: #be123c;\n  --electric-hover: #9f1239;\n  --electric-soft: rgba(190, 18, 60, 0.1);\n  --primary: #be123c;\n  --primary-hover: #9f1239;\n  --primary-soft: rgba(190, 18, 60, 0.1);\n  --accent: #d97706;\n  --bg: transparent;\n  --bg-elev: rgba(255, 253, 250, 0.94);\n  --bg-soft: rgba(248, 244, 239, 0.9);\n  --bg-muted: rgba(241, 229, 226, 0.72);\n  --border: rgba(136, 19, 55, 0.16);\n  --text: #1c1215;\n  --text-muted: #523b42;\n  --text-subtle: #82666e;\n  --shadow-sm: 0 2px 10px rgba(28, 18, 21, 0.05);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"],\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"swords\"] {\n  --studio-bg: #080406;\n  --navy: rgba(12, 6, 9, 0.95);\n  --navy-2: rgba(30, 8, 18, 0.94);\n  --electric: #f43f5e;\n  --electric-hover: #fb7185;\n  --electric-soft: rgba(244, 63, 94, 0.15);\n  --primary: #f43f5e;\n  --primary-soft: rgba(244, 63, 94, 0.15);\n  --accent: #fbbf24;\n  --bg-elev: rgba(20, 12, 16, 0.9);\n  --bg-soft: rgba(28, 16, 22, 0.88);\n  --bg-muted: rgba(48, 20, 32, 0.75);\n  --border: rgba(244, 63, 94, 0.2);\n  --text: #faf5f6;\n  --text-muted: #d6c3c8;\n  --text-subtle: #9c828a;\n  --shadow-sm: 0 8px 24px rgba(0, 0, 0, 0.4);\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-topbar {\n  background: linear-gradient(180deg, rgba(16, 7, 11, 0.95), rgba(16, 7, 11, 0.86));\n  border-bottom: 1px solid rgba(251, 113, 133, 0.2);\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-navy-hero {\n  background:\n    repeating-linear-gradient(135deg, rgba(255, 255, 255, 0.025) 0 1px, transparent 1px 16px),\n    linear-gradient(160deg, rgba(18, 7, 12, 0.9), rgba(56, 10, 26, 0.84));\n  border-bottom: 1px solid rgba(251, 191, 36, 0.25);\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-sheet {\n  background: rgba(248, 245, 240, 0.86);\n  backdrop-filter: blur(18px) saturate(140%);\n  -webkit-backdrop-filter: blur(18px) saturate(140%);\n  border-radius: 6px 26px 0 0 !important;\n  border-top: 1px solid rgba(190, 18, 60, 0.24);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.7);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-sheet {\n  background: rgba(11, 6, 9, 0.82);\n  border-top: 1px solid rgba(244, 63, 94, 0.26);\n  box-shadow: inset 0 1px 0 rgba(251, 113, 133, 0.14);\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-card,\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-list-item,\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-modal {\n  border-radius: 4px 16px 4px 16px;\n  border: 1px solid var(--border);\n  border-left: 2.5px solid var(--electric);\n  box-shadow: var(--shadow-sm);\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-app-tile {\n  border-radius: 4px 14px 4px 14px;\n  border: 1px solid var(--border);\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-action-box {\n  border-radius: 4px 14px 4px 14px;\n  border: 1px solid rgba(253, 164, 175, 0.35);\n  background: linear-gradient(145deg, rgba(255, 255, 255, 0.14), rgba(190, 18, 60, 0.18));\n  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.22);\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-btn,\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-tab {\n  border-radius: 4px 11px 4px 11px;\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-bottomnav {\n  background: var(--bg-elev);\n  backdrop-filter: blur(16px);\n  border-top: 1px solid var(--border);\n}\n[data-palette=\"anime\"][data-anime-style=\"swords\"] .erp-bottom-btn.active .erp-bottom-icon {\n  border-radius: 4px 10px 4px 10px;\n  border: 1px solid rgba(244, 63, 94, 0.35);\n  box-shadow: 0 4px 12px rgba(190, 18, 60, 0.2);\n}\n\n/* ---------------------------------------------------------\n   2. CARS — APEX CARBON MOTORSPORT COCKPIT\n   --------------------------------------------------------- */\n[data-palette=\"anime\"][data-anime-style=\"cars\"] {\n  --studio-bg: #08090c;\n  --navy: rgba(11, 13, 18, 0.95);\n  --navy-2: rgba(20, 24, 34, 0.94);\n  --navy-tile: rgba(255, 255, 255, 0.08);\n  --navy-border: rgba(148, 163, 184, 0.28);\n  --electric: #e04f16;\n  --electric-hover: #c2410c;\n  --electric-soft: rgba(224, 79, 22, 0.11);\n  --primary: #e04f16;\n  --primary-hover: #c2410c;\n  --primary-soft: rgba(224, 79, 22, 0.11);\n  --accent: #0284c7;\n  --bg: transparent;\n  --bg-elev: rgba(255, 255, 255, 0.94);\n  --bg-soft: rgba(241, 244, 248, 0.92);\n  --bg-muted: rgba(226, 232, 240, 0.8);\n  --border: rgba(15, 23, 42, 0.11);\n  --text: #0f172a;\n  --text-muted: #475569;\n  --text-subtle: #64748b;\n  --shadow-sm: 0 4px 14px rgba(15, 23, 42, 0.06);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"cars\"] {\n  --studio-bg: #06070a;\n  --navy: rgba(9, 11, 15, 0.96);\n  --navy-2: rgba(17, 20, 28, 0.95);\n  --electric: #ff5a1f;\n  --electric-hover: #fb923c;\n  --electric-soft: rgba(255, 90, 31, 0.15);\n  --primary: #ff5a1f;\n  --primary-soft: rgba(255, 90, 31, 0.15);\n  --accent: #38bdf8;\n  --bg-elev: rgba(17, 19, 25, 0.92);\n  --bg-soft: rgba(23, 26, 35, 0.9);\n  --bg-muted: rgba(34, 39, 51, 0.85);\n  --border: rgba(255, 255, 255, 0.09);\n  --text: #f8fafc;\n  --text-muted: #cbd5e1;\n  --text-subtle: #94a3b8;\n  --shadow-sm: 0 10px 26px rgba(0, 0, 0, 0.45);\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-topbar {\n  background: linear-gradient(180deg, #0b0c10, #11131a);\n  border-bottom: 1px solid rgba(255, 90, 31, 0.28);\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-navy-hero {\n  background:\n    repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.025) 0 2px, transparent 2px 6px),\n    linear-gradient(165deg, rgba(10, 12, 17, 0.94), rgba(20, 24, 33, 0.9));\n  border-bottom: 1.5px solid rgba(56, 189, 248, 0.25);\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-navy-metric {\n  font-variant-numeric: tabular-nums;\n  letter-spacing: -0.02em;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-sheet {\n  background: rgba(238, 241, 245, 0.88);\n  backdrop-filter: blur(18px) saturate(145%);\n  -webkit-backdrop-filter: blur(18px) saturate(145%);\n  border-radius: 20px 20px 0 0 !important;\n  border-top: 1px solid rgba(255, 255, 255, 0.75);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-sheet {\n  background: rgba(10, 12, 17, 0.84);\n  border-top: 1px solid rgba(255, 255, 255, 0.09);\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-card {\n  border-radius: 12px;\n  border: 1px solid var(--border);\n  box-shadow: inset 0 -2px 0 rgba(255, 90, 31, 0.35), var(--shadow-sm);\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-list-item,\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-app-tile,\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-modal {\n  border-radius: 12px;\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-action-box {\n  border-radius: 12px;\n  background: linear-gradient(155deg, rgba(255, 255, 255, 0.12), rgba(15, 23, 42, 0.45));\n  border: 1px solid rgba(255, 255, 255, 0.18);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 6px 14px rgba(0, 0, 0, 0.3);\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-btn,\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-tab {\n  border-radius: 10px;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-bottomnav {\n  background: var(--bg-elev);\n  backdrop-filter: blur(18px);\n  border-top: 1px solid var(--border);\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"] .erp-bottom-btn.active .erp-bottom-icon {\n  border-radius: 10px;\n  box-shadow: inset 0 -2px 0 #ff5a1f, 0 4px 12px rgba(224, 79, 22, 0.22);\n}\n\n/* Precision Motorsport Telemetry Cluster around Dashboard top metrics */\n.erp-car-dash-hood {\n  position: relative;\n  border-radius: 14px;\n  padding: 11px 14px 10px;\n  margin-bottom: 10px;\n  background:\n    repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.025) 0 2px, transparent 2px 6px),\n    linear-gradient(180deg, rgba(16, 19, 26, 0.9), rgba(10, 12, 16, 0.94));\n  border: 1px solid rgba(255, 255, 255, 0.14);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 10px 24px rgba(0, 0, 0, 0.38);\n}\n.erp-car-hood-trim {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 6px;\n}\n.erp-car-hl {\n  width: 26px;\n  height: 3px;\n  border-radius: 999px;\n  background: linear-gradient(90deg, #e2e8f0, #ff5a1f);\n  box-shadow: 0 0 8px rgba(255, 90, 31, 0.65);\n}\n.erp-car-hl.right {\n  background: linear-gradient(270deg, #e2e8f0, #ff5a1f);\n}\n.erp-car-grill {\n  font-size: 9px;\n  font-weight: 700;\n  letter-spacing: 0.18em;\n  color: #94a3b8;\n  padding: 2px 9px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n}\n.erp-car-wheelbar {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-top: 7px;\n}\n.erp-car-w {\n  width: 10px;\n  height: 3px;\n  border-radius: 2px;\n  background: #38bdf8;\n  opacity: 0.75;\n}\n.erp-car-rpm {\n  flex: 1;\n  height: 2.5px;\n  border-radius: 999px;\n  background: linear-gradient(90deg, #38bdf8 0%, #64748b 58%, #ff5a1f 88%, #ef4444 100%);\n  opacity: 0.85;\n}\n\n/* ---------------------------------------------------------\n   3. MECHA — AEGIS ORBITAL AEROSPACE HUD\n   --------------------------------------------------------- */\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] {\n  --studio-bg: #040a14;\n  --navy: rgba(6, 15, 29, 0.95);\n  --navy-2: rgba(11, 29, 54, 0.94);\n  --navy-tile: rgba(56, 189, 248, 0.1);\n  --navy-border: rgba(56, 189, 248, 0.28);\n  --electric: #0369a1;\n  --electric-hover: #075985;\n  --electric-soft: rgba(3, 105, 161, 0.1);\n  --primary: #0369a1;\n  --primary-hover: #075985;\n  --primary-soft: rgba(3, 105, 161, 0.1);\n  --accent: #ca8a04;\n  --bg: transparent;\n  --bg-elev: rgba(248, 251, 255, 0.93);\n  --bg-soft: rgba(238, 244, 251, 0.9);\n  --bg-muted: rgba(219, 234, 254, 0.65);\n  --border: rgba(14, 116, 144, 0.2);\n  --text: #0b1726;\n  --text-muted: #334e68;\n  --text-subtle: #627d98;\n  --shadow-sm: 0 3px 12px rgba(6, 24, 44, 0.05);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"mecha\"] {\n  --studio-bg: #030711;\n  --navy: rgba(5, 12, 24, 0.96);\n  --navy-2: rgba(9, 24, 45, 0.94);\n  --electric: #38bdf8;\n  --electric-hover: #7dd3fc;\n  --electric-soft: rgba(56, 189, 248, 0.14);\n  --primary: #38bdf8;\n  --primary-soft: rgba(56, 189, 248, 0.14);\n  --accent: #eab308;\n  --bg-elev: rgba(9, 18, 32, 0.9);\n  --bg-soft: rgba(13, 25, 44, 0.88);\n  --bg-muted: rgba(18, 37, 64, 0.8);\n  --border: rgba(56, 189, 248, 0.22);\n  --text: #eff6ff;\n  --text-muted: #bae6fd;\n  --text-subtle: #7dd3fc;\n  --shadow-sm: 0 8px 24px rgba(0, 0, 0, 0.42);\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-topbar {\n  background: linear-gradient(180deg, #040b16, #071426);\n  border-bottom: 1px solid rgba(56, 189, 248, 0.24);\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-navy-hero {\n  background:\n    linear-gradient(rgba(56, 189, 248, 0.04) 1px, transparent 1px),\n    linear-gradient(90deg, rgba(56, 189, 248, 0.04) 1px, transparent 1px),\n    linear-gradient(170deg, rgba(5, 12, 24, 0.94), rgba(10, 30, 56, 0.9));\n  background-size: 26px 26px, 26px 26px, 100% 100%;\n  border-bottom: 1px solid rgba(56, 189, 248, 0.3);\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-sheet {\n  background-color: rgba(237, 243, 248, 0.88);\n  background-image:\n    linear-gradient(rgba(3, 105, 161, 0.035) 1px, transparent 1px),\n    linear-gradient(90deg, rgba(3, 105, 161, 0.035) 1px, transparent 1px);\n  background-size: 24px 24px;\n  backdrop-filter: blur(18px);\n  -webkit-backdrop-filter: blur(18px);\n  border-radius: 6px 6px 0 0 !important;\n  border-top: 1px solid rgba(3, 105, 161, 0.3);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-sheet {\n  background-color: rgba(5, 11, 21, 0.85);\n  background-image:\n    linear-gradient(rgba(56, 189, 248, 0.04) 1px, transparent 1px),\n    linear-gradient(90deg, rgba(56, 189, 248, 0.04) 1px, transparent 1px);\n  border-top: 1px solid rgba(56, 189, 248, 0.32);\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-card {\n  border-radius: 6px;\n  border: 1px solid var(--border);\n  background-image:\n    linear-gradient(to right, var(--electric) 1.5px, transparent 1.5px),\n    linear-gradient(to bottom, var(--electric) 1.5px, transparent 1.5px),\n    linear-gradient(to left, var(--electric) 1.5px, transparent 1.5px),\n    linear-gradient(to top, var(--electric) 1.5px, transparent 1.5px);\n  background-position: 0 0, 0 0, 100% 100%, 100% 100%;\n  background-size: 10px 10px;\n  background-repeat: no-repeat;\n  box-shadow: var(--shadow-sm);\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-list-item,\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-app-tile,\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-modal {\n  border-radius: 6px;\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-action-box {\n  border-radius: 6px;\n  border: 1px solid rgba(56, 189, 248, 0.36);\n  background: rgba(12, 30, 54, 0.56);\n  box-shadow: inset 0 0 12px rgba(56, 189, 248, 0.14);\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-btn,\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-tab {\n  border-radius: 5px;\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-bottomnav {\n  background: var(--bg-elev);\n  backdrop-filter: blur(18px);\n  border-top: 1px solid var(--border);\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"] .erp-bottom-btn.active .erp-bottom-icon {\n  border-radius: 5px;\n  border: 1px solid rgba(56, 189, 248, 0.45);\n  box-shadow: 0 0 12px rgba(56, 189, 248, 0.25);\n}\n\n/* ---------------------------------------------------------\n   4. NINJA — KAGE OBSIDIAN STEALTH MINIMAL\n   --------------------------------------------------------- */\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] {\n  --studio-bg: #06070b;\n  --navy: rgba(11, 13, 21, 0.94);\n  --navy-2: rgba(20, 23, 38, 0.92);\n  --navy-tile: rgba(255, 255, 255, 0.08);\n  --navy-border: rgba(52, 211, 153, 0.2);\n  --electric: #059669;\n  --electric-hover: #047857;\n  --electric-soft: rgba(5, 150, 105, 0.1);\n  --primary: #059669;\n  --primary-hover: #047857;\n  --primary-soft: rgba(5, 150, 105, 0.1);\n  --accent: #6366f1;\n  --bg: transparent;\n  --bg-elev: rgba(255, 255, 255, 0.94);\n  --bg-soft: rgba(246, 247, 249, 0.92);\n  --bg-muted: rgba(226, 232, 240, 0.65);\n  --border: rgba(15, 23, 42, 0.06);\n  --text: #111827;\n  --text-muted: #4b5563;\n  --text-subtle: #6b7280;\n  --shadow-sm: 0 10px 26px rgba(15, 23, 42, 0.06);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"ninja\"] {\n  --studio-bg: #050609;\n  --navy: rgba(8, 9, 14, 0.96);\n  --navy-2: rgba(15, 17, 27, 0.94);\n  --electric: #34d399;\n  --electric-hover: #6ee7b7;\n  --electric-soft: rgba(52, 211, 153, 0.14);\n  --primary: #34d399;\n  --primary-soft: rgba(52, 211, 153, 0.14);\n  --accent: #818cf8;\n  --bg-elev: rgba(16, 18, 27, 0.92);\n  --bg-soft: rgba(22, 24, 36, 0.9);\n  --bg-muted: rgba(31, 35, 52, 0.85);\n  --border: rgba(255, 255, 255, 0.07);\n  --text: #f3f4f6;\n  --text-muted: #cbd5e1;\n  --text-subtle: #94a3b8;\n  --shadow-sm: 0 14px 34px rgba(0, 0, 0, 0.5);\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-topbar {\n  background: rgba(8, 9, 14, 0.92);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.06);\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-navy-hero {\n  background: linear-gradient(165deg, rgba(9, 10, 16, 0.94), rgba(15, 23, 38, 0.86));\n  border-bottom: none;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-sheet {\n  background: rgba(243, 244, 247, 0.88);\n  backdrop-filter: blur(22px) saturate(140%);\n  -webkit-backdrop-filter: blur(22px) saturate(140%);\n  border-radius: 28px 28px 0 0 !important;\n  border-top: 1px solid rgba(255, 255, 255, 0.8);\n}\n[data-theme=\"dark\"][data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-sheet {\n  background: rgba(8, 9, 14, 0.86);\n  border-top: 1px solid rgba(255, 255, 255, 0.08);\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-card,\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-list-item,\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-app-tile,\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-modal {\n  border-radius: 20px;\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-action-box {\n  border-radius: 18px;\n  background: rgba(255, 255, 255, 0.07);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-btn,\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-tab,\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-pill {\n  border-radius: 999px;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-bottomnav {\n  background: var(--bg-elev);\n  backdrop-filter: blur(20px);\n  border-top: 1px solid var(--border);\n  border-radius: 20px 20px 0 0;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"] .erp-bottom-btn.active .erp-bottom-icon {\n  border-radius: 14px;\n  box-shadow: 0 4px 14px rgba(5, 150, 105, 0.25);\n}\n\n/* ---------------------------------------------------------\n   REFINED SIGNATURE 4-VARIANT ROUTE MOTION FX (No clip-art)\n   --------------------------------------------------------- */\n.erp-anime-fx {\n  position: fixed;\n  inset: 0;\n  z-index: 110;\n  pointer-events: none;\n  overflow: hidden;\n}\n\n/* SWORDS — Delicate Damascus Light-Blade Gleam */\n.erp-anime-fx[data-fx=\"swords\"] .fx-sw-slash {\n  position: absolute;\n  left: -25%;\n  width: 150%;\n  height: 2px;\n  background: linear-gradient(90deg, transparent 0%, rgba(244, 63, 94, 0.85) 28%, rgba(255, 255, 255, 0.96) 50%, rgba(251, 191, 36, 0.78) 72%, transparent 100%);\n  box-shadow: 0 0 10px rgba(244, 63, 94, 0.55);\n}\n.erp-anime-fx[data-fx=\"swords\"] .s1 { top: 44%; animation: fxSlashDiag 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards; }\n.erp-anime-fx[data-fx=\"swords\"] .s2 { top: 51%; height: 1px; opacity: 0; animation: fxSlashCounter 0.42s 0.06s cubic-bezier(0.22, 1, 0.36, 1) forwards; }\n.erp-anime-fx[data-fx=\"swords\"][data-variant=\"1\"] .s1 { top: 36%; animation: fxSlashArch 0.42s ease-out forwards; }\n.erp-anime-fx[data-fx=\"swords\"][data-variant=\"2\"] .s1 { top: 30%; }\n.erp-anime-fx[data-fx=\"swords\"][data-variant=\"2\"] .s2 { top: 62%; }\n.erp-anime-fx[data-fx=\"swords\"][data-variant=\"3\"] .s1 { top: 48%; animation: fxSlashVert 0.38s ease-out forwards; }\n.erp-anime-fx .fx-sw-spark {\n  position: absolute;\n  width: 5px;\n  height: 5px;\n  border-radius: 50%;\n  background: #fef08a;\n  box-shadow: 0 0 8px #f43f5e;\n}\n.erp-anime-fx[data-fx=\"swords\"] .p1 { top: 42%; left: 45%; animation: fxSparkA 0.44s ease-out forwards; }\n.erp-anime-fx[data-fx=\"swords\"] .p2 { top: 52%; left: 55%; background: #fda4af; animation: fxSparkB 0.46s ease-out forwards; }\n.erp-anime-fx[data-fx=\"swords\"] .fx-sw-ring {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 64px;\n  height: 64px;\n  margin: -32px 0 0 -32px;\n  border-radius: 50%;\n  border: 1px solid rgba(251, 113, 133, 0.65);\n  animation: fxRingBurst 0.42s ease-out forwards;\n}\n\n/* CARS — Aerodynamic Wind-Tunnel Slipstream Trails */\n.erp-anime-fx .fx-car-streak {\n  position: absolute;\n  left: -30%;\n  width: 140%;\n  height: 1.5px;\n  background: linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.78) 40%, rgba(255, 90, 31, 0.85) 70%, transparent);\n}\n.erp-anime-fx[data-fx=\"cars\"] .k1 { top: 24%; animation: fxAeroTrail 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards; }\n.erp-anime-fx[data-fx=\"cars\"] .k2 { top: 52%; animation: fxAeroTrail 0.45s 0.05s cubic-bezier(0.22, 1, 0.36, 1) forwards; }\n.erp-anime-fx[data-fx=\"cars\"] .k3 { top: 76%; opacity: 0.75; animation: fxAeroTrail 0.44s 0.09s cubic-bezier(0.22, 1, 0.36, 1) forwards; }\n.erp-anime-fx[data-fx=\"cars\"][data-variant=\"1\"] .k2 { transform: rotate(-6deg); }\n.erp-anime-fx[data-fx=\"cars\"][data-variant=\"2\"] .k1 { top: 16%; }\n.erp-anime-fx[data-fx=\"cars\"][data-variant=\"3\"] .k3 { top: 82%; }\n.erp-anime-fx .fx-car-sweep {\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(105deg, transparent 35%, rgba(255, 90, 31, 0.09) 50%, transparent 65%);\n  animation: fxTelemetryWipe 0.44s ease-out forwards;\n}\n\n/* MECHA — Clinical Holographic LIDAR Scan & Calibration Reticle */\n.erp-anime-fx .fx-mecha-scan {\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 0;\n  height: 2px;\n  background: linear-gradient(90deg, transparent, #38bdf8 30%, #ffffff 50%, #eab308 75%, transparent);\n  box-shadow: 0 0 14px rgba(56, 189, 248, 0.75);\n  animation: fxHudScan 0.44s cubic-bezier(0.22, 1, 0.36, 1) forwards;\n}\n.erp-anime-fx[data-fx=\"mecha\"] .fx-mecha-reticle {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 48px;\n  height: 48px;\n  margin: -24px 0 0 -24px;\n  border-radius: 50%;\n  border: 1px dashed rgba(56, 189, 248, 0.72);\n  animation: fxGundamLockSpin 0.46s ease-out forwards;\n}\n.erp-anime-fx[data-fx=\"mecha\"] .fx-mecha-hex {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 96px;\n  height: 96px;\n  margin: -48px 0 0 -48px;\n  border-radius: 6px;\n  border: 1px solid rgba(56, 189, 248, 0.48);\n  animation: fxRingBurst 0.45s ease-out forwards;\n}\n.erp-anime-fx[data-fx=\"mecha\"] .h2 { width: 64px; height: 64px; margin: -32px 0 0 -32px; border-color: rgba(234, 179, 8, 0.55); animation-delay: 0.06s; }\n\n/* NINJA — Stealth Velvet Mist & Twin Wind-Threads */\n.erp-anime-fx .fx-nin-veil {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 140px;\n  height: 140px;\n  margin: -70px 0 0 -70px;\n  border-radius: 50%;\n  background: radial-gradient(circle, rgba(52, 211, 153, 0.16), rgba(99, 102, 241, 0.08) 55%, transparent 72%);\n  animation: fxRingBurst 0.46s ease-out forwards;\n}\n.erp-anime-fx .fx-nin-streak {\n  position: absolute;\n  left: -20%;\n  width: 140%;\n  height: 1.5px;\n  background: linear-gradient(90deg, transparent, rgba(52, 211, 153, 0.65), rgba(129, 140, 248, 0.65), transparent);\n}\n.erp-anime-fx[data-fx=\"ninja\"] .t1 { top: 38%; animation: fxAeroTrail 0.44s ease-out forwards; }\n.erp-anime-fx[data-fx=\"ninja\"] .t2 { top: 60%; animation: fxAeroTrail 0.46s 0.06s ease-out forwards; }\n\n@keyframes fxSlashDiag {\n  0% { opacity: 0.9; transform: rotate(-18deg) translateX(-28%) scaleX(0.15); }\n  55% { opacity: 1; transform: rotate(-18deg) translateX(6%) scaleX(1.05); }\n  100% { opacity: 0; transform: rotate(-18deg) translateX(48%) scaleX(0.5); }\n}\n@keyframes fxSlashCounter {\n  0% { opacity: 0.9; transform: rotate(18deg) translateX(32%) scaleX(0.15); }\n  55% { opacity: 1; transform: rotate(18deg) translateX(-6%) scaleX(1.05); }\n  100% { opacity: 0; transform: rotate(18deg) translateX(-48%) scaleX(0.5); }\n}\n@keyframes fxSlashArch {\n  0% { opacity: 0.9; transform: rotate(-8deg) scaleX(0.2); }\n  55% { opacity: 1; transform: rotate(10deg) scaleX(1.05); }\n  100% { opacity: 0; transform: rotate(20deg) translateY(-32px) scaleX(0.6); }\n}\n@keyframes fxSlashVert {\n  0% { opacity: 0.9; transform: rotate(-76deg) translateX(-35%) scaleX(0.2); }\n  55% { opacity: 1; transform: rotate(-76deg) translateX(8%) scaleX(1.05); }\n  100% { opacity: 0; transform: rotate(-76deg) translateX(45%) scaleX(0.5); }\n}\n@keyframes fxSparkA { 0% { opacity: 1; transform: translate(0,0) scale(1); } 100% { opacity: 0; transform: translate(-55px,-45px) scale(0.2); } }\n@keyframes fxSparkB { 0% { opacity: 1; transform: translate(0,0) scale(1); } 100% { opacity: 0; transform: translate(60px,42px) scale(0.2); } }\n@keyframes fxRingBurst { 0% { opacity: 0.85; transform: scale(0.45); } 100% { opacity: 0; transform: scale(2.4); } }\n@keyframes fxAeroTrail {\n  0% { opacity: 0; transform: translateX(-35%) scaleX(0.35); }\n  45% { opacity: 0.95; transform: translateX(0%) scaleX(1); }\n  100% { opacity: 0; transform: translateX(38%) scaleX(0.6); }\n}\n@keyframes fxTelemetryWipe {\n  0% { opacity: 0; transform: translateX(-40%); }\n  40% { opacity: 1; }\n  100% { opacity: 0; transform: translateX(45%); }\n}\n@keyframes fxHudScan {\n  0% { opacity: 0.9; transform: translateY(10vh); }\n  80% { opacity: 0.85; transform: translateY(82vh); }\n  100% { opacity: 0; transform: translateY(95vh); }\n}\n@keyframes fxGundamLockSpin {\n  0% { opacity: 0.9; transform: scale(0.65) rotate(-45deg); }\n  55% { opacity: 1; transform: scale(1.1) rotate(12deg); }\n  100% { opacity: 0; transform: scale(1.3) rotate(45deg); }\n}\n@keyframes erpStudioEnter {\n  0% { opacity: 0; transform: translateY(10px) scale(0.99); }\n  100% { opacity: 1; transform: translateY(0) scale(1); }\n}\n@keyframes erpApexGlide {\n  0% { opacity: 0; transform: translateX(14px); }\n  100% { opacity: 1; transform: translateX(0); }\n}\n@keyframes erpOrbitalSnap {\n  0% { opacity: 0; transform: scale(0.982); filter: blur(1px); }\n  100% { opacity: 1; transform: scale(1); filter: blur(0); }\n}\n@keyframes erpStealthFade {\n  0% { opacity: 0; transform: translateY(6px); }\n  100% { opacity: 1; transform: translateY(0); }\n}\n\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-navy-hero,\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet,\n[data-palette=\"anime\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-qr-screen {\n  animation: erpStudioEnter 0.24s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n[data-palette=\"anime\"][data-anime-style=\"cars\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet {\n  animation: erpApexGlide 0.22s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n[data-palette=\"anime\"][data-anime-style=\"mecha\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet {\n  animation: erpOrbitalSnap 0.22s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n[data-palette=\"anime\"][data-anime-style=\"ninja\"]#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet {\n  animation: erpStealthFade 0.26s ease-out both;\n}\n\n/* =========================================================\n   PREMIUM & SNAPPIER ANIMATIONS (BASE THEME + ALL THEMES)\n   ========================================================= */\n@keyframes erpPageEnter {\n  from {\n    opacity: 0;\n    transform: translateY(10px) scale(0.992);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes erpCardIn {\n  from {\n    opacity: 0;\n    transform: translateY(8px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes erpModalIn {\n  from {\n    opacity: 0;\n    transform: translateY(28px) scale(0.985);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes erpBackdropIn {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}\n@keyframes erpToastIn {\n  from {\n    opacity: 0;\n    transform: translateY(12px) scale(0.95);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes erpPulseDot {\n  0%, 100% { transform: scale(1); opacity: 1; }\n  50% { transform: scale(1.35); opacity: 0.65; }\n}\n\n.erp-btn,\n.erp-action-tile,\n.erp-action-box,\n.erp-app-tile,\n.erp-list-item.clickable,\n.erp-bottom-btn,\n.erp-bottom-icon,\n.erp-theme-card,\n.erp-wp-card,\n.erp-tab,\n.erp-icon-btn,\n.erp-icon-del,\n.erp-token-code,\n.erp-mode-pill {\n  transition: transform 0.13s cubic-bezier(0.2, 0.9, 0.3, 1), background-color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, opacity 0.15s ease;\n}\n\n.erp-btn:active,\n.erp-app-tile:active,\n.erp-list-item.clickable:active,\n.erp-theme-card:active,\n.erp-wp-card:active,\n.erp-tab:active,\n.erp-icon-btn:active,\n.erp-icon-del:active,\n.erp-token-code:active,\n.erp-mode-pill:active,\n.erp-bottom-btn:active {\n  transform: scale(0.955);\n}\n.erp-action-tile:active .erp-action-box {\n  transform: scale(0.92);\n}\n.erp-bottom-btn.active .erp-bottom-icon {\n  transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.18s ease, box-shadow 0.2s ease;\n}\n\n.erp-mode-pill.is-live .erp-dot {\n  animation: erpPulseDot 2.2s ease-in-out infinite;\n}\n\n#skit-erp-plus-root.is-route-anim .erp-main > .erp-navy-hero,\n#skit-erp-plus-root.is-route-anim .erp-main > .erp-sheet,\n#skit-erp-plus-root.is-route-anim .erp-main > .erp-qr-screen {\n  animation: erpPageEnter 0.22s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-card:nth-child(1),\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-list > .erp-list-item:nth-child(1) {\n  animation: erpCardIn 0.22s cubic-bezier(0.22, 1, 0.36, 1) 0.02s both;\n}\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-card:nth-child(2),\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-list > .erp-list-item:nth-child(2) {\n  animation: erpCardIn 0.24s cubic-bezier(0.22, 1, 0.36, 1) 0.05s both;\n}\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-card:nth-child(3),\n#skit-erp-plus-root.is-route-anim .erp-sheet > .erp-list > .erp-list-item:nth-child(3) {\n  animation: erpCardIn 0.26s cubic-bezier(0.22, 1, 0.36, 1) 0.08s both;\n}\n\n#skit-erp-plus-root.is-modal-anim .erp-modal-backdrop {\n  animation: erpBackdropIn 0.15s ease-out both;\n}\n#skit-erp-plus-root.is-modal-anim .erp-modal {\n  animation: erpModalIn 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n.erp-toast {\n  animation: erpToastIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n\n#skit-erp-plus-root.is-minimal * {\n  animation-duration: 0.01ms !important;\n}\n\n/* Minimal Mode — ultra clean, flat, essential options only */\n#skit-erp-plus-root.is-minimal .erp-navy-hero {\n  padding: 8px 16px 14px !important;\n  margin-bottom: 0 !important;\n  text-align: left;\n  border-radius: 0 !important;\n}\n#skit-erp-plus-root.is-minimal .erp-navy-eyebrow {\n  font-size: 11px;\n  margin-bottom: 4px;\n  opacity: 0.82;\n}\n#skit-erp-plus-root.is-minimal .erp-navy-metric {\n  font-size: 18px;\n  margin-bottom: 2px;\n}\n#skit-erp-plus-root.is-minimal .erp-navy-sub {\n  margin-bottom: 0;\n  font-size: 12px;\n}\n#skit-erp-plus-root.is-minimal .erp-action-tiles {\n  display: none !important;\n}\n.erp-min-info-card {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.erp-min-stats {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 6px;\n}\n.erp-min-stat {\n  background: var(--bg-soft);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  padding: 7px 10px;\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 8px;\n  min-width: 0;\n}\n.erp-min-k {\n  font-size: 11px;\n  color: var(--text-subtle);\n  font-weight: 600;\n}\n.erp-min-v {\n  font-size: 12.5px;\n  font-weight: 700;\n  color: var(--text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.erp-min-notices {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.erp-min-note {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  font-size: 11.5px;\n  padding: 6px 9px;\n  border-radius: 8px;\n  background: var(--bg-soft);\n  border: 1px solid var(--border);\n  color: var(--text-muted);\n}\n.erp-min-note.is-warn {\n  background: var(--warn-soft);\n  border-color: var(--warn);\n  color: var(--text);\n  font-weight: 600;\n}\n.erp-min-note-title {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.erp-min-note-date {\n  font-size: 10.5px;\n  color: var(--text-subtle);\n  flex-shrink: 0;\n}\n#skit-erp-plus-root.is-minimal .erp-sheet {\n  border-radius: 0 !important;\n  padding: 10px 12px 16px;\n  box-shadow: none;\n}\n#skit-erp-plus-root.is-minimal .erp-card {\n  border-radius: 10px;\n  padding: 10px 12px;\n  box-shadow: none;\n  margin-bottom: 8px;\n}\n#skit-erp-plus-root.is-minimal .erp-list-item {\n  border-radius: 10px;\n  padding: 8px 10px;\n  box-shadow: none;\n}\n#skit-erp-plus-root.is-minimal .erp-list-icon,\n#skit-erp-plus-root.is-minimal .erp-day-strip-wrap,\n#skit-erp-plus-root.is-minimal .erp-subtitle {\n  display: none;\n}\n#skit-erp-plus-root.is-minimal .erp-bottomnav {\n  grid-template-columns: repeat(2, 1fr);\n  height: calc(50px + env(safe-area-inset-bottom, 0px));\n  margin: 0 !important;\n  border-radius: 0 !important;\n}\n#skit-erp-plus-root.is-minimal .erp-bottom-icon {\n  width: 28px;\n  height: 24px;\n  border-radius: 6px;\n  box-shadow: none !important;\n}\n\n/* Nyan Cat Easter Egg Overlay (Pure space, high-craft pixel/SVG cat, wavy rainbow & 4.5s cosmic warp return) */\n.erp-nyan-overlay {\n  position: fixed;\n  inset: 0;\n  z-index: 200;\n  background: radial-gradient(circle at 55% 42%, #0d3b7a 0%, #071e4b 48%, #02081c 100%);\n  color: #ffffff;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 20px 18px;\n  overflow: hidden;\n  user-select: none;\n  -webkit-user-select: none;\n  touch-action: none;\n  animation: erpBackdropIn 0.25s ease-out both;\n}\n.erp-nyan-stars {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  overflow: hidden;\n}\n.erp-nyan-star {\n  position: absolute;\n  border-radius: 999px;\n  background: #ffffff;\n  box-shadow: 0 0 8px rgba(255, 255, 255, 0.9);\n  transition: width 0.15s ease;\n}\n.erp-nyan-cross {\n  position: absolute;\n  width: 14px;\n  height: 14px;\n  opacity: 0.9;\n}\n.erp-nyan-cross::before,\n.erp-nyan-cross::after {\n  content: \"\";\n  position: absolute;\n  background: #ffffff;\n  border-radius: 2px;\n  box-shadow: 0 0 8px rgba(186, 230, 253, 0.9);\n}\n.erp-nyan-cross::before { left: 6px; top: 0; width: 2px; height: 14px; }\n.erp-nyan-cross::after { top: 6px; left: 0; height: 2px; width: 14px; }\n.erp-nyan-stage {\n  position: relative;\n  z-index: 2;\n  width: 100%;\n  max-width: 440px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 24px;\n}\n.erp-nyan-runner {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  height: 150px;\n  will-change: transform;\n}\n.erp-nyan-rainbow-svg {\n  width: 66%;\n  height: 76px;\n  margin-right: -18px;\n  filter: drop-shadow(0 0 14px rgba(255, 255, 255, 0.35)) drop-shadow(0 0 26px rgba(244, 114, 182, 0.35));\n  transform-origin: right center;\n  flex-shrink: 0;\n}\n.erp-nyan-cat {\n  position: relative;\n  z-index: 2;\n  flex-shrink: 0;\n  filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.5)) drop-shadow(0 0 14px rgba(255, 119, 183, 0.35));\n}\n.erp-nyan-card {\n  position: relative;\n  z-index: 3;\n  width: 100%;\n  max-width: 350px;\n  background: rgba(5, 12, 38, 0.86);\n  border: 2px solid rgba(244, 114, 182, 0.78);\n  border-radius: 22px;\n  padding: 18px 20px;\n  text-align: center;\n  box-shadow: 0 18px 46px rgba(0, 0, 0, 0.6), 0 0 28px rgba(56, 189, 248, 0.4);\n  animation: erpToastIn 0.36s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n\n/* Heavy 4.5s Cosmic Warp Portal Return Transition */\n.erp-nyan-warp {\n  position: absolute;\n  inset: 0;\n  z-index: 10;\n  pointer-events: none;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  opacity: 0;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-warp {\n  opacity: 1;\n}\n.erp-nyan-ring {\n  position: absolute;\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  border: 4px solid #38bdf8;\n  box-shadow: 0 0 36px #f472b6, inset 0 0 28px #38bdf8;\n  opacity: 0;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-ring.r1 {\n  animation: erpWarpRing 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-ring.r2 {\n  border-color: #f472b6;\n  animation: erpWarpRing 1.7s cubic-bezier(0.16, 1, 0.3, 1) 0.55s forwards;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-ring.r3 {\n  border-color: #facc15;\n  animation: erpWarpRing 1.9s cubic-bezier(0.16, 1, 0.3, 1) 1.05s forwards;\n}\n.erp-nyan-flash-core {\n  position: absolute;\n  width: 140px;\n  height: 140px;\n  border-radius: 50%;\n  background: radial-gradient(circle, #ffffff 0%, #38bdf8 35%, #ec4899 65%, transparent 100%);\n  opacity: 0;\n}\n.erp-nyan-overlay.is-warping .erp-nyan-flash-core {\n  animation: erpWarpFlash 4.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;\n}\n.erp-nyan-overlay.is-fading {\n  animation: erpWarpFadeOut 1.1s ease-out forwards;\n}\n#skit-erp-plus-root.is-cosmic-return {\n  animation: erpCosmicDashIn 1.5s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n\n@keyframes erpWarpRing {\n  0% { opacity: 0.95; transform: scale(0.2) rotate(0deg); }\n  100% { opacity: 0; transform: scale(14) rotate(180deg); }\n}\n@keyframes erpWarpFlash {\n  0% { opacity: 0; transform: scale(0.2); }\n  35% { opacity: 0.92; transform: scale(3.5); }\n  65% { opacity: 1; transform: scale(14); }\n  100% { opacity: 0; transform: scale(18); }\n}\n@keyframes erpWarpFadeOut {\n  0% { opacity: 1; }\n  100% { opacity: 0; }\n}\n@keyframes erpCosmicDashIn {\n  0% {\n    opacity: 0.2;\n    transform: scale(1.22);\n    filter: blur(12px) saturate(1.8);\n  }\n  60% {\n    opacity: 1;\n    transform: scale(0.985);\n    filter: blur(0px) saturate(1.15);\n  }\n  100% {\n    opacity: 1;\n    transform: scale(1);\n    filter: blur(0px) saturate(1);\n  }\n}\n\n/* Compact phone landscape ergonomics (placed at end to override base rules cleanly) */\n@media (orientation: landscape) and (max-height: 560px) {\n  .erp-topbar {\n    padding: 8px calc(14px + env(safe-area-inset-right, 0px)) 6px calc(14px + env(safe-area-inset-left, 0px));\n  }\n  .erp-top-avatar {\n    width: 30px;\n    height: 30px;\n    font-size: 11px;\n  }\n  .erp-icon-btn {\n    width: 32px;\n    height: 32px;\n  }\n  .erp-navy-hero {\n    padding: 4px 16px 32px;\n  }\n  .erp-navy-metric {\n    font-size: 20px;\n  }\n  .erp-navy-sub {\n    font-size: 11.5px;\n    margin-bottom: 10px;\n  }\n  .erp-action-tiles {\n    max-width: 440px;\n    gap: 14px;\n  }\n  .erp-action-box {\n    width: 44px;\n    height: 44px;\n    border-radius: 13px;\n  }\n  .erp-sheet {\n    padding: 14px calc(16px + env(safe-area-inset-right, 0px)) 20px calc(16px + env(safe-area-inset-left, 0px));\n  }\n  .erp-app-grid {\n    grid-template-columns: repeat(5, minmax(0, 1fr));\n  }\n  .erp-kv-grid {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n  .erp-bottomnav {\n    height: calc(54px + env(safe-area-inset-bottom, 0px));\n  }\n  .erp-bottom-btn {\n    flex-direction: row;\n    gap: 6px;\n    font-size: 11.5px;\n  }\n  .erp-bottom-icon {\n    width: 32px;\n    height: 32px;\n    border-radius: 10px;\n  }\n  .erp-modal {\n    width: min(620px, 100%);\n    max-height: 92dvh;\n  }\n  .erp-modal-foot {\n    padding: 8px 14px calc(8px + env(safe-area-inset-bottom, 0px));\n  }\n  .erp-receipt-frame {\n    height: 46dvh;\n  }\n}\n\n/* =========================================================================\n   Theme-Synced Animated Top-Left Profile Avatar (~1s-1.8s loops)\n   ========================================================================= */\n.erp-top-avatar[data-av-theme=\"classic\"] {\n  background: radial-gradient(circle at 30% 25%, #2563eb, #0b1e46 80%);\n  border-color: rgba(147, 197, 253, 0.65);\n  box-shadow: 0 0 12px rgba(37, 99, 235, 0.4);\n}\n.erp-top-avatar[data-av-theme=\"apple\"] {\n  background: linear-gradient(145deg, rgba(255, 255, 255, 0.45), rgba(56, 189, 248, 0.28) 52%, rgba(168, 85, 247, 0.28));\n  backdrop-filter: blur(16px) saturate(185%);\n  -webkit-backdrop-filter: blur(16px) saturate(185%);\n  border: 1.5px solid rgba(255, 255, 255, 0.72);\n  color: #0f172a;\n  box-shadow: 0 4px 14px rgba(14, 165, 233, 0.26), inset 0 1px 1px rgba(255, 255, 255, 0.8);\n}\n[data-theme=\"dark\"] .erp-top-avatar[data-av-theme=\"apple\"] {\n  background: linear-gradient(145deg, rgba(30, 41, 59, 0.78), rgba(56, 189, 248, 0.24) 55%, rgba(139, 92, 246, 0.28));\n  border-color: rgba(255, 255, 255, 0.28);\n  color: #f8fafc;\n}\n.erp-top-avatar[data-av-theme=\"apple\"] .erp-av-label {\n  background: rgba(15, 23, 42, 0.24);\n  color: #ffffff;\n}\n.erp-top-avatar[data-av-theme=\"swords\"] {\n  background: radial-gradient(circle at 35% 30%, #4c0519, #10060a 84%);\n  border: 1px solid rgba(251, 113, 133, 0.55);\n  box-shadow: 0 4px 12px rgba(190, 18, 60, 0.3);\n}\n.erp-top-avatar[data-av-theme=\"cars\"] {\n  background: radial-gradient(circle at 35% 30%, #171b24, #07080b 86%);\n  border: 1px solid rgba(255, 90, 31, 0.55);\n  box-shadow: 0 4px 12px rgba(255, 90, 31, 0.25);\n}\n.erp-top-avatar[data-av-theme=\"mecha\"] {\n  background: radial-gradient(circle at 35% 30%, #082038, #040912 86%);\n  border: 1px solid rgba(56, 189, 248, 0.55);\n  box-shadow: 0 4px 12px rgba(56, 189, 248, 0.25);\n}\n.erp-top-avatar[data-av-theme=\"ninja\"] {\n  background: radial-gradient(circle at 35% 30%, #111827, #06070b 86%);\n  border: 1px solid rgba(52, 211, 153, 0.48);\n  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.24);\n}\n\n#skit-erp-plus-root.is-minimal .erp-av-stage {\n  display: none;\n}\n\n/* Swords crossing continuously every 1s */\n.erp-av-sword-l {\n  transform-origin: 11px 25px;\n  animation: erpAvSwordL 1s cubic-bezier(0.32, 0.9, 0.45, 1) infinite;\n}\n.erp-av-sword-r {\n  transform-origin: 25px 25px;\n  animation: erpAvSwordR 1s cubic-bezier(0.32, 0.9, 0.45, 1) infinite;\n}\n.erp-av-clash-spark {\n  transform-origin: 18px 18px;\n  animation: erpAvSpark 1s ease-out infinite;\n}\n\n/* Cars Sport Chrono tachometer needle sweep */\n.erp-av-needle {\n  transform-origin: 18px 18px;\n  animation: erpAvTachNeedle 1.1s cubic-bezier(0.35, 0.9, 0.3, 1) infinite;\n}\n\n/* Mecha radar & LIDAR sweep */\n.erp-av-radar {\n  transform-origin: 18px 18px;\n  animation: erpAvSpinMedium 2.4s linear infinite;\n}\n.erp-av-visor {\n  animation: erpAvLidar 1.2s ease-in-out infinite alternate;\n}\n\n/* Ninja precision rotor & chakra */\n.erp-av-shuriken {\n  transform-origin: 18px 18px;\n  animation: erpAvSpinMedium 1s linear infinite;\n}\n.erp-av-chakra {\n  transform-origin: 18px 18px;\n  animation: erpAvPulseScale 1.2s ease-in-out infinite alternate;\n}\n\n/* Apple glass shimmer & orbit */\n.erp-av-apple-ring {\n  transform-origin: 18px 18px;\n  animation: erpAvSpinMedium 2.6s linear infinite;\n}\n.erp-av-apple-sheen {\n  animation: erpAvSheen 1.8s ease-in-out infinite;\n}\n\n/* Classic orbital pulse */\n.erp-av-classic-ring {\n  transform-origin: 18px 18px;\n  animation: erpAvSpinMedium 2s linear infinite;\n}\n.erp-av-classic-pulse {\n  transform-origin: 18px 18px;\n  animation: erpAvPulseScale 1.2s ease-in-out infinite alternate;\n}\n\n@keyframes erpAvSwordL {\n  0%, 100% { transform: rotate(-24deg) translate(-1.5px, 1px); }\n  45%, 56% { transform: rotate(6deg) translate(1px, -1px); }\n}\n@keyframes erpAvSwordR {\n  0%, 100% { transform: rotate(24deg) translate(1.5px, 1px); }\n  45%, 56% { transform: rotate(-6deg) translate(-1px, -1px); }\n}\n@keyframes erpAvSpark {\n  0%, 38% { opacity: 0; transform: scale(0.2); }\n  48% { opacity: 0.95; transform: scale(1.1); }\n  72%, 100% { opacity: 0; transform: scale(0.2); }\n}\n@keyframes erpAvTachNeedle {\n  0% { transform: rotate(-55deg); }\n  55% { transform: rotate(42deg); }\n  75% { transform: rotate(28deg); }\n  100% { transform: rotate(-55deg); }\n}\n@keyframes erpAvLidar {\n  0% { transform: translateY(-6px); opacity: 0.5; }\n  100% { transform: translateY(6px); opacity: 1; }\n}\n@keyframes erpAvSpinMedium {\n  from { transform: rotate(0deg); }\n  to { transform: rotate(360deg); }\n}\n@keyframes erpAvPulseScale {\n  from { transform: scale(0.9); opacity: 0.5; }\n  to { transform: scale(1.04); opacity: 0.95; }\n}\n@keyframes erpAvSheen {\n  0% { transform: translateX(-22px) rotate(25deg); opacity: 0; }\n  45% { opacity: 0.55; }\n  100% { transform: translateX(30px) rotate(25deg); opacity: 0; }\n}\n";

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

  ERP.ANIME_STYLES = [
    {
      id: 'swords',
      name: 'Swords · Atelier',
      fxName: 'Damascus Lacquer UI',
      icon: 'award',
      statusBar: '#11070c',
      accent: '#e11d48',
      css: svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800"><defs><radialGradient id="sbg" cx="78%" cy="22%" r="72%"><stop offset="0%" stop-color="#4c0519"/><stop offset="48%" stop-color="#190810"/><stop offset="100%" stop-color="#090609"/></radialGradient><linearGradient id="slit" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stop-color="#e11d48" stop-opacity="0"/><stop offset="50%" stop-color="#fda4af" stop-opacity="0.45"/><stop offset="100%" stop-color="#fbbf24" stop-opacity="0"/></linearGradient></defs><rect width="400" height="800" fill="url(#sbg)"/><path d="M-40 620 Q180 420 440 160" stroke="url(#slit)" stroke-width="2" fill="none"/><path d="M-40 645 Q195 445 440 185" stroke="#ffffff" stroke-opacity="0.06" stroke-width="1" fill="none"/><path d="M40 800 Q220 560 410 310" stroke="#e11d48" stroke-opacity="0.14" stroke-width="1" fill="none"/><line x1="0" y1="280" x2="400" y2="280" stroke="#ffffff" stroke-opacity="0.03" stroke-width="1"/><line x1="340" y1="0" x2="340" y2="800" stroke="#fda4af" stroke-opacity="0.04" stroke-width="1"/></svg>`)
    },
    {
      id: 'cars',
      name: 'Cars · Apex GT',
      fxName: 'Carbon Cockpit UI',
      icon: 'car',
      statusBar: '#0a0b0f',
      accent: '#f97316',
      css: svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800"><defs><pattern id="cf" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#090a0e"/><rect width="4" height="4" fill="#12141c" opacity="0.65"/><rect x="4" y="4" width="4" height="4" fill="#161923" opacity="0.65"/></pattern><radialGradient id="cglow" cx="85%" cy="18%" r="65%"><stop offset="0%" stop-color="#ea580c" stop-opacity="0.28"/><stop offset="55%" stop-color="#0ea5e9" stop-opacity="0.08"/><stop offset="100%" stop-color="#090a0e" stop-opacity="0"/></radialGradient></defs><rect width="400" height="800" fill="url(#cf)"/><rect width="400" height="800" fill="url(#cglow)"/><path d="M0 540 C130 500 260 470 400 455" stroke="#fb923c" stroke-opacity="0.28" stroke-width="1.4" fill="none"/><path d="M0 554 C140 515 270 486 400 472" stroke="#38bdf8" stroke-opacity="0.2" stroke-width="1" fill="none"/><line x1="24" y1="0" x2="24" y2="800" stroke="#ffffff" stroke-opacity="0.03" stroke-width="1"/><line x1="376" y1="0" x2="376" y2="800" stroke="#ffffff" stroke-opacity="0.03" stroke-width="1"/></svg>`)
    },
    {
      id: 'mecha',
      name: 'Mecha · Orbital',
      fxName: 'Aerospace HUD UI',
      icon: 'shield',
      statusBar: '#050b14',
      accent: '#0ea5e9',
      css: svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800"><defs><pattern id="mgrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0v40" fill="none" stroke="#38bdf8" stroke-opacity="0.06" stroke-width="0.8"/></pattern><radialGradient id="mrad" cx="50%" cy="18%" r="70%"><stop offset="0%" stop-color="#0c4a6e" stop-opacity="0.55"/><stop offset="60%" stop-color="#061224"/><stop offset="100%" stop-color="#030711"/></radialGradient></defs><rect width="400" height="800" fill="url(#mrad)"/><rect width="400" height="800" fill="url(#mgrid)"/><circle cx="200" cy="240" r="190" fill="none" stroke="#38bdf8" stroke-opacity="0.14" stroke-width="1"/><circle cx="200" cy="240" r="130" fill="none" stroke="#eab308" stroke-opacity="0.14" stroke-width="1" stroke-dasharray="4 10"/><path d="M40 240h60M300 240h60M200 40v40" stroke="#38bdf8" stroke-opacity="0.18" stroke-width="1"/></svg>`)
    },
    {
      id: 'ninja',
      name: 'Ninja · Obsidian',
      fxName: 'Stealth Velvet UI',
      icon: 'sparkles',
      statusBar: '#07080d',
      accent: '#10b981',
      css: svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800"><defs><radialGradient id="nbg" cx="72%" cy="20%" r="68%"><stop offset="0%" stop-color="#064e3b" stop-opacity="0.45"/><stop offset="45%" stop-color="#1e1b4b" stop-opacity="0.4"/><stop offset="100%" stop-color="#06070b"/></radialGradient></defs><rect width="400" height="800" fill="#06070b"/><rect width="400" height="800" fill="url(#nbg)"/><circle cx="290" cy="180" r="56" fill="#34d399" fill-opacity="0.07"/><circle cx="305" cy="168" r="52" fill="#06070b" fill-opacity="0.65"/><path d="M0 640 Q200 570 400 620 L400 800 L0 800 Z" fill="#0b0d14" opacity="0.55"/></svg>`)
    }
  ];

  ERP.WALLPAPERS = ERP.ANIME_STYLES;

  ERP.APP_UPDATE = {
    versionCode: 6,
    versionName: '1.2.3',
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

    const wpCss = resolveActiveWallpaperCss(palette);
    if (rootEl.style && typeof rootEl.style.setProperty === 'function') {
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
      if (googleWorkspaceBooted && typeof root.SKITAndroid.updateGoogleTheme === 'function') {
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
        swords: { accent: '#be123c', dAccent: '#f43f5e', lBg: '#f8f5f0', dBg: '#090609', dCard: '#140c10', lBor: '#e7d5d8', dBor: 'rgba(244,63,94,0.28)' },
        cars: { accent: '#e04f16', dAccent: '#ff5a1f', lBg: '#eef1f5', dBg: '#08090c', dCard: '#12141a', lBor: '#d1d5db', dBor: 'rgba(255,90,31,0.28)' },
        mecha: { accent: '#0369a1', dAccent: '#38bdf8', lBg: '#edf3f8', dBg: '#040912', dCard: '#0b1526', lBor: '#cbd5e1', dBor: 'rgba(56,189,248,0.26)' },
        ninja: { accent: '#059669', dAccent: '#34d399', lBg: '#f3f4f6', dBg: '#06070b', dCard: '#10121b', lBor: '#e2e8f0', dBor: 'rgba(52,211,153,0.22)' }
      }[sub] || { accent: '#be123c', dAccent: '#f43f5e', lBg: '#f8f5f0', dBg: '#090609', dCard: '#140c10', lBor: '#e7d5d8', dBor: 'rgba(244,63,94,0.28)' };
      accent = isDark ? subCfg.dAccent : subCfg.accent;
      bg = isDark ? subCfg.dBg : subCfg.lBg;
      cardBg = isDark ? subCfg.dCard : '#ffffff';
      border = isDark ? subCfg.dBor : subCfg.lBor;
    }

    const gmailDarkSkin = (service === 'gmail' && isDark) ? `
      html, body, #views, [role="main"], [role="list"] {
        background-color: ${bg} !important;
        color: #f8fafc !important;
      }
      [role="listitem"], [role="option"] {
        background-color: ${cardBg} !important;
        color: #f8fafc !important;
        border-bottom: 1px solid ${border} !important;
      }
      [role="listitem"] *:not(img):not(svg):not(path), [role="search"], form[role="search"], input {
        color: #f1f5f9 !important;
        border-color: ${border} !important;
      }
      [role="search"], form[role="search"], input[type="search"], input[type="text"] {
        background-color: ${cardBg} !important;
      }
    ` : '';

    const gmailSkin = service === 'gmail' ? `
      /* Modernized Material-3 mobile Gmail polish without desktop squeezing */
      header, [role="banner"] {
        background: ${cardBg} !important;
        border-bottom: 1px solid ${border} !important;
        box-shadow: none !important;
      }
      ${gmailDarkSkin}
      a[href*="#compose"], button[aria-label*="Compose"] {
        background: ${accent} !important;
        color: #ffffff !important;
        border-radius: 16px !important;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.22) !important;
      }
    ` : '';

    return `
      :root {
        color-scheme: ${isDark ? 'dark' : 'light'} !important;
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
    render();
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
        // Also warm routine in background so Today's Schedule card on dashboard is populated!
        if (State.isLive && !State.data.routine) {
          ERP.Parser.fetchPage('/routine').then((r) => {
            State.data.routine = ERP.Parser.parseRoutine(r.doc);
            ERP.Schedule.syncAndroidNativeAlarms(State.data.routine, State.alertsEnabled);
            render();
          }).catch(() => {});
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
      ...ERP.ROUTES.filter((r) => !r.isActionModal)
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
          <circle cx="18" cy="18" r="14.5" stroke="rgba(255,255,255,0.16)" stroke-width="1.2"/>
          <path d="M6.5 23.5A13 13 0 1 1 29.5 23.5" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="3 2.5" opacity="0.7"/>
          <path d="M24 8A13 13 0 0 1 30.5 22" stroke="#ff5a1f" stroke-width="2" stroke-linecap="round"/>
          <g class="erp-av-needle">
            <line x1="18" y1="18" x2="26.5" y2="10.5" stroke="#ff5a1f" stroke-width="1.7" stroke-linecap="round"/>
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
      : ERP.ROUTES.filter((r) => r.bottomNav);
    const dashProf = (State.data.dashboard && State.data.dashboard.profileSummary) || State.data.profile || { name: State.shell.userName || '' };
    const topName = dashProf.name || State.shell.userName || 'SK';

    const nowTs = Date.now();
    const routeChanged = lastAnimRoute !== State.route;
    if (routeChanged && !State.minimalMode) {
      routeAnimUntil = nowTs + 340;
      setTimeout(() => {
        const m = document.getElementById('skit-erp-plus-root');
        if (m && Date.now() >= routeAnimUntil) m.classList.remove('is-route-anim');
      }, 350);
    }
    const curModalType = State.modal ? State.modal.type : null;
    const modalChanged = !!curModalType && curModalType !== lastAnimModal;
    if (modalChanged && !State.minimalMode) {
      modalAnimUntil = nowTs + 300;
      setTimeout(() => {
        const m = document.getElementById('skit-erp-plus-root');
        if (m && Date.now() >= modalAnimUntil) m.classList.remove('is-modal-anim');
      }, 310);
    }
    if (!curModalType) modalAnimUntil = 0;
    lastAnimRoute = State.route;
    lastAnimModal = curModalType;
    mount.classList.toggle('is-route-anim', !State.minimalMode && nowTs < routeAnimUntil);
    mount.classList.toggle('is-modal-anim', !State.minimalMode && nowTs < modalAnimUntil);
    const showKatanaSlash = routeChanged && State.themePalette === 'anime' && !State.minimalMode;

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
      const t = e.target.closest('[data-route],[data-google-nav],[data-check-update],[data-install-update],[data-save-update-repo],[data-toggle-theme],[data-set-theme-mode],[data-set-palette],[data-set-anime-style],[data-set-wallpaper],[data-toggle-minimal],[data-delete-notice],[data-restore-notices],[data-open-modal],[data-close-modal],[data-set-state],[data-toggle-state],[data-copy],[data-open-notice],[data-open-msg],[data-open-receipt],[data-receipt-download],[data-receipt-share],[data-load-folder],[data-classic-toggle],[data-toggle-alerts],[data-test-notif],[data-select-tile-slot],[data-assign-tile],[data-reset-tiles],[data-refresh-route],[data-calc-attendance],[data-toggle-calc],[data-check-network]');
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
    setTimeout(() => { try { el.remove(); } catch (_) {} }, 520);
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
