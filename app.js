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
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>'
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
        el.appendChild(a);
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
        if (postFiles.length < 20) {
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
        var pic = /^image\//.test(f.type) ? '<img class="tp" src="' + URL.createObjectURL(f) + '" alt="">' : fileBadge(f.name);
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

function chatMedia(x) {
    var e = x.name.split('.').pop().toLowerCase();
    var u = '/file/' + x.id;
    if (IMG.indexOf(e) > -1) {
        return '<a href="' + u + '" target="_blank" rel="noopener"><img class="cimg" loading="lazy" src="' + u + '" alt=""></a>';
    }
    if (VID.indexOf(e) > -1) {
        return '<video class="cvid" controls playsinline preload="metadata" src="' + u + '"></video>';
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
    needPdf().then(function (lib) {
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
    fetch('/file/' + c.dataset.id, {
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

function loadThumbs(root) {
    (root || document).querySelectorAll('.docc:not([data-t])').forEach(function (c) {
        c.dataset.t = '1';
        if (c.dataset.ext === 'pdf') {
            pdfThumb(c);
        }
        else if (c.dataset.ext === 'txt') {
            txtThumb(c);
        }
    });
}

function msgEl(m) {
    var mine = m.byId === me.id;
    var d = document.createElement('div');
    d.className = 'msg ' + (mine ? 'me' : 'ot');
    d.dataset.id = m.id;
    d.style.setProperty('--h', hue(m.byId));
    var acts = '';
    if (mine || me.role === 'admin') {
        acts = '<span class="macts">' + (mine && m.text ? '<button class="ib" type="button" title="تعديل" onclick="editMsg(\'' + m.id + '\')">' + icon('pencil', 14) + '</button>' : '') + '<button class="ib d" type="button" title="حذف" onclick="delMsg(\'' + m.id + '\')">' + icon('trash', 14) + '</button></span>';
    }
    d.innerHTML = ('<div class="mh">' + avatarHtml(m.byId, 26) + '<b class="nmc">' + escapeHtml(m.by) + '</b><span class="tag">' + ROLE_NAMES[m.role] + '</span></div>') + (m.files || []).map(chatMedia).join('') + (m.text ? '<div class="mt" data-raw="' + escapeHtml(m.text) + '">' + linkify(m.text) + '</div>' : '') +
        '<div class="mf"><small class="tm">' + new Date(m.at).toLocaleTimeString(LANG === 'en' ? 'en-GB' : 'ar-JO', { hour: '2-digit', minute: '2-digit' }) + (m.edited ? ' · معدلة' : '') + '</small>' + acts + '</div>';
    return d;
}

function addMsg(m) {
    var c = $('#cl');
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
function stageFiles(list) {
    Array.prototype.forEach.call(list, function (f) {
        if (chatFiles.length < 6) {
            chatFiles.push(f);
        }
    });
    renderTray();
}

function renderTray() {
    var t = $('#ctray');
    t.classList.toggle('hide', !chatFiles.length);
    t.innerHTML = chatFiles.map(function (f, i) {
        var pic = /^image\//.test(f.type) ? '<img class="tp" src="' + URL.createObjectURL(f) + '" alt="">' : fileBadge(f.name);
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
    var r = await api('/api/chat', { text: v, files: ids });
    btn.disabled = false;
    if (r.error) {
        $('#cerr').textContent = r.error;
        return;
    }
    $('#ci').value = '';
    chatFiles = [];
    renderTray();
    $('#cerr').textContent = '';
}

var rec = null;
var recChunks = [];
var recTimer = null;
var recStart = 0;
var recStream = null;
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
        var r = await api('/api/chat', { text: '', files: [id] });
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
    if (e.dataTransfer && e.dataTransfer.files.length) {
        stageFiles(e.dataTransfer.files);
    }
});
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
        b.innerHTML = '<img src="/sad" alt=""><h3>هذه الغرفة تحت الصيانة</h3><p>' + escapeHtml(msg || 'سنعود قريبا') + '</p>';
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

function showMaint(m, loggedIn) {
    if (!m) {
        return;
    }
    maintInfo = m;
    $('#mtm').textContent = m.message;
    $('#mtu').textContent = fmtDT(m.until);
    $('#mto').classList.remove('hide');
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
    toast('الموقع ما زال تحت الصيانة');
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
                return '<li><span class="bd ' + it.k + '">' + (it.k === 'o' ? 'رسمي' : 'إرشاد') + '</span><span class="ct">' + escapeHtml(it.t) + '</span>' +
                    (ed ? '<span class="ia"><button class="ib" type="button" onclick="critDlg(\'edit\',\'' + sec.id + '\',\'' + it.id + '\')">' + icon('pencil', 15) + '</button><button class="ib d" type="button" onclick="critDlg(\'del\',\'' + sec.id + '\',\'' + it.id + '\')">' + icon('trash', 15) + '</button></span>' : '') + '</li>';
            }).join('') +
            (ed ? '<li><button class="btn g" type="button" onclick="critDlg(\'add\',\'' + sec.id + '\')">' + icon('plus', 16) + '<span>إضافة نقطة</span></button></li>' : '') + '</ul></details>';
    }).join('');
}

function critDlg(act, sid, iid) {
    var sec = criteria.find(function (x) {
        return x.id === sid;
    });
    var it = iid ? sec.items.find(function (y) {
        return y.id === iid;
    }) : null;
    var title = act === 'add' ? 'إضافة نقطة' : act === 'edit' ? 'تعديل النقطة' : 'حذف النقطة';
    gmOpen(title + ' — ' + sec.title, (act === 'del' ? '<p class="sub">' + escapeHtml(it.t) + '</p>' : '<label class="fl">النص</label><textarea id="crt" maxlength="800" style="height:9rem">' + (act === 'edit' ? escapeHtml(it.t) : '') + '</textarea>') +
        '<div class="sa"><button class="btn" type="button" onclick="critSend(\'' + act + '\',\'' + sid + '\',\'' + (iid || '') + '\')"><span>' + (me.role === 'admin' ? 'حفظ' : 'إرسال الطلب للأدمن') + '</span></button></div><div class="err" id="cre"></div>');
}

async function critSend(act, sid, iid) {
    var t = act === 'del' ? '' : $('#crt').value;
    var r = await api('/api/criteria/request', {
        action: act, sectionId: sid, itemId: iid, text: t
    });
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

async function askAi() {
    var v = $('#ai').value.trim();
    if (!v) {
        return;
    }
    $('#ai').value = '';
    $('#aierr').textContent = '';
    aiMsg('user', v);
    aiHist.push({ role: 'user', content: v });
    var w = aiMsg('assistant', 'جار التفكير');
    w.classList.add('typing');
    $('#asend').disabled = true;
    var r = await api('/api/ai', { messages: aiHist });
    $('#asend').disabled = false;
    w.remove();
    if (r.error) {
        $('#aierr').textContent = translate(r.error);
        aiHist.pop();
        return;
    }
    aiHist.push({ role: 'assistant', content: r.reply });
    aiMsg('assistant', r.reply);
}

function openAi() {
    $('#aiw').classList.remove('hide');
    var c = $('#al');
    c.scrollTop = c.scrollHeight;
    $('#ai').focus();
}

function closeAi() {
    $('#aiw').classList.add('hide');
}

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !$('#aiw').classList.contains('hide')) {
        closeAi();
    }
});
function clearAi() {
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
clearAi();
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
            deviceId: opt.dev ? { exact: opt.dev } : undefined, noiseSuppression: opt.ns, echoCancellation: opt.ec, autoGainControl: opt.ag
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
        w.className = 'sv';
        w.innerHTML = '<div class="sl"></div><video autoplay playsinline muted controls></video><button class="g" onclick="fs(this)">' + icon('maximize', 14) + '<span>تكبير</span></button>';
        $('#scr').appendChild(w);
    }
    w.querySelector('.sl').textContent = label;
    var v = w.querySelector('video');
    v.srcObject = st;
    v.play().catch(function () { });
    $('#scr').classList.remove('hide');
}

function fs(b) {
    var v = b.parentNode.querySelector('video');
    if (v.requestFullscreen) {
        v.requestFullscreen();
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

function mk(id) {
    var pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
    pcs[id] = pc;
    stream.getTracks().forEach(function (t) {
        pc.addTrack(t, stream);
    });
    if (screen) {
        screen.getTracks().forEach(function (t) {
            pc.addTrack(t, screen);
        });
    }
    pc.onicecandidate = function (e) {
        if (e.candidate) {
            api('/api/voice', {
                t: 'sig', to: id, data: { c: e.candidate }
            });
        }
    };
    pc.ontrack = function (e) {
        var t = e.track;
        if (t.kind === 'audio') {
            var a = document.getElementById('a' + id) || document.createElement('audio');
            a.id = 'a' + id;
            a.autoplay = true;
            a.srcObject = e.streams[0];
            a.muted = deaf;
            if (opt.spk && a.setSinkId) {
                a.setSinkId(opt.spk).catch(function () { });
            }
            document.body.appendChild(a);
            applyVol();
            watch(id, e.streams[0]);
        }
        else {
            addScr(id, 'شاشة ' + ((people[id] || {}).name || ''), e.streams[0]);
        }
    };
    return pc;
}

async function offer(id) {
    var pc = pcs[id];
    if (!pc) {
        return;
    }
    var o = await pc.createOffer();
    await pc.setLocalDescription(o);
    api('/api/voice', {
        t: 'sig', to: id, data: { o: pc.localDescription }
    });
}

async function onSig(from, d) {
    if (!stream) {
        return;
    }
    var fresh = !pcs[from];
    var pc = pcs[from] || mk(from);
    if (d.o) {
        await pc.setRemoteDescription(d.o);
        var a = await pc.createAnswer();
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
    }
    else if (d.c) {
        try {
            await pc.addIceCandidate(d.c);
        }
        catch (e) { }
    }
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
        screen = await navigator.mediaDevices.getDisplayMedia({ video: true });
    }
    catch (e) {
        return;
    }
    screen.getVideoTracks()[0].onended = stopShare;
    addScr(me.id, 'شاشتك', screen);
    $('#shb').className = 'vbtn r';
    await api('/api/voice', {
        t: 'state', room: vRoom, m: muted, d: deaf, s: true
    });
    Object.keys(pcs).forEach(function (id) {
        screen.getTracks().forEach(function (t) {
            pcs[id].addTrack(t, screen);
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

async function toggleVoice() {
    if (stream) {
        leaveVoice();
        return;
    }
    try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        gainN = ctx.createGain();
        gainN.gain.value = opt.gain;
        dest = ctx.createMediaStreamDestination();
        gainN.connect(dest);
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
var LIBA = 'https://www.btec-school-library.com/books/view/';
var LIBB = 'https://btec-jo-support.com/library/unit/2d74757680f15d40e98cd1884344f90379380692a210119afb91c4a1dea6a701:';
var LIBBQ = '?grade=10&major=%D8%AA%D9%83%D9%86%D9%88%D9%84%D9%88%D8%AC%D9%8A%D8%A7+%D8%A7%D9%84%D9%85%D8%B9%D9%84%D9%88%D9%85%D8%A7%D8%AA';
var LIB = [
    ["a", "Level 2 · U1 Using Technology", "التكنولوجيا الحديثة", 65],
    ["a", "Level 2 · U1 Using Technology", "Social Media Marketing", 63],
    ["a", "Level 2 · U1 Using Technology", "استخدام تكنولوجيا لخدمة لذوي احتياجات الخاصة", 68],
    ["a", "Level 2 · U1 Using Technology", "Information Technology", 60],
    ["a", "Level 2 · U1 Using Technology", "{مادة أتمتة العمليات التكنولوجية} Technology Processes Automation", 58],
    ["a", "Level 2 · U2 Modeling", "MICROSOFT EXCEL 2013", 67],
    ["a", "Level 2 · U2 Modeling", "MICROSOFT EXCEL 2007", 66],
    ["a", "Level 2 · U2 Modeling", "office 2013", 64],
    ["a", "Level 2 · U2 Modeling", "الماكرو في الاكسل", 61],
    ["a", "Level 2 · U2 Modeling", "Advanced Excel Tutorial", 59],
    ["a", "Level 2 · U2 Modeling", "Advanced Excel Functions", 57],
    ["a", "Level 2 · U2 Modeling", "Excel 2010", 62],
    ["a", "Level 2 · U4 Networking", "Networking for Dummies", 70],
    ["a", "Level 2 · U4 Networking", "الشبكات اللاسلكية", 75],
    ["a", "Level 2 · U4 Networking", "شبكـــــات ( 1 ) LAN", 78],
    ["a", "Level 2 · U4 Networking", "الشَبَكــات", 79],
    ["a", "Level 2 · U4 Networking", "دعم الفني", 81],
    ["a", "Level 2 · U4 Networking", "شبكات المعلومات", 72],
    ["a", "Level 2 · U5 Python", "The Python Book_ The ultimate guide to coding with Python", 69],
    ["a", "Level 2 · U5 Python", "Beginning Programming for Dummies", 71],
    ["a", "Level 2 · U5 Python", "بايثون", 73],
    ["a", "Level 2 · U6 Design", "Digital Colour in Graphic Design", 76],
    ["a", "Level 2 · U6 Design", "Drawing Cartoons & Comics for Dummies", 77],
    ["a", "Level 2 · U6 Design", "التصميم في الطبيعة", 80],
    ["a", "Level 2 · U6 Design", "تعليم التصميم بالفوتوشوب", 82],
    ["a", "Level 2 · U6 Design", "Mastering Photoshop for Web Design", 83],
    ["a", "Level 2 · U7 Web Programming", "WordPress Web Design For Dummies", 84],
    ["a", "Level 2 · U7 Web Programming", "Building a Website for Dummies", 85],
    ["a", "Level 2 · U7 Web Programming", "Web Design with HTML and CSS", 87],
    ["a", "Level 2 · U7 Web Programming", "Introduction to Website Design and Development", 88],
    ["a", "Level 2 · U7 Web Programming", "Web Animation using JavaScript_ Develop & Design", 90],
    ["a", "Level 2 · U7 Web Programming", "html & css", 91],
    ["a", "Level 2 · U8 Android", "الاندرويد استوديو بالعربي", 89],
    ["a", "Level 2 · U8 Android", "Android Programming Tutorials", 86],
    ["a", "Level 2 · U8 Android", "تعليمات الاساسيات الاندرويد استديو بالعربي باستخدام منصة Android Studio", 92],
    ["a", "Level 2 · U8 Android", "Android Tutorial - Tutorials Point", 95],
    ["a", "Level 2 · U8 Android", "تطوير تطبيقات اندرويد", 97],
    ["a", "Level 2 · U9 Games", "Build your own 2D Game Engine and Create Great Web Games_ Using HTML5, JavaScript, and WebGL", 93],
    ["a", "Level 2 · U9 Games", "Game Engine Architecture", 94],
    ["a", "Level 2 · U9 Games", "تحديد Vertexes في Transformed", 98],
    ["a", "Level 2 · U9 Games", "3D Game Programming", 99],
    ["a", "Level 2 · U9 Games", "كتاب تعلم برمجة الألعاب باستخدام محرك الألعاب Unity 3D", 96],
    ["a", "Level 2 · Grade 10 · Units 1 and 2", "Units 1 and 2", 324],
    ["a", "Level 3 · U1 Technology Systems", "Information Technology", 100],
    ["a", "Level 3 · U1 Technology Systems", "مادة أتمتة العمليات التكنولوجية", 101],
    ["a", "Level 3 · U1 Technology Systems", "استخدام تكنولوجيا المعلومات لذوي الاحتياجات الخاصة", 104],
    ["a", "Level 3 · U1 Technology Systems", "Social Media Marketing", 106],
    ["a", "Level 3 · U1 Technology Systems", "التكنولوجيا الحديثة", 108],
    ["a", "Level 3 · U4 Programming", "Beginning Programming for Dummies", 103],
    ["a", "Level 3 · U4 Programming", "بايثون", 105],
    ["a", "Level 3 · U4 Programming", "The Python Book_ The ultimate guide to coding with Python", 107],
    ["a", "Level 3 · U6 Web Programming", "Introduction to Website Design and Development", 109],
    ["a", "Level 3 · U6 Web Programming", "Building a Website for Dummies", 110],
    ["a", "Level 3 · U6 Web Programming", "Web Animation using JavaScript_ Develop & Design", 113],
    ["a", "Level 3 · U6 Web Programming", "HTML&CSS", 114],
    ["a", "Level 3 · U6 Web Programming", "WordPress Web Design For Dummies", 116],
    ["a", "Level 3 · U6 Web Programming", "Web Design with HTML and CSS", 118],
    ["a", "Level 3 · U7 Mobile Application", "الاندرويد استوديو بالعربي", 111],
    ["a", "Level 3 · U7 Mobile Application", "Android Programming Tutorials", 112],
    ["a", "Level 3 · U7 Mobile Application", "تعليم اساسيات الاندريود بالعربي", 115],
    ["a", "Level 3 · U7 Mobile Application", "تطوير تطبيقات اندرويد", 117],
    ["a", "Level 3 · U7 Mobile Application", "Download Android Tutorial", 119],
    ["a", "Level 3 · U8 Games", "Build your own 2D Game Engine and Create Great Web Games_ Using HTML5, JavaScript, and WebGL", 122],
    ["a", "Level 3 · U8 Games", "Game Engine Architecture", 123],
    ["a", "Level 3 · U8 Games", "تحديد ال Vertexes في Transformed", 124],
    ["a", "Level 3 · U8 Games", "3D Game Programming", 126],
    ["a", "Level 3 · U8 Games", "كتاب تعلم برمجة الألعاب باستخدام محرك الألعاب Unity 3D", 120],
    ["a", "Level 3 · U9 Project Management", "تقنية المدينة(ادارة المشاريع)", 121],
    ["a", "Level 3 · U9 Project Management", "Project Management Basics", 125],
    ["a", "Level 3 · U9 Project Management", "Practical Project Management", 127],
    ["a", "Level 3 · U9 Project Management", "ادارة المشاريع وفق منهجيةPML", 130],
    ["a", "Level 3 · U9 Project Management", "Project Management", 131],
    ["a", "Level 3 · U11 Cyber Security", "CompTIA Linux + For Cyber Security", 129],
    ["a", "Level 3 · U11 Cyber Security", "الحرب السيبرانية", 132],
    ["a", "Level 3 · U11 Cyber Security", "Hacking For Dummies, 3rd Edition", 133],
    ["a", "Level 3 · U11 Cyber Security", "مقدمة في الأمن السيبراني 0.2", 128],
    ["a", "Level 3 · U12 Customer Support", "customer service training 101", 134],
    ["a", "Level 3 · U12 Customer Support", "البروتوكول و خدمة الزبائن", 136],
    ["a", "Level 3 · U12 Customer Support", "كتاب الدعم الفني الشامل للمنتدٌات", 139],
    ["a", "Level 3 · U12 Customer Support", "مشاكل و حلول الرام", 141],
    ["a", "Level 3 · U12 Customer Support", "دليل دعم الفني و الصيانة", 144],
    ["a", "Level 3 · U21 Artificial Intelligence", "Artificial Intelligence for Dummies", 135],
    ["a", "Level 3 · U21 Artificial Intelligence", "Introduction to Artificial Intelligence", 137],
    ["a", "Level 3 · U21 Artificial Intelligence", "Artificial Intelligence A Modern Approach (3rd Edition)", 138],
    ["a", "Level 3 · U21 Artificial Intelligence", "Artificial Intelligence", 140],
    ["a", "Level 3 · U21 Artificial Intelligence", "Machine Learning_ Step-by-Step Guide To Implement Machine Learning Algorithms with Python", 142],
    ["a", "Level 3 · U21 Artificial Intelligence", "تربية رقمية", 143],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U04 AAB Learning Aim A V01", 205],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U04 AAB Learning Aim A V01 Oct-23 (Arabic)", 214],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U04 AAB Learning Aim BC", 221],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U04 AAB Learning Aim BC V01 Oct-23 (Arabic)", 208],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U05 AAB Learning Aim A V01 Dec-24 (Arabic)", 207],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U05 AAB Learning Aim A V01 Oct-23 (Arabic)", 219],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U05 AAB Learning Aim B,C", 222],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U05 AAB Learning Aim BC V01 Oct-23 (Arabic)", 217],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U06 AAB Learning Aim A V01", 211],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U06 AAB Learning Aim A V01 Oct-23 (Arabic)", 210],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U06 AAB Learning Aim BC", 209],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U06 AAB Learning Aim BC V01 Oct-23 (Arabic)", 218],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U07 AAB Learning Aim A", 223],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U07 AAB Learning Aim BC", 226],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U07 AAB Learning Aim ABC V01 Oct-23 (Arabic)", 215],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U08 AAB Learning Aim A", 224],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U08 AAB Learning Aim A V01 Oct-23 (Arabic)", 216],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U08 AAB Learning Aim BC", 225],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U08 AAB Learning Aim BC V01 Oct-23 (Arabic)", 212],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U09 AAB Learning Aim A", 228],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U09 AAB Learning Aim A V01 Oct-23", 206],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U09 AAB Learning Aim BC", 227],
    ["a", "Level 2 · IT Assessment Briefs (AAB)", "L2 IT U09 AAB Learning Aim BC V01 Oct-23 (Arabic)", 220],
    ["a", "Level 3 · Mock Assessment Brief", "Unit 21", 240],
    ["a", "Student Books", "IT Volume 1 (Level 2)", 232],
    ["a", "Student Books", "IT Volume 2 (Level 2)", 230],
    ["a", "Student Books", "L3 Information Technology_Volume 1", 233],
    ["a", "Student Books", "L3 Information Technology_Volume 2", 239],
    ["a", "BTEC · Guides and Policies", "الدليل التعريفي لنظام التعليم التقني المهني", 411],
    ["a", "BTEC · Guides and Policies", "السياسات", 412],
    ["b", "بوابة التميز · الصف العاشر · تكنولوجيا المعلومات", "الوحدة 1 · استخدام تكنولوجيا المعلومات لدعم المعلومات والاتصال في المؤسسات", 1],
    ["b", "بوابة التميز · الصف العاشر · تكنولوجيا المعلومات", "الوحدة 2 · نمذجة البيانات وجداول البيانات", 2],
    ["b", "بوابة التميز · الصف العاشر · تكنولوجيا المعلومات", "الوحدة 4 · مقدمة في الشبكات", 4],
    ["b", "بوابة التميز · الصف العاشر · تكنولوجيا المعلومات", "الوحدة 5 · مقدمة في البرمجة", 5],
    ["b", "بوابة التميز · الصف العاشر · تكنولوجيا المعلومات", "الوحدة 6 · مقدمة في الرسومات الرقمية والتحريك", 6],
    ["b", "بوابة التميز · الصف العاشر · تكنولوجيا المعلومات", "الوحدة 7 · مقدمة في تطوير المواقع الإلكترونية", 7],
    ["b", "بوابة التميز · الصف العاشر · تكنولوجيا المعلومات", "الوحدة 8 · مقدمة في تطوير التطبيقات", 8],
    ["b", "بوابة التميز · الصف العاشر · تكنولوجيا المعلومات", "الوحدة 9 · مقدمة في تصميم ألعاب الحاسوب", 9]
];
var libSrc = 'all';
function renderLib() {
    var q = ($('#lbq').value || '').trim().toLowerCase();
    var out = '';
    var last = '';
    var n = 0;
    LIB.forEach(function (x) {
        if (libSrc !== 'all' && x[0] !== libSrc) {
            return;
        }
        if (q && (x[2] + ' ' + x[1]).toLowerCase().indexOf(q) < 0) {
            return;
        }
        if (x[1] !== last) {
            last = x[1];
            out += '<h3 class="lbg">' + escapeHtml(x[1]) + '</h3>';
        }
        var u = x[0] === 'a' ? LIBA + x[3] : LIBB + x[3] + LIBBQ;
        out += '<a class="card bk" href="' + u + '" target="_blank" rel="noopener noreferrer"><b>' + escapeHtml(x[2]) + '</b><small>' + translate(x[0] === 'a' ? 'مكتبة كفرنجه' : 'بوابة التميز') + '</small></a>';
        n++;
    });
    $('#lbl').innerHTML = out || '<div class="empty"><p>' + translate('لا توجد نتائج') + '</p></div>';
    $('#lbc').textContent = n;
}
$('#lbq').oninput = renderLib;
segTabs('lbt', function (v) {
    libSrc = v;
    renderLib();
});
renderLib();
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
    'المكتبة': 'Library', 'ابحث باسم الكتاب': 'Search by book title', 'الكل': 'All', 'مكتبة كفرنجه': 'Kafranjah library', 'بوابة التميز': 'Excellence portal', 'لا توجد نتائج': 'No results', 'كتب ومراجع تكنولوجيا المعلومات والبرمجة وبيتك، الروابط تفتح الموقع الأصلي': 'IT, programming and BTEC books and references. Links open the original site'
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

loadCap();
boot();
