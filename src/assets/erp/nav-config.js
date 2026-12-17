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
