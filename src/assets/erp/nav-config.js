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
      home: '<path d="M3 7h18M5 11h14M7 7v14M17 7v14M2 5c4 2 16 2 20 0"/><path d="M9 14l6-6M15 14l-6-6"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 4v8l4 4"/><path d="M5 19l4-4M15 5l4-4"/>',
      bell: '<path d="M12 3c-4 0-7 3-7 7 0 4-2 6-2 6h18s-2-2-2-6c0-4-3-7-7-7z"/><path d="M12 19v2"/><path d="M4 20L20 4"/>',
      wallet: '<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M7 12h10M15 9l3 3-3 3"/><path d="M3 6l4-2"/>',
      grid: '<path d="M4 20L20 4M15 4h5v5"/><path d="M4 4l16 16M9 4H4v5"/>',
      award: '<path d="M12 2l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-1.5z"/><path d="M4 20L20 4"/>',
      check: '<path d="M4 13l5 5L21 4"/><path d="M3 20L20 3"/>',
      book: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 0-3 3V4z"/><path d="M5 4v16"/><path d="M10 15l6-6"/>',
      qr: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 17L17 7M7 7l10 10"/>',
      settings: '<path d="M4 20L20 4M14 4h6v6"/><circle cx="12" cy="12" r="3"/>',
      sparkles: '<path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z"/><path d="M4 20l5-5"/>',
      shirt: '<path d="M16 3l5 4-3 4-2-1v11H8V10l-2 1-3-4 5-4 4 3z"/><path d="M9 12l6-4"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M5 21c1-4 3.5-6 7-6s6 2 7 6"/><path d="M8 7l8-2"/>',
      trash: '<path d="M4 7h16M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/><path d="M3 19L21 5"/>',
      gmail: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 7l10 6 10-6"/><path d="M4 18l16-12"/>',
      classroom: '<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M7 13l5-5 5 5M8 21h8M12 18v3"/>',
      calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M4 18L20 8"/>',
      mail: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 7l10 6 10-6M4 19L20 5"/>',
      users: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c1-3.5 3-5 6-5s5 1.5 6 5M16 5l5 5M21 5l-5 5"/>',
      wifi: '<path d="M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0"/><path d="M4 20L20 4"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/>',
      bus: '<path d="M4 16V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v9M3 19h18"/><path d="M6 12l12-4"/>',
      file: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 17l7-7M14 3v4h4"/>',
      message: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 12l8-4"/>',
      shield: '<path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/><path d="M8 16L16 8"/>',
      video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3M5 15l6-6"/>',
      briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M6 18L18 9"/>',
      search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M7 13l7-5"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M4 20L20 4"/>',
      moon: '<path d="M20 13a8 8 0 1 1-9-9 6.5 6.5 0 0 0 9 9z"/><path d="M5 19l5-5"/>',
      menu: '<path d="M3 6h18M3 12h18M3 18h18M17 4l4 2-4 2"/>',
      external: '<path d="M5 19L19 5M11 5h8v8M5 9v10h10"/>',
      download: '<path d="M12 3v12M7 10l5 5 5-5M4 19h16M3 17l3 3"/>',
      share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8 11l8-5M8 13l8 5"/>',
      lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M7 18l10-6"/>',
      car: '<path d="M4 15l2-5h11l3 5v4H4z"/><circle cx="7.5" cy="19" r="1.8"/><circle cx="16.5" cy="19" r="1.8"/>',
      logout: '<path d="M9 21H4V3h5M16 17l5-5-5-5M21 12H9"/>',
      refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 12a9 9 0 0 1-15 6.7L3 16M9 15l6-6"/>',
      close: '<path d="M4 20L20 4M4 4l16 16M18 4h2v2"/>',
      info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-5M12 7h.01M6 18l3-3"/>',
      chevronRight: '<path d="M8 5l8 7-8 7M5 12h8"/>',
      copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M5 15H4V4h11v1M11 17l6-6"/>',
      palette: '<path d="M12 3a9 9 0 1 0 3 17.5c1-.3 1-1.5.5-2.2s0-1.8 1.2-1.8H19a3 3 0 0 0 2-5.2A9 9 0 0 0 12 3z"/><path d="M7 16l7-7"/>',
      image: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M4 17l6-6 4 4 4-4 2 2"/>',
      upload: '<path d="M12 17V4M7 9l5-5 5 5M4 20h16"/>',
      monitor: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M7 13l10-6"/>'
    },
    cars: {
      home: '<path d="M2 14l3-5h11l5 5v4H2z"/><circle cx="6.5" cy="18" r="2"/><circle cx="16.5" cy="18" r="2"/><path d="M7 9h6"/>',
      clock: '<circle cx="12" cy="13" r="8"/><path d="M12 13l4-4"/><path d="M6 13h2M16 13h2M12 7v2"/><path d="M9 4h6"/>',
      bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M2 12h3M19 12h3"/>',
      wallet: '<path d="M3 13l2-5h14l2 5v5H3z"/><circle cx="7.5" cy="18" r="1.8"/><circle cx="16.5" cy="18" r="1.8"/><path d="M6 13h12"/>',
      grid: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3v6M4 16l5-3M20 16l-5-3"/>',
      award: '<path d="M5 4h14l-2 7H7z"/><path d="M8 11v9M16 11v9M6 20h12"/>',
      check: '<path d="M3 12h4l3-5 4 10 3-5h4"/>',
      book: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h10M7 13h6M16 15l3-3"/>',
      qr: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 12h10M12 7v10"/><circle cx="12" cy="12" r="2.5"/>',
      settings: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6M3 12h6M15 12h6M12 15v6"/>',
      sparkles: '<path d="M3 16l4-8h10l4 8"/><path d="M6 16v3M18 16v3M9 12h6"/>',
      shirt: '<path d="M4 14l2-5h12l2 5v4H4z"/><path d="M7 14h10"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M6 8h12"/><path d="M5 21c1-4 3.5-6 7-6s6 2 7 6"/>',
      trash: '<path d="M3 6h18M7 6l1 14h8l1-14"/><path d="M2 12h4M18 12h4"/>',
      gmail: '<path d="M2 6h20v12H2z"/><path d="M2 8l10 6 10-6"/><path d="M6 15h3M15 15h3"/>',
      classroom: '<path d="M3 5h18l-1 12H4z"/><path d="M8 20h8M7 11h10"/>',
      calendar: '<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 10h18M7 15h3M14 15h3"/>',
      mail: '<path d="M2 6h20v12H2zM2 8l10 5 10-5M1 16h3"/>',
      users: '<circle cx="8" cy="12" r="5"/><circle cx="16" cy="12" r="5"/><circle cx="8" cy="12" r="1.5"/><circle cx="16" cy="12" r="1.5"/>',
      wifi: '<path d="M3 14a11 11 0 0 1 18 0M6 17a7 7 0 0 1 12 0"/><path d="M2 19l20 0"/>',
      bus: '<path d="M2 15l2-7h14l4 7v3H2z"/><circle cx="6.5" cy="18" r="1.8"/><circle cx="16.5" cy="18" r="1.8"/>',
      file: '<path d="M4 4h11l5 4v12H4zM8 12h8M8 16h5"/>',
      message: '<path d="M3 6h18v10H8l-5 4zM7 11h10"/>',
      shield: '<path d="M12 2l8 4v6c0 5-3 8-8 10-5-2-8-5-8-10V6z"/><circle cx="12" cy="11" r="3"/>',
      video: '<rect x="2" y="6" width="14" height="12" rx="3"/><path d="M16 9l6-3v12l-6-3"/>',
      briefcase: '<path d="M3 8h18v11H3zM8 8V5h8v3M5 13h14"/>',
      search: '<circle cx="11" cy="11" r="7"/><circle cx="11" cy="11" r="2.5"/><path d="M16 16l5 5"/>',
      sun: '<circle cx="12" cy="12" r="5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
      moon: '<path d="M20 13a8 8 0 1 1-9-9 6 6 0 0 0 9 9z"/>',
      menu: '<path d="M3 7h18M5 12h16M3 17h14"/>',
      external: '<path d="M4 19L19 5M12 5h7v7M3 13l5-5"/>',
      download: '<path d="M12 3v11M7 10l5 5 5-5M4 19h16"/>',
      share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.5 10.5l7-4M8.5 13.5l7 4"/>',
      lock: '<rect x="4" y="10" width="16" height="10" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
      car: '<path d="M2 14l2.5-5h11l4.5 5v4H2z"/><circle cx="6.5" cy="18" r="2.2"/><circle cx="16.5" cy="18" r="2.2"/><path d="M7 9l2-3h5l2 3"/>',
      logout: '<path d="M9 21H4V3h5M15 17l5-5-5-5M20 12H8"/>',
      refresh: '<circle cx="12" cy="12" r="8" stroke-dasharray="18 6"/><path d="M16 4l4 2-2 4"/>',
      close: '<path d="M5 19L19 5M5 5l14 14"/>',
      info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
      chevronRight: '<path d="M7 5l6 7-6 7M13 5l6 7-6 7"/>',
      copy: '<rect x="8" y="8" width="12" height="12" rx="3"/><path d="M4 14V4h10"/>',
      palette: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v4M17 17l-3-3"/>',
      image: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M4 16l5-5 4 4 3-3 4 4"/>',
      upload: '<path d="M12 17V4M7 9l5-5 5 5M4 20h16"/>',
      monitor: '<path d="M3 16a9 9 0 0 1 18 0"/><path d="M12 16l4-5M5 19h14"/>'
    },
    mecha: {
      home: '<path d="M4 6l8 5 8-5M5 4l7 5 7-5"/><polygon points="5 9 19 9 17 20 7 20"/><path d="M9 14h2M13 14h2M10 17h4"/>',
      clock: '<polygon points="12 2 20 7 20 17 12 22 4 17 4 7"/><path d="M12 7v5l3 2"/><path d="M8 4l4 3 4-3"/>',
      bell: '<path d="M12 2l6 4v7l2 3H4l2-3V6z"/><path d="M9 19h6M8 9h8"/>',
      wallet: '<polygon points="4 6 20 6 22 12 20 18 4 18 2 12"/><path d="M7 10h10M10 14h4"/>',
      grid: '<polygon points="12 2 19 6 19 14 12 18 5 14 5 6"/><path d="M12 2v16M5 6l14 8M19 6L5 14"/>',
      award: '<path d="M3 5l9 5 9-5M6 3l6 4 6-4"/><polygon points="7 11 17 11 15 21 9 21"/>',
      check: '<polygon points="3 7 12 2 21 7 21 17 12 22 3 17"/><path d="m8 12 3 3 5-5"/>',
      book: '<path d="M4 4h12l4 4v12H4z"/><path d="M16 4v4h4M8 10h8M8 14h6"/>',
      qr: '<polygon points="4 4 20 4 20 20 4 20"/><path d="M8 8h3v3H8zM13 8h3v3h-3zM8 13h3v3H8zM13 13h3v3h-3z"/>',
      settings: '<polygon points="12 2 19 6 22 12 19 18 12 22 5 18 2 12 5 6"/><circle cx="12" cy="12" r="3"/>',
      sparkles: '<polygon points="12 2 15 9 22 12 15 15 12 22 9 15 2 12 9 9"/><path d="M5 4l7 5 7-5"/>',
      shirt: '<path d="M3 7l5-3h8l5 3-3 5v9H6v-9z"/><path d="M8 10l4 3 4-3M9 16h6"/>',
      user: '<path d="M4 6l8 5 8-5"/><polygon points="6 8 18 8 16 17 8 17"/><path d="M8 12h3M13 12h3M6 21h12"/>',
      trash: '<polygon points="5 6 19 6 17 20 7 20"/><path d="M8 3h8M10 10v6M14 10v6"/>',
      gmail: '<polygon points="3 5 21 5 21 19 3 19"/><path d="M3 7l9 6 9-6M8 14h8"/>',
      classroom: '<polygon points="2 4 22 4 20 17 4 17"/><path d="M8 21h8M12 17v4M8 9h8v4H8z"/>',
      calendar: '<polygon points="4 4 20 4 20 20 4 20"/><path d="M4 9h16M8 13h3v3H8zM13 13h3v3h-3z"/>',
      mail: '<polygon points="2 5 22 5 22 19 2 19"/><path d="M2 7l10 6 10-6"/>',
      users: '<polygon points="9 3 14 6 14 11 9 14 4 11 4 6"/><path d="M3 20l6-3 6 3M15 6l5 3v4l-5 3"/>',
      wifi: '<path d="M4 12l8-6 8 6M7 15l5-4 5 4"/><polygon points="12 17 14 19 12 21 10 19"/>',
      bus: '<polygon points="4 5 20 5 21 16 3 16"/><path d="M7 16v3M17 16v3M7 10h10"/>',
      file: '<polygon points="5 3 15 3 19 7 19 21 5 21"/><path d="M9 11h6M9 15h4"/>',
      message: '<polygon points="3 4 21 4 21 16 9 16 4 20 4 16 3 16"/><path d="M7 9h10"/>',
      shield: '<polygon points="12 2 20 6 18 17 12 22 6 17 4 6"/><path d="M7 7l5 4 5-4M12 11v7"/>',
      video: '<polygon points="2 6 15 6 15 18 2 18"/><polygon points="15 10 22 6 22 18 15 14"/>',
      briefcase: '<polygon points="3 7 21 7 21 19 3 19"/><path d="M8 7l2-3h4l2 3M8 12h8"/>',
      search: '<polygon points="11 3 17 7 17 14 11 18 5 14 5 7"/><path d="M16 16l5 5M8 10h6"/>',
      sun: '<polygon points="12 2 15 8 22 9 17 14 18 21 12 18 6 21 7 14 2 9 9 8"/>',
      moon: '<path d="M19 13a8 8 0 1 1-9-9 6 6 0 0 0 9 9zM14 5l3-2"/>',
      menu: '<path d="M3 6h18M6 12h15M3 18h18"/>',
      external: '<polygon points="5 9 11 9 11 19 17 19 17 13"/><path d="M11 13L20 4M15 4h5v5"/>',
      download: '<path d="M12 3v12M7 10l5 5 5-5"/><polygon points="4 18 20 18 18 21 6 21"/>',
      share: '<polygon points="18 3 21 5 18 7 15 5"/><polygon points="6 10 9 12 6 14 3 12"/><polygon points="18 17 21 19 18 21 15 19"/><path d="M9 11l6-5M9 13l6 5"/>',
      lock: '<polygon points="4 10 20 10 19 21 5 21"/><path d="M8 10V6l4-3 4 3v4"/>',
      car: '<polygon points="2 14 6 8 16 8 22 14 20 18 4 18"/><circle cx="7.5" cy="18" r="1.8"/><circle cx="16.5" cy="18" r="1.8"/>',
      logout: '<polygon points="4 3 10 3 10 21 4 21"/><path d="M15 17l5-5-5-5M20 12H10"/>',
      refresh: '<polygon points="12 3 20 8 20 16 12 21 4 16 4 8"/><path d="M12 7v5l3 2"/>',
      close: '<path d="M5 19L19 5M5 5l14 14M9 3l3 2 3-2"/>',
      info: '<polygon points="12 2 21 7 21 17 12 22 3 17 3 7"/><path d="M12 16v-5M12 7h.01"/>',
      chevronRight: '<path d="M8 5l7 7-7 7M13 8l4 4-4 4"/>',
      copy: '<polygon points="8 8 20 8 20 20 8 20"/><path d="M4 16V4h12"/>',
      palette: '<polygon points="12 2 21 7 21 17 12 22 3 17 3 7"/><circle cx="12" cy="12" r="3"/>',
      image: '<polygon points="3 4 21 4 21 20 3 20"/><path d="M4 17l5-6 4 4 3-3 4 5"/>',
      upload: '<path d="M12 16V4M7 9l5-5 5 5"/><polygon points="4 18 20 18 18 21 6 21"/>',
      monitor: '<polygon points="3 4 21 4 21 16 3 16"/><path d="M8 20h8M12 16v4M7 8l5 3 5-3"/>'
    },
    ninja: {
      home: '<path d="M3 8h18M6 11h12M8 8v13M16 8v13M2 5c6 3 14 3 20 0"/><path d="M12 12l2 3 3 1-3 1-2 3-2-3-3-1 3-1z"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/>',
      bell: '<circle cx="12" cy="11" r="7"/><path d="M5 11h14M12 18v3"/><path d="M12 7l1.5 2.5L16 11l-2.5 1.5L12 15l-1.5-2.5L8 11l2.5-1.5z"/>',
      wallet: '<rect x="3" y="6" width="18" height="12" rx="5"/><path d="M3 12h18"/><path d="M12 9l1.5 2 2 1-2 1-1.5 2-1.5-2-2-1 2-1z"/>',
      grid: '<path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/><circle cx="12" cy="12" r="2"/>',
      award: '<path d="M12 2l3 6 6 3-6 3-3 6-3-6-6-3 6-3z"/><circle cx="12" cy="11" r="1.5"/>',
      check: '<path d="M4 13l5 5L21 4"/><path d="M16 4l4 4M3 5l3 3"/>',
      book: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8 7h8M8 11h8M12 14l2 2-2 2-2-2z"/>',
      qr: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
      settings: '<circle cx="12" cy="12" r="2.8"/><path d="M12 2l2 5 5-2-2 5 5 2-5 2 2 5-5-2-2 5-2-5-5 2 2-5-5-2 5-2-2-5 5 2z"/>',
      sparkles: '<path d="M12 2l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/><path d="M5 5l3 3M19 5l-3 3"/>',
      shirt: '<path d="M16 3l5 4-3 4-2-1v11H8V10l-2 1-3-4 5-4 4 3z"/><path d="M10 11l4 4M14 11l-4 4"/>',
      user: '<circle cx="12" cy="9" r="5"/><path d="M6 9h12M8 7l2 1M14 8l2-1M5 21c1-4 3.5-6 7-6s6 2 7 6"/>',
      trash: '<path d="M4 7h16M7 7l1 13h8l1-13"/><path d="M6 18L18 6M6 6l12 12"/>',
      gmail: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M3 8l9 5 9-5"/><path d="M12 12l1.5 2 2 .5-2 .5-1.5 2-1.5-2-2-.5 2-.5z"/>',
      classroom: '<rect x="3" y="4" width="18" height="14" rx="3"/><path d="M8 21h8M12 7l2.5 3.5L12 14l-2.5-3.5z"/>',
      calendar: '<rect x="3" y="4" width="18" height="18" rx="4"/><path d="M3 10h18M12 13l1.5 2 2 .5-2 .5-1.5 2-1.5-2-2-.5 2-.5z"/>',
      mail: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M2 7l10 6 10-6M18 16l2 2"/>',
      users: '<circle cx="9" cy="8" r="3.5"/><path d="M4 8h10M3 20c1-3.5 3-5 6-5s5 1.5 6 5M18 5l2 4 3 1-3 1-2 4-2-4-3-1 3-1z"/>',
      wifi: '<path d="M4 13a10 10 0 0 1 16 0M7.5 16a5.5 5.5 0 0 1 9 0"/><path d="M12 18l1.2 1.8-1.2 1.8-1.2-1.8z"/>',
      bus: '<rect x="3" y="5" width="18" height="12" rx="4"/><path d="M3 11h18M7 17v2M17 17v2M12 7l1.5 2h-3z"/>',
      file: '<path d="M6 3h10l3 3v14a2 2 0 0 1-2 2H6z"/><path d="M9 8h6M12 11l2 2.5-2 2.5-2-2.5z"/>',
      message: '<path d="M4 5h16v11H9l-5 4z"/><path d="M12 7l1.5 2.5 2.5 1-2.5 1L12 14l-1.5-2.5L8 10.5l2.5-1z"/>',
      shield: '<path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/><path d="M12 6l2 4 4 2-4 2-2 4-2-4-4-2 4-2z"/>',
      video: '<rect x="2" y="6" width="14" height="12" rx="3"/><path d="M16 10l6-3v10l-6-3M9 9l2 3-2 3-2-3z"/>',
      briefcase: '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M9 7V4h6v3M12 10l1.8 2.5 2.2 1-2.2 1L12 17l-1.8-2.5L8 13.5l2.2-1z"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="M11 7l1.2 2.8L15 11l-2.8 1.2L11 15l-1.2-2.8L7 11l2.8-1.2zM16 16l5 5"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2l1.5 4M12 22l-1.5-4M2 12l4-1.5M22 12l-4 1.5M5 5l3 3M19 19l-3-3M19 5l-3 3M5 19l3-3"/>',
      moon: '<path d="M20 13a8 8 0 1 1-9-9 6 6 0 0 0 9 9z"/><path d="M15 4l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z"/>',
      menu: '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="7" cy="6" r="1" fill="currentColor"/><circle cx="17" cy="12" r="1" fill="currentColor"/><circle cx="7" cy="18" r="1" fill="currentColor"/>',
      external: '<path d="M18 13v6H5V6h6M14 4l6 0 0 6M10 14L20 4"/>',
      download: '<path d="M12 3v12M8 10l4 5 4-5M4 19h16M12 2l-1.5 2h3z"/>',
      share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.5 10.5l7-4M8.5 13.5l7 4M12 12l1 1"/>',
      lock: '<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 13l1.5 2.5-1.5 2.5-1.5-2.5z"/>',
      car: '<path d="M3 15l3-6h11l4 6v4H3z"/><path d="M7 15h10M12 9v3"/>',
      logout: '<path d="M9 21H4V3h5M15 17l5-5-5-5M20 12H9"/>',
      refresh: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 12a8 8 0 0 1-14 5.3L4 15M12 8l1.5 2.5 2.5 1-2.5 1L12 15l-1.5-2.5L8 11.5l2.5-1z"/>',
      close: '<path d="M5 19L19 5M5 5l14 14M12 9l1.5 3-1.5 3-1.5-3z"/>',
      info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 7l1 1.5-1 1.5-1-1.5z"/>',
      chevronRight: '<path d="M7 5l7 7-7 7M13 8l4 4-4 4"/>',
      copy: '<rect x="8" y="8" width="12" height="12" rx="3"/><path d="M5 15H4V4h11v1M12 12l2 2-2 2-2-2z"/>',
      palette: '<circle cx="12" cy="12" r="9"/><path d="M12 6l1.8 4.2L18 12l-4.2 1.8L12 18l-1.8-4.2L6 12l4.2-1.8z"/>',
      image: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M4 17l5-5 3 3 3-3 5 5M8 8l1.2 1.8-1.2 1.8-1.2-1.8z"/>',
      upload: '<path d="M12 17V4M8 9l4-5 4 5M4 20h16"/>',
      monitor: '<rect x="3" y="4" width="18" height="13" rx="3"/><path d="M8 21h8M12 17v4M12 8l1.5 2 2 .5-2 .5-1.5 2-1.5-2-2-.5 2-.5z"/>'
    }
  };

  ERP.iconPack = 'default';

  ERP.icon = function (name, size = 18, cls = '') {
    const pack = ANIME_PACKS[ERP.iconPack];
    const body = (pack && pack[name]) || ICONS[name] || ICONS.grid;
    return `<svg class="erp-ico ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  };

  ERP.titleMotif = function (packName) {
    const p = packName || ERP.iconPack;
    if (p === 'swords') {
      return `<div class="erp-anime-motif" aria-hidden="true"><svg width="168" height="22" viewBox="0 0 168 22" fill="none"><rect x="4" y="8" width="26" height="6" rx="1.5" stroke="currentColor" stroke-width="1.5"/><path d="M8 8l4 6M12 14l4-6M16 8l4 6M20 14l4-6M24 8l4 6" stroke="currentColor" stroke-width="1.2"/><rect x="30" y="3" width="4" height="16" rx="1.5" fill="currentColor"/><path d="M34 8h116l14 2.5-10 3.5H34z" fill="currentColor" opacity="0.9"/><path d="M36 10h110" stroke="#ffffff" stroke-width="0.9" opacity="0.65"/><path d="M126 3l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="currentColor" opacity="0.85"/></svg></div>`;
    }
    if (p === 'cars') {
      return `<div class="erp-anime-motif" aria-hidden="true"><svg width="188" height="30" viewBox="0 0 188 30" fill="none"><path d="M4 21h14l14-6 26-9h44l28 8 28 3 10 4v3H4z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M58 8l20-4h28l18 6H54z" stroke="currentColor" stroke-width="1.4" fill="currentColor" fill-opacity="0.22"/><path d="M16 14l-12-3v4h10z" fill="currentColor"/><circle cx="48" cy="23" r="5.5" fill="#09090b" stroke="currentColor" stroke-width="2"/><circle cx="48" cy="23" r="2" fill="currentColor"/><circle cx="144" cy="23" r="5.5" fill="#09090b" stroke="currentColor" stroke-width="2"/><circle cx="144" cy="23" r="2" fill="currentColor"/><path d="M164 17l16 1M64 16h54" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity="0.8"/></svg></div>`;
    }
    if (p === 'mecha') {
      return `<div class="erp-anime-motif" aria-hidden="true"><svg width="168" height="28" viewBox="0 0 168 28" fill="none"><path d="M48 4l36 10 36-10-28 14H76z" fill="currentColor" opacity="0.92"/><polygon points="84,7 90,14 84,18 78,14" fill="#ffffff" opacity="0.9"/><path d="M58 18h52l-6 7H64z" stroke="currentColor" stroke-width="1.6" fill="currentColor" fill-opacity="0.18"/><path d="M70 20h10M88 20h10" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/><path d="M10 17h40M118 17h40" stroke="currentColor" stroke-width="1.4" stroke-dasharray="6 3" opacity="0.7"/></svg></div>`;
    }
    if (p === 'ninja') {
      return `<div class="erp-anime-motif" aria-hidden="true"><svg width="168" height="26" viewBox="0 0 168 26" fill="none"><path d="M22 3l2.2 6.8L31 12l-6.8 2.2L22 21l-2.2-6.8L13 12l6.8-2.2z" fill="currentColor"/><circle cx="22" cy="12" r="2" fill="#09090b"/><path d="M146 3l2.2 6.8L155 12l-6.8 2.2L146 21l-2.2-6.8L137 12l6.8-2.2z" fill="currentColor"/><circle cx="146" cy="12" r="2" fill="#09090b"/><circle cx="62" cy="12" r="3" stroke="currentColor" stroke-width="1.6"/><path d="M65 12h20l20-3.5-8 3.5 8 3.5-20-3.5" stroke="currentColor" stroke-width="1.6" fill="currentColor" fill-opacity="0.3"/><path d="M36 12h20M112 12h20" stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 3" opacity="0.75"/></svg></div>`;
    }
    return '';
  };

  // Complete route & menu catalog covering all 24 ERP categories and 34+ pages
  ERP.ROUTES = [
    { id: 'dashboard', title: 'Dashboard', erpPath: '/dashboard/index', category: 'Overview', icon: 'home', keywords: 'home due fees notices messages overview', bottomNav: true },
    { id: 'routine', title: 'Time Table', erpPath: '/routine', category: 'Overview', icon: 'clock', keywords: 'schedule classes routine periods slots', bottomNav: true },
    { id: 'gmail', title: 'Gmail', erpPath: 'https://mail.google.com/mail/u/0/?nocheckbrowser=1#inbox', category: 'Workspace', icon: 'gmail', keywords: 'gmail google mail email inbox compose messages', bottomNav: true },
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
    { id: 'anime', name: 'Anime', desc: 'Manga Packs & FX', lightBar: '#1a0616', darkBar: '#0b0614', swatch: 'linear-gradient(135deg,#181028,#e11d48)', accent: '#e11d48', supportsWallpaper: true }
  ];

  function svgDataUrl(svg) {
    return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg.replace(/\s+/g, ' ').trim())}")`;
  }

  ERP.ANIME_STYLES = [
    {
      id: 'swords',
      name: 'Swords',
      fxName: '4-Style Katana FX',
      icon: 'award',
      statusBar: '#1a0616',
      accent: '#e11d48',
      css: svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800"><defs><pattern id="sd" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.2" fill="#fb7185" opacity=".24"/></pattern><linearGradient id="sg" x1="0" y1="0" x2=".3" y2="1"><stop offset="0%" stop-color="#1a0616"/><stop offset="55%" stop-color="#4c0519"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs><rect width="400" height="800" fill="url(#sg)"/><rect width="400" height="800" fill="url(#sd)"/><path d="M64 685 L108 625 L122 637 L78 697 Z" fill="#f43f5e"/><rect x="104" y="612" width="30" height="8" rx="3" transform="rotate(40 119 616)" fill="#fbbf24"/><path d="M124 612 L345 215 L354 196 L332 208 L112 602 Z" fill="#f8fafc" opacity=".88"/><path d="M120 607 L340 212" stroke="#fb7185" stroke-width="2" opacity=".75"/><path d="M-20 590 L420 190" stroke="#ffffff" stroke-width="4" opacity=".42"/><g fill="#fbcfe8" opacity=".78"><ellipse cx="86" cy="145" rx="10" ry="4" transform="rotate(28 86 145)"/><ellipse cx="290" cy="120" rx="8" ry="3.5" transform="rotate(-24 290 120)"/><ellipse cx="320" cy="430" rx="10" ry="4" transform="rotate(35 320 430)"/></g></svg>`)
    },
    {
      id: 'cars',
      name: 'Cars',
      fxName: '4-Mode Drift FX',
      icon: 'car',
      statusBar: '#160b06',
      accent: '#f97316',
      css: svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#09070d"/><stop offset="55%" stop-color="#2a0e12"/><stop offset="100%" stop-color="#431407"/></linearGradient></defs><rect width="400" height="800" fill="url(#cg)"/><path d="M0 675 Q170 610 400 540" fill="none" stroke="#18181b" stroke-width="18" opacity=".6"/><path d="M0 695 Q180 630 400 560" fill="none" stroke="#18181b" stroke-width="14" opacity=".6"/><g stroke="#f97316" stroke-opacity=".35" stroke-width="2.5"><line x1="0" y1="530" x2="400" y2="410"/><line x1="0" y1="560" x2="400" y2="440"/></g><g transform="translate(36,520) rotate(-8)"><path d="M10 92 L24 62 L85 36 L190 30 L265 56 L325 66 L338 92 Z" fill="#18181b" stroke="#fb923c" stroke-width="3"/><path d="M88 38 L130 20 L198 20 L236 48 Z" fill="#0ea5e9" fill-opacity=".38" stroke="#38bdf8" stroke-width="2"/><path d="M16 56 L4 44 L22 44 L30 58 Z" fill="#f97316"/><circle cx="78" cy="96" r="24" fill="#09090b" stroke="#22d3ee" stroke-width="4"/><circle cx="78" cy="96" r="10" fill="#fb923c"/><circle cx="268" cy="96" r="24" fill="#09090b" stroke="#22d3ee" stroke-width="4"/><circle cx="268" cy="96" r="10" fill="#fb923c"/><ellipse cx="326" cy="74" rx="10" ry="5" fill="#fef08a"/></g></svg>`)
    },
    {
      id: 'mecha',
      name: 'Mecha',
      fxName: 'Gundam Unit FX',
      icon: 'shield',
      statusBar: '#061322',
      accent: '#06b6d4',
      css: svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800"><defs><pattern id="hg" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M18 0 L36 10 L36 26 L18 36 L0 26 L0 10 Z" fill="none" stroke="#22d3ee" stroke-opacity=".16" stroke-width="1"/></pattern><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#040d1a"/><stop offset="55%" stop-color="#0a2540"/><stop offset="100%" stop-color="#083344"/></linearGradient></defs><rect width="400" height="800" fill="url(#mg)"/><rect width="400" height="800" fill="url(#hg)"/><circle cx="200" cy="300" r="126" fill="none" stroke="#22d3ee" stroke-width="2" stroke-dasharray="14 8" opacity=".45"/><path d="M135 280 L155 215 L200 198 L245 215 L265 280 L238 355 L200 378 L162 355 Z" fill="#0f172a" fill-opacity=".8" stroke="#38bdf8" stroke-width="2.5"/><path d="M88 182 L200 245 L312 182 L245 262 L200 250 L155 262 Z" fill="#facc15" opacity=".92"/><polygon points="200,208 214,234 200,248 186,234" fill="#ef4444"/><path d="M162 288 L190 296 M238 288 L210 296" stroke="#4ade80" stroke-width="5" stroke-linecap="round"/><path d="M174 332 L226 332 M182 344 L218 344" stroke="#94a3b8" stroke-width="3"/></svg>`)
    },
    {
      id: 'ninja',
      name: 'Ninja',
      fxName: '4-Style Shuriken FX',
      icon: 'sparkles',
      statusBar: '#120826',
      accent: '#8b5cf6',
      css: svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800"><defs><linearGradient id="ng" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#080414"/><stop offset="55%" stop-color="#221048"/><stop offset="100%" stop-color="#064e3b"/></linearGradient></defs><rect width="400" height="800" fill="url(#ng)"/><circle cx="285" cy="175" r="58" fill="#ede9fe" opacity=".88"/><circle cx="304" cy="162" r="50" fill="#15092b"/><g transform="translate(150,290)"><path d="M0-42 L11-11 L42 0 L11 11 L0 42 L-11 11 L-42 0 L-11-11 Z" fill="#34d399" fill-opacity=".65" stroke="#a78bfa" stroke-width="2"/><circle cx="0" cy="0" r="8" fill="#090414"/></g><g transform="translate(280,415) scale(0.75)"><path d="M0-42 L11-11 L42 0 L11 11 L0 42 L-11 11 L-42 0 L-11-11 Z" fill="#c084fc" fill-opacity=".6" stroke="#34d399" stroke-width="2"/><circle cx="0" cy="0" r="8" fill="#090414"/></g><path d="M0 615 L80 545 L145 575 L235 500 L325 565 L400 520 L400 800 L0 800 Z" fill="#090414" opacity=".9"/></svg>`)
    }
  ];

  ERP.WALLPAPERS = ERP.ANIME_STYLES;

  ERP.APP_UPDATE = {
    versionCode: 3,
    versionName: '1.2.0',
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
