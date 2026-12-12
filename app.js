var ICONS = {
    book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
    micoff: '<line x1="2" x2="22" y1="2" y2="22"/><path d="M18.89 13.23A7.12 7.12 0 0 0 19 12v-2"/><path d="M5 10v2a7 7 0 0 0 12 5"/><path d="M15 9.34V5a3 3 0 0 0-5.68-1.33"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12"/><line x1="12" x2="12" y1="19" y2="22"/>',
    headphones: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    monitor: '<path d="m9 10 3-3 3 3"/><path d="M12 13V7"/><rect width="20" height="14" x="2" y="3" rx="2"/><path d="M12 17v4"/><path d="M8 21h8"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
    login: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" x2="3" y1="12" y2="12"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    userplus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    maximize: '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
    grad: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    award: '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
    clip: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    check: '<path d="M20 6 9 17l-5-5"/>', x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    volume: '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    dash: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    back: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    type: '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" x2="15" y1="20" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/>',
    bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    key: '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    spark: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    scroll: '<path d="M15 12h-5"/><path d="M15 8h-5"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/><path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"/>',
    door: '<path d="M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"/><path d="M2 20h20"/><path d="M14 12v.01"/>',
    rotate: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    vote: '<path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    library: "<path d=\"m16 6 4 14\"/><path d=\"M12 6v14\"/><path d=\"M8 8v12\"/><path d=\"M4 4v16\"/>",
    star: "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\"/>",
    eye: "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
    volumeoff: "<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\"/><line x1=\"22\" x2=\"16\" y1=\"9\" y2=\"15\"/><line x1=\"16\" x2=\"22\" y1=\"9\" y2=\"15\"/>",
    stop: "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/>",
    bold: "<path d=\"M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8\"/>",
    italic: "<line x1=\"19\" x2=\"10\" y1=\"4\" y2=\"4\"/><line x1=\"14\" x2=\"5\" y1=\"20\" y2=\"20\"/><line x1=\"15\" x2=\"9\" y1=\"4\" y2=\"20\"/>",
    underline: "<path d=\"M6 4v6a6 6 0 0 0 12 0V4\"/><line x1=\"4\" x2=\"20\" y1=\"20\" y2=\"20\"/>",
    strike: "<path d=\"M16 4H9a3 3 0 0 0-2.83 4\"/><path d=\"M14 12a4 4 0 0 1 0 8H6\"/><line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"/>",
    alignl: "<path d=\"M21 5H3\"/><path d=\"M15 12H3\"/><path d=\"M17 19H3\"/>",
    alignc: "<path d=\"M21 5H3\"/><path d=\"M17 12H7\"/><path d=\"M19 19H5\"/>",
    alignr: "<path d=\"M21 5H3\"/><path d=\"M21 12H9\"/><path d=\"M21 19H7\"/>",
    alignj: "<path d=\"M3 5h18\"/><path d=\"M3 12h18\"/><path d=\"M3 19h18\"/>",
    list: "<path d=\"M3 5h.01\"/><path d=\"M3 12h.01\"/><path d=\"M3 19h.01\"/><path d=\"M8 5h13\"/><path d=\"M8 12h13\"/><path d=\"M8 19h13\"/>",
    listnum: "<path d=\"M11 5h10\"/><path d=\"M11 12h10\"/><path d=\"M11 19h10\"/><path d=\"M4 4h1v5\"/><path d=\"M4 9h2\"/><path d=\"M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02\"/>",
    palette: "<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\"/><circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>",
    highlight: "<path d=\"m9 11-6 6v3h9l3-3\"/><path d=\"m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4\"/>",
    undo: "<path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\"/>",
    redo: "<path d=\"m15 14 5-5-5-5\"/><path d=\"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13\"/>",
    clearfmt: "<path d=\"M4 7V4h16v3\"/><path d=\"M5 20h6\"/><path d=\"M13 4 8 20\"/><path d=\"m15 15 5 5\"/><path d=\"m20 15-5 5\"/>",
    database: "<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M3 5V19A9 3 0 0 0 21 19V5\"/><path d=\"M3 12A9 3 0 0 0 21 12\"/>",
    alert: "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>",
    pip: "<path d=\"M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4\"/><rect width=\"10\" height=\"7\" x=\"12\" y=\"13\" rx=\"2\"/>",
    reply: "<polyline points=\"9 17 4 12 9 7\"/><path d=\"M20 18v-2a4 4 0 0 0-4-4H4\"/>",
    menu3: "<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"/><line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\"/><line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\"/>",
    pause: "<rect x=\"14\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/><rect x=\"6\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/>",
    folder: "<path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\"/>",
    rtl: "<path d=\"M4 12h12\"/><path d=\"m11 7 5 5-5 5\"/><path d=\"M20 4v16\"/>"
};
function icon(n, s) {
    return '<svg class="i" width="' + (s || 18) + '" height="' + (s || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || '') + '</svg>';
}

var $ = function (s) {
    return document.querySelector(s);
};
function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return {
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[c];
    });
}

var LANG = 'ar';
var THEME = 'light';
var FS = 'm';
var SND = true;
try {
    LANG = localStorage.getItem('lang') || 'ar';
    THEME = localStorage.getItem('theme') || 'light';
    FS = localStorage.getItem('fs') || 'm';
    SND = localStorage.getItem('snd') !== '0';
}

catch (e) { }
function saveSetting(k, v) {
    try {
        localStorage.setItem(k, v);
    }
    catch (e) { }
}

function applyPrefs() {
    var t = THEME === 'auto' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : THEME;
    document.documentElement.setAttribute('data-theme', t);
    document.documentElement.style.fontSize = { s: '14px', m: '16px', l: '18px' }[FS] || '16px';
    var m = document.querySelector('meta[name=theme-color]');
    if (m) {
        m.content = t === 'dark' ? '#0b141a' : '#2563eb';
    }
}

applyPrefs();
try {
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyPrefs);
}

catch (e) { }
if (LANG === 'en') {
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
}

var ROLE_NAMES = LANG === 'en' ? { admin: 'Admin', teacher: 'Teacher', student: 'Student' } : { admin: 'أدمن', teacher: 'معلم', student: 'طالب' };
var me;
var people = {};
var curRoom = null;
var role = 'student';
var capTok = '';
var capW = null;
var capCfg = null;
var unread = 0;
var cur = 'v1';
var allUsers = [];
var pcs = {};
var stream = null;
var sq = Promise.resolve();
var vRoom = null;
var muted = false;
var prevV = [];
var AC = null;
function playSound(k) {
    if (!SND) {
        return;
    }
    try {
        AC = AC || new (window.AudioContext || window.webkitAudioContext)();
        var S = {
            join: [[523, .1], [784, .14]], leave: [[659, .1], [392, .16]], self: [[392, .08], [523, .08], [784, .14]], mute: [[330, .09]], unmute: [[554, .09]], msg: [[880, .07], [1175, .09]]
        }[k] || [];
        var t = AC.currentTime;
        S.forEach(function (n) {
            var o = AC.createOscillator();
            var g = AC.createGain();
            o.type = 'sine';
            o.frequency.value = n[0];
            g.gain.setValueAtTime(0, t);
            g.gain.linearRampToValueAtTime(.18, t + .01);
            g.gain.exponentialRampToValueAtTime(.001, t + n[1]);
            o.connect(g);
            g.connect(AC.destination);
            o.start(t);
            o.stop(t + n[1] + .02);
            t += n[1] * .9;
        });
    }
    catch (e) { }
}

async function api(u, b, m) {
    try {
        var r = await fetch(u, { method: m || (b ? 'POST' : 'GET'), headers: b ? { 'Content-Type': 'application/json' } : {}, body: b ? JSON.stringify(b) : undefined });
        var j = await r.json().catch(function () {
            return {};
        });
        if (r.status === 401 && me && u !== '/api/login') {
            location.reload();
        }
        if (r.status === 503) {
            if (j.error === 'maintenance') {
                showMaint(j.maintenance, !!me);
            }
            else if (j.error === 'room_maintenance') {
                j.error = 'هذه الغرفة تحت الصيانة';
                loadSettings().then(applyLocks);
            }
        }
        return j;
    }
    catch (e) {
        return { error: 'خطأ في ال' };
    }
}

function toast(m) {
    var d = document.createElement('div');
    d.className = 'toast';
    d.textContent = translate(m);
    document.body.appendChild(d);
    setTimeout(function () {
        d.remove();
    }, 2200);
}

function copyText(t) {
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).catch(function () {
        var a = document.createElement('textarea');
        a.value = t;
        document.body.appendChild(a);
        a.select();
        try {
            document.execCommand('copy');
        }
        catch (e) { }
        a.remove();
    });
    toast('تم النسخ');
}

function cp(t) {
    copyText(t);
}

function formatSize(n) {
    return n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.ceil(n / 1024)) + ' KB';
}

var VID = ['mp4', 'webm'];
var IMG = ['png', 'jpg', 'jpeg', 'gif', 'webp'];
var AUD = ['mp3', 'wav', 'ogg', 'm4a', 'weba'];
function iconifyUrl(n, c) {
    return 'https://api.iconify.design/mdi/' + n + '.svg?color=%23' + c;
}

function simpleIconUrl(n) {
    return 'https://cdn.simpleicons.org/' + n;
}

var FILE_ICONS = {
    doc: [[iconifyUrl('microsoft-word', '2b579a'), simpleIconUrl('microsoftword')], 'W', '#2b579a'], xls: [[iconifyUrl('microsoft-excel', '217346'), simpleIconUrl('microsoftexcel')], 'X', '#217346'], ppt: [[iconifyUrl('microsoft-powerpoint', 'd24726'), simpleIconUrl('microsoftpowerpoint')], 'P', '#d24726'],
    pdf: [[iconifyUrl('file-pdf-box', 'e2231a'), simpleIconUrl('adobeacrobatreader')], 'PDF', '#e2231a'], zip: [[iconifyUrl('zip-box', 'e0a800'), simpleIconUrl('winrar')], 'ZIP', '#d97706'], txt: [[iconifyUrl('file-document', '64748b')], 'TXT', '#64748b'],
    py: [[simpleIconUrl('python'), iconifyUrl('language-python', '3776ab')], 'PY', '#3776ab'], js: [[simpleIconUrl('javascript'), iconifyUrl('language-javascript', 'f7df1e')], 'JS', '#ca8a04'], html: [[simpleIconUrl('html5'), iconifyUrl('language-html5', 'e34f26')], '</>', '#e34f26'], css: [[simpleIconUrl('css3'), iconifyUrl('language-css3', '1572b6')], 'CSS', '#1572b6'],
    json: [[iconifyUrl('code-json', '16a34a')], '{ }', '#16a34a'], img: [[iconifyUrl('file-image', '0284c7')], 'IMG', '#0284c7'], vid: [[iconifyUrl('file-video', '475569')], 'VID', '#475569'], aud: [[iconifyUrl('file-music', 'db2777')], 'MP3', '#db2777'], file: [[iconifyUrl('file', '64748b')], 'FILE', '#64748b']
};
var FILE_TYPES = {
    docx: 'doc', dot: 'doc', dotx: 'doc', rtf: 'doc', odt: 'doc', xlsx: 'xls', csv: 'xls', ods: 'xls', pptx: 'ppt', odp: 'ppt', rar: 'zip', '7z': 'zip', md: 'txt', png: 'img', jpg: 'img', jpeg: 'img', gif: 'img', webp: 'img', mp4: 'vid', webm: 'vid', mov: 'vid', mkv: 'vid', mp3: 'aud', wav: 'aud', ogg: 'aud', m4a: 'aud'
};
function logoHtml(urls, letter, color, size, round) {
    return '<span class="lgo' + (round ? ' rd' : '') + '" style="width:' + size + 'px;height:' + size + 'px;--fc:' + color + '"><img data-s="' + urls.join('|') + '" src="' + urls[0] + '" alt="" referrerpolicy="no-referrer" onerror="nx(this)"><b>' + escapeHtml(letter) + '</b></span>';
}

function nx(i) {
    var l = i.dataset.s.split('|');
    var k = (+i.dataset.k || 0) + 1;
    if (l[k]) {
        i.dataset.k = k;
        i.src = l[k];
    }
    else {
        i.parentNode.classList.add('fb');
    }
}

function fileBadge(n, w) {
    var e = n.split('.').pop().toLowerCase();
    var f = FILE_ICONS[FILE_TYPES[e] || e] || FILE_ICONS.file;
    return logoHtml(f[0], f[1], f[2], w || 46, false);
}

function fileCard(x) {
    var n = x.name;
    var e = n.split('.').pop().toLowerCase();
    var u = '/file/' + x.id;
    var m = '';
    if (VID.indexOf(e) > -1) {
        m = '<video controls playsinline preload="metadata" src="' + u + '"></video>';
    }
    else if (IMG.indexOf(e) > -1) {
        m = '<img loading="lazy" src="' + u + '" alt="">';
    }
    else if (AUD.indexOf(e) > -1) {
        m = '<audio controls src="' + u + '"></audio>';
    }
    if (!m) {
        return docCard(x);
    }
    return m + '<div class="file">' + fileBadge(n) + '<div class="fi"><b>' + escapeHtml(n) + '</b><small>' + escapeHtml(e.toUpperCase()) + ' · ' + formatSize(x.size) + '</small></div><a class="btn g" href="' + u + '?dl=1" download>' + icon('download') + '<span>تنزيل</span></a></div>';
}

function chatMedia(x, idx) {
    var e = x.name.split('.').pop().toLowerCase();
    var u = '/file/' + x.id;
    if (IMG.indexOf(e) > -1) {
        return '<a href="' + u + '" target="_blank" rel="noopener"><img class="cimg" loading="lazy" src="' + u + '" alt=""></a>';
    }
    if (VID.indexOf(e) > -1) {
        return '<video class="cvid" controls playsinline preload="' + ((idx || 0) < 2 ? 'metadata' : 'none') + '" src="' + u + '"></video>';
    }
    if (AUD.indexOf(e) > -1) {
        return '<audio class="caud" controls src="' + u + '"></audio>';
    }
    return docCard(x);
}

function docCard(x) {
    var e = x.name.split('.').pop().toLowerCase();
    var u = '/file/' + x.id;
    return '<div class="docc" data-id="' + x.id + '" data-ext="' + e + '"><div class="dprev">' + fileBadge(x.name, 64) + '</div><div class="dmeta">' + fileBadge(x.name, 38) + '<div class="dtx"><b>' + escapeHtml(x.name) + '</b><small><span class="dpg"></span>' + escapeHtml(e.toUpperCase()) + ' · ' + formatSize(x.size) + '</small></div></div><div class="dact"><a href="' + u + '" target="_blank" rel="noopener">عرض</a><a href="' + u + '?dl=1" download>حفظ باسم</a></div></div>';
}

function vnBars(seed) {
    var h = 7;
    for (var i = 0; i < seed.length; i++) {
        h = (h * 31 + seed.charCodeAt(i)) % 9973;
    }
    var out = '';
    for (var k = 0; k < 32; k++) {
        h = (h * 73 + 41) % 9973;
        out += '<i style="height:' + (22 + h % 70) + '%"></i>';
    }
    return out;
}

function vnHtml(url) {
    return '<div class="vn"><button type="button" class="vnp" onclick="vnToggle(this)">' + icon('play', 18) + '</button><div class="vnw" onclick="vnSeek(event,this)">' + vnBars(url) + '</div><span class="vnt">0:00</span><audio preload="none" src="' + escapeHtml(url) + '"></audio></div>';
}

var vnCur = null;
function vnFmt(t) {
    t = Math.floor(t || 0);
    return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2);
}

function vnToggle(b) {
    var w = b.closest('.vn');
    var a = w.querySelector('audio');
    if (!a.dataset.b) {
        a.dataset.b = '1';
        var bars = w.querySelectorAll('.vnw i');
        a.addEventListener('play', function () {
            b.innerHTML = icon('pause', 18);
            w.classList.add('on');
        });
        a.addEventListener('pause', function () {
            b.innerHTML = icon('play', 18);
            w.classList.remove('on');
        });
        a.addEventListener('ended', function () {
            bars.forEach(function (x) {
                x.classList.remove('pl');
            });
            w.querySelector('.vnt').textContent = vnFmt(isFinite(a.duration) ? a.duration : 0);
        });
        a.addEventListener('timeupdate', function () {
            var d = isFinite(a.duration) && a.duration ? a.duration : 0;
            var pct = d ? a.currentTime / d : 0;
            bars.forEach(function (x, i) {
                x.classList.toggle('pl', i / bars.length < pct);
            });
            w.querySelector('.vnt').textContent = vnFmt(a.currentTime);
        });
    }
    if (vnCur && vnCur !== a) {
        vnCur.pause();
    }
    if (a.paused) {
        vnCur = a;
        a.play().catch(function () { });
    }
    else {
        a.pause();
    }
}

function vnSeek(e, el) {
    var a = el.closest('.vn').querySelector('audio');
    if (!isFinite(a.duration) || !a.duration) {
        return;
    }
    var r = el.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width;
    if (getComputedStyle(el).direction === 'rtl') {
        x = 1 - x;
    }
    a.currentTime = Math.max(0, Math.min(1, x)) * a.duration;
}

function linkify(t) {
    return escapeHtml(t).replace(/https?:\/\/(?:(?!&quot;|&#39;|&lt;|&gt;)\S)+/g, function (u) {
        return '<a href="' + u + '" target="_blank" rel="noopener noreferrer nofollow">' + u + '</a>';
    });
}

function attachPreview(el, raw) {
    var m = String(raw).match(/https?:\/\/\S+/);
    if (!m) {
        return;
    }
    api('/api/preview?url=' + encodeURIComponent(m[0])).then(function (r) {
        if (!r || !r.url) {
            return;
        }
        var a = document.createElement('a');
        a.className = 'lp';
        a.href = r.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer nofollow';
        a.innerHTML = (r.img ? '<img loading="lazy" referrerpolicy="no-referrer" src="' + escapeHtml(r.img) + '" alt="" onerror="this.remove()">' : (r.icon ? '<img class="pic" loading="lazy" referrerpolicy="no-referrer" src="' + escapeHtml(r.icon) + '" alt="" onerror="this.remove()">' : '')) + '<div><small>' + escapeHtml(r.site) + '</small><b>' + escapeHtml(r.title) + '</b><span>' + escapeHtml(r.desc) + '</span></div>';
        (el.querySelector(':scope>.dcb') || el).appendChild(a);
    });
}

function avatarHtml(id, s) {
    var p = people[id] || {};
    var z = 'width:' + s + 'px;height:' + s + 'px;font-size:' + Math.round(s * .4) + 'px;';
    return p.avatar ? '<img class="av" style="' + z + '" src="' + p.avatar + '" alt="">' : '<span class="av h" style="' + z + '--h:' + hue(id) + '">' + escapeHtml((p.name || '?').charAt(0)) + '</span>';
}

function hue(id) {
    var h = 0;
    var t = String(id);
    for (var i = 0; i < t.length; i++) {
        h = (h * 31 + t.charCodeAt(i)) % 360;
    }
    return h;
}

$('#sw').onclick = function (e) {
    e.preventDefault();
    role = role === 'student' ? 'teacher' : 'student';
    var t = role === 'teacher';
    $('#fst').classList.toggle('hide', t);
    $('#ftc').classList.toggle('hide', !t);
    $('#le').textContent = '';
    $('#lt').textContent = t ? 'تسجيل دخول المعلم' : 'تسجيل دخول الطالب';
    $('#ls').textContent = t ? 'أدخل اسمك الكامل وكلمة المرور' : 'أدخل رمز الطالب الخاص بك';
    $('#sw').textContent = t ? 'هل أنت طالب سجل دخولك من هنا' : 'هل أنت معلم سجل دخولك من هنا';
};
function capDone(t) {
    capTok = t;
}

function showCapErr() {
    $('#cbox').innerHTML = '<button class="btn g" type="button" onclick="retryCap()"><span>إعادة تحميل الكابتشا</span></button>';
    $('#le').textContent = translate('تعذر تحميل الكابتشا (تحقق من الإنترنت)');
}

function retryCap() {
    capW = null;
    $('#cbox').innerHTML = '';
    $('#le').textContent = '';
    loadCap();
}

async function loadCap() {
    capTok = '';
    if (!capCfg) {
        capCfg = await api('/api/captcha');
    }
    var P = capCfg.provider;
    if (P === 'none') {
        $('#cbox').classList.add('hide');
        return;
    }
    function draw() {
        var o = {
            sitekey: capCfg.site, callback: capDone, 'expired-callback': function () {
                capTok = '';
            }, theme: document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', size: innerWidth < 360 ? 'compact' : 'normal'
        };
        try {
            if (P === 'turnstile') {
                if (capW !== null) {
                    turnstile.reset(capW);
                }
                else {
                    capW = turnstile.render('#cbox', o);
                }
            }
            else {
                if (capW !== null) {
                    grecaptcha.reset(capW);
                }
                else {
                    capW = grecaptcha.render('cbox', o);
                }
            }
        }
        catch (e) {
            showCapErr();
        }
    }
    setTimeout(function () {
        if (!$('#cbox').children.length && !$('#cbox').classList.contains('hide')) {
            showCapErr();
        }
    }, 12000);
    if (window.turnstile || (window.grecaptcha && grecaptcha.render)) {
        return draw();
    }
    var sc = document.createElement('script');
    sc.src = P === 'turnstile' ? 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=capReady' : 'https://www.google.com/recaptcha/api.js?render=explicit&onload=capReady';
    window.capReady = draw;
    sc.async = true;
    sc.onerror = showCapErr;
    document.head.appendChild(sc);
}

async function login() {
    if (!$('#lacc').checked) {
        $('#le').textContent = translate('يجب الموافقة على سياسة الخصوصية وشروط الاستخدام');
        return;
    }
    var b = $('#lbtn');
    b.disabled = true;
    var r = await api('/api/login', {
        accept: true, cap: capTok, role: role, code: $('#lcode').value, user: $('#lname').value, pass: $('#lpass').value
    });
    b.disabled = false;
    if (r.error) {
        if (r.error !== 'maintenance') {
            $('#le').textContent = r.error;
        }
        loadCap();
        return;
    }
    $('#lpass').value = '';
    boot();
}

async function logout() {
    await api('/api/logout', {});
    location.reload();
}

['lcode', 'lname', 'lpass'].forEach(function (i) {
    $('#' + i).onkeydown = function (e) {
        if (e.key === 'Enter') {
            login();
        }
    };
});
function startEvents() {
    var es = new EventSource('/api/events');
    es.onmessage = function (e) {
        var d = JSON.parse(e.data);
        if (d.t === 'settings') {
            onSettings();
        }
        if (me.role !== 'admin' && appSettings.maintenance) {
            return;
        }
        if (d.t === 'post') {
            loadPosts();
        }
        if (d.t === 'poll') {
            loadPolls();
        }
        if (d.t === 'typing' && d.id !== me.id) {
            typers[d.id] = d.s ? { name: d.name, s: d.s, until: Date.now() + 4500 } : null;
            renderTyping();
        }
        if (d.t === 'chat') {
            addMsg(d.m);
            if (d.m.byId !== me.id) {
                playSound('msg');
                if (cur !== 'v2') {
                    unread++;
                    $('#cd').classList.remove('hide');
                }
            }
        }
        if (d.t === 'chatEdit') {
            var old = document.querySelector('.msg[data-id="' + d.m.id + '"]');
            if (old) {
                var fresh = msgEl(d.m);
                old.replaceWith(fresh);
                if (d.m.text) {
                    attachPreview(fresh, d.m.text);
                }
                loadThumbs(fresh);
            }
        }
        if (d.t === 'chatDel') {
            if (d.all) {
                $('#cl').innerHTML = '';
            }
            else {
                d.ids.forEach(function (i) {
                    var x = document.querySelector('.msg[data-id="' + i + '"]');
                    if (x) {
                        x.remove();
                    }
                });
            }
        }
        if (d.t === 'people') {
            loadPeople().then(function () {
                loadChat();
                if (me.role !== 'student') {
                    loadUsers();
                }
            });
        }
        if (d.t === 'crit') {
            loadCriteria();
            loadMyCrit();
        }
        if (d.t === 'critreq') {
            loadMyCrit();
        }
        if (d.t === 'voice' && d.room === 'main') {
            showVoice(d.list);
        }
        if (d.t === 'sig') {
            sq = sq.then(function () {
                return onSig(d.from, d.data);
            });
        }
    };
}

async function onSettings() {
    await loadSettings();
    applyLocks();
    if (appSettings.maintenance && me.role !== 'admin') {
        showMaint(appSettings.maintenance, true);
    }
    else if (!appSettings.maintenance && !$('#mto').classList.contains('hide')) {
        location.reload();
        return;
    }
    refreshAdminTiles();
    if (curRoom) {
        loadPeople();
    }
}

async function boot() {
    var r = await api('/api/me');
    if (!r.me) {
        checkMaint();
        return;
    }
    me = r.me;
    $('#L').classList.add('hide');
    $('#A').classList.remove('hide');
    $('#un').textContent = me.name;
    $('#ur').textContent = ROLE_NAMES[me.role];
    if (me.role === 'student') {
        document.querySelectorAll('.adm').forEach(function (e) {
            e.remove();
        });
    }
    else {
        if (me.role === 'teacher') {
            $('#anl').textContent = 'إدارة الطلاب';
            document.querySelectorAll('.adm2').forEach(function (e) {
                e.remove();
            });
        }
    }
    appSettings.maintenance = r.maintenance || null;
    if (r.maintenance && me.role !== 'admin') {
        showMaint(r.maintenance, true);
        startEvents();
        return;
    }
    init();
    startEvents();
}

async function init() {
    await loadSettings();
    await loadPeople();
    applyLocks();
    loadChat();
    loadCriteria();
    loadMyCrit();
    vInit();
    kbLabel();
    api('/api/voice', { t: 'list', room: 'main' }).then(function (r) {
        showVoice(r.list || []);
    });
    if (me.role !== 'student') {
        openRoom(me.id);
        loadUsers();
    }
    if (me.role === 'admin') {
        refreshAdminTiles();
    }
    if (!(people[me.id] || {}).avatar) {
        setTimeout(openPrefs, 500);
    }
}

function go(v) {
    cur = v;
    document.querySelectorAll('.sec').forEach(function (x) {
        x.classList.toggle('on', x.id === v);
    });
    document.querySelectorAll('.nav[data-v]').forEach(function (b) {
        b.classList.toggle('on', b.dataset.v === v);
    });
    var l = document.querySelector('.nav[data-v=' + v + '] span');
    if (l) {
        $('#pt').textContent = l.textContent;
    }
    $('#rb').classList.toggle('hide', v !== 'v5');
    if (v === 'v2') {
        unread = 0;
        $('#cd').classList.add('hide');
        var c = $('#cl');
        c.scrollTop = c.scrollHeight;
    }
    if (v === 'v5') {
        loadCriteria();
        loadMyCrit();
    }
    if (v === 'v7') {
        loadLib();
    }
    if (v === 'v2') {
        fileRules();
    }

    if (v === 'v4' && me.role === 'admin') {
        refreshAdminTiles();
    }
    window.scrollTo(0, 0);
}

document.querySelectorAll('.nav[data-v]').forEach(function (b) {
    b.onclick = function () {
        go(b.dataset.v);
    };
});
function segTabs(id, fn) {
    var el = $('#' + id);
    if (!el) {
        return;
    }
    el.querySelectorAll('button').forEach(function (b) {
        b.onclick = function () {
            el.querySelectorAll('button').forEach(function (x) {
                x.classList.toggle('on', x === b);
            });
            fn(b.dataset.v);
        };
    });
}

async function loadPeople() {
    var l = await api('/api/people');
    if (!Array.isArray(l)) {
        return;
    }
    people = {};
    l.forEach(function (p) {
        people[p.id] = p;
    });
    $('#rl').innerHTML = l.filter(function (p) {
        return p.role !== 'student';
    }).map(function (p) {
        return '<div class="card rm" onclick="openRoom(\'' + p.id + '\')">' + avatarHtml(p.id, 52) + '<div><b>' + escapeHtml(p.name) + '</b><br><small>' + ROLE_NAMES[p.role] + '</small>' + (roomLocked('teacher:' + p.id) ? ' <span class="tag">صيانة</span>' : '') + '</div></div>';
    }).join('');
    $('#ma').innerHTML = avatarHtml(me.id, 38);
    hd();
}

function hd() {
    if (curRoom) {
        $('#rn').innerHTML = avatarHtml(curRoom, 44) + '<b>' + escapeHtml((people[curRoom] || {}).name) + '</b>';
    }
}

function openRoom(id) {
    curRoom = id;
    $('#rooms').classList.add('hide');
    $('#room').classList.remove('hide');
    var own = id === me.id && me.role !== 'student';
    $('#pform').classList.toggle('hide', !own);
    $('#qform').classList.toggle('hide', !own);
    hd();
    roomTab('rw');
    loadPosts();
    loadPolls();
    applyLocks();
}

function backRooms() {
    setLock($('#room'), false);
    curRoom = null;
    $('#room').classList.add('hide');
    $('#rooms').classList.remove('hide');
}

function roomTab(v) {
    $('#rw').classList.toggle('hide', v !== 'rw');
    $('#rpoll').classList.toggle('hide', v !== 'rpoll');
    document.querySelectorAll('#rtabs button').forEach(function (b) {
        b.classList.toggle('on', b.dataset.v === v);
    });
}

segTabs('rtabs', roomTab);
var postFiles = [];
$('#pfiles').onchange = function () {
    Array.prototype.forEach.call(this.files, function (f) {
        if (postFiles.length < 200) {
            postFiles.push(f);
        }
    });
    this.value = '';
    renderPostTray();
};
function renderPostTray() {
    var t = $('#ptray');
    t.classList.toggle('hide', !postFiles.length);
    t.innerHTML = postFiles.map(function (f, i) {
        var pic = /^image\//.test(f.type) && i < 12 ? '<img class="tp" src="' + URL.createObjectURL(f) + '" alt="">' : fileBadge(f.name);
        return '<div class="tchip">' + pic + '<span>' + escapeHtml(f.name) + '</span><small>' + formatSize(f.size) + '</small><button class="ib" type="button" title="حذف الملف" onclick="unstagePost(' + i + ')">' + icon('x', 14) + '</button></div>';
    }).join('');
}

function unstagePost(i) {
    postFiles.splice(i, 1);
    renderPostTray();
}

async function loadPosts() {
    if (!curRoom) {
        return;
    }
    var ps = await api('/api/posts?room=' + curRoom);
    if (!Array.isArray(ps)) {
        return;
    }
    $('#pl').innerHTML = ps.length ? ps.map(function (p) {
        var del = (me.role === 'admin' || p.byId === me.id) ? '<button class="ib d" title="حذف" onclick="delPost(\'' + p.id + '\')">' + icon('trash', 16) + '</button>' : '';
        return '<div class="card post"><div class="meta">' + avatarHtml(p.byId, 24) + '<b>' + escapeHtml(p.by) + '</b><span>' + new Date(p.at).toLocaleString(LANG === 'en' ? 'en-GB' : 'ar-JO') + '</span><span style="flex:1"></span>' + del + '</div><h3>' + escapeHtml(p.title) + '</h3><div class="txt" data-raw="' + escapeHtml(p.text) + '">' + linkify(p.text) + '</div><div class="pf">' + p.files.map(fileCard).join('') + '</div></div>';
    }).join('') : '<div class="empty">' + icon('book', 30) + '<p>لا توجد واجبات بعد</p></div>';
    document.querySelectorAll('#pl .txt').forEach(function (el) {
        attachPreview(el.parentNode, el.dataset.raw);
    });
    loadThumbs($('#pl'));
}

async function delPost(id) {
    if (confirm(translate('حذف المنشور'))) {
        await api('/api/posts/' + id, null, 'DELETE');
        loadPosts();
    }
}

function upl(f, cb, chat) {
    return new Promise(function (res, rej) {
        var x = new XMLHttpRequest();
        x.open('PUT', '/api/upload' + (chat ? '?chat=1' : ''));
        x.setRequestHeader('X-Name', encodeURIComponent(f.name));
        x.upload.onprogress = function (e) {
            if (e.lengthComputable) {
                cb(Math.round(e.loaded / e.total * 100));
            }
        };
        x.onload = function () {
            try {
                var j = JSON.parse(x.responseText);
                j.id ? res(j.id) : rej(j.error);
            }
            catch (e) {
                rej('فشل الرفع');
            }
        };
        x.onerror = function () {
            rej('فشل الرفع');
        };
        x.send(f);
    });
}

async function publish() {
    var t = $('#ptitle').value.trim();
    if (!t) {
        $('#perr').textContent = translate('اكتب عنوانا');
        return;
    }
    var ids = [];
    var fl = postFiles;
    var b = $('#pbtn');
    b.disabled = true;
    try {
        for (var i = 0; i < fl.length; i++) {
            ids.push(await upl(fl[i], function (p) {
                $('#perr').textContent = translate('جار الرفع') + ' ' + (i + 1) + '/' + fl.length + ' · ' + p + '%';
            }));
        }
    }
    catch (e) {
        $('#perr').textContent = translate(String(e));
        b.disabled = false;
        return;
    }
    var r = await api('/api/posts', { title: t, text: $('#ptext').value, files: ids });
    b.disabled = false;
    if (r.error) {
        $('#perr').textContent = r.error;
        return;
    }
    $('#ptitle').value = '';
    $('#ptext').value = '';
    postFiles = [];
    renderPostTray();
    $('#perr').textContent = '';
    loadPosts();
    loadStats();
}

function initOpts() {
    $('#qopts').innerHTML = '';
    addOpt();
    addOpt();
}

function addOpt() {
    var d = $('#qopts');
    if (d.children.length >= 8) {
        return;
    }
    var r = document.createElement('div');
    r.className = 'orow';
    r.innerHTML = '<input placeholder="الخيار" maxlength="80"><button class="ib" type="button" title="حذف" onclick="rmOpt(this)">' + icon('x', 16) + '</button>';
    d.appendChild(r);
}

function rmOpt(b) {
    if ($('#qopts').children.length > 2) {
        b.parentNode.remove();
    }
}

async function makePoll() {
    var o = Array.prototype.map.call($('#qopts').querySelectorAll('input'), function (i) {
        return i.value.trim();
    }).filter(Boolean);
    var b = $('#qbtn');
    b.disabled = true;
    var r = await api('/api/polls', { title: $('#qtitle').value, opts: o, mins: +$('#qdur').value });
    b.disabled = false;
    if (r.error) {
        $('#qerr').textContent = r.error;
        return;
    }
    $('#qerr').textContent = '';
    $('#qtitle').value = '';
    initOpts();
    loadPolls();
    toast('تم نشر التصويت');
}

function left(ms) {
    var m = Math.max(1, Math.ceil(ms / 60000));
    var en = LANG === 'en';
    if (m < 60) {
        return m + (en ? ' min' : ' دقيقة');
    }
    if (m < 1440) {
        var h = Math.floor(m / 60);
        var mm = m % 60;
        return h + (en ? ' h' : ' ساعة') + (mm ? ' ' + mm + (en ? ' min' : ' د') : '');
    }
    var d = Math.floor(m / 1440);
    var hh = Math.floor((m % 1440) / 60);
    return d + (en ? ' d' : ' يوم') + (hh ? ' ' + hh + (en ? ' h' : ' س') : '');
}

var polls = [];
async function loadPolls() {
    if (!curRoom) {
        return;
    }
    var l = await api('/api/polls?room=' + curRoom);
    if (!Array.isArray(l)) {
        return;
    }
    polls = l;
    renderPolls();
}

function renderPolls() {
    var n = Date.now();
    var en = LANG === 'en';
    $('#ql').innerHTML = polls.length ? polls.map(function (p) {
        var closed = n >= p.end;
        var del = (me.role === 'admin' || p.room === me.id) ? '<button class="ib d" title="حذف" onclick="delPoll(\'' + p.id + '\')">' + icon('trash', 16) + '</button>' : '';
        return '<div class="card poll"><div class="meta">' + avatarHtml(p.room, 24) + '<b>' + escapeHtml(p.by) + '</b><span style="flex:1"></span>' + del + '</div><h3 style="margin:.5rem 0">' + escapeHtml(p.title) + '</h3>' +
            p.opts.map(function (o, i) {
                var pc = p.total ? Math.round(o.n / p.total * 100) : 0;
                return '<button class="opt' + (p.mine === i ? ' mine' : '') + '"' + (closed ? ' disabled' : '') + ' onclick="vote(\'' + p.id + '\',' + i + ')"><span class="bar" style="width:' + pc + '%"></span><span>' + (p.mine === i ? icon('check', 16) + ' ' : '') + escapeHtml(o.t) + '</span><span class="pc">' + pc + '% · ' + o.n + '</span></button>';
            }).join('') +
            '<div class="pm2"><span>' + icon('users', 14) + ' ' + p.total + (en ? ' votes' : ' صوت') + '</span><span>' + icon('clock', 14) + ' ' + (closed ? (en ? 'Voting closed' : 'انتهى التصويت') : (en ? 'Ends in ' : 'ينتهي بعد ') + left(p.end - n)) + '</span>' + (p.mine < 0 && !closed ? '<span>' + (en ? 'Choose an option to vote' : 'اختر خيارا للتصويت') + '</span>' : '') + '</div></div>';
    }).join('') : '<div class="empty">' + icon('vote', 30) + '<p>لا توجد تصويتات بعد</p></div>';
}

setInterval(function () {
    if (polls.length && cur === 'v1') {
        renderPolls();
    }
}, 30000);
async function vote(id, i) {
    var r = await api('/api/polls/' + id + '/vote', { opt: i });
    if (r.error) {
        toast(r.error);
    }
    loadPolls();
}

async function delPoll(id) {
    if (confirm(translate('حذف التصويت'))) {
        await api('/api/polls/' + id, null, 'DELETE');
        loadPolls();
    }
}

var pdfLib = null;
function needPdf() {
    if (pdfLib) {
        return pdfLib;
    }
    pdfLib = new Promise(function (res, rej) {
        var sc = document.createElement('script');
        sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
        sc.onload = function () {
            window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
            res(window.pdfjsLib);
        };
        sc.onerror = function () {
            rej(new Error('pdfjs'));
        };
        document.head.appendChild(sc);
    });
    return pdfLib;
}

function pdfThumb(c) {
    return needPdf().then(function (lib) {
        return lib.getDocument('/file/' + c.dataset.id).promise;
    }).then(function (pdf) {
        c.querySelector('.dpg').textContent = pdf.numPages + ' ' + (pdf.numPages === 1 ? 'صفحة' : 'صفحات') + ' · ';
        return pdf.getPage(1);
    }).then(function (pg) {
        var v = pg.getViewport({ scale: 1 });
        var vp = pg.getViewport({ scale: 420 / v.width });
        var cv = document.createElement('canvas');
        cv.width = vp.width;
        cv.height = vp.height;
        return pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise.then(function () {
            var pv = c.querySelector('.dprev');
            pv.innerHTML = '';
            pv.appendChild(cv);
            pv.classList.add('has');
        });
    }).catch(function () { });
}

function txtThumb(c) {
    return fetch('/file/' + c.dataset.id, {
        headers: { Range: 'bytes=0-599' }
    }).then(function (r) {
        return r.text();
    }).then(function (t) {
        var pv = c.querySelector('.dprev');
        pv.innerHTML = '<pre class="dtxt"></pre>';
        pv.firstChild.textContent = t.slice(0, 420);
        pv.classList.add('has');
    }).catch(function () { });
}

var chatRecent = [];
function noteSpeaker(id) {
    var i = chatRecent.indexOf(id);
    if (i > -1) {
        chatRecent.splice(i, 1);
    }
    chatRecent.unshift(id);
    chatRecent = chatRecent.slice(0, 12);
}

var mnCache = { n: -1, re: null };
function mentionRe() {
    var names = Object.keys(people).map(function (k) {
        return people[k].name;
    }).filter(Boolean);
    if (mnCache.n === names.length && mnCache.re !== undefined) {
        return mnCache.re;
    }
    names.sort(function (a, b) {
        return b.length - a.length;
    });
    var esc = names.map(function (n) {
        return escapeHtml(n).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    });
    mnCache = { n: names.length, re: esc.length ? new RegExp('(^|[\\s>(])@(' + esc.join('|') + ')(?=$|[\\s.,!?؟،:;)<])', 'g') : null };
    return mnCache.re;
}

function mentionize(html) {
    var re = mentionRe();
    if (!re) {
        return html;
    }
    var mine = escapeHtml(me.name);
    return html.split(/(<a [\s\S]*?<\/a>)/).map(function (seg, i) {
        if (i % 2) {
            return seg;
        }
        return seg.replace(re, function (all, pre, name) {
            return pre + '<span class="mention' + (name === mine ? ' me' : '') + '">@' + name + '</span>';
        });
    }).join('');
}

function mentionsMe(t) {
    return !!me && t.indexOf('@' + me.name) > -1;
}

var typers = {};
var typState = '';
var typSent = 0;
function sendTyping(s) {
    var now = Date.now();
    if (s === typState && (s === '' || now - typSent < 2500)) {
        return;
    }
    typState = s;
    typSent = now;
    fetch('/api/chat/typing', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ s: s }) }).catch(function () { });
}

function renderTyping() {
    var now = Date.now();
    var list = Object.keys(typers).map(function (k) {
        return typers[k];
    }).filter(function (x) {
        return x && x.until > now;
    });
    var el = $('#typ');
    if (!list.length) {
        el.classList.add('hide');
        el.innerHTML = '';
        return;
    }
    var allRec = list.every(function (x) {
        return x.s === 'recording';
    });
    var names = list.length > 2 ? translate('عدة أشخاص') : list.map(function (x) {
        return '<b>' + escapeHtml(x.name) + '</b>';
    }).join(' ' + translate('و') + ' ');
    var verb = allRec ? (list.length > 1 ? 'يسجلون رسالة صوتية' : 'يسجل رسالة صوتية') : (list.length > 1 ? 'يكتبون' : 'يكتب');
    el.classList.remove('hide');
    el.innerHTML = icon(allRec ? 'mic' : 'pencil', 14) + '<span>' + names + ' ' + translate(verb) + '</span><span class="dots"><i></i><i></i><i></i></span>';
}

setInterval(renderTyping, 1000);

var replyCtx = null;
function renderReply() {
    var b = $('#rbar');
    if (!replyCtx) {
        b.classList.add('hide');
        b.innerHTML = '';
        return;
    }
    b.classList.remove('hide');
    b.innerHTML = icon('reply', 16) + '<div><b>' + translate('رد على') + ' ' + escapeHtml(replyCtx.by) + '</b><span>' + escapeHtml(replyCtx.text.slice(0, 80)) + '</span></div><button class="ib" type="button" onclick="cancelReply()">' + icon('x', 14) + '</button>';
}

function replyTo(id) {
    var row = document.querySelector('.msg[data-id="' + id + '"]');
    if (!row) {
        return;
    }
    var mt = row.querySelector('.mt');
    replyCtx = { id: id, by: row.querySelector('.nmc').textContent, text: mt ? mt.dataset.raw : translate('ملف') };
    renderReply();
    $('#ci').focus();
}

function cancelReply() {
    replyCtx = null;
    renderReply();
}

function jumpMsg(id) {
    var r = document.querySelector('.msg[data-id="' + id + '"]');
    if (!r) {
        toast('الرسالة غير موجودة في العرض الحالي');
        return;
    }
    r.scrollIntoView({ block: 'center', behavior: 'smooth' });
    r.classList.add('flash');
    setTimeout(function () {
        r.classList.remove('flash');
    }, 1600);
}

function normAr(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0670]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
}

var mnList = [];
var mnSel = 0;
function mnHide() {
    mnList = [];
    $('#mnt').classList.add('hide');
}

function mnRender() {
    var box = $('#mnt');
    if (!mnList.length) {
        box.classList.add('hide');
        return;
    }
    var tok = mnList.tok;
    box.classList.remove('hide');
    box.innerHTML = '<div class="mnh">' + (tok ? translate('الأعضاء المطابقون لـ') + ' @' + escapeHtml(mnList.raw) : translate('آخر من تحدث')) + '</div>' + mnList.map(function (p, i) {
        return '<button type="button" class="mni' + (i === mnSel ? ' on' : '') + '" onmousedown="event.preventDefault();mnPick(' + i + ')">' + avatarHtml(p.id, 28) + '<b>' + escapeHtml(p.name) + '</b><small>' + (ROLE_NAMES[p.role] || '') + '</small></button>';
    }).join('');
}

function mnUpdate() {
    var inp = $('#ci');
    var before = inp.value.slice(0, inp.selectionStart);
    var m = before.match(/(?:^|\s)@([^@\n]{0,30})$/);
    if (!m) {
        mnHide();
        return;
    }
    var tok = normAr(m[1].trim());
    var all = Object.keys(people).map(function (k) {
        return people[k];
    }).filter(function (p) {
        return p.id !== me.id && p.name;
    });
    var out;
    if (!tok) {
        out = chatRecent.map(function (id) {
            return people[id];
        }).filter(function (p) {
            return p && p.id !== me.id;
        }).slice(0, 6);
        if (!out.length) {
            out = all.slice(0, 6);
        }
    }
    else {
        out = all.map(function (p) {
            var n = normAr(p.name);
            var s = n.indexOf(tok) === 0 ? 0 : n.split(' ').some(function (w) {
                return w.indexOf(tok) === 0;
            }) ? 1 : n.indexOf(tok) > -1 ? 2 : 9;
            var r = chatRecent.indexOf(p.id);
            return [p, s, r < 0 ? 99 : r];
        }).filter(function (x) {
            return x[1] < 9;
        }).sort(function (a, b) {
            return a[1] - b[1] || a[2] - b[2];
        }).slice(0, 8).map(function (x) {
            return x[0];
        });
    }
    out.tok = tok;
    out.raw = m[1];
    mnList = out;
    mnSel = 0;
    mnRender();
}

function mnPick(i) {
    var p = mnList[i];
    if (!p) {
        return;
    }
    var inp = $('#ci');
    var pos = inp.selectionStart;
    var m = inp.value.slice(0, pos).match(/(?:^|\s)@([^@\n]{0,30})$/);
    if (!m) {
        return;
    }
    var start = pos - m[1].length - 1;
    inp.value = inp.value.slice(0, start) + '@' + p.name + ' ' + inp.value.slice(pos);
    var np = start + p.name.length + 2;
    inp.focus();
    inp.setSelectionRange(np, np);
    mnHide();
    mirrorSync();
}

function mirrorSync() {
    var inp = $('#ci');
    var mir = $('#cmir');
    var cs = getComputedStyle(inp);
    ['fontFamily', 'fontSize', 'fontWeight', 'letterSpacing', 'paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight', 'lineHeight', 'direction', 'textAlign', 'borderRadius'].forEach(function (k) {
        mir.style[k] = cs[k];
    });
    var txt = mentionize(escapeHtml(inp.value));
    mir.innerHTML = txt;
    mir.scrollLeft = inp.scrollLeft;
}

function chatInputInit() {
    var inp = $('#ci');
    inp.addEventListener('input', function () {
        mnUpdate();
        mirrorSync();
        sendTyping(inp.value.trim() ? 'typing' : '');
    });
    inp.addEventListener('scroll', mirrorSync);
    inp.addEventListener('click', mnUpdate);
    inp.addEventListener('blur', function () {
        setTimeout(mnHide, 120);
    });
    $('.cin').addEventListener('keydown', function (e) {
        if (e.target !== inp || !mnList.length) {
            return;
        }
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            e.stopImmediatePropagation();
            mnSel = (mnSel + (e.key === 'ArrowDown' ? 1 : mnList.length - 1)) % mnList.length;
            mnRender();
        }
        else if (e.key === 'Enter' || e.key === 'Tab') {
            e.preventDefault();
            e.stopImmediatePropagation();
            mnPick(mnSel);
        }
        else if (e.key === 'Escape') {
            e.preventDefault();
            mnHide();
        }
    }, true);
    mirrorSync();
}

function msgEl(m) {
    var mine = m.byId === me.id;
    var d = document.createElement('div');
    d.className = 'msg dc ' + (mine ? 'me' : 'ot') + (m.text && !mine && mentionsMe(m.text) ? ' mm' : '');
    d.dataset.id = m.id;
    d.style.setProperty('--h', hue(m.byId));
    noteSpeaker(m.byId);
    var acts = '<span class="macts"><button class="ib" type="button" title="' + translate('رد') + '" onclick="replyTo(\'' + m.id + '\')">' + icon('reply', 14) + '</button>';
    if (mine || me.role === 'admin') {
        acts += (mine && m.text ? '<button class="ib" type="button" title="تعديل" onclick="editMsg(\'' + m.id + '\')">' + icon('pencil', 14) + '</button>' : '') + '<button class="ib d" type="button" title="حذف" onclick="delMsg(\'' + m.id + '\')">' + icon('trash', 14) + '</button>';
    }
    acts += '</span>';
    var q = m.reply ? '<div class="rq" onclick="jumpMsg(\'' + m.reply.id + '\')">' + icon('reply', 12) + '<b>' + escapeHtml(m.reply.by) + '</b><span>' + escapeHtml(m.reply.text || '') + '</span></div>' : '';
    d.innerHTML = '<div class="dca">' + avatarHtml(m.byId, 40) + '</div><div class="dcb">' + q + '<div class="mh"><b class="nmc">' + escapeHtml(m.by) + '</b><span class="tag">' + ROLE_NAMES[m.role] + '</span><small class="tm">' + new Date(m.at).toLocaleTimeString(LANG === 'en' ? 'en-GB' : 'ar-JO', { hour: '2-digit', minute: '2-digit' }) + (m.edited ? ' · معدلة' : '') + '</small>' + acts + '</div>' + filesHtml(m.files) + (m.text ? '<div class="mt" data-raw="' + escapeHtml(m.text) + '">' + mentionize(linkify(m.text)) + '</div>' : '') + '</div>';
    return d;
}

function addMsg(m) {
    var c = $('#cl');
    if (typers[m.byId]) {
        delete typers[m.byId];
        renderTyping();
    }
    var d = msgEl(m);
    c.appendChild(d);
    c.scrollTop = c.scrollHeight;
    if (m.text) {
        attachPreview(d, m.text);
    }
    loadThumbs(d);
}

function editMsg(id) {
    var d = document.querySelector('.msg[data-id="' + id + '"]');
    if (!d) {
        return;
    }
    var mt = d.querySelector('.mt');
    if (!mt) {
        return;
    }
    mt.outerHTML = '<div class="medit"><input value="' + escapeHtml(mt.dataset.raw) + '" maxlength="1000"><button class="ib" type="button" onclick="saveEdit(\'' + id + '\')">' + icon('check', 16) + '</button><button class="ib" type="button" onclick="loadChat()">' + icon('x', 16) + '</button></div>';
    var inp = d.querySelector('.medit input');
    inp.focus();
    inp.onkeydown = function (e) {
        if (e.key === 'Enter') {
            saveEdit(id);
        }
        if (e.key === 'Escape') {
            loadChat();
        }
    };
}

async function saveEdit(id) {
    var d = document.querySelector('.msg[data-id="' + id + '"]');
    var v = d.querySelector('.medit input').value.trim();
    if (!v) {
        return;
    }
    var r = await api('/api/chat/' + id, { text: v }, 'PATCH');
    if (r.error) {
        toast(r.error);
    }
}

async function delMsg(id) {
    if (!confirm(translate('حذف هذه الرسالة'))) {
        return;
    }
    var r = await api('/api/chat/' + id, null, 'DELETE');
    if (r.error) {
        toast(r.error);
    }
}

async function loadChat() {
    var l = await api('/api/chat');
    if (!Array.isArray(l)) {
        return;
    }
    $('#cl').innerHTML = '';
    l.forEach(addMsg);
}

var chatFiles = [];
var STUDENT_FILE = 25 * 1024 * 1024;
function fileRules() {
    if (me && me.role !== 'student') {
        $('#cfiles').removeAttribute('accept');
    }
}

function stageFiles(list) {
    var student = me.role === 'student';
    var cap = student ? 2 : 200;
    Array.prototype.forEach.call(list, function (f) {
        if (chatFiles.length >= cap) {
            $('#cerr').textContent = translate(student ? 'الطالب يرسل ملفين كحد أقصى بالرسالة' : 'الحد الأقصى 200 ملف بالرسالة');
            return;
        }
        if (student && f.size > STUDENT_FILE) {
            $('#cerr').textContent = translate('الملف أكبر من 25MB') + ': ' + f.name;
            return;
        }
        chatFiles.push(f);
    });
    renderTray();
}

var CRC_T = null;
function crcTable() {
    if (CRC_T) {
        return CRC_T;
    }
    CRC_T = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
        var c = n;
        for (var k = 0; k < 8; k++) {
            c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
        }
        CRC_T[n] = c >>> 0;
    }
    return CRC_T;
}

async function crcFile(f, prog) {
    var t = crcTable();
    var crc = 0xFFFFFFFF;
    var CH = 4 * 1024 * 1024;
    for (var off = 0; off < f.size; off += CH) {
        var buf = new Uint8Array(await f.slice(off, off + CH).arrayBuffer());
        for (var i = 0; i < buf.length; i++) {
            crc = t[(crc ^ buf[i]) & 255] ^ (crc >>> 8);
        }
        if (prog) {
            prog(off + buf.length);
        }
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
}

async function zipFolder(entries, rootName, prog) {
    var enc = new TextEncoder();
    var parts = [];
    var central = [];
    var offset = 0;
    var total = entries.reduce(function (a, e) {
        return a + e.file.size;
    }, 0);
    if (entries.length > 65000 || total > 4200000000) {
        throw new Error('المجلد كبير جدا للضغط');
    }
    var done = 0;
    for (var k = 0; k < entries.length; k++) {
        var e = entries[k];
        var name = enc.encode(e.path);
        var base = done;
        var crc = await crcFile(e.file, function (n) {
            if (prog) {
                prog((base + n) / (total || 1));
            }
        });
        done += e.file.size;
        var d = new Date(e.file.lastModified || Date.now());
        var dt = ((d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1)) & 0xFFFF;
        var dd = (((Math.max(1980, d.getFullYear()) - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()) & 0xFFFF;
        var lh = new DataView(new ArrayBuffer(30));
        lh.setUint32(0, 0x04034b50, true);
        lh.setUint16(4, 20, true);
        lh.setUint16(6, 0x0800, true);
        lh.setUint16(10, dt, true);
        lh.setUint16(12, dd, true);
        lh.setUint32(14, crc, true);
        lh.setUint32(18, e.file.size, true);
        lh.setUint32(22, e.file.size, true);
        lh.setUint16(26, name.length, true);
        parts.push(lh.buffer, name, e.file);
        var ch = new DataView(new ArrayBuffer(46));
        ch.setUint32(0, 0x02014b50, true);
        ch.setUint16(4, 20, true);
        ch.setUint16(6, 20, true);
        ch.setUint16(8, 0x0800, true);
        ch.setUint16(12, dt, true);
        ch.setUint16(14, dd, true);
        ch.setUint32(16, crc, true);
        ch.setUint32(20, e.file.size, true);
        ch.setUint32(24, e.file.size, true);
        ch.setUint16(28, name.length, true);
        ch.setUint32(42, offset, true);
        central.push(ch.buffer, name);
        offset += 30 + name.length + e.file.size;
    }
    var cdSize = 0;
    central.forEach(function (c) {
        cdSize += c.byteLength !== undefined ? c.byteLength : c.length;
    });
    var end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(8, entries.length, true);
    end.setUint16(10, entries.length, true);
    end.setUint32(12, cdSize, true);
    end.setUint32(16, offset, true);
    return new File(parts.concat(central, [end.buffer]), rootName + '.zip', { type: 'application/zip' });
}

function entryFiles(entry, base) {
    return new Promise(function (res) {
        if (entry.isFile) {
            entry.file(function (f) {
                res([{ file: f, path: base + entry.name }]);
            }, function () {
                res([]);
            });
            return;
        }
        var out = [];
        var rd = entry.createReader();
        (function read() {
            rd.readEntries(async function (list) {
                if (!list.length) {
                    res(out);
                    return;
                }
                for (var i = 0; i < list.length; i++) {
                    out = out.concat(await entryFiles(list[i], base + entry.name + '/'));
                }
                read();
            }, function () {
                res(out);
            });
        })();
    });
}

var JUNK = /(^|\/)(\.DS_Store|Thumbs\.db|__MACOSX)(\/|$)/;
async function stageFolder(entries, root, target) {
    var errEl = target === 'post' ? $('#perr') : $('#cerr');
    entries = entries.filter(function (e) {
        return !JUNK.test(e.path);
    });
    if (!entries.length) {
        errEl.textContent = translate('المجلد فاضي');
        return;
    }
    try {
        var zip = await zipFolder(entries, root, function (p) {
            errEl.textContent = translate('جار تجهيز المجلد') + ' ' + root + ' · ' + Math.round(p * 100) + '%';
        });
        errEl.textContent = '';
        if (target === 'post') {
            postFiles.push(zip);
            renderPostTray();
        }
        else {
            stageFiles([zip]);
        }
    }
    catch (e) {
        errEl.textContent = translate(String(e.message || e));
    }
}

function pickedFolder(files, target) {
    var list = Array.prototype.slice.call(files);
    if (!list.length) {
        return;
    }
    var root = (list[0].webkitRelativePath || '').split('/')[0] || 'folder';
    stageFolder(list.map(function (f) {
        return { file: f, path: f.webkitRelativePath || f.name };
    }), root, target);
}

async function dropAll(dt, target) {
    var items = dt.items ? Array.prototype.slice.call(dt.items) : [];
    var entries = items.map(function (it) {
        return it.webkitGetAsEntry ? it.webkitGetAsEntry() : null;
    });
    if (!entries.length || entries.some(function (x) {
        return !x;
    })) {
        if (target === 'post') {
            Array.prototype.forEach.call(dt.files, function (f) {
                postFiles.push(f);
            });
            renderPostTray();
        }
        else {
            stageFiles(dt.files);
        }
        return;
    }
    var loose = [];
    for (var i = 0; i < entries.length; i++) {
        var en = entries[i];
        if (en.isDirectory) {
            await stageFolder(await entryFiles(en, ''), en.name, target);
        }
        else {
            loose.push(await new Promise(function (res) {
                en.file(res, function () {
                    res(null);
                });
            }));
        }
    }
    loose = loose.filter(Boolean);
    if (loose.length) {
        if (target === 'post') {
            loose.forEach(function (f) {
                postFiles.push(f);
            });
            renderPostTray();
        }
        else {
            stageFiles(loose);
        }
    }
}

function filesHtml(files) {
    files = files || [];
    if (files.length <= 4) {
        return files.map(function (x, i) {
            return chatMedia(x, i);
        }).join('');
    }
    return files.slice(0, 4).map(function (x, i) {
        return chatMedia(x, i);
    }).join('') + '<div class="fmore"><button type="button" class="btn g" onclick="fmoreOpen(this)"><span>' + translate('عرض') + ' ' + (files.length - 4) + ' ' + translate('ملفات إضافية') + '</span></button><div class="fmx hide">' + files.slice(4).map(function (x) {
        return chatMedia(x, 9);
    }).join('') + '</div></div>';
}

function fmoreOpen(b) {
    var w = b.parentNode;
    w.querySelector('.fmx').classList.remove('hide');
    b.remove();
    loadThumbs(w);
}

var thQ = [];
var thBusy = 0;
var thObs = null;
function thPump() {
    while (thBusy < 2 && thQ.length) {
        var c = thQ.shift();
        thBusy++;
        c.dataset.t = '1';
        var fin = (function () {
            var once = false;
            return function () {
                if (!once) {
                    once = true;
                    thBusy--;
                    thPump();
                }
            };
        })();
        setTimeout(fin, 8000);
        Promise.resolve(c.dataset.ext === 'pdf' ? pdfThumb(c) : txtThumb(c)).then(fin, fin);
    }
}

function loadThumbs(root) {
    (root || document).querySelectorAll('.docc:not([data-t])').forEach(function (c) {
        if (c.dataset.ext !== 'pdf' && c.dataset.ext !== 'txt') {
            c.dataset.t = '1';
            return;
        }
        c.dataset.t = '0';
        if (!thObs) {
            thObs = new IntersectionObserver(function (es) {
                es.forEach(function (e) {
                    if (e.isIntersecting) {
                        thObs.unobserve(e.target);
                        thQ.push(e.target);
                        thPump();
                    }
                });
            }, { rootMargin: '250px' });
        }
        thObs.observe(c);
    });
}

function renderTray() {
    var t = $('#ctray');
    t.classList.toggle('hide', !chatFiles.length);
    t.innerHTML = chatFiles.map(function (f, i) {
        var pic = /^image\//.test(f.type) && i < 12 ? '<img class="tp" src="' + URL.createObjectURL(f) + '" alt="">' : fileBadge(f.name);
        return '<div class="tchip">' + pic + '<span>' + escapeHtml(f.name) + '</span><button class="ib" type="button" onclick="unstage(' + i + ')">' + icon('x', 14) + '</button></div>';
    }).join('');
}

function unstage(i) {
    chatFiles.splice(i, 1);
    renderTray();
}

async function sendChat() {
    var v = $('#ci').value.trim();
    if (!v && !chatFiles.length) {
        return;
    }
    if (me.role === 'admin' && v.charAt(0) === '/') {
        var mm = v.match(/^\/clear(?:\s+(\d+))?(?:\s+(.+))?$/i);
        if (mm) {
            if (!mm[1]) {
                slashPick();
                return;
            }
            var uid = '';
            if (mm[2]) {
                var want = mm[2].trim().toLowerCase();
                var f = Object.keys(people).map(function (k) {
                    return people[k];
                }).filter(function (p) {
                    return p.name.toLowerCase().indexOf(want) > -1;
                })[0];
                if (!f) {
                    toast('لم يتم العثور على الشخص');
                    return;
                }
                uid = f.id;
            }
            runClear(+mm[1], uid);
            return;
        }
        if (/^\/c?l?e?a?r?$/i.test(v)) {
            slashPick();
            return;
        }
    }
    var btn = $('#csend');
    var ids = [];
    btn.disabled = true;
    $('#cerr').textContent = '';
    try {
        for (var i = 0; i < chatFiles.length; i++) {
            ids.push(await upl(chatFiles[i], function (p) {
                $('#cerr').textContent = translate('جار الرفع') + ' ' + (i + 1) + '/' + chatFiles.length + ' · ' + p + '%';
            }, true));
        }
    }
    catch (e) {
        $('#cerr').textContent = translate(String(e));
        btn.disabled = false;
        return;
    }
    var r = await api('/api/chat', { text: v, files: ids, reply: replyCtx ? replyCtx.id : '' });
    btn.disabled = false;
    if (r.error) {
        $('#cerr').textContent = r.error;
        return;
    }
    $('#ci').value = '';
    mirrorSync();
    cancelReply();
    sendTyping('');
    mnHide();
    chatFiles = [];
    renderTray();
    $('#cerr').textContent = '';
}

var rec = null;
var recChunks = [];
var recTimer = null;
var recStart = 0;
var recStream = null;
var recTyp = null;
async function startRec() {
    if (!window.MediaRecorder || !navigator.mediaDevices) {
        toast('المتصفح لا يدعم التسجيل');
        return;
    }
    try {
        recStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    }
    catch (e) {
        toast('تعذر تشغيل الميكروفون');
        return;
    }
    recChunks = [];
    rec = new MediaRecorder(recStream);
    rec.ondataavailable = function (e) {
        if (e.data.size) {
            recChunks.push(e.data);
        }
    };
    rec.start();
    recStart = Date.now();
    $('.cin').classList.add('hide');
    $('#crec').classList.remove('hide');
    tickRec();
    recTimer = setInterval(tickRec, 500);
    sendTyping('recording');
    recTyp = setInterval(function () {
        sendTyping('recording');
    }, 2500);
}

function tickRec() {
    var t = Math.floor((Date.now() - recStart) / 1000);
    $('#rtime').textContent = Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2);
    if (t >= 300) {
        finishRec();
    }
}

function stopRecUi() {
    clearInterval(recTimer);
    clearInterval(recTyp);
    sendTyping('');
    if (recStream) {
        recStream.getTracks().forEach(function (t) {
            t.stop();
        });
    }
    recStream = null;
    $('#crec').classList.add('hide');
    $('.cin').classList.remove('hide');
}

function cancelRec() {
    if (rec && rec.state !== 'inactive') {
        rec.onstop = null;
        rec.stop();
    }
    rec = null;
    stopRecUi();
}

function finishRec() {
    if (!rec) {
        return;
    }
    var r = rec;
    var mime = r.mimeType || 'audio/webm';
    r.onstop = async function () {
        var ext = /mp4/.test(mime) ? 'm4a' : /ogg/.test(mime) ? 'ogg' : 'weba';
        var f = new File(recChunks, 'voice-' + Date.now() + '.' + ext, { type: mime });
        stopRecUi();
        rec = null;
        await sendVoice(f);
    };
    r.stop();
}

async function sendVoice(f) {
    $('#cerr').textContent = '';
    try {
        var id = await upl(f, function (p) {
            $('#cerr').textContent = translate('جار الرفع') + ' · ' + p + '%';
        }, true);
        var r = await api('/api/chat', { text: '', files: [id], reply: replyCtx ? replyCtx.id : '' });
        cancelReply();
        $('#cerr').textContent = r.error || '';
    }
    catch (e) {
        $('#cerr').textContent = translate(String(e));
    }
}

$('#cfiles').onchange = function () {
    stageFiles(this.files);
    this.value = '';
};
$('#ci').addEventListener('paste', function (e) {
    var got = (e.clipboardData && e.clipboardData.files) || [];
    if (got.length) {
        e.preventDefault();
        stageFiles(got);
    }
});
$('#cdrop').addEventListener('dragover', function (e) {
    e.preventDefault();
});
$('#cdrop').addEventListener('drop', function (e) {
    e.preventDefault();
    if (e.dataTransfer && (e.dataTransfer.files.length || e.dataTransfer.items.length)) {
        dropAll(e.dataTransfer, 'chat');
    }
});
$('#cfolder').onchange = function () {
    pickedFolder(this.files, 'chat');
    this.value = '';
};
$('#pfolder').onchange = function () {
    pickedFolder(this.files, 'post');
    this.value = '';
};
$('#ci').onkeydown = function (e) {
    if (e.key === 'Enter') {
        sendChat();
    }
};
function ac() {
    $('#aerr').textContent = '';
}

async function loadStats() {
    var r = await api('/api/stats');
    if (r.error) {
        return;
    }
    $('#s1').textContent = r.students;
    if ($('#s2')) {
        $('#s2').textContent = r.teachers;
    }
    $('#s3').textContent = r.posts;
}

async function loadUsers() {
    var l = await api('/api/users');
    if (!Array.isArray(l)) {
        return;
    }
    allUsers = l;
    renderStudents();
    renderTeachers();
    loadStats();
}

var openIds = {};
function tg(d) {
    if (d.open) {
        openIds[d.dataset.id] = 1;
    }
    else {
        delete openIds[d.dataset.id];
    }
}

function formatDate(t) {
    return t ? new Date(t).toLocaleString(LANG === 'en' ? 'en-GB' : 'ar-JO', { dateStyle: 'medium', timeStyle: 'short' }) : '—';
}

function infoBlock(l, v) {
    return '<div class="inf"><small>' + l + '</small>' + v + '</div>';
}

function accordionItem(u, body) {
    return '<details class="stu" data-id="' + u.id + '"' + (openIds[u.id] ? ' open' : '') + ' ontoggle="tg(this)"><summary><span class="nm">' + avatarHtml(u.id, 34) + '<b>' + escapeHtml(u.name) + '</b></span>' + icon('chev', 18) + '</summary><div class="sb">' + body + '</div></details>';
}

function renderStudents() {
    var q = ($('#ssr').value || '').trim().toLowerCase();
    var a = true;
    var all = allUsers.filter(function (u) {
        return u.role === 'student';
    });
    var l = all.filter(function (u) {
        return u.name.toLowerCase().indexOf(q) > -1;
    });
    $('#scnt').textContent = all.length;
    $('#stl').innerHTML = l.length ? l.map(function (u) {
        return accordionItem(u, '<div class="ig">' + infoBlock('رمز الطالب', '<code class="cd">' + escapeHtml(u.code) + '</code>') + (a ? infoBlock('أضافه', '<b>' + escapeHtml((people[u.by] || {}).name || '—') + '</b>') : '') + infoBlock('تاريخ الإضافة', '<b>' + formatDate(u.at) + '</b>') + infoBlock('آخر دخول', '<b>' + (u.last ? formatDate(u.last) : 'لم يدخل بعد') + '</b>') + '</div>' +
            '<div class="sa"><button class="btn g" onclick="cp(\'' + escapeHtml(u.code) + '\')">' + icon('copy', 16) + '<span>نسخ الرمز</span></button><button class="btn g" onclick="regen(\'' + u.id + '\')">' + icon('refresh', 16) + '<span>رمز جديد</span></button>' + ((me.role === 'admin' || u.by === me.id) ? '<button class="btn r" onclick="delUser(\'' + u.id + '\')">' + icon('trash', 16) + '<span>حذف</span></button>' : '') + '</div>');
    }).join('') : '<div class="empty">' + icon('users', 30) + '<p>لا يوجد طلاب بعد</p></div>';
}

function renderTeachers() {
    if (me.role !== 'admin') {
        return;
    }
    var l = allUsers.filter(function (u) {
        return u.role !== 'student';
    });
    $('#tl').innerHTML = l.map(function (u) {
        return accordionItem(u, '<div class="ig">' + infoBlock('النوع', '<span class="tag">' + ROLE_NAMES[u.role] + '</span>') + infoBlock('تاريخ الإضافة', '<b>' + formatDate(u.at) + '</b>') + infoBlock('آخر دخول', '<b>' + (u.last ? formatDate(u.last) : 'لم يدخل بعد') + '</b>') + '</div>' +
            (u.id === 'u1' ? '' : '<div class="sa"><button class="btn g" onclick="resetPass(\'' + u.id + '\')">' + icon('key', 16) + '<span>تعيين كلمة مرور جديدة</span></button><button class="btn r" onclick="delUser(\'' + u.id + '\')">' + icon('trash', 16) + '<span>حذف</span></button></div>'));
    }).join('');
}

$('#ssr').oninput = renderStudents;
async function addStudent() {
    ac();
    var n = $('#sname').value.trim();
    if (n.length < 2) {
        $('#aerr').textContent = translate('أدخل الاسم الكامل');
        return;
    }
    var r = await api('/api/users', { name: n, role: 'student' });
    if (r.error) {
        $('#aerr').textContent = r.error;
        return;
    }
    $('#sname').value = '';
    $('#gen').innerHTML = '<div class="gen"><div><small>' + escapeHtml(n) + ' — ' + translate('رمز الطالب') + '</small><code>' + escapeHtml(r.code) + '</code></div><button class="btn g" onclick="cp(\'' + escapeHtml(r.code) + '\')">' + icon('copy', 16) + '<span>نسخ</span></button></div>';
    loadUsers();
}

async function addTeacher() {
    $('#terr').textContent = '';
    var r = await api('/api/users', { name: $('#tname').value, pass: $('#tpass').value, role: 'teacher' });
    if (r.error) {
        $('#terr').textContent = r.error;
        return;
    }
    $('#tname').value = '';
    $('#tpass').value = '';
    toast('تمت إضافة المعلم');
    loadUsers();
}

async function regen(id) {
    if (!confirm(translate('إنشاء رمز جديد سيتوقف الرمز القديم'))) {
        return;
    }
    var r = await api('/api/users/' + id + '/code', {});
    if (r.error) {
        toast(r.error);
        return;
    }
    toast('تم إنشاء رمز جديد');
    loadUsers();
}

async function delUser(id) {
    if (confirm(translate('حذف الحساب'))) {
        var r = await api('/api/users/' + id, null, 'DELETE');
        if (r.error) {
            toast(r.error);
        }
        loadUsers();
    }
}

async function resetPass(id) {
    var p = prompt(translate('كلمة المرور الجديدة (6 أحرف على الأقل)'));
    if (!p) {
        return;
    }
    var r = await api('/api/users/' + id + '/pass', { pass: p });
    toast(r.error || 'تم تغيير كلمة المرور');
}

segTabs('atabs', function (v) {
    $('#ps').classList.toggle('hide', v !== 'ps');
    $('#tp').classList.toggle('hide', v !== 'tp');
});
function closeM(i) {
    $('#' + i).classList.add('hide');
}

var avImg = null;
function openPrefs() {
    var m = $('#pm');
    m.classList.toggle('guest', !me);
    if (me) {
        $('#pav').innerHTML = avatarHtml(me.id, 72);
        $('#pname').textContent = me.name;
        $('#prole').textContent = ROLE_NAMES[me.role];
        avImg = null;
        $('#psave').classList.add('hide');
    }
    seg('sgl', function () {
        return LANG;
    }, function (v) {
        saveSetting('lang', v);
        location.reload();
    });
    seg('sgt', function () {
        return THEME;
    }, function (v) {
        THEME = v;
        saveSetting('theme', v);
        applyPrefs();
    });
    seg('sgf', function () {
        return FS;
    }, function (v) {
        FS = v;
        saveSetting('fs', v);
        applyPrefs();
    });
    $('#snd').checked = SND;
    m.classList.remove('hide');
}

function seg(id, get, set) {
    var el = $('#' + id);
    el.querySelectorAll('button').forEach(function (b) {
        b.classList.toggle('on', b.dataset.v === get());
        b.onclick = function () {
            set(b.dataset.v);
            el.querySelectorAll('button').forEach(function (x) {
                x.classList.toggle('on', x === b);
            });
        };
    });
}

$('#snd').onchange = function () {
    SND = this.checked;
    saveSetting('snd', SND ? '1' : '0');
    if (SND) {
        playSound('unmute');
    }
};
$('#pfile').onchange = function () {
    var f = this.files[0];
    if (!f) {
        return;
    }
    var im = new Image();
    im.onload = function () {
        var c = document.createElement('canvas');
        c.width = c.height = 192;
        var x = c.getContext('2d');
        var m = Math.min(im.width, im.height);
        x.drawImage(im, (im.width - m) / 2, (im.height - m) / 2, m, m, 0, 0, 192, 192);
        avImg = c.toDataURL('image/jpeg', .82);
        $('#pav').innerHTML = '<img class="av" style="width:72px;height:72px" src="' + avImg + '" alt="">';
        $('#psave').classList.remove('hide');
    };
    im.src = URL.createObjectURL(f);
};
$('#psave').onclick = async function () {
    var r = await api('/api/avatar', { img: avImg });
    if (r.error) {
        toast(r.error);
        return;
    }
    avImg = null;
    $('#psave').classList.add('hide');
    toast('تم حفظ الصورة');
};
$('#prm').onclick = async function () {
    await api('/api/avatar', { img: '' });
    $('#pav').innerHTML = '<span class="av" style="width:72px;height:72px;font-size:29px">' + escapeHtml(me.name.charAt(0)) + '</span>';
    toast('تمت إزالة الصورة');
};
var REFS = [
    ['Pearson BTEC', 'qualifications.pearson.com', 'https://qualifications.pearson.com/content/dam/pdf/btec-tec-awards/information-technology/2017/teaching-and-learning-materials/pearson-btec-tech-awards-digital-information-technology-delivering-your-btec-in-september-2020.pdf', '1', 'pearson'],
    ['Pearson Glossary', 'qualifications.pearson.com', 'https://qualifications.pearson.com/content/dam/pdf/BTEC-Nationals/creative-digital-media-production/2016/external-assessment/CDMP-glossary.pdf', '2', 'pearson'],
    ['CCE', 'cce.ac.uk', 'https://cce.ac.uk/?p=4055', '3', ''], ['StudyLib', 'studylib.net', 'https://studylib.net/doc/7060687/btec-command-words', '4', ''],
    ['Word Support', 'support.microsoft.com', 'https://support.microsoft.com/word', '5', 'microsoftword'], ['Excel Support', 'support.microsoft.com', 'https://support.microsoft.com/excel', '6', 'microsoftexcel'],
    ['Python PEP 8', 'peps.python.org', 'https://peps.python.org/pep-0008/', '7', 'python'], ['MDN Web Docs', 'developer.mozilla.org', 'https://developer.mozilla.org/', '8', 'mdnwebdocs'],
    ['OWASP Top 10', 'owasp.org', 'https://owasp.org/www-project-top-ten/', '9', 'owasp'], ['W3C WCAG', 'w3.org', 'https://www.w3.org/WAI/standards-guidelines/wcag/', '10', 'w3c'], ['Cite Them Right', 'citethemrightonline.com', 'https://www.citethemrightonline.com/', '11', '']
];
var LGC = ['#2563eb', '#0891b2', '#16a34a', '#d97706', '#dc2626', '#7c3aed', '#db2777', '#475569'];
function refLogo(r, size) {
    var u = [];
    if (r[4]) {
        u.push(simpleIconUrl(r[4]));
    }
    u.push('https://icons.duckduckgo.com/ip3/' + r[1] + '.ico');
    u.push('https://' + r[1] + '/favicon.ico');
    return logoHtml(u, r[0].charAt(0), LGC[r[0].length % LGC.length], size, true);
}

try {
    if (localStorage.getItem('rbh') === '1') {
        $('#rb').classList.add('hid');
    }
}

catch (e) { }
$('#rbt').onclick = function (e) {
    e.stopPropagation();
    var h = $('#rb').classList.toggle('hid');
    $('#rb').classList.remove('open');
    saveSetting('rbh', h ? '1' : '0');
};
(function () {
    var bb = $('#rbbtn');
    var pos = [
        [6, 7], [30, 5], [17, 19], [4, 30], [30, 30]
    ];
    [0, 2, 4, 6, 8].forEach(function (ri, k) {
        bb.insertAdjacentHTML('beforeend', refLogo(REFS[ri], 22));
        var e = bb.lastElementChild;
        e.style.left = pos[k][0] + 'px';
        e.style.top = pos[k][1] + 'px';
        e.style.zIndex = k;
        e.style.animationDelay = (k * 60) + 'ms';
    });
    $('#rbp').innerHTML = REFS.map(function (r) {
        return '<a class="rbi" href="' + r[2] + '" target="_blank" rel="noopener noreferrer">' + refLogo(r, 28) + '<span>' + escapeHtml(r[0]) + '</span><small class="rn">[' + r[3] + ']</small></a>';
    }).join('');
    bb.onclick = function (e) {
        e.stopPropagation();
        $('#rb').classList.toggle('open');
    };
    document.addEventListener('click', function (e) {
        if (!$('#rb').contains(e.target)) {
            $('#rb').classList.remove('open');
        }
    });
})();
var appSettings = {
    maintenance: null, rooms: {}
};
var maintTimer = null;
var maintInfo = null;
async function loadSettings() {
    var r = await api('/api/settings');
    if (r && r.rooms) {
        appSettings = r;
    }
    return appSettings;
}

function roomLocked(k) {
    var r = (appSettings.rooms || {})[k];
    return !!(r && r.on) && !!me && me.role !== 'admin';
}

var LOCKS = { v2: 'chat', v3: 'voice', v5: 'criteria' };
function setLock(el, on, msg) {
    if (!el) {
        return;
    }
    var b = el.querySelector(':scope>.sadbox');
    if (on) {
        if (!b) {
            b = document.createElement('div');
            b.className = 'sadbox';
            var ph = el.querySelector(':scope>.ph,:scope>.aih');
            if (ph) {
                ph.after(b);
            }
            else {
                el.prepend(b);
            }
        }
        b.innerHTML = lapHtml('sm') + '<h3>هذه الغرفة تحت الصيانة</h3><p>' + escapeHtml(msg || 'سنعود قريبا') + '</p>';
    }
    else if (b) {
        b.remove();
    }
    el.classList.toggle('locked', on);
}

function applyLocks() {
    Object.keys(LOCKS).forEach(function (v) {
        var r = (appSettings.rooms || {})[LOCKS[v]];
        setLock($('#' + v), roomLocked(LOCKS[v]), r && r.message);
    });
    var ra = (appSettings.rooms || {}).ai;
    setLock($('#aiw'), roomLocked('ai'), ra && ra.message);
    if (curRoom) {
        var r2 = (appSettings.rooms || {})['teacher:' + curRoom];
        setLock($('#room'), roomLocked('teacher:' + curRoom), r2 && r2.message);
    }
}

function fmtDT(t) {
    return new Date(t).toLocaleString(LANG === 'en' ? 'en-GB' : 'ar-JO', { dateStyle: 'medium', timeStyle: 'short' });
}

var LAP = {"w": 302, "h": 238, "base": "data:image/png;base64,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", "gears": {"g1": {"img": "data:image/png;base64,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", "size": 92, "left": 216, "top": -8, "ox": 45.66820987654319, "oy": 46.311728395061735}, "g2": {"img": "data:image/png;base64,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", "size": 76, "left": 175, "top": 41, "ox": 37.76865671641792, "oy": 38.2636815920398}, "g3": {"img": "data:image/png;base64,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", "size": 74, "left": 226, "top": 61, "ox": 37.03225806451616, "oy": 36.95533498759306}, "c": {"img": "data:image/png;base64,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", "size": 98, "left": 96, "top": 70, "ox": 48.5, "oy": 48.5}}};
var LAPIMG = null;
var LAPRUN = false;
function lapLoad(cb) {
    if (LAPIMG && LAPIMG.ready) {
        cb();
        return;
    }
    if (LAPIMG) {
        LAPIMG.cbs.push(cb);
        return;
    }
    LAPIMG = { base: new Image(), g: {}, cbs: [cb], ready: false };
    var left = 1 + Object.keys(LAP.gears).length;
    function done() {
        left--;
        if (!left) {
            LAPIMG.ready = true;
            LAPIMG.cbs.forEach(function (f) {
                f();
            });
        }
    }
    LAPIMG.base.onload = done;
    LAPIMG.base.src = LAP.base;
    Object.keys(LAP.gears).forEach(function (k) {
        var i = new Image();
        i.onload = done;
        i.src = LAP.gears[k].img;
        LAPIMG.g[k] = i;
    });
}

var LAPSPD = { g1: 1 / 9, g2: -1 / 7.4, g3: -1 / 7.1, c: 1 / 18 };
function lapFrame(t) {
    var list = document.querySelectorAll('canvas.lapc');
    var any = false;
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    list.forEach(function (c) {
        if (!c.offsetParent) {
            return;
        }
        any = true;
        var dpr = window.devicePixelRatio || 1;
        var w = Math.round(c.clientWidth * dpr);
        var h = Math.round(c.clientHeight * dpr);
        if (c.width !== w || c.height !== h) {
            c.width = w;
            c.height = h;
        }
        var x = c.getContext('2d');
        x.clearRect(0, 0, w, h);
        x.imageSmoothingQuality = 'high';
        var s = w / LAP.w;
        var canF = 'filter' in x;
        x.save();
        if (dark && canF) {
            x.filter = 'brightness(2.3) saturate(.8)';
        }
        x.drawImage(LAPIMG.base, 0, 0, w, h);
        x.restore();
        Object.keys(LAP.gears).forEach(function (k) {
            var g = LAP.gears[k];
            x.save();
            x.translate((g.left + g.ox) * s, (g.top + g.oy) * s);
            if (!still) {
                x.rotate((t / 1000) * LAPSPD[k] * 2 * Math.PI);
            }
            if (k === 'c' && dark && canF) {
                x.filter = 'brightness(2.3) saturate(.8)';
            }
            x.drawImage(LAPIMG.g[k], -g.ox * s, -g.oy * s, g.size * s, g.size * s);
            x.restore();
        });
    });
    if (any) {
        requestAnimationFrame(lapFrame);
    }
    else {
        LAPRUN = false;
    }
}

function lapKick() {
    if (LAPRUN) {
        return;
    }
    lapLoad(function () {
        if (!LAPRUN) {
            LAPRUN = true;
            requestAnimationFrame(lapFrame);
        }
    });
}

function lapHtml(cls) {
    setTimeout(lapKick, 0);
    return '<canvas class="lapc ' + (cls || '') + '" style="aspect-ratio:' + LAP.w + '/' + LAP.h + '"></canvas>';
}

function showMaint(m, loggedIn) {
    if (!m) {
        return;
    }
    maintInfo = m;
    $('#mtm').textContent = m.message;
    $('#mtu').textContent = fmtDT(m.until);
    $('#mto').classList.remove('hide');
    lapKick();
    tickMaint();
    clearInterval(maintTimer);
    maintTimer = setInterval(tickMaint, 1000);
}

function tickMaint() {
    if (!maintInfo) {
        return;
    }
    var ms = maintInfo.until - Date.now();
    if (ms <= 0) {
        clearInterval(maintTimer);
        $('#mtc').textContent = '';
        setTimeout(checkMaint, 1500);
        return;
    }
    var h = Math.floor(ms / 3600000);
    var mi = Math.floor(ms % 3600000 / 60000);
    var se = Math.floor(ms % 60000 / 1000);
    $('#mtc').textContent = (h ? h + ':' : '') + ('0' + mi).slice(-2) + ':' + ('0' + se).slice(-2);
}

async function checkMaint() {
    var r = await fetch('/api/status').then(function (x) {
        return x.json();
    }).catch(function () {
        return {};
    });
    if (r.maintenance) {
        if (location.hash === '#admin' && !me) {
            return;
        }
        showMaint(r.maintenance, !!me);
    }
    else if (!$('#mto').classList.contains('hide')) {
        location.reload();
    }
}

async function maintHome() {
    var r = await fetch('/api/status').then(function (x) {
        return x.json();
    }).catch(function () {
        return {};
    });
    if (!r.maintenance) {
        location.href = '/';
        return;
    }
    clearInterval(maintTimer);
    if (me) {
        await fetch('/api/logout', { method: 'POST' }).catch(function () { });
    }
    $('#mto').classList.add('hide');
    location.hash = '#admin';
    location.reload();
}

function gmOpen(title, html) {
    $('#gmt').textContent = title;
    $('#gmb').innerHTML = html;
    $('#gm').classList.remove('hide');
}

function refreshAdminTiles() {
    if (!me || me.role !== 'admin') {
        return;
    }
    var m = appSettings.maintenance;
    $('#tms').textContent = m ? ('مفعلة حتى ' + fmtDT(m.until)) : 'غير مفعلة';
    $('#tms').closest('.tile').classList.toggle('on', !!m);
    loadMyCrit();
}

var LOGT = {
    login: ['دخول', 'lg-ok'], login_fail: ['دخول فاشل', 'lg-bad'], logout: ['خروج', ''], user_add: ['إضافة حساب', ''], user_del: ['حذف حساب', 'lg-bad'], code_new: ['رمز جديد', ''], pass_reset: ['كلمة مرور', ''], post_add: ['واجب جديد', ''], post_del: ['حذف واجب', 'lg-bad'], poll_add: ['تصويت جديد', ''], poll_del: ['حذف تصويت', 'lg-bad'], vote: ['تصويت', ''], upload: ['رفع ملف', ''], chat: ['رسالة', ''], chat_edit: ['تعديل رسالة', ''], chat_del: ['حذف رسالة', 'lg-bad'], chat_clear: ['مسح رسائل', 'lg-bad'], ai: ['المساعد الذكي', ''], voice_join: ['دخول الصوت', 'lg-ok'], voice_leave: ['خروج من الصوت', ''], maint: ['صيانة الموقع', 'lg-warn'], room_maint: ['صيانة غرفة', 'lg-warn'], crit_req: ['طلب تعديل D', ''], crit_ok: ['قبول تعديل D', 'lg-ok'], crit_no: ['رفض تعديل D', 'lg-bad'], reset: ['إعادة تعيين', 'lg-bad']
};
var LOGG = {
    all: '', login: 'login,login_fail,logout', chat: 'chat,chat_edit,chat_del,chat_clear,upload', ai: 'ai', voice: 'voice_join,voice_leave', work: 'post_add,post_del,poll_add,poll_del,vote', accounts: 'user_add,user_del,code_new,pass_reset', admin: 'maint,room_maint,crit_req,crit_ok,crit_no,reset'
};
var LOGN = {
    all: 'كل الأحداث', login: 'الدخول والخروج', chat: 'الشات والملفات', ai: 'المساعد الذكي', voice: 'الغرفة الصوتية', work: 'الواجبات والتصويتات', accounts: 'الحسابات', admin: 'الإدارة'
};
function openLog() {
    gmOpen('سجل النشاط', '<div class="lf2"><select id="lgt">' + Object.keys(LOGN).map(function (k) {
        return '<option value="' + k + '">' + LOGN[k] + '</option>';
    }).join('') + '</select><div class="srch">' + icon('search', 16) + '<input id="lgq" placeholder="ابحث بالاسم أو النص"></div><button class="btn g" type="button" onclick="loadLog()">' + icon('refresh', 16) + '<span>تحديث</span></button></div><div class="logs" id="lgl"></div>');
    var tm;
    $('#lgt').onchange = loadLog;
    $('#lgq').oninput = function () {
        clearTimeout(tm);
        tm = setTimeout(loadLog, 300);
    };
    loadLog();
}

async function loadLog() {
    var g = LOGG[$('#lgt').value] || '';
    var l = await api('/api/admin/log?limit=300&type=' + g + '&q=' + encodeURIComponent($('#lgq').value));
    if (!Array.isArray(l)) {
        return;
    }
    $('#lgl').innerHTML = l.length ? l.map(function (e) {
        var t = LOGT[e.type] || [e.type, ''];
        return '<div class="lg"><span class="lt">' + new Date(e.at).toLocaleString(LANG === 'en' ? 'en-GB' : 'ar-JO', { dateStyle: 'short', timeStyle: 'medium' }) + '</span><span class="who">' + (e.uid ? avatarHtml(e.uid, 24) : '') + '<b>' + escapeHtml(e.name || '—') + '</b>' + (e.role ? '<span class="tag">' + ROLE_NAMES[e.role] + '</span>' : '') + '</span><span><span class="tag ' + t[1] + '">' + t[0] + '</span></span><span class="lx">' + escapeHtml(e.text) + '</span></div>';
    }).join('') : '<div class="empty"><p>لا توجد سجلات</p></div>';
}

function openMaint() {
    var m = appSettings.maintenance;
    gmOpen('صيانة الموقع', m ? '<div class="callout ok">' + icon('check', 18) + '<div><b>الصيانة مفعلة</b><br>' + escapeHtml(m.message) + '<br><small>تنتهي ' + fmtDT(m.until) + '</small></div></div><button class="btn r" type="button" onclick="stopMaint()">' + icon('x', 16) + '<span>إيقاف الصيانة</span></button>' :
        '<p class="sub">عند تفعيل الصيانة يرى الجميع عدا الأدمن شاشة الصيانة مع رسالتك والوقت المتوقع لانتهائها</p><label class="fl">الرسالة التوضيحية للمستخدمين</label><textarea id="mmsg" placeholder="مثال نقوم بتحديث المنصة ونعتذر عن الإزعاج" maxlength="500"></textarea>' +
            '<label class="fl">مدة الصيانة</label><select id="mdur"><option value="15">15 دقيقة</option><option value="30">30 دقيقة</option><option value="60" selected>ساعة واحدة</option><option value="180">3 ساعات</option><option value="360">6 ساعات</option><option value="720">12 ساعة</option><option value="1440">يوم واحد</option><option value="x">وقت محدد</option></select>' +
            '<input id="mdt" type="datetime-local" class="hide"><button class="btn" type="button" onclick="startMaint()">' + icon('wrench', 16) + '<span>تفعيل الصيانة</span></button><div class="err" id="merr"></div>');
    var sel = $('#mdur');
    if (sel) {
        sel.onchange = function () {
            $('#mdt').classList.toggle('hide', sel.value !== 'x');
        };
    }
}

async function startMaint() {
    var v = $('#mdur').value;
    var until = v === 'x' ? new Date($('#mdt').value).getTime() : Date.now() + (+v) * 60000;
    var r = await api('/api/admin/maintenance', { on: true, message: $('#mmsg').value, until: until });
    if (r.error) {
        $('#merr').textContent = r.error;
        return;
    }
    await loadSettings();
    closeM('gm');
    refreshAdminTiles();
    toast('تم تفعيل الصيانة');
}

async function stopMaint() {
    await api('/api/admin/maintenance', { on: false });
    await loadSettings();
    closeM('gm');
    refreshAdminTiles();
    toast('تم إيقاف الصيانة');
}

async function openRooms() {
    var l = await api('/api/admin/rooms');
    if (!Array.isArray(l)) {
        return;
    }
    gmOpen('صيانة الغرف', '<p class="sub">فعل الصيانة لأي غرفة لتظهر لغير الأدمن رسالة الصيانة مع الصورة</p>' + l.map(function (r) {
        return '<div class="srow"><span>' + escapeHtml(r.name) + '</span><label class="tg"><input type="checkbox" data-k="' + escapeHtml(r.key) + '"' + (r.on ? ' checked' : '') + ' onchange="toggleRoom(this)"><span></span></label></div>';
    }).join(''));
}

async function toggleRoom(el) {
    await api('/api/admin/rooms', { key: el.dataset.k, on: el.checked, message: '' });
    toast(el.checked ? 'تم تفعيل صيانة الغرفة' : 'تم إيقاف صيانة الغرفة');
}

function openReset() {
    var te = Object.keys(people).map(function (k) {
        return people[k];
    }).filter(function (p) {
        return p.role !== 'student';
    });
    var opts = '<option value="all">كل الأساتذة</option>' + te.map(function (p) {
        return '<option value="' + p.id + '">' + escapeHtml(p.name) + '</option>';
    }).join('');
    gmOpen('إعادة التعيين', '<div class="srow"><div><b>الشات العام</b><br><small>حذف كل الرسائل والملفات المرفقة</small></div><button class="btn r" type="button" onclick="doReset(\'chat\')">مسح</button></div>' +
        '<div class="srow"><div><b>واجبات أستاذ</b></div><select id="rst1" style="width:auto;margin:0">' + opts + '</select><button class="btn r" type="button" onclick="doReset(\'posts\',$(\'#rst1\').value)">مسح</button></div>' +
        '<div class="srow"><div><b>تصويتات أستاذ</b></div><select id="rst2" style="width:auto;margin:0">' + opts + '</select><button class="btn r" type="button" onclick="doReset(\'polls\',$(\'#rst2\').value)">مسح</button></div>' +
        '<div class="srow"><div><b>سجل النشاط</b></div><button class="btn r" type="button" onclick="doReset(\'log\')">مسح</button></div>');
}

async function doReset(w, t) {
    if (!confirm(translate('هذا الإجراء لا يمكن التراجع عنه متأكد'))) {
        return;
    }
    var r = await api('/api/admin/reset', { what: w, teacherId: t || 'all' });
    if (r.error) {
        toast(r.error);
        return;
    }
    toast('تم المسح (' + r.removed + ')');
    if (w === 'chat') {
        loadChat();
    }
    if (w === 'posts') {
        loadPosts();
    }
    if (w === 'polls') {
        loadPolls();
    }
    loadStats();
}

async function openReqs() {
    var l = await api('/api/criteria/requests');
    if (!Array.isArray(l)) {
        return;
    }
    var AL = { add: 'إضافة نقطة', edit: 'تعديل نقطة', del: 'حذف نقطة' };
    var ST = {
        pending: 'بانتظار الموافقة', approved: 'مقبول', rejected: 'مرفوض', invalid: 'تعذر التطبيق'
    };
    gmOpen('طلبات تعديل معايير D', l.length ? l.map(function (r) {
        var pend = r.status === 'pending';
        return '<div class="rq"><div class="lh"><div class="who">' + avatarHtml(r.by, 28) + '<b>' + escapeHtml(r.byName) + '</b><span class="tag">' + AL[r.action] + '</span><small>' + fmtDT(r.at) + '</small></div><span class="tag ' + (r.status === 'approved' ? 'lg-ok' : r.status === 'rejected' ? 'lg-bad' : 'lg-warn') + '">' + ST[r.status] + '</span></div>' +
            '<p class="sub" style="margin:.5rem 0">' + escapeHtml(r.sectionTitle) + '</p>' + (r.old ? '<div class="df old">' + escapeHtml(r.old) + '</div>' : '') + (r.text ? '<div class="df new">' + escapeHtml(r.text) + '</div>' : '') +
            (pend ? '<div class="sa"><button class="btn" type="button" onclick="decideReq(\'' + r.id + '\',\'approve\')">' + icon('check', 16) + '<span>قبول</span></button><button class="btn r" type="button" onclick="decideReq(\'' + r.id + '\',\'reject\')">' + icon('x', 16) + '<span>رفض</span></button></div>' : '') + '</div>';
    }).join('') : '<div class="empty"><p>لا توجد طلبات</p></div>');
}

async function decideReq(id, a) {
    var r = await api('/api/criteria/requests/' + id + '/' + a, {});
    if (r.error) {
        toast(r.error);
        return;
    }
    openReqs();
    loadCriteria();
    loadMyCrit();
}

var criteria = [];
var critEdit = false;
var critOpen = { s1: true };
async function loadCriteria() {
    var l = await api('/api/criteria');
    if (!Array.isArray(l)) {
        return;
    }
    criteria = l;
    updateCritBtn();
    renderCrit();
}

function updateCritBtn() {
    if (!me) {
        return;
    }
    $('#cedit').classList.toggle('hide', me.role === 'student');
    $('#cedt').textContent = critEdit ? 'إنهاء التعديل' : (me.role === 'admin' ? 'تعديل' : 'طلب تعديل');
}

function toggleCritEdit() {
    critEdit = !critEdit;
    updateCritBtn();
    renderCrit();
}

function critTg(d) {
    if (d.open) {
        critOpen[d.dataset.id] = true;
    }
    else {
        delete critOpen[d.dataset.id];
    }
}

function renderCrit() {
    var ed = critEdit && me.role !== 'student';
    $('#crit').innerHTML = criteria.map(function (sec) {
        return '<details data-id="' + sec.id + '"' + (critOpen[sec.id] ? ' open' : '') + ' ontoggle="critTg(this)"><summary>' + icon(sec.icon) + escapeHtml(sec.title) + '</summary><ul class="dc">' +
            sec.items.map(function (it) {
                return '<li><span class="bd ' + it.k + '">' + (it.k === 'o' ? 'رسمي' : 'إرشاد') + '</span><span class="ct">' + (it.h ? cleanRich(it.h) : escapeHtml(it.t)) + '</span>' +
                    (ed ? '<span class="ia"><button class="ib" type="button" onclick="critDlg(\'edit\',\'' + sec.id + '\',\'' + it.id + '\')">' + icon('pencil', 15) + '</button><button class="ib d" type="button" onclick="critDlg(\'del\',\'' + sec.id + '\',\'' + it.id + '\')">' + icon('trash', 15) + '</button></span>' : '') + '</li>';
            }).join('') +
            (ed ? '<li><button class="btn g" type="button" onclick="critDlg(\'add\',\'' + sec.id + '\')">' + icon('plus', 16) + '<span>إضافة نقطة</span></button></li>' : '') + '</ul></details>';
    }).join('');
}

var RICH_OK = { B: 1, STRONG: 1, I: 1, EM: 1, U: 1, S: 1, STRIKE: 1, SPAN: 1, P: 1, DIV: 1, BR: 1, UL: 1, OL: 1, LI: 1, H2: 1, H3: 1, SUB: 1, SUP: 1 };
var RICH_PROPS = { 'color': 1, 'background-color': 1, 'font-size': 1, 'font-family': 1, 'font-weight': 1, 'font-style': 1, 'text-decoration': 1, 'text-decoration-line': 1, 'text-align': 1, 'direction': 1 };
function cleanRich(html) {
    var doc = new DOMParser().parseFromString('<body>' + String(html || '') + '</body>', 'text/html');
    function walk(n) {
        Array.prototype.slice.call(n.childNodes).forEach(function (c) {
            if (c.nodeType === 3) {
                return;
            }
            if (c.nodeType !== 1 || !RICH_OK[c.nodeName]) {
                c.remove();
                return;
            }
            var st = c.getAttribute('style') || '';
            Array.prototype.slice.call(c.attributes).forEach(function (a) {
                c.removeAttribute(a.name);
            });
            var keep = [];
            st.split(';').forEach(function (pair) {
                var i = pair.indexOf(':');
                var k = pair.slice(0, i).trim().toLowerCase();
                var v = pair.slice(i + 1).trim();
                if (RICH_PROPS[k] && v && !/url\(|expression|[<>\\]/i.test(v)) {
                    keep.push(k + ':' + v);
                }
            });
            if (keep.length) {
                c.setAttribute('style', keep.join(';'));
            }
            walk(c);
        });
    }
    walk(doc.body);
    return doc.body.innerHTML;
}

var rteRange = null;
function rteSave() {
    var sel = window.getSelection();
    var ed = $('#crt');
    if (sel.rangeCount && ed && ed.contains(sel.anchorNode)) {
        rteRange = sel.getRangeAt(0).cloneRange();
    }
}

function rteRestore() {
    $('#crt').focus();
    if (rteRange) {
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(rteRange);
    }
}

function rteExec(c, v) {
    rteRestore();
    document.execCommand('styleWithCSS', false, true);
    document.execCommand(c, false, v || null);
    rteSave();
    rteCount();
}

function rteSize(px) {
    if (!px) {
        return;
    }
    rteExec('fontSize', '7');
    $('#crt').querySelectorAll('font[size="7"],span[style*="xxx-large"]').forEach(function (n) {
        if (n.tagName === 'FONT') {
            var sp = document.createElement('span');
            sp.style.cssText = n.style.cssText;
            sp.innerHTML = n.innerHTML;
            n.replaceWith(sp);
            n = sp;
        }
        n.style.fontSize = px + 'px';
    });
    $('#rts').value = '';
    rteCount();
}

function rteFont(f) {
    if (f) {
        rteExec('fontName', f);
    }
    $('#rtf').value = '';
}

function rteDir(d) {
    rteRestore();
    var ed = $('#crt');
    function blk(x) {
        while (x && x !== ed && !(x.nodeType === 1 && /^(DIV|P|LI|H2|H3)$/.test(x.nodeName))) {
            x = x.parentNode;
        }
        return x;
    }
    var b = blk(window.getSelection().anchorNode);
    if (!b || b === ed) {
        document.execCommand('formatBlock', false, 'div');
        b = blk(window.getSelection().anchorNode);
    }
    if (b && b !== ed) {
        b.style.direction = d;
        b.style.textAlign = d === 'rtl' ? 'right' : 'left';
    }
    rteSave();
}

function rteCount() {
    var n = ($('#crt').innerText || '').replace(/\s+/g, ' ').trim().length;
    var el = $('#rtn');
    el.textContent = n + ' / 800';
    el.classList.toggle('bad', n > 800);
}

function rteBtn(ic, tip, js) {
    return '<button type="button" class="ib rtbtn" title="' + tip + '" onmousedown="event.preventDefault()" onclick="' + js + '">' + icon(ic, 16) + '</button>';
}

function rteBar() {
    var sizes = [12, 14, 16, 18, 20, 24, 28, 32, 40];
    return '<div class="rtb"><select id="rtf" title="الخط" onchange="rteFont(this.value)"><option value="">الخط</option><option>Tahoma</option><option>Arial</option><option>Times New Roman</option><option>Courier New</option><option>Segoe UI</option><option>Verdana</option><option>Georgia</option></select>' +
        '<select id="rts" title="الحجم" onchange="rteSize(this.value)"><option value="">الحجم</option>' + sizes.map(function (z) {
            return '<option>' + z + '</option>';
        }).join('') + '</select>' +
        rteBtn('bold', 'غامق', "rteExec('bold')") + rteBtn('italic', 'مائل', "rteExec('italic')") + rteBtn('underline', 'تحته خط', "rteExec('underline')") + rteBtn('strike', 'يتوسطه خط', "rteExec('strikeThrough')") +
        '<label class="ib rtbtn" title="لون النص" onmousedown="rteSave()">' + icon('palette', 16) + '<input type="color" value="#2563eb" onchange="rteExec(\'foreColor\',this.value)"></label>' +
        '<label class="ib rtbtn" title="تحديد بلون" onmousedown="rteSave()">' + icon('highlight', 16) + '<input type="color" value="#fde047" onchange="rteExec(\'hiliteColor\',this.value)"></label>' +
        rteBtn('alignr', 'محاذاة لليمين', "rteExec('justifyRight')") + rteBtn('alignc', 'توسيط', "rteExec('justifyCenter')") + rteBtn('alignl', 'محاذاة لليسار', "rteExec('justifyLeft')") + rteBtn('alignj', 'ضبط', "rteExec('justifyFull')") +
        rteBtn('list', 'قائمة نقطية', "rteExec('insertUnorderedList')") + rteBtn('listnum', 'قائمة رقمية', "rteExec('insertOrderedList')") +
        rteBtn('rtl', 'اتجاه النص من اليسار لليمين', "rteDir('ltr')") +
        rteBtn('undo', 'تراجع', "rteExec('undo')") + rteBtn('redo', 'إعادة', "rteExec('redo')") + rteBtn('clearfmt', 'مسح التنسيق', "rteExec('removeFormat')") + '</div>';
}

function critDlg(act, sid, iid) {
    var sec = criteria.find(function (x) {
        return x.id === sid;
    });
    var it = iid ? sec.items.find(function (y) {
        return y.id === iid;
    }) : null;
    var title = act === 'add' ? 'إضافة نقطة' : act === 'edit' ? 'تعديل النقطة' : 'حذف النقطة';
    var body = act === 'del' ? '<p class="sub">' + escapeHtml(it.t) + '</p>' : '<label class="fl">النص</label>' + rteBar() + '<div id="crt" class="rtc" contenteditable="true" dir="auto" onkeyup="rteSave();rteCount()" onmouseup="rteSave()" oninput="rteCount()">' + (act === 'edit' ? (it.h ? cleanRich(it.h) : escapeHtml(it.t)) : '') + '</div><small id="rtn" class="rtn">0 / 800</small>';
    gmOpen(title + ' — ' + sec.title, body + '<div class="sa"><button class="btn" type="button" onclick="critSend(\'' + act + '\',\'' + sid + '\',\'' + (iid || '') + '\')"><span>' + (me.role === 'admin' ? 'حفظ' : 'إرسال الطلب للأدمن') + '</span></button></div><div class="err" id="cre"></div>');
    rteRange = null;
    if (act !== 'del') {
        rteCount();
    }
}

async function critSend(act, sid, iid) {
    var payload = { action: act, sectionId: sid, itemId: iid, text: '' };
    if (act !== 'del') {
        var ed = $('#crt');
        payload.html = cleanRich(ed.innerHTML);
        payload.text = (ed.innerText || '').replace(/\s+/g, ' ').trim();
        if (payload.text.length > 800) {
            $('#cre').textContent = translate('النص أطول من 800 حرف');
            return;
        }
    }
    var r = await api('/api/criteria/request', payload);
    if (r.error) {
        $('#cre').textContent = r.error;
        return;
    }
    closeM('gm');
    toast(r.applied ? 'تم التعديل' : 'تم إرسال الطلب للأدمن بانتظار الموافقة');
    loadCriteria();
    loadMyCrit();
}

async function loadMyCrit() {
    if (!me || me.role === 'student') {
        return;
    }
    var l = await api('/api/criteria/requests');
    if (!Array.isArray(l)) {
        return;
    }
    var n = l.filter(function (r) {
        return r.status === 'pending';
    }).length;
    var t = $('#cpend');
    t.classList.toggle('hide', !n || me.role === 'admin');
    t.textContent = n + ' ' + (LANG === 'en' ? 'pending' : 'قيد المراجعة');
    if (me.role === 'admin' && $('#rqs')) {
        $('#rqs').textContent = n ? (n + ' ' + (LANG === 'en' ? 'pending' : 'طلب بانتظار الموافقة')) : translate('لا توجد طلبات');
    }
}

var aiHist = [];
function mdLite(t) {
    var h = escapeHtml(t);
    h = h.replace(/\x60\x60\x60([\s\S]*?)\x60\x60\x60/g, function (m, c) {
        return '<pre>' + c.replace(/^\w*\n/, '') + '</pre>';
    });
    h = h.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\x60([^\x60]+)\x60/g, '<code>$1</code>');
    return h.replace(/\n/g, '<br>');
}

function aiMsg(role, text) {
    var d = document.createElement('div');
    var u = role === 'user';
    d.className = 'msg ' + (u ? 'me' : 'ot ai');
    d.style.setProperty('--h', 200);
    d.innerHTML = (u ? '' : '<div class="mh"><img class="ailogo" style="width:26px;height:26px;border-radius:8px" src="/ai-logo" alt=""><b class="nmc">مساعد Groq</b></div>') + '<div class="mt">' + mdLite(text) + '</div>';
    var c = $('#al');
    c.appendChild(d);
    c.scrollTop = c.scrollHeight;
    return d;
}

var aiFiles = [];
var aiClips = [];
var aiClipUrls = [];
var aiIdle = null;
var aiVoice = false;
try {
    aiVoice = localStorage.getItem('aiVoice') === '1';
}
catch (e) { }

function aiVoiceUi() {
    var b = $('#avoice');
    b.innerHTML = icon(aiVoice ? 'volume' : 'volumeoff', 18);
    b.classList.toggle('on', aiVoice);
    b.title = LANG === 'en' ? (aiVoice ? 'Turn voice off' : 'Turn voice on') : (aiVoice ? 'إيقاف الصوت' : 'تفعيل الصوت');
}

function aiVoiceToggle() {
    aiVoice = !aiVoice;
    try {
        localStorage.setItem('aiVoice', aiVoice ? '1' : '0');
    }
    catch (e) { }
    if (!aiVoice) {
        ttsStop();
    }
    aiVoiceUi();
}

var ttsGen = 0;
var ttsAudio = null;
function ttsStop() {
    ttsGen++;
    if (ttsAudio) {
        ttsAudio.pause();
        ttsAudio = null;
    }
}

function ttsChunks(text) {
    var t = String(text || '').replace(/\x60\x60\x60[\s\S]*?\x60\x60\x60/g, ' ').replace(/https?:\/\/\S+/g, ' ').replace(/[*#_>\x60|~]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 900);
    var parts = t.match(/[^.!?؟،,;:\n]+[.!?؟،,;:]?/g) || [];
    var out = [];
    var cur = '';
    parts.forEach(function (p) {
        p = p.trim();
        if (!p) {
            return;
        }
        while (p.length > 190) {
            if (cur) {
                out.push(cur);
                cur = '';
            }
            out.push(p.slice(0, 190));
            p = p.slice(190);
        }
        if ((cur + ' ' + p).length > 190) {
            out.push(cur);
            cur = p;
        }
        else {
            cur = (cur + ' ' + p).trim();
        }
    });
    if (cur) {
        out.push(cur);
    }
    return out.filter(Boolean);
}

async function ttsFetch(t) {
    var r = await fetch('/api/ai/tts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: t }) });
    if (!r.ok) {
        var j = await r.json().catch(function () {
            return {};
        });
        throw new Error(j.error || 'تعذر توليد الصوت');
    }
    return URL.createObjectURL(await r.blob());
}

function ttsPlay(url, gen) {
    return new Promise(function (res) {
        if (gen !== ttsGen) {
            URL.revokeObjectURL(url);
            res();
            return;
        }
        var a = new Audio(url);
        ttsAudio = a;
        a.onended = a.onerror = function () {
            URL.revokeObjectURL(url);
            res();
        };
        a.play().catch(function () {
            res();
        });
    });
}

async function ttsSpeak(text) {
    if (!aiVoice) {
        return;
    }
    ttsStop();
    var gen = ttsGen;
    var ch = ttsChunks(text);
    if (!ch.length) {
        return;
    }
    var p = ttsFetch(ch[0]);
    for (var i = 0; i < ch.length; i++) {
        var url;
        try {
            url = await p;
        }
        catch (e) {
            if (gen === ttsGen) {
                $('#aierr').textContent = translate(e.message);
            }
            return;
        }
        if (gen !== ttsGen) {
            URL.revokeObjectURL(url);
            return;
        }
        if (i + 1 < ch.length) {
            p = ttsFetch(ch[i + 1]);
            p.catch(function () { });
        }
        await ttsPlay(url, gen);
    }
}

function aiTray() {
    var t = $('#atray');
    t.classList.toggle('hide', !aiFiles.length && !aiClips.length);
    t.innerHTML = aiClips.map(function (u, i) {
        return '<span class="achip vclip">' + icon('mic', 14) + '<audio controls src="' + u + '"></audio><button type="button" onclick="aiClipDrop(' + i + ')" aria-label="x">' + icon('x', 12) + '</button></span>';
    }).join('') + aiFiles.map(function (a, i) {
        return '<span class="achip">' + (a.kind === 'img' ? '<img src="' + a.data + '" alt="">' : icon('file', 14)) + '<em>' + escapeHtml(a.name) + '</em><button type="button" onclick="aiDrop(' + i + ')" aria-label="x">' + icon('x', 12) + '</button></span>';
    }).join('');
}

function aiClipDrop(i) {
    URL.revokeObjectURL(aiClips[i]);
    aiClips.splice(i, 1);
    aiTray();
}

function aiDrop(i) {
    aiFiles.splice(i, 1);
    aiTray();
}

function aiImgData(src, max, q) {
    return new Promise(function (res, rej) {
        var im = new Image();
        im.onload = function () {
            var s = Math.min(1, max / Math.max(im.width, im.height));
            var c = document.createElement('canvas');
            c.width = Math.max(1, Math.round(im.width * s));
            c.height = Math.max(1, Math.round(im.height * s));
            c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
            res(c.toDataURL('image/jpeg', q));
        };
        im.onerror = rej;
        im.src = src;
    });
}

function aiVideoFrames(file) {
    return new Promise(function (res, rej) {
        var v = document.createElement('video');
        var url = URL.createObjectURL(file);
        var out = [];
        v.muted = true;
        v.playsInline = true;
        v.preload = 'auto';
        v.src = url;
        v.onerror = function () {
            URL.revokeObjectURL(url);
            rej(new Error('video'));
        };
        v.onloadedmetadata = function () {
            var d = v.duration && isFinite(v.duration) ? v.duration : 1;
            var ts = [0.1, 0.5, 0.9].map(function (x) {
                return Math.max(0, Math.min(d - 0.1, d * x));
            });
            var i = 0;
            v.onseeked = function () {
                var s = Math.min(1, 960 / Math.max(v.videoWidth, v.videoHeight, 1));
                var c = document.createElement('canvas');
                c.width = Math.max(1, Math.round(v.videoWidth * s));
                c.height = Math.max(1, Math.round(v.videoHeight * s));
                c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
                out.push(c.toDataURL('image/jpeg', 0.7));
                i++;
                if (i >= ts.length) {
                    URL.revokeObjectURL(url);
                    res(out);
                }
                else {
                    v.currentTime = ts[i];
                }
            };
            v.currentTime = ts[0];
        };
    });
}

function loadPdfJs() {
    return new Promise(function (res, rej) {
        if (window.pdfjsLib) {
            res(window.pdfjsLib);
            return;
        }
        var s = document.createElement('script');
        s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
        s.onload = function () {
            window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
            res(window.pdfjsLib);
        };
        s.onerror = rej;
        document.head.appendChild(s);
    });
}

async function aiPdfText(file) {
    var lib = await loadPdfJs();
    var doc = await lib.getDocument({ data: await file.arrayBuffer() }).promise;
    var out = '';
    for (var p = 1; p <= Math.min(doc.numPages, 15) && out.length < 12000; p++) {
        var pg = await doc.getPage(p);
        var tc = await pg.getTextContent();
        out += tc.items.map(function (i) {
            return i.str;
        }).join(' ') + '\n';
    }
    return out.slice(0, 12000);
}

function blobToDataUrl(b) {
    return new Promise(function (res, rej) {
        var f = new FileReader();
        f.onload = function () {
            res(f.result);
        };
        f.onerror = rej;
        f.readAsDataURL(b);
    });
}

var TEXT_EXT = /\.(txt|md|csv|json|js|ts|py|html|css|java|c|cpp|cs|xml|sql|php|log|ini|yml|yaml)$/i;
async function aiPick(files) {
    var err = $('#aierr');
    err.textContent = '';
    for (var f of Array.prototype.slice.call(files)) {
        if (aiFiles.length >= 6) {
            err.textContent = translate('الحد الأقصى 6 مرفقات');
            break;
        }
        if (f.size > 25 * 1024 * 1024) {
            err.textContent = translate('الملف أكبر من 25MB') + ': ' + f.name;
            continue;
        }
        var imgs = aiFiles.filter(function (a) {
            return a.kind === 'img';
        }).length;
        try {
            if (f.type.indexOf('image/') === 0) {
                if (imgs >= 3) {
                    err.textContent = translate('الحد الأقصى 3 صور');
                    continue;
                }
                var u = await blobToDataUrl(f);
                aiFiles.push({ kind: 'img', name: f.name, data: await aiImgData(u, 1280, 0.82) });
            }
            else if (f.type.indexOf('video/') === 0) {
                if (imgs >= 3) {
                    err.textContent = translate('الحد الأقصى 3 صور');
                    continue;
                }
                err.textContent = translate('جار قراءة الفيديو');
                var fr = await aiVideoFrames(f);
                fr.slice(0, 3 - imgs).forEach(function (d, i) {
                    aiFiles.push({ kind: 'img', frame: true, name: f.name + ' #' + (i + 1), data: d });
                });
                err.textContent = '';
            }
            else if (f.type.indexOf('audio/') === 0) {
                err.textContent = translate('جار تحويل الصوت');
                var au = await blobToDataUrl(f);
                var r = await api('/api/ai/stt', { audio: au, lang: LANG === 'en' ? 'en' : 'ar', fix: false });
                if (r.error) {
                    err.textContent = translate(r.error);
                    continue;
                }
                aiFiles.push({ kind: 'text', name: f.name, text: r.text.slice(0, 12000) });
                err.textContent = '';
            }
            else if (/\.pdf$/i.test(f.name) || f.type === 'application/pdf') {
                err.textContent = translate('جار قراءة الملف');
                var tx = await aiPdfText(f);
                if (!tx.trim()) {
                    err.textContent = translate('لا يوجد نص قابل للقراءة في الملف') + ': ' + f.name;
                    continue;
                }
                aiFiles.push({ kind: 'text', name: f.name, text: tx });
                err.textContent = '';
            }
            else if (f.type.indexOf('text/') === 0 || TEXT_EXT.test(f.name)) {
                aiFiles.push({ kind: 'text', name: f.name, text: (await f.text()).slice(0, 12000) });
            }
            else {
                err.textContent = translate('نوع الملف غير مدعوم') + ': ' + f.name;
            }
        }
        catch (e) {
            err.textContent = translate('تعذر قراءة الملف') + ': ' + f.name;
        }
        aiTray();
    }
    aiTray();
}

var aiRec = null;
async function aiMic() {
    if (aiRec) {
        aiRec.stop();
        return;
    }
    var st;
    try {
        st = await navigator.mediaDevices.getUserMedia({ audio: true });
    }
    catch (e) {
        $('#aierr').textContent = translate('تعذر الوصول للميكروفون');
        return;
    }
    var chunks = [];
    var mime = window.MediaRecorder && MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus' : '';
    aiRec = new MediaRecorder(st, mime ? { mimeType: mime } : {});
    aiRec.ondataavailable = function (e) {
        if (e.data && e.data.size) {
            chunks.push(e.data);
        }
    };
    aiRec.onstop = async function () {
        st.getTracks().forEach(function (t) {
            t.stop();
        });
        var type = aiRec.mimeType || 'audio/webm';
        aiRec = null;
        $('#amic').classList.remove('rec');
        var blob = new Blob(chunks, { type: type });
        if (blob.size < 1500) {
            return;
        }
        if (blob.size > 10 * 1024 * 1024) {
            $('#aierr').textContent = translate('التسجيل كبير جدا');
            return;
        }
        askAi(blob);
    };
    aiRec.start();
    $('#amic').classList.add('rec');
    setTimeout(function () {
        if (aiRec && aiRec.state === 'recording') {
            aiRec.stop();
        }
    }, 120000);
}

async function askAi(voiceBlob) {
    var voice = voiceBlob instanceof Blob ? voiceBlob : null;
    var v = voice ? '' : $('#ai').value.trim();
    var atts = aiFiles.slice();
    var clips = [];
    if (!voice && !v && !atts.length) {
        return;
    }
    if (!voice && !v) {
        v = LANG === 'en' ? 'Please look at the attached file(s) and tell me what they contain.' : 'انظر إلى الملفات المرفقة وأخبرني بما فيها.';
    }
    ttsStop();
    aiTouch();
    var imgs = atts.filter(function (a) {
        return a.kind === 'img';
    });
    var txt = atts.filter(function (a) {
        return a.kind === 'text';
    }).map(function (a) {
        return '\n\n[' + a.name + ']\n' + a.text;
    }).join('').slice(0, 14000);
    var note = imgs.some(function (a) {
        return a.frame;
    }) ? '\n\n(المرفقات لقطات من فيديو بالترتيب الزمني)' : '';
    if (!voice) {
        $('#ai').value = '';
    }
    aiFiles = [];
    aiClips = [];
    aiTray();
    $('#aierr').textContent = '';
    var um = aiMsg('user', voice ? '' : v);
    var wv = null;
    if (voice) {
        var vurl = URL.createObjectURL(voice);
        aiClipUrls.push(vurl);
        var mt = um.querySelector('.mt');
        if (mt) {
            mt.innerHTML = vnHtml(vurl);
        }
        wv = aiMsg('assistant', 'جار التفكير');
        wv.classList.add('typing');
        $('#asend').disabled = true;
        var tr = await api('/api/ai/stt', { audio: await blobToDataUrl(voice), lang: LANG === 'en' ? 'en' : 'ar' });
        if (tr.error || !tr.text) {
            wv.remove();
            $('#asend').disabled = false;
            $('#aierr').textContent = translate(tr.error || 'لم أفهم التسجيل حاول مرة أخرى');
            return;
        }
        v = tr.text;
        wv.remove();
    }
    if (clips.length) {
        um.insertAdjacentHTML('beforeend', '<div class="aiat">' + clips.map(function (u) {
            return '<span class="achip vclip">' + icon('mic', 14) + '<em>' + translate('تسجيل صوتي') + '</em><audio controls src="' + u + '"></audio></span>';
        }).join('') + '</div>');
        aiClipUrls = aiClipUrls.concat(clips);
    }
    if (atts.length) {
        um.insertAdjacentHTML('beforeend', '<div class="aiat">' + atts.map(function (a) {
            return '<span class="achip">' + (a.kind === 'img' ? '<img src="' + a.data + '" alt="">' : icon('file', 14)) + '<em>' + escapeHtml(a.name) + '</em></span>';
        }).join('') + '</div>');
    }
    aiHist.push({ role: 'user', content: (voice ? '(أرسل المستخدم رسالة صوتية وهذا تفريغها) ' : '') + v + txt + note });
    var w = aiMsg('assistant', 'جار التفكير');
    w.classList.add('typing');
    $('#asend').disabled = true;
    var r = await api('/api/ai', { messages: aiHist, images: imgs.map(function (a) {
        return a.data;
    }) });
    $('#asend').disabled = false;
    w.remove();
    if (r.error) {
        $('#aierr').textContent = translate(r.error);
        aiHist.pop();
        return;
    }
    aiHist.push({ role: 'assistant', content: r.reply });
    aiMsg('assistant', r.reply);
    ttsSpeak(r.reply);
}

function openAi() {
    $('#aiw').classList.remove('hide');
    var c = $('#al');
    c.scrollTop = c.scrollHeight;
    $('#ai').focus();
}

function closeAi() {
    $('#aiw').classList.add('hide');
    ttsStop();
}

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !$('#aiw').classList.contains('hide')) {
        closeAi();
    }
});
function clearAi() {
    ttsStop();
    aiFiles = [];
    aiClips.concat(aiClipUrls).forEach(function (u) {
        URL.revokeObjectURL(u);
    });
    aiClips = [];
    aiClipUrls = [];
    aiTray();
    aiHist = [];
    $('#al').innerHTML = '';
    $('#aierr').textContent = '';
    aiMsg('assistant', 'مرحبا أنا مساعد Groq الذكي كيف أساعدك');
}

$('#ai').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        askAi();
    }
});
chatInputInit();
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && $('#gqp').classList.contains('open')) {
        gqClose();
    }
    else if (e.key === 'Escape' && $('#mgp').classList.contains('open')) {
        mgClose();
    }
});
$('#afile').addEventListener('change', function () {
    aiPick(this.files);
    this.value = '';
});
aiVoiceUi();
clearAi();
function aiTouch() {
    clearTimeout(aiIdle);
    aiIdle = setTimeout(function () {
        if (aiHist.length || aiClipUrls.length || aiFiles.length) {
            clearAi();
        }
    }, 20 * 60 * 1000);
}
$('#aiw').addEventListener('input', aiTouch);
$('#aiw').addEventListener('click', aiTouch);
$('#ci').addEventListener('input', function () {
    var v = this.value;
    var sl = $('#slash');
    if (me.role !== 'admin' || v.charAt(0) !== '/') {
        sl.classList.add('hide');
        return;
    }
    var w = (v.match(/^\/(\w*)/) || ['', ''])[1].toLowerCase();
    if ('clear'.indexOf(w) !== 0 || /\s/.test(v)) {
        sl.classList.add('hide');
        return;
    }
    sl.innerHTML = '<button class="sli" type="button" onclick="slashPick()"><b>/clear</b><span>حذف عدد من الرسائل (للأدمن فقط)</span></button>';
    sl.classList.remove('hide');
});
function slashPick() {
    var opts = '<option value="">كل الأشخاص</option>' + Object.keys(people).map(function (k) {
        return people[k];
    }).map(function (p) {
        return '<option value="' + p.id + '">' + escapeHtml(p.name) + '</option>';
    }).join('');
    $('#slash').innerHTML = '<div class="sform"><b>/clear</b><label>عدد الرسائل<input id="scn" type="number" min="1" max="500" value="10"></label><label>الشخص (اختياري)<select id="scu">' + opts + '</select></label><button class="btn" type="button" onclick="runClear(+$(\'#scn\').value,$(\'#scu\').value)">تنفيذ</button></div>';
    $('#slash').classList.remove('hide');
}

async function runClear(n, u) {
    if (!(n >= 1)) {
        toast('حدد عدد الرسائل');
        return;
    }
    var r = await api('/api/chat/clear', { count: n, userId: u || '' });
    if (r.error) {
        toast(r.error);
        return;
    }
    toast('تم حذف الرسائل');
    $('#ci').value = '';
    $('#slash').classList.add('hide');
}

var KB = { mute: '', deaf: '' };
var kbCap = null;
try {
    KB = JSON.parse(localStorage.getItem('kb')) || KB;
}

catch (e) { }
function kbLabel() {
    $('#kbm').textContent = KB.mute || 'تحديد';
    $('#kbd').textContent = KB.deaf || 'تحديد';
}

function capKey(w) {
    kbCap = w;
    $('#' + (w === 'mute' ? 'kbm' : 'kbd')).textContent = 'اضغط الاختصار';
}

function combo(e) {
    var k = e.key;
    if (['Control', 'Shift', 'Alt', 'Meta'].indexOf(k) > -1) {
        return '';
    }
    var p = [];
    if (e.ctrlKey) {
        p.push('Ctrl');
    }
    if (e.altKey) {
        p.push('Alt');
    }
    if (e.shiftKey) {
        p.push('Shift');
    }
    if (e.metaKey) {
        p.push('Meta');
    }
    p.push(k.length === 1 ? k.toUpperCase() : k);
    return p.join('+');
}

document.addEventListener('keydown', function (e) {
    if (kbCap) {
        e.preventDefault();
        if (e.key === 'Escape') {
            kbCap = null;
            kbLabel();
            return;
        }
        if (e.key === 'Backspace' || e.key === 'Delete') {
            KB[kbCap] = '';
        }
        else {
            var c0 = combo(e);
            if (!c0) {
                return;
            }
            KB[kbCap] = c0;
        }
        kbCap = null;
        saveSetting('kb', JSON.stringify(KB));
        kbLabel();
        return;
    }
    var t = e.target;
    var typing = t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
    var c = combo(e);
    if (!c || !stream) {
        return;
    }
    if (typing && !(e.ctrlKey || e.altKey || e.metaKey)) {
        return;
    }
    if (KB.mute && c === KB.mute) {
        e.preventDefault();
        toggleMute();
        toast(muted ? 'تم كتم المايك' : 'تم تشغيل المايك');
    }
    else if (KB.deaf && c === KB.deaf) {
        e.preventDefault();
        toggleDeaf();
        toast(deaf ? 'تم كتم الصوت' : 'تم تشغيل الصوت');
    }
});
(function () {
    var ok = false;
    try {
        ok = localStorage.getItem('ck') === '1';
    }
    catch (e) { }
    if (!ok) {
        $('#ckb').classList.remove('hide');
    }
    $('#ckok').onclick = function () {
        saveSetting('ck', '1');
        $('#ckb').classList.add('hide');
    };
})();
document.querySelectorAll('.moe-slot').forEach(function (e) {
    var br = e.dataset.logo === 'brand';
    e.innerHTML = '<img class="moe' + (br ? ' sq' : '') + '" src="' + (br ? '/brand?v=2' : '/logo?v=2') + '" alt="' + (br ? 'BtecLab' : 'شعار وزارة التربية والتعليم') + '"' + (br ? '' : ' onerror="this.outerHTML=EMB()"') + '>';
});
function EMB() {
    return '<div class="emb">' + icon('shield', 26) + '<div><b>وزارة التربية والتعليم</b><small>المملكة الأردنية الهاشمية</small></div></div>';
}

var vol = {};
var an = {};
var ctx = null;
var gainN = null;
var dest = null;
var raw = null;
var srcN = null;
var screen = null;
var master = 1;
var deaf = false;
var wasM = false;
var opt = {
    ns: true, ec: true, ag: true, dev: '', spk: '', gain: 1
};
function showVoice(l) {
    var ids = l.map(function (x) {
        return x.id;
    });
    if (stream && prevV.indexOf(me.id) > -1) {
        ids.forEach(function (i) {
            if (prevV.indexOf(i) < 0 && i !== me.id) {
                playSound('join');
            }
        });
        prevV.forEach(function (i) {
            if (ids.indexOf(i) < 0 && i !== me.id) {
                playSound('leave');
            }
        });
    }
    prevV = ids;
    $('#vc').textContent = l.length + ' متصل';
    l.forEach(function (x) {
        if (!(x.st || {}).s) {
            rmScr(x.id);
        }
    });
    Object.keys(pcs).forEach(function (k) {
        if (!l.some(function (x) {
            return x.id === k;
        })) {
            pcs[k].close();
            delete pcs[k];
            delete an[k];
            var e = document.getElementById('a' + k);
            if (e) {
                e.remove();
            }
            rmScr(k);
        }
    });
    $('#vp').innerHTML = l.length ? l.map(function (x) {
        var st = x.st || {};
        return '<div class="vc" id="c' + x.id + '">' + avatarHtml(x.id, 72) + '<b>' + escapeHtml(x.name) + '</b><div class="ic">' + (st.m ? icon('micoff', 15) : '') + (st.d ? icon('headphones', 15) : '') + (st.s ? icon('monitor', 15) : '') + '</div>' + (x.id === me.id ? '' : '<input type="range" min="0" max="100" value="' + (vol[x.id] == null ? 100 : vol[x.id]) + '" oninput="setVol(\'' + x.id + '\',this.value)">') + '</div>';
    }).join('') : '<span style="color:var(--m)">لا أحد في الغرفة</span>';
}

function applyVol() {
    document.querySelectorAll('audio').forEach(function (a) {
        var id = a.id.slice(1);
        a.volume = Math.min(1, (vol[id] == null ? 100 : vol[id]) / 100 * master);
    });
}

function setVol(id, v) {
    vol[id] = v;
    applyVol();
}

function lvl(a) {
    a.getByteTimeDomainData(a.buf);
    var m = 0;
    for (var i = 0; i < a.buf.length; i++) {
        m = Math.max(m, Math.abs(a.buf[i] - 128));
    }
    return m;
}

function watch(id, st) {
    if (!ctx) {
        return;
    }
    var n = ctx.createAnalyser();
    n.fftSize = 256;
    n.buf = new Uint8Array(256);
    ctx.createMediaStreamSource(st).connect(n);
    an[id] = n;
}

setInterval(function () {
    Object.keys(an).forEach(function (id) {
        var c = document.getElementById('c' + id);
        if (c) {
            c.classList.toggle('sp', lvl(an[id]) > 12 && !(id === me.id && muted));
        }
    });
}, 150);
async function getMic() {
    raw = await navigator.mediaDevices.getUserMedia({
        audio: {
            deviceId: opt.dev ? { exact: opt.dev } : undefined, noiseSuppression: opt.ns, echoCancellation: opt.ec, autoGainControl: opt.ag, channelCount: 1, sampleRate: { ideal: 48000 }
        }
    });
}

function wire() {
    if (srcN) {
        srcN.disconnect();
    }
    srcN = ctx.createMediaStreamSource(raw);
    srcN.connect(gainN);
    srcN.connect(an[me.id]);
}

async function restartMic() {
    if (!stream || !raw) {
        return;
    }
    try {
        raw.getTracks().forEach(function (t) {
            t.stop();
        });
        await getMic();
        wire();
    }
    catch (e) { }
}

function addScr(id, label, st) {
    var w = document.getElementById('v' + id);
    if (!w) {
        w = document.createElement('div');
        w.id = 'v' + id;
        w.className = 'svp';
        w.innerHTML = '<video autoplay playsinline muted ondblclick="fs(this)"></video><span class="slive"><i></i>' + translate('مباشر') + '</span><div class="sbar"><b class="spl"></b><div class="sact"><button type="button" onclick="svPip(this)" title="' + translate('نافذة عائمة') + '">' + icon('pip', 16) + '</button><button type="button" onclick="fs(this)" title="' + translate('ملء الشاشة') + '">' + icon('maximize', 16) + '</button>' + (id === me.id ? '<button type="button" class="stp" onclick="stopShare()" title="' + translate('إيقاف المشاركة') + '">' + icon('x', 16) + '</button>' : '') + '</div></div>';
        $('#scr').appendChild(w);
    }
    w.querySelector('.spl').textContent = label;
    var v = w.querySelector('video');
    v.srcObject = st;
    v.play().catch(function () { });
    $('#scr').classList.remove('hide');
}

function fs(b) {
    var v = b.closest('.svp').querySelector('video');
    var box = b.closest('.svp');
    if (document.fullscreenElement) {
        document.exitFullscreen();
    }
    else if (box.requestFullscreen) {
        box.requestFullscreen();
    }
}

function svPip(b) {
    var v = b.closest('.svp').querySelector('video');
    if (document.pictureInPictureElement) {
        document.exitPictureInPicture().catch(function () { });
    }
    else if (document.pictureInPictureEnabled && v.requestPictureInPicture) {
        v.requestPictureInPicture().catch(function () { });
    }
}

function rmScr(id) {
    var w = document.getElementById('v' + id);
    if (w) {
        w.remove();
    }
    if (!$('#scr').children.length) {
        $('#scr').classList.add('hide');
    }
}

var iceServers = [{ urls: 'stun:stun.l.google.com:19302' }];
var hpN = null;
var compN = null;

function tuneOpus(sdp) {
    var m = sdp.match(/a=rtpmap:(\d+) opus\/48000\/2/);
    if (!m) {
        return sdp;
    }
    var pt = m[1];
    var re = new RegExp('a=fmtp:' + pt + ' ([^\\r\\n]*)');
    var extra = ['stereo=0', 'sprop-stereo=0', 'useinbandfec=1', 'usedtx=0', 'maxaveragebitrate=48000', 'maxplaybackrate=48000', 'cbr=0'];
    if (re.test(sdp)) {
        return sdp.replace(re, function (all, p) {
            var base = p.split(';').filter(function (x) {
                return !/^(stereo|sprop-stereo|useinbandfec|usedtx|maxaveragebitrate|maxplaybackrate|cbr)=/.test(x.trim());
            });
            return 'a=fmtp:' + pt + ' ' + base.concat(extra).join(';');
        });
    }
    return sdp.replace(m[0], m[0] + '\r\na=fmtp:' + pt + ' ' + extra.join(';'));
}

function tuneSender(pc, track, bps) {
    pc.getSenders().forEach(function (s) {
        if (s.track === track && s.getParameters && s.setParameters) {
            try {
                var p = s.getParameters();
                if (!p.encodings || !p.encodings.length) {
                    p.encodings = [{}];
                }
                p.encodings[0].maxBitrate = bps;
                s.setParameters(p).catch(function () { });
            }
            catch (e) { }
        }
    });
}

function mk(id) {
    var pc = new RTCPeerConnection({ iceServers: iceServers });
    pc.pn = { making: false, ignore: false, queue: [], polite: String(me.id) < String(id) };
    pcs[id] = pc;
    stream.getTracks().forEach(function (t) {
        pc.addTrack(t, stream);
        tuneSender(pc, t, 48000);
    });
    if (screen) {
        screen.getTracks().forEach(function (t) {
            pc.addTrack(t, screen);
            tuneSender(pc, t, 2500000);
        });
    }
    pc.onicecandidate = function (e) {
        if (e.candidate) {
            api('/api/voice', {
                t: 'sig', to: id, data: { c: e.candidate }
            });
        }
    };
    pc.oniceconnectionstatechange = function () {
        var st = pc.iceConnectionState;
        if (st === 'failed') {
            try {
                pc.restartIce();
            }
            catch (e) { }
            offer(id, true);
        }
        else if (st === 'disconnected') {
            setTimeout(function () {
                if (pcs[id] === pc && pc.iceConnectionState === 'disconnected') {
                    offer(id, true);
                }
            }, 3000);
        }
    };
    pc.ontrack = function (e) {
        var t = e.track;
        var st = e.streams[0] || new MediaStream([t]);
        if (t.kind === 'audio') {
            var a = document.getElementById('a' + id) || document.createElement('audio');
            a.id = 'a' + id;
            a.autoplay = true;
            a.playsInline = true;
            a.srcObject = st;
            a.muted = deaf;
            if (opt.spk && a.setSinkId) {
                a.setSinkId(opt.spk).catch(function () { });
            }
            document.body.appendChild(a);
            applyVol();
            watch(id, st);
            var pr = a.play();
            if (pr && pr.catch) {
                pr.catch(function () {
                    toast('اضغط في أي مكان لتشغيل الصوت');
                });
            }
        }
        else {
            addScr(id, 'شاشة ' + ((people[id] || {}).name || ''), st);
        }
    };
    return pc;
}

async function offer(id, restart) {
    var pc = pcs[id];
    if (!pc || pc.pn.making) {
        return;
    }
    pc.pn.making = true;
    try {
        var o = await pc.createOffer(restart ? { iceRestart: true } : undefined);
        if (pc.signalingState !== 'stable') {
            return;
        }
        o.sdp = tuneOpus(o.sdp);
        await pc.setLocalDescription(o);
        api('/api/voice', {
            t: 'sig', to: id, data: { o: pc.localDescription }
        });
    }
    catch (e) { }
    finally {
        pc.pn.making = false;
    }
}

async function flushIce(pc) {
    var q = pc.pn.queue.splice(0);
    for (var i = 0; i < q.length; i++) {
        try {
            await pc.addIceCandidate(q[i]);
        }
        catch (e) { }
    }
}

async function onSig(from, d) {
    if (!stream) {
        return;
    }
    var fresh = !pcs[from];
    var pc = pcs[from] || mk(from);
    var pn = pc.pn;
    try {
        if (d.o) {
            var collision = pn.making || pc.signalingState !== 'stable';
            pn.ignore = !pn.polite && collision;
            if (pn.ignore) {
                return;
            }
            if (collision) {
                try {
                    await pc.setLocalDescription({ type: 'rollback' });
                }
                catch (e) { }
            }
            await pc.setRemoteDescription(d.o);
            await flushIce(pc);
            var a = await pc.createAnswer();
            a.sdp = tuneOpus(a.sdp);
            await pc.setLocalDescription(a);
            api('/api/voice', {
                t: 'sig', to: from, data: { a: pc.localDescription }
            });
            if (fresh && screen) {
                setTimeout(function () {
                    offer(from);
                }, 800);
            }
        }
        else if (d.a) {
            await pc.setRemoteDescription(d.a);
            await flushIce(pc);
        }
        else if (d.c) {
            if (pc.remoteDescription && pc.remoteDescription.type) {
                try {
                    await pc.addIceCandidate(d.c);
                }
                catch (e) {
                    if (!pn.ignore) {
                        pn.queue.push(d.c);
                    }
                }
            }
            else {
                pn.queue.push(d.c);
            }
        }
    }
    catch (e) { }
}

function setState() {
    if (vRoom) {
        api('/api/voice', {
            t: 'state', room: vRoom, m: muted, d: deaf, s: !!screen
        });
    }
}

function applyMic() {
    stream.getAudioTracks().forEach(function (t) {
        t.enabled = !muted;
    });
    $('#mb').className = 'vbtn ' + (muted ? 'r' : 'g');
    $('#mb').innerHTML = icon(muted ? 'micoff' : 'mic');
    $('#db').className = 'vbtn ' + (deaf ? 'r' : 'g');
}

function toggleMute() {
    if (!stream) {
        return;
    }
    if (deaf) {
        return;
    }
    muted = !muted;
    applyMic();
    playSound(muted ? 'mute' : 'unmute');
    setState();
}

function toggleDeaf() {
    if (!stream) {
        return;
    }
    deaf = !deaf;
    if (deaf) {
        wasM = muted;
        muted = true;
    }
    else {
        muted = wasM;
    }
    document.querySelectorAll('audio').forEach(function (a) {
        a.muted = deaf;
    });
    applyMic();
    playSound(deaf ? 'mute' : 'unmute');
    setState();
}

async function toggleShare() {
    if (!stream) {
        return;
    }
    if (screen) {
        stopShare();
        return;
    }
    try {
        screen = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: { ideal: 30, max: 30 }, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false });
    }
    catch (e) {
        return;
    }
    var vt = screen.getVideoTracks()[0];
    if ('contentHint' in vt) {
        vt.contentHint = 'detail';
    }
    vt.onended = stopShare;
    addScr(me.id, 'شاشتك', screen);
    $('#shb').className = 'vbtn r';
    await api('/api/voice', {
        t: 'state', room: vRoom, m: muted, d: deaf, s: true
    });
    Object.keys(pcs).forEach(function (id) {
        screen.getTracks().forEach(function (t) {
            try {
                pcs[id].addTrack(t, screen);
                tuneSender(pcs[id], t, 2500000);
            }
            catch (e) { }
        });
        offer(id);
    });
}

function stopShare() {
    if (!screen) {
        return;
    }
    screen.getTracks().forEach(function (t) {
        t.stop();
    });
    Object.keys(pcs).forEach(function (id) {
        pcs[id].getSenders().forEach(function (s) {
            if (s.track && s.track.kind === 'video') {
                pcs[id].removeTrack(s);
            }
        });
        offer(id);
    });
    screen = null;
    rmScr(me.id);
    var b = $('#shb');
    if (b) {
        b.className = 'vbtn g';
    }
    setState();
}

function cleanup() {
    if (raw) {
        raw.getTracks().forEach(function (t) {
            t.stop();
        });
    }
    raw = null;
    srcN = null;
    if (ctx) {
        ctx.close();
    }
    ctx = null;
    stream = null;
    an = {};
}

async function leaveVoice() {
    stopShare();
    var rm = vRoom;
    cleanup();
    Object.keys(pcs).forEach(function (k) {
        pcs[k].close();
        ['a', 'v'].forEach(function (p) {
            var e = document.getElementById(p + k);
            if (e) {
                e.remove();
            }
        });
    });
    pcs = {};
    $('#scr').innerHTML = '';
    $('#scr').classList.add('hide');
    vRoom = null;
    muted = false;
    deaf = false;
    setVb(false);
    $('#vctl').classList.add('hide');
    await api('/api/voice', { t: 'leave', room: rm });
}

document.addEventListener('click', function () {
    if (ctx && ctx.state === 'suspended') {
        ctx.resume();
    }
    document.querySelectorAll('audio').forEach(function (a) {
        if (a.paused && a.srcObject) {
            a.play().catch(function () { });
        }
    });
}, true);

async function toggleVoice() {
    if (stream) {
        leaveVoice();
        return;
    }
    try {
        var AC = window.AudioContext || window.webkitAudioContext;
        try {
            ctx = new AC({ sampleRate: 48000, latencyHint: 'interactive' });
        }
        catch (e2) {
            ctx = new AC();
        }
        if (ctx.state === 'suspended') {
            ctx.resume();
        }
        gainN = ctx.createGain();
        gainN.gain.value = opt.gain;
        hpN = ctx.createBiquadFilter();
        hpN.type = 'highpass';
        hpN.frequency.value = 90;
        hpN.Q.value = 0.7;
        compN = ctx.createDynamicsCompressor();
        compN.threshold.value = -20;
        compN.knee.value = 12;
        compN.ratio.value = 6;
        compN.attack.value = 0.005;
        compN.release.value = 0.2;
        dest = ctx.createMediaStreamDestination();
        gainN.connect(hpN);
        hpN.connect(compN);
        compN.connect(dest);
        stream = dest.stream;
        var la = ctx.createAnalyser();
        la.fftSize = 256;
        la.buf = new Uint8Array(256);
        an[me.id] = la;
        await getMic();
        wire();
    }
    catch (e) {
        cleanup();
        alert(translate('اسمح باستخدام الميكروفون'));
        return;
    }
    var ic = await api('/api/voice/ice');
    if (ic && ic.iceServers) {
        iceServers = ic.iceServers;
    }
    vRoom = 'main';
    muted = false;
    deaf = false;
    var r = await api('/api/voice', { t: 'join', room: vRoom });
    r.peers.forEach(function (id) {
        mk(id);
        offer(id);
    });
    setVb(true);
    playSound('self');
    $('#vctl').classList.remove('hide');
    applyMic();
    setState();
}

function openSet() {
    kbLabel();
    $('#sm').classList.remove('hide');
    if (!navigator.mediaDevices) {
        return;
    }
    navigator.mediaDevices.enumerateDevices().then(function (l) {
        function f(k, sel, cur) {
            $(sel).innerHTML = l.filter(function (d) {
                return d.kind === k;
            }).map(function (d, i) {
                return '<option value="' + escapeHtml(d.deviceId) + '">' + escapeHtml(d.label || ('جهاز ' + (i + 1))) + '</option>';
            }).join('');
            if (cur) {
                $(sel).value = cur;
            }
        }
        f('audioinput', '#sd', opt.dev);
        f('audiooutput', '#sk', opt.spk);
    });
}

$('#sg').oninput = function () {
    opt.gain = this.value / 100;
    $('#gv').textContent = this.value;
    if (gainN) {
        gainN.gain.value = opt.gain;
    }
};
$('#so').oninput = function () {
    master = this.value / 100;
    applyVol();
};
['sn', 'se', 'sa'].forEach(function (i) {
    $('#' + i).onchange = function () {
        opt.ns = $('#sn').checked;
        opt.ec = $('#se').checked;
        opt.ag = $('#sa').checked;
        restartMic();
    };
});
$('#sd').onchange = function () {
    opt.dev = this.value;
    restartMic();
};
$('#sk').onchange = function () {
    opt.spk = this.value;
    document.querySelectorAll('audio').forEach(function (a) {
        if (a.setSinkId) {
            a.setSinkId(opt.spk).catch(function () { });
        }
    });
};
function setVb(j) {
    var b = $('#vb');
    b.className = 'vbtn' + (j ? ' r' : '');
    b.innerHTML = icon(j ? 'phone' : 'mic') + '<span>' + (j ? 'مغادرة' : 'انضمام للغرفة') + '</span>';
}

function vInit() {
    setVb(false);
    $('#mb').innerHTML = icon('mic');
    $('#db').innerHTML = icon('headphones');
    $('#shb').innerHTML = icon('monitor');
}

initOpts();
var ENGLISH = {
    'وزارة التربية والتعليم': 'Ministry of Education', 'المملكة الأردنية الهاشمية': 'The Hashemite Kingdom of Jordan', 'منصة رسمية لتسهيل التواصل بين الطلاب والمعلمين ومتابعة الواجبات': 'An official platform to ease communication between students and teachers and follow assignments', 'منصة رسمية لتسهيل التواصل بين الطلاب والمعلمين ومتابعة الواجبات': 'An official platform to ease communication between students and teachers and follow assignments', 'إعادة تحميل الكابتشا': 'Reload CAPTCHA', 'جميع الحقوق محفوظة': 'All rights reserved', 'صنع من قبل': 'Made by', 'محمد نضال عبد الحليم الإبراهيم': 'Mohammed Nidal Abdul Halim Al-Ibrahim',
    'تسجيل دخول الطالب': 'Student login', 'تسجيل دخول المعلم': 'Teacher login', 'أدخل رمز الطالب الخاص بك': 'Enter your student code', 'أدخل اسمك الكامل وكلمة المرور': 'Enter your full name and password', 'رمز الطالب': 'Student code', 'الاسم الكامل': 'Full name', 'كلمة المرور': 'Password', 'دخول': 'Login', 'هل أنت معلم سجل دخولك من هنا': 'Are you a teacher? Log in here', 'هل أنت طالب سجل دخولك من هنا': 'Are you a student? Log in here',
    'واجبات الأساتذة': 'Teachers\' assignments', 'المحادثة': 'Chat', 'الغرفة الصوتية': 'Voice room', 'لوحة الإدارة': 'Admin panel', 'إدارة الطلاب': 'Manage students', 'معايير D': 'Criteria D', 'الحقوق': 'Credits', 'الإعدادات': 'Settings', 'المراجع': 'References',
    'اختر الأستاذ': 'Choose a teacher', 'رجوع': 'Back', 'الواجبات': 'Assignments', 'التصويتات': 'Polls', 'أدمن': 'Admin', 'معلم': 'Teacher', 'طالب': 'Student', 'الإدارة': 'Administration',
    'نشر واجب جديد': 'Post a new assignment', 'عنوان الواجب': 'Assignment title', 'اكتب التعليمات هنا': 'Write instructions here', 'إرفاق ملفات': 'Attach files', 'نشر': 'Publish', 'اكتب عنوانا': 'Enter a title', 'لا توجد واجبات بعد': 'No assignments yet', 'تنزيل': 'Download', 'حذف': 'Delete', 'حذف المنشور': 'Delete this post?', 'جار الرفع': 'Uploading', 'فشل الرفع': 'Upload failed',
    'إنشاء تصويت جديد': 'Create a new poll', 'اكتب عنوان التصويت وخياراته (اثنان أو أكثر) وحدد المدة': 'Write the poll title, two or more options, and set the duration', 'عنوان التصويت': 'Poll title', 'مثال ما أنسب موعد للاختبار': 'Example: What is the best date for the exam?', 'الخيارات': 'Options', 'الخيار': 'Option', 'إضافة خيار': 'Add option', 'مدة التصويت': 'Poll duration', '10 دقائق': '10 minutes', '30 دقيقة': '30 minutes', 'ساعة واحدة': '1 hour', '6 ساعات': '6 hours', 'يوم واحد': '1 day', '3 أيام': '3 days', 'أسبوع': '1 week', 'نشر التصويت': 'Publish poll', 'لا توجد تصويتات بعد': 'No polls yet', 'حذف التصويت': 'Delete this poll?', 'تم نشر التصويت': 'Poll published',
    'اكتب عنوان التصويت': 'Enter the poll title', 'أضف خيارين على الأقل': 'Add at least two options', 'حدد مدة التصويت': 'Set the poll duration', 'انتهى وقت التصويت': 'Voting has ended', 'خيار غير صالح': 'Invalid option',
    'المحادثة العامة': 'General chat', 'اكتب رسالة': 'Type a message', 'إرسال': 'Send', 'متصل': 'online', 'انضمام للغرفة': 'Join room', 'مغادرة': 'Leave', 'كتم المايك': 'Mute microphone', 'كتم الصوت (لا تسمع أحدا)': 'Deafen (hear no one)', 'مشاركة الشاشة': 'Share screen', 'إعدادات الصوت': 'Voice settings', 'لا أحد في الغرفة': 'Nobody in the room', 'شاشتك': 'Your screen', 'تكبير': 'Fullscreen', 'اسمح باستخدام الميكروفون': 'Please allow microphone access',
    'الميكروفون': 'Microphone', 'مكبر الصوت': 'Speaker', 'مستوى الميكروفون': 'Microphone level', 'مستوى صوت الجميع': 'Master volume', 'إلغاء الضوضاء': 'Noise suppression', 'إلغاء الصدى': 'Echo cancellation', 'ضبط مستوى الصوت تلقائيا': 'Auto gain control', 'تم': 'Done',
    'الطلاب': 'Students', 'المعلمون': 'Teachers', 'المنشورات': 'Posts', 'إضافة طالب': 'Add a student', 'اكتب اسم الطالب فقط وسينشأ له رمز دخول تلقائيا': 'Type the student name only; a sign-in code is generated automatically', 'الاسم الكامل للطالب': 'Student full name', 'إنشاء رمز': 'Generate code', 'قائمة الطلاب': 'Students list', 'ابحث بالاسم': 'Search by name', 'الاسم': 'Name', 'أضافه': 'Added by', 'نسخ': 'Copy', 'نسخ الرمز': 'Copy code', 'رمز جديد': 'New code', 'لا يوجد طلاب بعد': 'No students yet',
    'إضافة معلم': 'Add a teacher', 'يدخل المعلم باسمه الكامل وكلمة المرور التي تحددها له': 'The teacher signs in with their full name and the password you set', 'الاسم الكامل للمعلم': 'Teacher full name', 'كلمة المرور (6 أحرف على الأقل)': 'Password (at least 6 characters)', 'إضافة': 'Add', 'قائمة المعلمين': 'Teachers list', 'النوع': 'Type', 'تعيين كلمة مرور جديدة': 'Set a new password', 'تمت إضافة المعلم': 'Teacher added', 'تم إنشاء رمز جديد': 'New code created', 'إنشاء رمز جديد سيتوقف الرمز القديم': 'Create a new code? The old one will stop working', 'حذف الحساب': 'Delete this account?', 'تاريخ الإضافة': 'Date added', 'آخر دخول': 'Last sign-in', 'لم يدخل بعد': 'Never signed in', 'المساعد الذكي': 'AI assistant', 'سجل النشاط': 'Activity log', 'كل ما يحدث في الموقع': 'Everything that happens on the site', 'صيانة الموقع': 'Site maintenance', 'غير مفعلة': 'Not active', 'صيانة الغرف': 'Room maintenance', 'إغلاق غرفة مؤقتا': 'Close a room temporarily', 'إعادة التعيين': 'Reset', 'الشات والواجبات والتصويتات': 'Chat, assignments and polls', 'طلبات معايير D': 'Criteria D requests', 'لا توجد طلبات': 'No requests',
    'هذه الغرفة تحت الصيانة': 'This room is under maintenance', 'سنعود قريبا': 'We will be back soon', 'الموقع تحت الصيانة': 'The site is under maintenance', 'الوقت المتوقع للعودة': 'Expected return time', 'العودة للصفحة الرئيسية': 'Back to home page', 'الموقع ما زال تحت الصيانة': 'The site is still under maintenance', 'مختبر بيتك للأداء والتميز': 'BtecLab for Performance and Excellence', 'أدوات الإدارة': 'Admin tools', 'حذف الملف': 'Remove file', 'عرض': 'View', 'حفظ باسم': 'Save as', 'صيانة': 'Maintenance',
    'قرأت سياسة الخصوصية وشروط الاستخدام وأوافق عليهما': 'I have read and agree to the Privacy Policy and Terms of Use', 'سياسة الخصوصية': 'Privacy Policy', 'شروط الاستخدام': 'Terms of Use', 'سياسة الكوكيز': 'Cookie Policy', 'الكوكيز': 'Cookies', 'موافق': 'Accept', 'يجب الموافقة على سياسة الخصوصية وشروط الاستخدام': 'You must agree to the Privacy Policy and Terms of Use',
    'يستخدم الموقع كوكيز أساسيا لتسجيل الدخول وتخزينا محليا لحفظ إعداداتك ولا نستخدم كوكيز إعلانية': 'The site uses an essential cookie for sign-in and local storage for your settings, and no advertising cookies',
    'معدلة': 'edited', 'تعديل': 'Edit', 'طلب تعديل': 'Request edit', 'إنهاء التعديل': 'Finish editing', 'إضافة نقطة': 'Add item', 'إرسال الطلب للأدمن': 'Send request to admin', 'حذف هذه الرسالة': 'Delete this message?', 'اختصارات لوحة المفاتيح': 'Keyboard shortcuts', 'تحديد': 'Set', 'اضغط الاختصار': 'Press the shortcut',
    'الحقوق والسياسات': 'Credits and policies', 'فتح': 'Open', 'محادثة جديدة': 'New chat', 'مساعد Groq الذكي': 'Groq AI assistant', 'يعمل بنموذج Llama عبر Groq': 'Runs a Llama model via Groq', 'قد يخطئ المساعد تحقق من المعلومات المهمة': 'The assistant can make mistakes, verify important information', 'إغلاق': 'Close', 'اسأل مساعد Groq': 'Ask the Groq assistant', 'مساعد Groq': 'Groq assistant', 'جار التفكير': 'Thinking', 'مرحبا أنا مساعد Groq الذكي كيف أساعدك': 'Hello, I am the Groq AI assistant, how can I help',
    'مفعل': 'Active', 'غير مفعل': 'Not active',
    'كل الأحداث': 'All events', 'الدخول والخروج': 'Sign-ins and sign-outs', 'الشات والملفات': 'Chat and files', 'الغرفة الصوتية': 'Voice room', 'الواجبات والتصويتات': 'Assignments and polls', 'الحسابات': 'Accounts', 'الإدارة': 'Administration', 'ابحث بالاسم أو النص': 'Search by name or text', 'تحديث': 'Refresh', 'لا توجد سجلات': 'No records',
    'تفعيل الصيانة': 'Start maintenance', 'إيقاف الصيانة': 'Stop maintenance', 'الرسالة التوضيحية للمستخدمين': 'Explanation message for users', 'مدة الصيانة': 'Maintenance duration', 'تم تفعيل الصيانة': 'Maintenance started', 'تم إيقاف الصيانة': 'Maintenance stopped', 'تم تفعيل صيانة الغرفة': 'Room maintenance on', 'تم إيقاف صيانة الغرفة': 'Room maintenance off',
    'مسح': 'Clear', 'قبول': 'Approve', 'رفض': 'Reject', 'بانتظار الموافقة': 'Pending', 'مقبول': 'Approved', 'مرفوض': 'Rejected', 'هذا الإجراء لا يمكن التراجع عنه متأكد': 'This cannot be undone, are you sure?', 'حدد عدد الرسائل': 'Enter the number of messages', 'لم يتم العثور على الشخص': 'Person not found', 'تم حذف الرسائل': 'Messages deleted',
    'تم إرسال الطلب للأدمن بانتظار الموافقة': 'Request sent to the admin for approval', 'تم التعديل': 'Edited', 'حذف النقطة': 'Delete item', 'تعديل النقطة': 'Edit item', 'النص': 'Text', 'تنفيذ': 'Run', 'حذف عدد من الرسائل (للأدمن فقط)': 'Delete a number of messages (admin only)', 'عدد الرسائل': 'Number of messages', 'الشخص (اختياري)': 'Person (optional)', 'كل الأشخاص': 'Everyone', 'رسالة صوتية': 'Voice message', 'إلغاء': 'Cancel', 'تعذر تشغيل الميكروفون': 'Could not access the microphone', 'المتصفح لا يدعم التسجيل': 'This browser does not support recording', 'إرفاق صورة أو فيديو': 'Attach a photo or video', 'نوع الملف غير مسموح': 'File type not allowed', 'الملف كبير جدا (الحد 100MB)': 'File too large (max 100MB)', 'كلمة المرور الجديدة (6 أحرف على الأقل)': 'New password (at least 6 characters)', 'تم تغيير كلمة المرور': 'Password changed',
    'تغيير الصورة': 'Change picture', 'إزالة الصورة': 'Remove picture', 'حفظ': 'Save', 'التفضيلات': 'Preferences', 'اللغة': 'Language', 'المظهر': 'Appearance', 'أبيض': 'Light', 'أسود': 'Dark', 'تلقائي': 'Auto', 'حجم الخط': 'Font size', 'صغير': 'Small', 'متوسط': 'Medium', 'كبير': 'Large', 'المؤثرات الصوتية': 'Sound effects', 'تسجيل الخروج': 'Log out', 'تم النسخ': 'Copied', 'تم حفظ الصورة': 'Picture saved', 'تمت إزالة الصورة': 'Picture removed',
    'أدخل الاسم الكامل': 'Enter the full name', 'كلمة المرور 6 أحرف على الأقل': 'Password must be at least 6 characters', 'هذا الاسم مسجل مسبقا': 'This name is already registered', 'غير مسموح': 'Not allowed', 'لا يمكن حذف الأدمن': 'The admin cannot be deleted', 'صورة غير صالحة': 'Invalid image', 'غير موجود': 'Not found',
    'رمز الطالب غير صحيح': 'Incorrect student code', 'الاسم أو كلمة المرور غير صحيحة': 'Incorrect name or password', 'محاولات كثيرة انتظر 10 دقائق': 'Too many attempts, wait 10 minutes', 'فشل التحقق أعد المحاولة': 'Verification failed, try again', 'تعذر ال بخدمة التحقق': 'Could not reach the verification service', 'تعذر تحميل الكابتشا (تحقق من الإنترنت)': 'Could not load the CAPTCHA (check your internet)', 'الملف كبير جدا (الحد 300MB)': 'File too large (max 300MB)', 'خطأ في ال': 'Connection error', 'خطأ في الخادم': 'Server error',
    'معايير علامة D (Distinction)': 'Criteria for grade D (Distinction)', 'رسمي': 'Official', 'إرشاد': 'Guidance', 'رابط': 'Link', 'المراجع': 'References',
    'المكتبة': 'Library', 'ابحث باسم الكتاب': 'Search by book title', 'الكل': 'All', 'مكتبة كفرنجه': 'Kafranjah library', 'بوابة التميز': 'Excellence portal', 'لا توجد نتائج': 'No results', 'كتب ومراجع تكنولوجيا المعلومات والبرمجة وبيتك، الروابط تفتح الموقع الأصلي': 'IT, programming and BTEC books and references. Links open the original site',
    "ينصح بها": "Recommended",
    "الصف العاشر": "Grade 10",
    "كتب كفرنجه": "Kafranjah books",
    "مصدر خارجي": "External source",
    "الترتيب الافتراضي": "Default order",
    "آخر استخدام": "Last used",
    "الأعلى زيارات": "Most visited",
    "الأعلى تقييماً": "Top rated",
    "كل الأقسام": "All categories",
    "زيارات": "Visits",
    "قيّم بنجمة": "Rate with a star",
    "الآن": "now",
    "د": "min",
    "س": "h",
    "يوم": "d",
    "بايثون": "Python",
    "برمجة عامة": "General programming",
    "ويب": "Web",
    "أندرويد": "Android",
    "ألعاب": "Games",
    "إكسل": "Excel",
    "شبكات": "Networks",
    "أمن سيبراني": "Cyber security",
    "ذكاء اصطناعي": "Artificial intelligence",
    "قواعد بيانات": "Databases",
    "تصميم": "Design",
    "دعم فني": "Tech support",
    "إدارة مشاريع": "Project management",
    "تكنولوجيا المعلومات": "Information technology",
    "BTEC وواجبات": "BTEC and assignments",
    "النص أطول من 800 حرف": "Text is longer than 800 characters",
    "النص": "Text",
    "حفظ": "Save",
    "إرسال الطلب للأدمن": "Send request to admin",
    "إضافة نقطة": "Add item",
    "تعديل النقطة": "Edit item",
    "حذف النقطة": "Delete item",
    "تم التعديل": "Updated",
    "تم إرسال الطلب للأدمن بانتظار الموافقة": "Request sent to the admin for approval",
    "تفعيل الصوت": "Turn voice on",
    "إيقاف الصوت": "Turn voice off",
    "إرفاق ملف": "Attach a file",
    "تسجيل صوتي": "Voice recording",
    "جار تحويل الصوت": "Converting speech to text",
    "تعذر الوصول للميكروفون": "Cannot access the microphone",
    "نوع الملف غير مدعوم": "Unsupported file type",
    "تعذر قراءة الملف": "Could not read the file",
    "الحد الأقصى 6 مرفقات": "Maximum 6 attachments",
    "الحد الأقصى 3 صور": "Maximum 3 images",
    "الملف أكبر من 25MB": "File is larger than 25MB",
    "جار قراءة الفيديو": "Reading the video",
    "جار قراءة الملف": "Reading the file",
    "لا يوجد نص قابل للقراءة في الملف": "No readable text in the file",
    "التسجيل كبير جدا": "The recording is too large",
    "تعذر توليد الصوت": "Could not generate the voice",
    "جار التفكير": "Thinking",
    "حالة قواعد البيانات": "Database status",
    "مستقرة": "Stable",
    "متوسطة": "Fair",
    "متعطلة": "Down",
    "تفاصيل": "Details",
    "إعادة المحاولة": "Retry",
    "غير مضبوط: البيانات محلية فقط": "Not configured: data is local only",
    "الحالة": "Status",
    "زمن الاستجابة": "Response time",
    "المساحة المستخدمة": "Used space",
    "آخر اتصال ناجح": "Last successful connection",
    "ما زالت هناك قاعدة بيانات فيها مشكلة": "A database still has a problem",
    "كل القواعد مستقرة": "All databases are stable",
    "القاعدة تعمل لكن أداءها أو مساحتها تحتاج انتباه.": "The database works but its performance or space needs attention.",
    "تأكد أن رابط الاتصال (MONGODB_URI) صحيح وكلمة المرور بدون رموز خاصة.": "Check that the connection string (MONGODB_URI) is correct and the password has no special characters.",
    "من Atlas افتح Network Access وتأكد من السماح للعنوان 0.0.0.0/0.": "In Atlas open Network Access and allow 0.0.0.0/0.",
    "تأكد أن الكلستر شغال وليس متوقفا (Paused) من لوحة Atlas.": "Make sure the cluster is running and not paused in Atlas.",
    "اضغط إعادة المحاولة بعد الإصلاح.": "Press Retry after fixing it.",
    "الذكاء الاصطناعي لم يقرأ الصور": "The AI could not read the images",
    "مباشر": "LIVE",
    "نافذة عائمة": "Picture in picture",
    "ملء الشاشة": "Fullscreen",
    "إيقاف المشاركة": "Stop sharing",
    "اضغط في أي مكان لتشغيل الصوت": "Tap anywhere to start the sound",
    'لم أفهم التسجيل حاول مرة أخرى': 'I could not understand the recording, please try again',
    "رد": "Reply",
    "رد على": "Replying to",
    "يكتب": "is typing",
    "يكتبون": "are typing",
    "يسجل رسالة صوتية": "is recording a voice message",
    "يسجلون رسالة صوتية": "are recording a voice message",
    "عدة أشخاص": "Several people",
    "و": "and",
    "آخر من تحدث": "Recent speakers",
    "الأعضاء المطابقون لـ": "Members matching",
    "تحميل": "Download",
    "يُحذف بعد": "Deleted in",
    "أيام": "days",
    "ملف": "file",
    "الرسالة غير موجودة في العرض الحالي": "The message is not in the current view",
    "فتح صفحة MongoDB": "Open the MongoDB page",
    "لوحة قواعد البيانات": "Database dashboard",
    "رجوع": "Back",
    "المساحة الكلية": "Total space",
    "قاعدة بيانات متصلة بالموقع": "databases connected to the site",
    "عدد المستندات": "Documents",
    "عدد المجموعات": "Collections",
    "الفهارس": "Indexes",
    "حجم البيانات": "Data size",
    "حجم التخزين": "Storage size",
    "متوسط حجم المستند": "Average document size",
    "قطع بيانات الموقع": "Site data chunks",
    "الملفات المحفوظة": "Stored files",
    "نسبة من الداتا الكلية": "Share of total data",
    "محاولات فاشلة": "Failed attempts",
    "متصل منذ": "Connected for",
    "ث": "s",
    "الحد المجاني لكل قاعدة 512MB. أضف روابط جديدة بمتغيرات MONGODB_URI_2 و MONGODB_URI_3 وهكذا بدون حد، والداتا بتتوزع تلقائيا.": "Each free database has a 512MB limit. Add new links with MONGODB_URI_2, MONGODB_URI_3 and so on without a limit; data is spread automatically.",
    "لم أفهم التسجيل حاول مرة أخرى": "I could not understand the recording, please try again",
    "لا يوجد أي مفتاح مضبوط على الخادم": "No key is configured on the server",
    "مفاتيح الذكاء الاصطناعي": "AI keys",
    "مفتاح، ينتقل الموقع للتالي تلقائيا عند تعطل أي مفتاح": "keys, the site switches to the next one automatically when a key fails",
    "جاهز": "Ready",
    "محدود": "Limited",
    "معطل": "Down",
    "إعادة تفعيل الكل": "Re-enable all",
    "مفتاح": "Key",
    "محدود مؤقتا": "Temporarily limited",
    "مفتاح غير صالح": "Invalid key",
    "المفتاح النشط": "Active key",
    "اختبار المفتاح": "Test key",
    "الطلبات المتبقية": "Requests left",
    "الرموز المتبقية": "Tokens left",
    "الطلبات الناجحة": "Successful requests",
    "الطلبات الفاشلة": "Failed requests",
    "إجمالي الطلبات": "Total requests",
    "آخر استخدام": "Last used",
    "آخر رمز استجابة": "Last status code",
    "إعادة المحاولة بعد": "Retry in",
    "أضف مفاتيح جديدة بمتغيرات GROQ_API_KEY_2 و GROQ_API_KEY_3 وهكذا بدون حد.": "Add new keys with GROQ_API_KEY_2, GROQ_API_KEY_3 and so on without a limit.",
    "تمت إعادة تفعيل كل المفاتيح": "All keys were re-enabled",
    "فتح صفحة Groq": "Open the Groq page",
    "الطالب يرسل ملفين كحد أقصى بالرسالة": "Students can send at most 2 files per message",
    "الحد الأقصى 200 ملف بالرسالة": "Maximum 200 files per message",
    "المجلد فاضي": "The folder is empty",
    "جار تجهيز المجلد": "Preparing the folder",
    "المجلد كبير جدا للضغط": "The folder is too large to compress",
    "عرض": "View",
    "ملفات إضافية": "more files",
    "إرفاق مجلد": "Attach a folder"
};
function translate(t) {
    if (LANG !== 'en') {
        return t;
    }
    var m = t.match(/^([^\u0600-\u06FFA-Za-z0-9]*)([\s\S]*?)(\s*)$/);
    if (!m || !m[2]) {
        return t;
    }
    var c = m[2];
    var r = ENGLISH[c];
    var x;
    if (r == null) {
        if (x = c.match(/^(\d+) متصل$/)) {
            r = x[1] + ' online';
        }
        else if (x = c.match(/^جهاز (\d+)$/)) {
            r = 'Device ' + x[1];
        }
        else if (x = c.match(/^شاشة (.*)$/)) {
            r = 'Screen: ' + x[1];
        }
        else if (x = c.match(/^(.*) — رمز الطالب$/)) {
            r = x[1] + ' — Student code';
        }
    }
    return r == null ? t : m[1] + r + m[3];
}

function translateNode(n) {
    if (n.nodeType === 3) {
        var p = n.parentNode;
        if (p && /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)) {
            return;
        }
        var v = translate(n.nodeValue);
        if (v !== n.nodeValue) {
            n.nodeValue = v;
        }
    }
    else if (n.nodeType === 1) {
        if (n.classList && (n.classList.contains('txt') || n.classList.contains('mt') || n.classList.contains('dc') || n.id === 'v5')) {
            return;
        }
        ['placeholder', 'title'].forEach(function (a) {
            if (n.hasAttribute && n.hasAttribute(a)) {
                var v = translate(n.getAttribute(a));
                if (v !== n.getAttribute(a)) {
                    n.setAttribute(a, v);
                }
            }
        });
        for (var c = n.firstChild; c; c = c.nextSibling) {
            translateNode(c);
        }
    }
}

document.querySelectorAll('i[data-i]').forEach(function (e) {
    e.outerHTML = icon(e.dataset.i, +e.dataset.s || 18);
});
if (LANG === 'en') {
    document.title = 'BtecLab';
    translateNode(document.body);
    new MutationObserver(function (ms) {
        ms.forEach(function (m) {
            m.addedNodes.forEach(translateNode);
            if (m.type === 'characterData') {
                translateNode(m.target);
            }
        });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
}

var MGLEAF = 'data:image/png;base64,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';
function mgOpen() {
    $('#mgp').classList.add('open');
    document.body.classList.add('mgo');
    loadDbs();
}

function mgClose() {
    $('#mgp').classList.remove('open');
    document.body.classList.remove('mgo');
}

function mgBytes(n) {
    if (!n) {
        return '0 B';
    }
    if (n < 1024) {
        return n + ' B';
    }
    if (n < 1048576) {
        return (n / 1024).toFixed(1) + ' KB';
    }
    return (n / 1048576).toFixed(1) + ' MB';
}

function mgAgo(t) {
    if (!t) {
        return '—';
    }
    var s = Math.max(0, Math.round((Date.now() - t) / 1000));
    if (s < 60) {
        return s + ' ' + translate('ث');
    }
    if (s < 3600) {
        return Math.round(s / 60) + ' ' + translate('د');
    }
    if (s < 86400) {
        return Math.round(s / 3600) + ' ' + translate('س');
    }
    return Math.round(s / 86400) + ' ' + translate('يوم');
}

function mgBar(used, limit) {
    var pct = limit ? Math.min(100, used / limit * 100) : 0;
    var cls = pct > 90 ? 'bad' : pct > 75 ? 'warn' : '';
    return '<div class="mgbar ' + cls + '"><div class="mgfill" style="width:' + pct.toFixed(2) + '%"></div><i style="left:25%"></i><i style="left:50%"></i><i style="left:75%"></i></div>' +
        '<div class="mgbl"><span>0</span><b dir="ltr">' + used + ' MB · ' + pct.toFixed(1) + '%</b><span dir="ltr">' + limit + ' MB</span></div>';
}

function renderMongo() {
    var box = $('#mgb');
    if (!box || !dbSt || !$('#mgp').classList.contains('open')) {
        return;
    }
    if (!dbSt.configured) {
        box.innerHTML = '<div class="mgc"><h3>MongoDB</h3><p>' + translate('غير مضبوط: البيانات محلية فقط') + '</p></div>';
        return;
    }
    var tot = dbSt.totalUsedMB;
    var cap = dbSt.totalLimitMB;
    var html = '<section class="mgc mgsum"><div class="mgrow"><div><h2>' + translate('المساحة الكلية') + '</h2><p>' + dbSt.shards.length + ' ' + translate('قاعدة بيانات متصلة بالموقع') + '</p></div><div class="mgpills"><span class="mgpill ok">' + dbSt.ok + ' ' + translate('مستقرة') + '</span><span class="mgpill warn">' + dbSt.slow + ' ' + translate('متوسطة') + '</span><span class="mgpill bad">' + dbSt.down + ' ' + translate('متعطلة') + '</span></div></div>' + mgBar(tot, cap) + '</section>';
    html += dbSt.shards.map(function (s) {
        var c = dbCls(s.state);
        var st = s.stats || {};
        var share = tot ? Math.round(s.usedMB / tot * 100) : 0;
        var kv = [
            ['زمن الاستجابة', s.state === 'down' ? '—' : s.ms + ' ms'],
            ['متصل منذ', mgAgo(s.since)],
            ['آخر اتصال ناجح', s.lastOk ? new Date(s.lastOk).toLocaleString(LANG === 'en' ? 'en-GB' : 'ar-JO') : '—'],
            ['عدد المستندات', st.objects || 0],
            ['عدد المجموعات', st.collections || 0],
            ['الفهارس', (st.indexes || 0) + ' · ' + mgBytes(st.indexSize)],
            ['حجم البيانات', mgBytes(st.dataSize)],
            ['حجم التخزين', mgBytes(st.storageSize)],
            ['متوسط حجم المستند', mgBytes(st.avgObjSize)],
            ['قطع بيانات الموقع', s.chunks],
            ['الملفات المحفوظة', s.files],
            ['نسبة من الداتا الكلية', share + '%'],
            ['محاولات فاشلة', s.fails]
        ];
        return '<section class="mgc mgdb ' + c + '"><div class="mgrow"><div class="mgt"><span class="mgdot"></span><div><h3>' + escapeHtml(s.label) + ' <em>' + translate(DB_LBL[s.state] || 'متعطلة') + '</em></h3><p>' + escapeHtml(s.host) + (s.db ? ' / ' + escapeHtml(s.db) : '') + '</p></div></div>' + (c !== 'ok' ? '<button class="mgbtn" type="button" onclick="dbRetry()">' + icon('refresh', 16) + '<span>' + translate('إعادة المحاولة') + '</span></button>' : '') + '</div>' + mgBar(s.usedMB, s.limitMB) +
            (s.error ? '<div class="mgerr">' + escapeHtml(s.error) + '</div>' : '') +
            '<div class="mgkv">' + kv.map(function (x) {
                return '<div><span>' + translate(x[0]) + '</span><b dir="ltr">' + x[1] + '</b></div>';
            }).join('') + '</div></section>';
    }).join('');
    html += '<p class="mgnote">' + translate('الحد المجاني لكل قاعدة 512MB. أضف روابط جديدة بمتغيرات MONGODB_URI_2 و MONGODB_URI_3 وهكذا بدون حد، والداتا بتتوزع تلقائيا.') + '</p>';
    box.innerHTML = html;
}

var gqSt = null;
var gqTimer = null;
var GQ_LBL = { ready: 'جاهز', limited: 'محدود مؤقتا', invalid: 'مفتاح غير صالح', down: 'معطل' };
function gqCls(s) {
    return s === 'ready' ? 'ok' : s === 'limited' ? 'warn' : 'bad';
}

function gqOpen() {
    $('#gqp').classList.add('open');
    document.body.classList.add('mgo');
    loadGroq();
    if (!gqTimer) {
        gqTimer = setInterval(function () {
            if ($('#gqp').classList.contains('open')) {
                loadGroq();
            }
        }, 10000);
    }
}

function gqClose() {
    $('#gqp').classList.remove('open');
    if (!$('#mgp').classList.contains('open')) {
        document.body.classList.remove('mgo');
    }
}

async function loadGroq() {
    var r = await api('/api/admin/ai');
    if (r && r.keys) {
        gqSt = r;
        renderGroq();
    }
}

async function gqTest(i) {
    var r = await api('/api/admin/ai/test', { i: i });
    if (r && r.keys) {
        gqSt = r;
        renderGroq();
    }
}

async function gqReset() {
    var r = await api('/api/admin/ai/reset', {});
    if (r && r.keys) {
        gqSt = r;
        renderGroq();
        toast('تمت إعادة تفعيل كل المفاتيح');
    }
}

function gqBar(left, max) {
    var l = Number(left);
    var m = Number(max);
    if (!m || isNaN(l) || isNaN(m)) {
        return '<div class="mgbar"><div class="mgfill" style="width:0"></div></div><div class="mgbl"><span>—</span></div>';
    }
    var pct = Math.max(0, Math.min(100, l / m * 100));
    var cls = pct < 10 ? 'bad' : pct < 30 ? 'warn' : '';
    return '<div class="mgbar ' + cls + '"><div class="mgfill" style="width:' + pct.toFixed(1) + '%"></div></div><div class="mgbl"><span>0</span><b dir="ltr">' + l + ' / ' + m + '</b><span dir="ltr">' + m + '</span></div>';
}

function renderGroq() {
    var box = $('#gqb');
    if (!box || !gqSt || !$('#gqp').classList.contains('open')) {
        return;
    }
    if (!gqSt.keys.length) {
        box.innerHTML = '<div class="mgc"><h3>Groq</h3><p>' + translate('لا يوجد أي مفتاح مضبوط على الخادم') + '</p></div>';
        return;
    }
    var html = '<section class="mgc mgsum"><div class="mgrow"><div><h2>' + translate('مفاتيح الذكاء الاصطناعي') + '</h2><p>' + gqSt.keys.length + ' ' + translate('مفتاح، ينتقل الموقع للتالي تلقائيا عند تعطل أي مفتاح') + '</p></div><div class="mgpills"><span class="mgpill ok">' + gqSt.ready + ' ' + translate('جاهز') + '</span><span class="mgpill warn">' + gqSt.limited + ' ' + translate('محدود') + '</span><span class="mgpill bad">' + gqSt.bad + ' ' + translate('معطل') + '</span><button class="mgbtn" type="button" onclick="gqReset()">' + icon('refresh', 16) + '<span>' + translate('إعادة تفعيل الكل') + '</span></button></div></div></section>';
    html += gqSt.keys.map(function (k) {
        var c = gqCls(k.state);
        var rl = k.rl || {};
        var kv = [
            ['الطلبات الناجحة', k.ok],
            ['الطلبات الفاشلة', k.fail],
            ['إجمالي الطلبات', k.req],
            ['آخر استخدام', k.last ? mgAgo(k.last) : '—'],
            ['آخر رمز استجابة', k.status || '—'],
            ['إعادة المحاولة بعد', k.retryIn ? k.retryIn + ' ' + translate('ث') : '—']
        ];
        return '<section class="mgc mgdb ' + c + '"><div class="mgrow"><div class="mgt"><span class="mgdot"></span><div><h3>' + translate('مفتاح') + ' ' + (k.id + 1) + ' <em>' + translate(GQ_LBL[k.state] || 'معطل') + '</em>' + (k.active ? ' <em class="gqact">' + translate('المفتاح النشط') + '</em>' : '') + '</h3><p dir="ltr" style="text-align:start">' + escapeHtml(k.masked) + '</p></div></div><button class="mgbtn" type="button" onclick="gqTest(' + k.id + ')">' + icon('refresh', 16) + '<span>' + translate('اختبار المفتاح') + '</span></button></div>' +
            '<div class="gqrl"><div><span>' + translate('الطلبات المتبقية') + '</span>' + gqBar(rl.reqLeft, rl.reqMax) + '</div><div><span>' + translate('الرموز المتبقية') + '</span>' + gqBar(rl.tokLeft, rl.tokMax) + '</div></div>' +
            (k.err ? '<div class="mgerr">' + escapeHtml(k.err) + '</div>' : '') +
            '<div class="mgkv">' + kv.map(function (x) {
                return '<div><span>' + translate(x[0]) + '</span><b dir="ltr">' + x[1] + '</b></div>';
            }).join('') + '</div></section>';
    }).join('');
    html += '<p class="mgnote">' + translate('أضف مفاتيح جديدة بمتغيرات GROQ_API_KEY_2 و GROQ_API_KEY_3 وهكذا بدون حد.') + '</p>';
    box.innerHTML = html;
}

var dbSt = null;
var dbTimer = null;
var DB_LBL = { ok: 'مستقرة', slow: 'متوسطة', down: 'متعطلة', connecting: 'متعطلة' };
function dbCls(s) {
    return s === 'ok' ? 'ok' : s === 'slow' ? 'warn' : 'bad';
}

async function loadDbs() {
    var r = await api('/api/admin/db');
    if (r && r.shards) {
        dbSt = r;
        renderDbs();
        renderMongo();
    }
    if (!dbTimer) {
        dbTimer = setInterval(function () {
            if ($('#mgp').classList.contains('open') && me && me.role === 'admin') {
                loadDbs();
            }
        }, 15000);
    }
}

function renderDbs() {
    var box = $('#dbs');
    if (!box || !dbSt) {
        return;
    }
    $('#dbn').textContent = dbSt.configured ? '(' + dbSt.shards.length + ')' : '';
    if (!dbSt.configured) {
        box.innerHTML = '<div class="dbc"><span class="dot"></span><div><b>MongoDB</b><small>' + translate('غير مضبوط: البيانات محلية فقط') + '</small></div></div>';
        return;
    }
    box.innerHTML = dbSt.shards.map(function (s) {
        var c = dbCls(s.state);
        return '<div class="dbc ' + c + '"><span class="dot"></span><div><b>' + escapeHtml(s.label) + ' · ' + translate(DB_LBL[s.state] || 'متعطلة') + '</b><small>' + escapeHtml(s.host) + ' · ' + (s.state === 'down' ? '—' : s.ms + 'ms') + ' · ' + s.usedMB + ' / ' + s.limitMB + 'MB</small></div>' +
            (c !== 'ok' ? '<button class="btn" type="button" onclick="dbDetails(' + s.id + ')"><span>' + translate('تفاصيل') + '</span></button>' : '') + '</div>';
    }).join('');
}

function dbDetails(i) {
    var s = dbSt.shards.find(function (x) {
        return x.id === i;
    });
    var c = dbCls(s.state);
    var steps = s.state === 'down' ? '<ol class="dbfix"><li>' + translate('تأكد أن رابط الاتصال (MONGODB_URI) صحيح وكلمة المرور بدون رموز خاصة.') + '</li><li>' + translate('من Atlas افتح Network Access وتأكد من السماح للعنوان 0.0.0.0/0.') + '</li><li>' + translate('تأكد أن الكلستر شغال وليس متوقفا (Paused) من لوحة Atlas.') + '</li><li>' + translate('اضغط إعادة المحاولة بعد الإصلاح.') + '</li></ol>' : '<p class="sub">' + translate('القاعدة تعمل لكن أداءها أو مساحتها تحتاج انتباه.') + '</p>';
    gmOpen(s.label + ' · ' + translate(DB_LBL[s.state] || 'متعطلة'), '<div class="dbc ' + c + '"><span class="dot"></span><div><b>' + escapeHtml(s.host) + '</b><small>' + escapeHtml(s.db || '') + '</small></div></div>' +
        '<div class="dbkv"><span>' + translate('الحالة') + '</span><b>' + translate(DB_LBL[s.state] || 'متعطلة') + '</b><span>' + translate('زمن الاستجابة') + '</span><b>' + (s.state === 'down' ? '—' : s.ms + 'ms') + '</b><span>' + translate('المساحة المستخدمة') + '</span><b>' + s.usedMB + ' / ' + s.limitMB + 'MB</b><span>' + translate('آخر اتصال ناجح') + '</span><b>' + (s.lastOk ? new Date(s.lastOk).toLocaleString(LANG === 'en' ? 'en-GB' : 'ar-JO') : '—') + '</b></div>' +
        (s.error ? '<div class="err">' + escapeHtml(s.error) + '</div>' : '') + steps +
        '<div class="sa"><button class="btn" type="button" id="dbretry" onclick="dbRetry()"><i data-i="refresh"></i><span>' + translate('إعادة المحاولة') + '</span></button></div>');
}

async function dbRetry() {
    var b = $('#dbretry');
    if (b) {
        b.disabled = true;
    }
    var r = await api('/api/admin/db/retry', {});
    if (r && r.shards) {
        dbSt = r;
        renderDbs();
        renderMongo();
        closeM('gm');
        var bad = r.shards.filter(function (x) {
            return x.state !== 'ok';
        });
        toast(bad.length ? 'ما زالت هناك قاعدة بيانات فيها مشكلة' : 'كل القواعد مستقرة');
    }
}

var LIBA = 'https://www.btec-school-library.com/books/view/';
var LIB = [
    ["k65", "k", "Level 2 · U1 Using Technology", "التكنولوجيا الحديثة", 65, "it", "g"],
    ["k63", "k", "Level 2 · U1 Using Technology", "Social Media Marketing", 63, "it", "g"],
    ["k68", "k", "Level 2 · U1 Using Technology", "استخدام تكنولوجيا لخدمة لذوي احتياجات الخاصة", 68, "it", "g"],
    ["k60", "k", "Level 2 · U1 Using Technology", "Information Technology", 60, "it", "g"],
    ["k58", "k", "Level 2 · U1 Using Technology", "{مادة أتمتة العمليات التكنولوجية} Technology Processes Automation", 58, "it", "g"],
    ["k67", "k", "Level 2 · U2 Modeling", "MICROSOFT EXCEL 2013", 67, "xl", "rg"],
    ["k66", "k", "Level 2 · U2 Modeling", "MICROSOFT EXCEL 2007", 66, "xl", "rg"],
    ["k64", "k", "Level 2 · U2 Modeling", "office 2013", 64, "xl", "rg"],
    ["k61", "k", "Level 2 · U2 Modeling", "الماكرو في الاكسل", 61, "xl", "rg"],
    ["k59", "k", "Level 2 · U2 Modeling", "Advanced Excel Tutorial", 59, "xl", "rg"],
    ["k57", "k", "Level 2 · U2 Modeling", "Advanced Excel Functions", 57, "xl", "rg"],
    ["k62", "k", "Level 2 · U2 Modeling", "Excel 2010", 62, "xl", "rg"],
    ["k70", "k", "Level 2 · U4 Networking", "Networking for Dummies", 70, "net", "rg"],
    ["k75", "k", "Level 2 · U4 Networking", "الشبكات اللاسلكية", 75, "net", "rg"],
    ["k78", "k", "Level 2 · U4 Networking", "شبكـــــات ( 1 ) LAN", 78, "net", "rg"],
    ["k79", "k", "Level 2 · U4 Networking", "الشَبَكــات", 79, "net", "rg"],
    ["k81", "k", "Level 2 · U4 Networking", "دعم الفني", 81, "net", "rg"],
    ["k72", "k", "Level 2 · U4 Networking", "شبكات المعلومات", 72, "net", "rg"],
    ["k69", "k", "Level 2 · U5 Python", "The Python Book_ The ultimate guide to coding with Python", 69, "py", "rg"],
    ["k71", "k", "Level 2 · U5 Python", "Beginning Programming for Dummies", 71, "py", "rg"],
    ["k73", "k", "Level 2 · U5 Python", "بايثون", 73, "py", "rg"],
    ["k76", "k", "Level 2 · U6 Design", "Digital Colour in Graphic Design", 76, "des", "g"],
    ["k77", "k", "Level 2 · U6 Design", "Drawing Cartoons & Comics for Dummies", 77, "des", "g"],
    ["k80", "k", "Level 2 · U6 Design", "التصميم في الطبيعة", 80, "des", "g"],
    ["k82", "k", "Level 2 · U6 Design", "تعليم التصميم بالفوتوشوب", 82, "des", "g"],
    ["k83", "k", "Level 2 · U6 Design", "Mastering Photoshop for Web Design", 83, "des", "g"],
    ["k84", "k", "Level 2 · U7 Web Programming", "WordPress Web Design For Dummies", 84, "web", "g"],
    ["k85", "k", "Level 2 · U7 Web Programming", "Building a Website for Dummies", 85, "web", "g"],
    ["k87", "k", "Level 2 · U7 Web Programming", "Web Design with HTML and CSS", 87, "web", "g"],
    ["k88", "k", "Level 2 · U7 Web Programming", "Introduction to Website Design and Development", 88, "web", "g"],
    ["k90", "k", "Level 2 · U7 Web Programming", "Web Animation using JavaScript_ Develop & Design", 90, "web", "g"],
    ["k91", "k", "Level 2 · U7 Web Programming", "html & css", 91, "web", "g"],
    ["k89", "k", "Level 2 · U8 Android", "الاندرويد استوديو بالعربي", 89, "mob", "g"],
    ["k86", "k", "Level 2 · U8 Android", "Android Programming Tutorials", 86, "mob", "g"],
    ["k92", "k", "Level 2 · U8 Android", "تعليمات الاساسيات الاندرويد استديو بالعربي باستخدام منصة Android Studio", 92, "mob", "g"],
    ["k95", "k", "Level 2 · U8 Android", "Android Tutorial - Tutorials Point", 95, "mob", "g"],
    ["k97", "k", "Level 2 · U8 Android", "تطوير تطبيقات اندرويد", 97, "mob", "g"],
    ["k93", "k", "Level 2 · U9 Games", "Build your own 2D Game Engine and Create Great Web Games_ Using HTML5, JavaScript, and WebGL", 93, "game", "g"],
    ["k94", "k", "Level 2 · U9 Games", "Game Engine Architecture", 94, "game", "g"],
    ["k98", "k", "Level 2 · U9 Games", "تحديد Vertexes في Transformed", 98, "game", "g"],
    ["k99", "k", "Level 2 · U9 Games", "3D Game Programming", 99, "game", "g"],
    ["k96", "k", "Level 2 · U9 Games", "كتاب تعلم برمجة الألعاب باستخدام محرك الألعاب Unity 3D", 96, "game", "g"],
    ["k324", "k", "Level 2 · Grade 10 · Units 1 and 2", "Units 1 and 2", 324, "btec", "g"],
    ["k100", "k", "Level 3 · U1 Technology Systems", "Information Technology", 100, "it", ""],
    ["k101", "k", "Level 3 · U1 Technology Systems", "مادة أتمتة العمليات التكنولوجية", 101, "it", ""],
    ["k104", "k", "Level 3 · U1 Technology Systems", "استخدام تكنولوجيا المعلومات لذوي الاحتياجات الخاصة", 104, "it", ""],
    ["k106", "k", "Level 3 · U1 Technology Systems", "Social Media Marketing", 106, "it", ""],
    ["k108", "k", "Level 3 · U1 Technology Systems", "التكنولوجيا الحديثة", 108, "it", ""],
    ["k103", "k", "Level 3 · U4 Programming", "Beginning Programming for Dummies", 103, "py", "r"],
    ["k105", "k", "Level 3 · U4 Programming", "بايثون", 105, "py", "r"],
    ["k107", "k", "Level 3 · U4 Programming", "The Python Book_ The ultimate guide to coding with Python", 107, "py", "r"],
    ["k109", "k", "Level 3 · U6 Web Programming", "Introduction to Website Design and Development", 109, "web", ""],
    ["k110", "k", "Level 3 · U6 Web Programming", "Building a Website for Dummies", 110, "web", ""],
    ["k113", "k", "Level 3 · U6 Web Programming", "Web Animation using JavaScript_ Develop & Design", 113, "web", ""],
    ["k114", "k", "Level 3 · U6 Web Programming", "HTML&CSS", 114, "web", ""],
    ["k116", "k", "Level 3 · U6 Web Programming", "WordPress Web Design For Dummies", 116, "web", ""],
    ["k118", "k", "Level 3 · U6 Web Programming", "Web Design with HTML and CSS", 118, "web", ""],
    ["k111", "k", "Level 3 · U7 Mobile Application", "الاندرويد استوديو بالعربي", 111, "mob", ""],
    ["k112", "k", "Level 3 · U7 Mobile Application", "Android Programming Tutorials", 112, "mob", ""],
    ["k115", "k", "Level 3 · U7 Mobile Application", "تعليم اساسيات الاندريود بالعربي", 115, "mob", ""],
    ["k117", "k", "Level 3 · U7 Mobile Application", "تطوير تطبيقات اندرويد", 117, "mob", ""],
    ["k119", "k", "Level 3 · U7 Mobile Application", "Download Android Tutorial", 119, "mob", ""],
    ["k122", "k", "Level 3 · U8 Games", "Build your own 2D Game Engine and Create Great Web Games_ Using HTML5, JavaScript, and WebGL", 122, "game", ""],
    ["k123", "k", "Level 3 · U8 Games", "Game Engine Architecture", 123, "game", ""],
    ["k124", "k", "Level 3 · U8 Games", "تحديد ال Vertexes في Transformed", 124, "game", ""],
    ["k126", "k", "Level 3 · U8 Games", "3D Game Programming", 126, "game", ""],
    ["k120", "k", "Level 3 · U8 Games", "كتاب تعلم برمجة الألعاب باستخدام محرك الألعاب Unity 3D", 120, "game", ""],
    ["k121", "k", "Level 3 · U9 Project Management", "تقنية المدينة(ادارة المشاريع)", 121, "pm", ""],
    ["k125", "k", "Level 3 · U9 Project Management", "Project Management Basics", 125, "pm", ""],
    ["k127", "k", "Level 3 · U9 Project Management", "Practical Project Management", 127, "pm", ""],
    ["k130", "k", "Level 3 · U9 Project Management", "ادارة المشاريع وفق منهجيةPML", 130, "pm", ""],
    ["k131", "k", "Level 3 · U9 Project Management", "Project Management", 131, "pm", ""],
    ["k129", "k", "Level 3 · U11 Cyber Security", "CompTIA Linux + For Cyber Security", 129, "sec", ""],
    ["k132", "k", "Level 3 · U11 Cyber Security", "الحرب السيبرانية", 132, "sec", ""],
    ["k133", "k", "Level 3 · U11 Cyber Security", "Hacking For Dummies, 3rd Edition", 133, "sec", ""],
    ["k128", "k", "Level 3 · U11 Cyber Security", "مقدمة في الأمن السيبراني 0.2", 128, "sec", ""],
    ["k134", "k", "Level 3 · U12 Customer Support", "customer service training 101", 134, "sup", ""],
    ["k136", "k", "Level 3 · U12 Customer Support", "البروتوكول و خدمة الزبائن", 136, "sup", ""],
    ["k139", "k", "Level 3 · U12 Customer Support", "كتاب الدعم الفني الشامل للمنتدٌات", 139, "sup", ""],
    ["k141", "k", "Level 3 · U12 Customer Support", "مشاكل و حلول الرام", 141, "sup", ""],
    ["k144", "k", "Level 3 · U12 Customer Support", "دليل دعم الفني و الصيانة", 144, "sup", ""],
    ["k135", "k", "Level 3 · U21 Artificial Intelligence", "Artificial Intelligence for Dummies", 135, "ai", ""],
    ["k137", "k", "Level 3 · U21 Artificial Intelligence", "Introduction to Artificial Intelligence", 137, "ai", ""],
    ["k138", "k", "Level 3 · U21 Artificial Intelligence", "Artificial Intelligence A Modern Approach (3rd Edition)", 138, "ai", ""],
    ["k140", "k", "Level 3 · U21 Artificial Intelligence", "Artificial Intelligence", 140, "ai", ""],
    ["k142", "k", "Level 3 · U21 Artificial Intelligence", "Machine Learning_ Step-by-Step Guide To Implement Machine Learning Algorithms with Python", 142, "ai", ""],
    ["k143", "k", "Level 3 · U21 Artificial Intelligence", "تربية رقمية", 143, "ai", ""],
    ["k205", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U04 AAB Learning Aim A V01", 205, "btec", "g"],
    ["k214", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U04 AAB Learning Aim A V01 Oct-23 (Arabic)", 214, "btec", "g"],
    ["k221", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U04 AAB Learning Aim BC", 221, "btec", "g"],
    ["k208", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U04 AAB Learning Aim BC V01 Oct-23 (Arabic)", 208, "btec", "g"],
    ["k207", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U05 AAB Learning Aim A V01 Dec-24 (Arabic)", 207, "btec", "g"],
    ["k219", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U05 AAB Learning Aim A V01 Oct-23 (Arabic)", 219, "btec", "g"],
    ["k222", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U05 AAB Learning Aim B,C", 222, "btec", "g"],
    ["k217", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U05 AAB Learning Aim BC V01 Oct-23 (Arabic)", 217, "btec", "g"],
    ["k211", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U06 AAB Learning Aim A V01", 211, "btec", "g"],
    ["k210", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U06 AAB Learning Aim A V01 Oct-23 (Arabic)", 210, "btec", "g"],
    ["k209", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U06 AAB Learning Aim BC", 209, "btec", "g"],
    ["k218", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U06 AAB Learning Aim BC V01 Oct-23 (Arabic)", 218, "btec", "g"],
    ["k223", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U07 AAB Learning Aim A", 223, "btec", "g"],
    ["k226", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U07 AAB Learning Aim BC", 226, "btec", "g"],
    ["k215", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U07 AAB Learning Aim ABC V01 Oct-23 (Arabic)", 215, "btec", "g"],
    ["k224", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U08 AAB Learning Aim A", 224, "btec", "g"],
    ["k216", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U08 AAB Learning Aim A V01 Oct-23 (Arabic)", 216, "btec", "g"],
    ["k225", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U08 AAB Learning Aim BC", 225, "btec", "g"],
    ["k212", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U08 AAB Learning Aim BC V01 Oct-23 (Arabic)", 212, "btec", "g"],
    ["k228", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U09 AAB Learning Aim A", 228, "btec", "g"],
    ["k206", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U09 AAB Learning Aim A V01 Oct-23", 206, "btec", "g"],
    ["k227", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U09 AAB Learning Aim BC", 227, "btec", "g"],
    ["k220", "k", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U09 AAB Learning Aim BC V01 Oct-23 (Arabic)", 220, "btec", "g"],
    ["k240", "k", "Level 3 · Mock Assessment Brief", "Unit 21", 240, "btec", ""],
    ["k232", "k", "Student Books", "IT Volume 1 (Level 2)", 232, "btec", "g"],
    ["k230", "k", "Student Books", "IT Volume 2 (Level 2)", 230, "btec", "g"],
    ["k233", "k", "Student Books", "L3 Information Technology_Volume 1", 233, "btec", ""],
    ["k239", "k", "Student Books", "L3 Information Technology_Volume 2", 239, "btec", ""],
    ["k411", "k", "BTEC · Guides and Policies", "الدليل التعريفي لنظام التعليم التقني المهني", 411, "btec", "g"],
    ["k412", "k", "BTEC · Guides and Policies", "السياسات", 412, "btec", "g"],
    ["w_pytut", "w", "مصدر خارجي · بايثون", "دليل بايثون الرسمي (Python Tutorial)", "https://docs.python.org/3/tutorial/", "py", "rg"],
    ["w_py4e", "w", "مصدر خارجي · بايثون", "Python for Everybody (كتاب ودورة مجانية)", "https://www.py4e.com/", "py", "g"],
    ["w_atbs", "w", "مصدر خارجي · بايثون", "Automate the Boring Stuff with Python (كتاب مجاني)", "https://automatetheboringstuff.com/", "py", "g"],
    ["w_thinkpy", "w", "مصدر خارجي · بايثون", "Think Python 2e (كتاب مجاني)", "https://greenteapress.com/wp/think-python-2e/", "py", ""],
    ["w_cs50p", "w", "مصدر خارجي · بايثون", "CS50: Introduction to Programming with Python", "https://cs50.harvard.edu/python/", "py", "g"],
    ["w_w3py", "w", "مصدر خارجي · بايثون", "W3Schools: Python", "https://www.w3schools.com/python/", "py", "g"],
    ["w_cs50", "w", "مصدر خارجي · برمجة عامة", "CS50: مقدمة في علوم الحاسوب (Harvard)", "https://cs50.harvard.edu/x/", "prog", ""],
    ["w_fcc", "w", "مصدر خارجي · برمجة عامة", "freeCodeCamp: تعلّم البرمجة مجاناً", "https://www.freecodecamp.org/learn", "prog", ""],
    ["w_progit", "w", "مصدر خارجي · برمجة عامة", "Pro Git (كتاب مجاني)", "https://git-scm.com/book/en/v2", "prog", ""],
    ["w_fpb", "w", "مصدر خارجي · برمجة عامة", "قائمة كتب البرمجة المجانية (Free Programming Books)", "https://github.com/EbookFoundation/free-programming-books", "prog", "r"],
    ["w_hsoub", "w", "مصدر خارجي · برمجة عامة", "أكاديمية حسوب: مقالات البرمجة بالعربي", "https://academy.hsoub.com/programming/", "prog", ""],
    ["w_khancs", "w", "مصدر خارجي · برمجة عامة", "Khan Academy: Computing", "https://www.khanacademy.org/computing", "prog", ""],
    ["w_mdn", "w", "مصدر خارجي · ويب", "MDN: تعلّم تطوير الويب", "https://developer.mozilla.org/en-US/docs/Learn_web_development", "web", "rg"],
    ["w_w3html", "w", "مصدر خارجي · ويب", "W3Schools: HTML", "https://www.w3schools.com/html/", "web", "g"],
    ["w_w3css", "w", "مصدر خارجي · ويب", "W3Schools: CSS", "https://www.w3schools.com/css/", "web", "g"],
    ["w_w3js", "w", "مصدر خارجي · ويب", "W3Schools: JavaScript", "https://www.w3schools.com/js/", "web", "g"],
    ["w_eloq", "w", "مصدر خارجي · ويب", "Eloquent JavaScript (كتاب مجاني)", "https://eloquentjavascript.net/", "web", ""],
    ["w_odin", "w", "مصدر خارجي · ويب", "The Odin Project", "https://www.theodinproject.com/", "web", ""],
    ["w_msxl", "w", "مصدر خارجي · إكسل", "مركز مساعدة وتدريب Microsoft Excel", "https://support.microsoft.com/en-us/excel", "xl", "rg"],
    ["w_w3xl", "w", "مصدر خارجي · إكسل", "W3Schools: Excel", "https://www.w3schools.com/excel/", "xl", "g"],
    ["w_xljet", "w", "مصدر خارجي · إكسل", "ExcelJet: دوال وصيغ إكسل", "https://exceljet.net/", "xl", "g"],
    ["w_netacad", "w", "مصدر خارجي · شبكات", "Cisco Networking Academy", "https://www.netacad.com/", "net", "r"],
    ["w_kurose", "w", "مصدر خارجي · شبكات", "Computer Networking: A Top-Down Approach (موقع الكتاب)", "https://gaia.cs.umass.edu/kurose_ross/", "net", ""],
    ["w_android", "w", "مصدر خارجي · أندرويد", "Android Developers: Courses", "https://developer.android.com/courses", "mob", ""],
    ["w_unity", "w", "مصدر خارجي · ألعاب", "Unity Learn", "https://learn.unity.com/", "game", ""],
    ["w_owasp", "w", "مصدر خارجي · أمن سيبراني", "OWASP Top 10", "https://owasp.org/www-project-top-ten/", "sec", ""],
    ["w_mlcc", "w", "مصدر خارجي · ذكاء اصطناعي", "Google Machine Learning Crash Course", "https://developers.google.com/machine-learning/crash-course", "ai", ""],
    ["w_elai", "w", "مصدر خارجي · ذكاء اصطناعي", "Elements of AI", "https://www.elementsofai.com/", "ai", ""],
    ["w_sqlbolt", "w", "مصدر خارجي · قواعد بيانات", "SQLBolt: تعلّم SQL تفاعلياً", "https://sqlbolt.com/", "db", ""],
    ["w_canva", "w", "مصدر خارجي · تصميم", "Canva Design School", "https://www.canva.com/designschool/", "des", "g"],
    ["w_ps", "w", "مصدر خارجي · تصميم", "دليل Adobe Photoshop الرسمي", "https://helpx.adobe.com/photoshop/user-guide.html", "des", "g"],
    ["w_messer", "w", "مصدر خارجي · دعم فني", "Professor Messer: تدريب CompTIA مجاني", "https://www.professormesser.com/", "sup", ""],
    ["w_atl", "w", "مصدر خارجي · إدارة مشاريع", "Atlassian: دليل إدارة المشاريع", "https://www.atlassian.com/agile/project-management", "pm", ""],
    ["w_mslearn", "w", "مصدر خارجي · تكنولوجيا المعلومات", "Microsoft Learn: Training", "https://learn.microsoft.com/en-us/training/", "it", ""],
    ["w_edraak", "w", "مصدر خارجي · تكنولوجيا المعلومات", "إدراك: دورات مجانية بالعربي", "https://www.edraak.org/", "it", ""],
    ["w_pearson", "w", "مصدر خارجي · BTEC", "Pearson: مؤهلات BTEC (الموقع الرسمي)", "https://qualifications.pearson.com/", "btec", "g"]
];
var LIBCATS = [['py', 'بايثون'], ['prog', 'برمجة عامة'], ['web', 'ويب'], ['mob', 'أندرويد'], ['game', 'ألعاب'], ['xl', 'إكسل'], ['net', 'شبكات'], ['sec', 'أمن سيبراني'], ['ai', 'ذكاء اصطناعي'], ['db', 'قواعد بيانات'], ['des', 'تصميم'], ['sup', 'دعم فني'], ['pm', 'إدارة مشاريع'], ['it', 'تكنولوجيا المعلومات'], ['btec', 'BTEC وواجبات']];
var libTab = 'rec';
var libCat = '';
var libSt = { stars: {}, mine: {}, visits: {}, used: {} };
function libUrl(x) {
    return x[1] === 'k' ? LIBA + x[4] : x[4];
}

async function loadLib() {
    var r = await api('/api/lib');
    if (r && r.stars) {
        libSt = r;
        renderLib();
    }
}

function libVisit(id) {
    libSt.visits[id] = (libSt.visits[id] || 0) + 1;
    libSt.used[id] = Date.now();
    api('/api/lib/visit', { id: id });
    setTimeout(renderLib, 300);
}

async function libStar(id) {
    var r = await api('/api/lib/star', { id: id });
    if (r && r.ok) {
        libSt.stars[id] = r.count;
        if (r.mine) {
            libSt.mine[id] = 1;
        }
        else {
            delete libSt.mine[id];
        }
        renderLib();
    }
}

function libAgo(t) {
    var m = Math.round((Date.now() - t) / 60000);
    if (m < 1) {
        return translate('الآن');
    }
    if (m < 60) {
        return m + ' ' + translate('د');
    }
    if (m < 1440) {
        return Math.round(m / 60) + ' ' + translate('س');
    }
    return Math.round(m / 1440) + ' ' + translate('يوم');
}

function renderLib() {
    var q = ($('#lbq').value || '').trim().toLowerCase();
    var sort = $('#lbs').value;
    var tabList = LIB.filter(function (x) {
        if (libTab === 'rec' && x[6].indexOf('r') < 0) {
            return false;
        }
        if (libTab === 'g10' && x[6].indexOf('g') < 0) {
            return false;
        }
        if ((libTab === 'k' || libTab === 'w') && x[1] !== libTab) {
            return false;
        }
        return !q || (x[3] + ' ' + x[2]).toLowerCase().indexOf(q) >= 0;
    });
    var list = libCat ? tabList.filter(function (x) {
        return x[5] === libCat;
    }) : tabList;
    if (sort !== 'def') {
        var get = function (x) {
            return sort === 'used' ? (libSt.used[x[0]] || 0) : sort === 'visits' ? (libSt.visits[x[0]] || 0) : (libSt.stars[x[0]] || 0);
        };
        list = list.map(function (x, i) {
            return [x, i];
        }).sort(function (a, b) {
            return get(b[0]) - get(a[0]) || a[1] - b[1];
        }).map(function (p) {
            return p[0];
        });
    }
    var out = '';
    var last = '';
    list.forEach(function (x) {
        if (sort === 'def' && x[2] !== last) {
            last = x[2];
            out += '<h3 class="lbg">' + escapeHtml(x[2]) + '</h3>';
        }
        var id = x[0];
        var v = libSt.visits[id] || 0;
        var s = libSt.stars[id] || 0;
        var meta = sort === 'used' && libSt.used[id] ? ' · ' + libAgo(libSt.used[id]) : (sort === 'def' ? '' : ' · ' + escapeHtml(x[2]));
        out += '<div class="card bk"><a class="bkl" href="' + escapeHtml(libUrl(x)) + '" target="_blank" rel="noopener noreferrer" onclick="libVisit(\'' + id + '\')"><b>' + escapeHtml(x[3]) + '</b><small>' + translate(x[1] === 'k' ? 'مكتبة كفرنجه' : 'مصدر خارجي') + meta + '</small></a>' +
            '<div class="bkm"><span class="bkv" title="' + translate('زيارات') + '">' + icon('eye', 15) + '<i>' + v + '</i></span><button type="button" class="bks' + (libSt.mine[id] ? ' on' : '') + '" title="' + translate('قيّم بنجمة') + '" onclick="libStar(\'' + id + '\')">' + icon('star', 16) + '<i>' + s + '</i></button></div></div>';
    });
    $('#lbl').innerHTML = out || '<div class="empty"><p>' + translate('لا توجد نتائج') + '</p></div>';
    $('#lbc').textContent = list.length;
    var cnt = {};
    tabList.forEach(function (x) {
        cnt[x[5]] = (cnt[x[5]] || 0) + 1;
    });
    var cur = LIBCATS.find(function (c) {
        return c[0] === libCat;
    });
    $('#lbmt').textContent = translate(cur ? cur[1] : 'كل الأقسام');
    $('#lbp').innerHTML = '<button type="button" class="lbi' + (libCat ? '' : ' on') + '" style="--i:0" onclick="libSetCat(\'\')"><span>' + translate('كل الأقسام') + '</span><em>' + tabList.length + '</em></button>' + LIBCATS.filter(function (c) {
        return cnt[c[0]];
    }).map(function (c, i) {
        return '<button type="button" class="lbi' + (libCat === c[0] ? ' on' : '') + '" style="--i:' + (i + 1) + '" onclick="libSetCat(\'' + c[0] + '\')"><span>' + translate(c[1]) + '</span><em>' + cnt[c[0]] + '</em></button>';
    }).join('');
}

function libSetCat(c) {
    libCat = c;
    libMenu(false);
    renderLib();
}

function libMenu(force) {
    var w = $('#lbmw');
    var open = typeof force === 'boolean' ? force : !w.classList.contains('open');
    w.classList.toggle('open', open);
}

document.addEventListener('click', function (e) {
    var w = $('#lbmw');
    if (w && !w.contains(e.target)) {
        w.classList.remove('open');
    }
});



$('#lbq').oninput = renderLib;
$('#lbs').onchange = renderLib;
segTabs('lbt', function (v) {
    libTab = v;
    renderLib();
});
renderLib();
$('#lapm').innerHTML = lapHtml();
$('#mgleaf').src = MGLEAF;
$('#mgleaf2').src = MGLEAF;
$('#gqlogo').src = '/ai-logo';
$('#gqlogo2').src = '/ai-logo';
loadCap();
boot();
