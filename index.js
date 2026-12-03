'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const dns = require('dns').promises;
const net = require('net');
const GROQ_API_KEY = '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';
const PORT = +process.env.PORT || 3000;
const MAXUP = 300 * 1024 * 1024;
const CHAT_MAX = 100 * 1024 * 1024;
const CHAT_EXT = ['png', 'jpg', 'jpeg', 'gif', 'webp', 'mp4', 'webm', 'mov', 'mp3', 'wav', 'ogg', 'm4a', 'weba', 'pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'txt', 'zip'];
const CAPTCHA = {
    provider: 'none',
    turnstile: { site: '1x00000000000000000000AA', secret: '1x0000000000000000000000000000000AA' },
    recaptcha: { site: '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI', secret: '6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe' }
};
async function verifyCap(token, ip) {
    if (CAPTCHA.provider === 'none') {
        return true;
    }
    if (!token) {
        return false;
    }
    const c = CAPTCHA[CAPTCHA.provider];
    const f = { secret: c.secret, response: String(token) };
    if (ip) {
        f.remoteip = ip;
    }
    try {
        const r = await fetch(CAPTCHA.provider === 'turnstile' ? 'https://challenges.cloudflare.com/turnstile/v0/siteverify' : 'https://www.google.com/recaptcha/api/siteverify', {
            method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(f), signal: AbortSignal.timeout(8000)
        });
        return !!(await r.json()).success;
    }
    catch (e) {
        return null;
    }
}

const DEFAULT_CRITERIA = [
    {
        "id": "s1", "title": "كيف تمنح علامة D", "icon": "award", "items": [
            { "id": "i1", "k": "o", "t": "في BTEC Tech Awards (المستوى 2) تتحقق علامة Distinction بتحقيق جميع معايير Distinction للمستوى 2 [1]" },
            { "id": "i2", "k": "o", "t": "معايير Pass وMerit وDistinction متدرجة والأعلى يبني على الأدنى فلا تتجاوز متطلبات Pass أو Merit [3]" },
            { "id": "i3", "k": "o", "t": "كلمة الأمر تحدد نوع الإجابة Explain توضح كيف ولماذا Apply تطبق في السياق المطلوب Analyse تفحص الأجزاء والعلاقات Evaluate توازن الأدلة وتصل إلى حكم مدعوم [3][2]" },
            { "id": "i4", "k": "g", "t": "Justify اذكر أسباب كل قرار ليعرف المصحح كيف وصلت إلى النتيجة\nAssess اعرض المزايا والعيوب ثم استنتج [4]" }
        ]
    },
    {
        "id": "s2", "title": "الأسلوب العام لأي مشروع بمستوى D", "icon": "check", "items": [
            { "id": "i5", "k": "g", "t": "اقرأ كلمة الأمر في كل معيار وأجب بمستواها بالضبط ولا تكتف بالوصف إذا طلب منك التقييم" },
            { "id": "i6", "k": "g", "t": "لكل قرار أجب عن ماذا اخترت لماذا ما البدائل ما العيوب ما حكمك النهائي" },
            { "id": "i7", "k": "g", "t": "ادعم كلامك بالأدلة لقطات شاشة مشروحة جداول اختبار نتائج حقيقية" },
            { "id": "i8", "k": "g", "t": "اختم كل قسم باستنتاج قصير وأضف قائمة مراجع منسقة [11]" },
            { "id": "i9", "k": "g", "t": "في النهاية راجع عملك مقابل معايير الوحدة كقائمة تحقق قبل التسليم" }
        ]
    },
    {
        "id": "s3", "title": "مشاريع وورد (Word)", "icon": "file", "items": [
            { "id": "i10", "k": "g", "t": "استخدم أنماط العناوين (Heading 1/2/3) وأنشئ فهرسا تلقائيا للمحتويات [5]" },
            { "id": "i11", "k": "g", "t": "أضف ترقيم الصفحات وترويسة وتذييلا وحافظ على تنسيق موحد للخط والمسافات [5]" },
            { "id": "i12", "k": "g", "t": "ضع عنوانا توضيحيا (Caption) لكل جدول وصورة وأشر إليها داخل النص [5]" },
            { "id": "i13", "k": "g", "t": "فضل الجداول والمخططات الواضحة على الفقرات الطويلة وراجع الإملاء واللغة" },
            { "id": "i14", "k": "g", "t": "اختم بمقدمة وخاتمة وتقييم نهائي وقائمة مراجع (Harvard) [11]" }
        ]
    },
    {
        "id": "s4", "title": "مشاريع إكسل (Excel)", "icon": "dash", "items": [
            { "id": "i15", "k": "g", "t": "نظم البيانات في جداول بعناوين أعمدة واضحة وسم الأوراق وجمد صف العناوين [6]" },
            { "id": "i16", "k": "g", "t": "استخدم الدوال المناسبة (SUM, AVERAGE, COUNTIF, IF, VLOOKUP/XLOOKUP) ووضح سبب اختيار كل دالة [6]" },
            { "id": "i17", "k": "g", "t": "أضف التحقق من البيانات (Data Validation) والقوائم المنسدلة والتنسيق الشرطي [6]" },
            { "id": "i18", "k": "g", "t": "اعرض النتائج بمخططات مناسبة بعناوين ومحاور واضحة وافصل المدخلات عن الحسابات" },
            { "id": "i19", "k": "g", "t": "اختبر الحسابات بأمثلة معروفة النتيجة ووثق الاختبار" }
        ]
    },
    {
        "id": "s5", "title": "مشاريع البرمجة", "icon": "code", "items": [
            { "id": "i20", "k": "g", "t": "اكتب كودا نظيفا أسماء واضحة ودوال صغيرة وتعليقات مفيدة والتزم بـ PEP 8 في بايثون [7]" },
            { "id": "i21", "k": "g", "t": "تحقق من مدخلات المستخدم وعالج الأخطاء المتوقعة بدل ترك البرنامج يتوقف" },
            { "id": "i22", "k": "g", "t": "أعد جدول اختبار (مدخل / متوقع / فعلي / النتيجة) مع لقطات شاشة" },
            { "id": "i23", "k": "g", "t": "لا تضع كلمات المرور داخل الكود وراجع أخطر ثغرات الأمان الشائعة [9]\nفي مواقع الويب راع المعايير القياسية [8] وإمكانية الوصول [10]" },
            { "id": "i24", "k": "g", "t": "وثق المشروع بملف README وخطوات التشغيل واختم بتقييم نقاط القوة والقيود وكيف يمكن تطويره" }
        ]
    },
    {
        "id": "s6", "title": "نمذجة البيانات وقواعد البيانات", "icon": "users", "items": [
            { "id": "i25", "k": "g", "t": "ارسم مخطط ERD واضحا يبين الكيانات والعلاقات والمفاتيح الأساسية والأجنبية" },
            { "id": "i26", "k": "g", "t": "أعد قاموس بيانات اسم الحقل ونوعه وحجمه وقيوده" },
            { "id": "i27", "k": "g", "t": "طبق التطبيع (Normalization) حتى الشكل الثالث مع تبرير كل خطوة" },
            { "id": "i28", "k": "g", "t": "أضف قواعد التحقق وسلامة البيانات وقارن بين تصميمين وبرر اختيارك" }
        ]
    },
    {
        "id": "s7", "title": "العروض التقديمية والأدلة", "icon": "monitor", "items": [{ "id": "i29", "k": "g", "t": "فكرة واحدة لكل شريحة وألوان متباينة وصور بجودة جيدة" }, { "id": "i30", "k": "g", "t": "رتب لقطات الشاشة بتسلسل منطقي واشرح كل واحدة بجملة تربطها بالمعيار" }]
    }
];
const DATA_DIR = path.join(__dirname, 'data');
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');
const DB_FILE = path.join(DATA_DIR, 'db.json');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });
const hashPassword = (p, salt) => {
    salt = salt || crypto.randomBytes(16).toString('hex');
    return salt + ':' + crypto.scryptSync(String(p), salt, 32).toString('hex');
};
const verifyPassword = (p, h) => {
    const [sl, x] = String(h || '').split(':');
    if (!x) {
        return false;
    }
    const a = Buffer.from(hashPassword(p, sl).split(':')[1], 'hex');
    const b = Buffer.from(x, 'hex');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
};
let db = fs.existsSync(DB_FILE) ? JSON.parse(fs.readFileSync(DB_FILE, 'utf8')) : {};
db.users = db.users || [];
db.posts = db.posts || [];
db.chat = db.chat || [];
db.files = db.files || {};
db.polls = db.polls || [];
db.log = db.log || [];
db.critReq = db.critReq || [];
db.settings = db.settings || {};
db.settings.rooms = db.settings.rooms || {};
if (!db.criteria) {
    db.criteria = JSON.parse(JSON.stringify(DEFAULT_CRITERIA));
}

db.criteria.forEach(sec => sec.items.forEach(i => {
    i.t = String(i.t).replace(/\s*\n\s*/g, ' ');
}));
db.chat.forEach(m => {
    if (!m.id) {
        m.id = crypto.randomUUID();
    }
});
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const generateCode = () => {
    let c;
    do {
        c = [...crypto.randomBytes(8)].map(x => CODE_ALPHABET[x % 32]).join('');
        c = c.slice(0, 4) + '-' + c.slice(4);
    } while (db.users.some(u => u.code === c));
    return c;
};
const saveDb = () => {
    const t = DB_FILE + '.tmp';
    fs.writeFileSync(t, JSON.stringify(db));
    fs.renameSync(t, DB_FILE);
};
if (!db.users.some(u => u.id === 'u1')) {
    db.users.unshift({
        id: 'u1', name: 'الإدارة', user: 'admin', role: 'admin', ph: hashPassword(process.env.ADMIN_PASS || 'admin123')
    });
    console.log('حساب الأدمن  ->  الاسم admin  |  كلمة المرور ' + (process.env.ADMIN_PASS ? '(من ADMIN_PASS)' : 'admin123  (غيرها بتشغيل الموقع مع ADMIN_PASS)'));
}

else if (process.env.ADMIN_PASS) {
    db.users.find(u => u.id === 'u1').ph = hashPassword(process.env.ADMIN_PASS);
}

db.users.forEach(u => {
    if (u.pass) {
        u.ph = hashPassword(u.pass);
        delete u.pass;
    }
    if (u.role === 'student') {
        delete u.user;
        if (!/^[A-Z2-9]{4}-[A-Z2-9]{4}$/.test(u.code || '')) {
            u.code = generateCode();
        }
    }
});
saveDb();
const sessions = new Map();
const streamClients = new Set();
const voiceRooms = new Map();
const voiceStates = new Map();
const loginFailures = new Map();
const previewCache = new Map();
setInterval(() => {
    const n = Date.now();
    for (const [k, v] of sessions) {
        if (v.exp < n) {
            sessions.delete(k);
        }
    }
    for (const [k, v] of loginFailures) {
        if (n - v.t > 600000) {
            loginFailures.delete(k);
        }
    }
    streamClients.forEach(c => c.res.write(':\n\n'));
}, 25000);
const parseCookies = q => Object.fromEntries((q.headers.cookie || '').split(';').map(s => s.trim().split('=')).filter(a => a[0] && a[1]));
const currentUser = q => {
    const sid = parseCookies(q).sid;
    const x = sessions.get(sid);
    if (!x) {
        return null;
    }
    if (x.exp < Date.now()) {
        sessions.delete(sid);
        return null;
    }
    return db.users.find(u => u.id === x.id);
};
const sendJson = (s, o, c = 200) => {
    s.writeHead(c, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    s.end(JSON.stringify(o));
};
const readJson = (q, max = 300000) => new Promise(r => {
    let b = '';
    let n = 0;
    q.on('data', c => {
        n += c.length;
        if (n > max) {
            q.destroy();
            r({});
            return;
        }
        b += c;
    });
    q.on('end', () => {
        try {
            r(JSON.parse(b || '{}'));
        }
        catch {
            r({});
        }
    });
    q.on('close', () => r({}));
    q.on('error', () => r({}));
});
const broadcast = (o, only) => streamClients.forEach(c => {
    if (!only || c.id === only) {
        c.res.write('data:' + JSON.stringify(o) + '\n\n');
    }
});
const getVoiceRoom = r => {
    if (!voiceRooms.has(r)) {
        voiceRooms.set(r, new Set());
    }
    return voiceRooms.get(r);
};
const voiceList = r => [...getVoiceRoom(r)].map(id => ({ id, st: voiceStates.get(id) || {}, name: (db.users.find(u => u.id === id) || {}).name }));
const broadcastVoice = r => broadcast({ t: 'voice', room: r, list: voiceList(r) });
const publicUser = u => ({
    id: u.id, name: u.name, role: u.role, avatar: u.avatar || ''
});
const adminUser = u => ({
    id: u.id, name: u.name, role: u.role, by: u.by, at: u.at, last: u.last, code: u.role === 'student' ? u.code : undefined
});
const cleanName = x => String(x || '').replace(/\s+/g, ' ').trim().slice(0, 60);
const clientIp = q => q.socket.remoteAddress;
const SAFE_TYPES = {
    mp4: 'video/mp4', webm: 'video/webm', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', m4a: 'audio/mp4', weba: 'audio/webm', pdf: 'application/pdf'
};
const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.google.com https://www.gstatic.com https://www.recaptcha.net https://cdnjs.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.google.com https://recaptcha.google.com https://www.recaptcha.net; connect-src 'self' https://challenges.cloudflare.com https://www.google.com https://www.recaptcha.net; img-src 'self' data: blob: https:; media-src 'self' blob:; style-src 'self' 'unsafe-inline'; worker-src blob: https://cdnjs.cloudflare.com; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
const setSecurityHeaders = s => {
    s.setHeader('X-Content-Type-Options', 'nosniff');
    s.setHeader('X-Frame-Options', 'DENY');
    s.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    s.setHeader('Permissions-Policy', 'microphone=(self), display-capture=(self), camera=(), geolocation=()');
    s.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
};
const isPrivateAddress = a => {
    if (net.isIPv4(a)) {
        const [x, y] = a.split('.').map(Number);
        return x === 10 || x === 127 || x === 0 || (x === 169 && y === 254) || (x === 172 && y >= 16 && y <= 31) || (x === 192 && y === 168) || (x === 100 && y >= 64 && y <= 127) || x >= 224;
    }
    if (net.isIPv6(a)) {
        const z = a.toLowerCase();
        return z === '::1' || z === '::' || /^(fc|fd|fe[89ab]|::ffff:)/.test(z);
    }
    return true;
};
async function checkUrl(u) {
    let x;
    try {
        x = new URL(u);
    }
    catch {
        return null;
    }
    if (!/^https?:$/.test(x.protocol) || x.username || x.password || (x.port && !['80', '443', '8080', '8443'].includes(x.port))) {
        return null;
    }
    const h = x.hostname.replace(/^\[|\]$/g, '');
    let ips;
    try {
        ips = net.isIP(h) ? [h] : (await dns.lookup(h, { all: true })).map(a => a.address);
    }
    catch {
        return null;
    }
    return ips.length && !ips.some(isPrivateAddress) ? x : null;
}

const decodeEntities = t => t.replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const readMeta = (h, k) => {
    const m = h.match(new RegExp('<meta\\s[^>]*(?:property|name)\\s*=\\s*["\']' + k + '["\'][^>]*>', 'i'));
    if (!m) {
        return '';
    }
    const c = m[0].match(/content\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    return c ? decodeEntities(c[1] !== undefined ? c[1] : c[2]) : '';
};
const USER_AGENTS = ['Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36', 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)', 'Twitterbot/1.0'];
async function fetchPage(u, ua) {
    let x = await checkUrl(u);
    for (let i = 0; x && i < 5; i++) {
        const r = await fetch(x, {
            redirect: 'manual', signal: AbortSignal.timeout(7000), headers: { 'User-Agent': ua, 'Accept': 'text/html,application/xhtml+xml', 'Accept-Language': 'ar,en;q=0.8' }
        });
        if (r.status >= 300 && r.status < 400 && r.headers.get('location')) {
            x = await checkUrl(new URL(r.headers.get('location'), x).href);
            continue;
        }
        if (!r.ok || !/html/.test(r.headers.get('content-type') || '')) {
            return { x };
        }
        const rd = r.body.getReader();
        const td = new TextDecoder();
        let h = '';
        let n = 0;
        while (n < 700000) {
            const { done, value } = await rd.read();
            if (done) {
                break;
            }
            n += value.length;
            h += td.decode(value, { stream: true });
            if (/<\/head>/i.test(h)) {
                break;
            }
        }
        rd.cancel().catch(() => { });
        return { x, h };
    }
    return { x };
}

const absoluteUrl = (v, x) => {
    try {
        const u = new URL(v, x).href.replace(/^http:/, 'https:');
        return /^https:/.test(u) ? u : '';
    }
    catch {
        return '';
    }
};
const findIcon = (h, x) => {
    const m = h.match(/<link\s[^>]*rel\s*=\s*["'][^"']*icon[^"']*["'][^>]*>/i);
    if (m) {
        const hr = m[0].match(/href\s*=\s*["']([^"']+)["']/i);
        if (hr) {
            return absoluteUrl(decodeEntities(hr[1]), x);
        }
    }
    return absoluteUrl('/favicon.ico', x);
};
async function preview(u) {
    let res = null;
    for (const ua of USER_AGENTS) {
        let g;
        try {
            g = await fetchPage(u, ua);
        }
        catch {
            continue;
        }
        if (!g.x) {
            return null;
        }
        if (g.h) {
            const h = g.h;
            const t = readMeta(h, 'og:title') || readMeta(h, 'twitter:title') || ((h.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').trim();
            const o = {
                url: g.x.href, title: decodeEntities(t).replace(/\s+/g, ' ').slice(0, 120), desc: (readMeta(h, 'og:description') || readMeta(h, 'twitter:description') || readMeta(h, 'description')).slice(0, 200),
                img: absoluteUrl(readMeta(h, 'og:image') || readMeta(h, 'og:image:url') || readMeta(h, 'twitter:image') || '', g.x), icon: findIcon(h, g.x), site: (readMeta(h, 'og:site_name') || g.x.hostname).slice(0, 60)
            };
            if (o.title || o.img) {
                return o;
            }
            res = res || o;
        }
        else {
            res = res || {
                url: g.x.href, title: '', desc: '', img: '', icon: absoluteUrl('/favicon.ico', g.x), site: g.x.hostname
            };
        }
    }
    return res ? { ...res, title: res.title || res.site } : null;
}

const pollSummary = (x, me) => ({
    id: x.id, title: x.title, by: x.byName, room: x.room, end: x.end, at: x.at, closed: Date.now() >= x.end,
    opts: x.opts.map(o => ({ t: o.t, n: o.v.length })), total: x.opts.reduce((a, o) => a + o.v.length, 0), mine: x.opts.findIndex(o => o.v.includes(me.id))
});
let saveTimer = null;
const saveSoon = () => {
    if (saveTimer) {
        return;
    }
    saveTimer = setTimeout(() => {
        saveTimer = null;
        saveDb();
    }, 1500);
};
const logEv = (type, u, text) => {
    db.log.push({
        id: crypto.randomUUID(), at: Date.now(), type, uid: u ? u.id : '', name: u ? u.name : '', role: u ? u.role : '', text: String(text || '').slice(0, 300)
    });
    if (db.log.length > 3000) {
        db.log.splice(0, db.log.length - 3000);
    }
    saveSoon();
};
const maintActive = () => {
    const m = db.settings.maintenance;
    return m && m.on && m.until > Date.now() ? { message: m.message, until: m.until, at: m.at } : null;
};
const FIXED_ROOMS = [
    ['chat', 'المحادثة العامة'], ['voice', 'الغرفة الصوتية'], ['ai', 'المساعد الذكي'], ['criteria', 'معايير D']
];
const roomList = () => [...FIXED_ROOMS.map(([key, name]) => ({ key, name })), ...db.users.filter(u => u.role !== 'student').map(u => ({ key: 'teacher:' + u.id, name: 'واجبات ' + u.name }))].map(r => ({ ...r, on: !!(db.settings.rooms[r.key] && db.settings.rooms[r.key].on), message: (db.settings.rooms[r.key] || {}).message || '' }));
const critFind = (sid, iid) => {
    const sec = db.criteria.find(x => x.id === sid);
    return sec ? { s: sec, i: iid ? sec.items.find(y => y.id === iid) || null : null } : null;
};
function applyCrit(r) {
    const f = critFind(r.sectionId, r.itemId);
    if (!f) {
        return false;
    }
    if (r.action === 'add') {
        f.s.items.push({ id: 'i' + crypto.randomBytes(4).toString('hex'), k: 'g', t: r.text });
        return true;
    }
    if (!f.i) {
        return false;
    }
    if (r.action === 'edit') {
        f.i.t = r.text;
        return true;
    }
    if (r.action === 'del') {
        f.s.items = f.s.items.filter(y => y !== f.i);
        return true;
    }
    return false;
}

const groqKey = () => (process.env.GROQ_API_KEY || GROQ_API_KEY).trim();
const GROQ_MODELS = ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant'];
const AI_SYSTEM = 'أنت مساعد ذكاء اصطناعي يعمل بواسطة Groq داخل منصة «BtecLab». تحدث بالعربية الواضحة ما لم يطلب المستخدم لغة أخرى. ساعد الطلاب والمعلمين في الدراسة والبرمجة وحل المسائل بإجابات مختصرة ومنظمة، وشجّع الطالب على الفهم بدل الغش. لا تقدم محتوى غير مناسب لبيئة مدرسية ولا تطلب بيانات شخصية. إذا لم تكن متأكدًا فاعترف بذلك.';
const aiHits = new Map();
async function askGroq(history) {
    const key = groqKey();
    if (!key) {
        return { error: 'المساعد غير مفعل لم يتم ضبط مفتاح Groq في الخادم' };
    }
    for (const model of GROQ_MODELS) {
        try {
            const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
                body: JSON.stringify({
                    model, messages: [{ role: 'system', content: AI_SYSTEM }, ...history], temperature: .6, max_tokens: 800
                }), signal: AbortSignal.timeout(30000)
            });
            const j = await r.json().catch(() => ({}));
            if (r.ok && j.choices && j.choices[0]) {
                return { reply: String(j.choices[0].message.content || '').trim(), model };
            }
            if (r.status === 401 || r.status === 403) {
                return { error: 'مفتاح Groq غير صالح' };
            }
            if (r.status === 429) {
                return { error: 'تم تجاوز حد الاستخدام لدى Groq حاول بعد قليل' };
            }
        }
        catch (e) { }
    }
    return { error: 'تعذر ال بمساعد Groq' };
}

const chatView = m => ({ ...m, files: (m.files || []).filter(f => db.files[f]).map(f => ({ id: f, name: db.files[f].name, size: db.files[f].size })) });
function dropFile(f) {
    if (db.files[f] && !db.posts.some(x => x.files.includes(f)) && !db.chat.some(m => (m.files || []).includes(f))) {
        fs.unlink(path.join(UPLOAD_DIR, f), () => { });
        delete db.files[f];
    }
}

function removeChatMsgs(list) {
    const ids = new Set(list.map(m => m.id));
    db.chat = db.chat.filter(m => !ids.has(m.id));
    list.forEach(m => (m.files || []).forEach(dropFile));
}

function dropOldChat() {
    while (db.chat.length > 300) {
        const old = db.chat.shift();
        (old.files || []).forEach(dropFile);
    }
}

const imgRoute = p => ({
    '/logo': [LOGO, 'image/png'], '/hero': [HERO, 'image/jpeg'], '/sad': [SAD, 'image/jpeg'], '/ai-logo': [AILOGO, 'image/png'], '/brand': [BRAND, 'image/png'], '/favicon.ico': [BRAND, 'image/png']
})[p];
async function handleRequest(req, res) {
    const url = new URL(req.url, 'http://x');
    const pathname = url.pathname;
    const user = currentUser(req);
    const isPost = req.method === 'POST';
    if (pathname === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Content-Security-Policy': CSP, 'Cache-Control': 'no-store' });
        return res.end(HTML);
    }
    {
        const im = imgRoute(pathname);
        if (im) {
            res.writeHead(200, { 'Content-Type': im[1], 'Content-Length': im[0].length, 'Cache-Control': 'public, max-age=86400' });
            return res.end(im[0]);
        }
    }
    if (pathname === '/legal') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; frame-ancestors 'none'", 'Cache-Control': 'no-store' });
        return res.end(LEGAL);
    }
    if (pathname === '/api/status') {
        return sendJson(res, { maintenance: maintActive() });
    }
    if (pathname === '/api/captcha') {
        return sendJson(res, { provider: CAPTCHA.provider, site: (CAPTCHA[CAPTCHA.provider] || {}).site || '' });
    }
    if (pathname === '/api/logout') {
        const lu = currentUser(req);
        if (lu) {
            logEv('logout', lu, '');
        }
        sessions.delete(parseCookies(req).sid);
        res.setHeader('Set-Cookie', 'sid=; Path=/; Max-Age=0; HttpOnly; SameSite=Strict');
        return sendJson(res, { ok: 1 });
    }
    if (pathname === '/api/login' && isPost) {
        const data = await readJson(req);
        const k = clientIp(req);
        const f = loginFailures.get(k) || { n: 0, t: Date.now() };
        if (Date.now() - f.t > 600000) {
            f.n = 0;
            f.t = Date.now();
        }
        if (f.n >= 8) {
            return sendJson(res, { error: 'محاولات كثيرة انتظر 10 دقائق' }, 429);
        }
        if (data.accept !== true) {
            return sendJson(res, { error: 'يجب الموافقة على سياسة الخصوصية وشروط الاستخدام' }, 400);
        }
        const ok = await verifyCap(data.cap, k);
        if (ok !== true) {
            return sendJson(res, { error: ok === null ? 'تعذر ال بخدمة التحقق' : 'فشل التحقق أعد المحاولة' }, 400);
        }
        let u;
        if (data.role === 'student') {
            const c = String(data.code || '').trim().toUpperCase();
            u = db.users.find(x => x.role === 'student' && x.code === c);
        }
        else {
            const n = cleanName(data.user).toLowerCase();
            u = db.users.find(x => x.role !== 'student' && String(x.user).toLowerCase() === n && verifyPassword(data.pass, x.ph));
        }
        if (!u) {
            f.n++;
            loginFailures.set(k, f);
            logEv('login_fail', null, (data.role === 'student' ? 'رمز طالب غير صحيح' : 'محاولة باسم ' + cleanName(data.user).slice(0, 40)) + ' | ' + k);
            return sendJson(res, { error: data.role === 'student' ? 'رمز الطالب غير صحيح' : 'الاسم أو كلمة المرور غير صحيحة' }, 401);
        }
        const mt0 = maintActive();
        if (mt0 && u.role !== 'admin') {
            return sendJson(res, { error: 'maintenance', maintenance: mt0 }, 503);
        }
        loginFailures.delete(k);
        u.last = Date.now();
        u.consentAt = Date.now();
        saveDb();
        logEv('login', u, 'دخول من ' + k);
        const sid = crypto.randomBytes(32).toString('hex');
        sessions.set(sid, { id: u.id, exp: Date.now() + 43200000 });
        res.setHeader('Set-Cookie', 'sid=' + sid + '; Path=/; HttpOnly; SameSite=Strict; Max-Age=43200' + (req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : ''));
        return sendJson(res, { ok: 1 });
    }
    if (!user) {
        return sendJson(res, { error: 'unauthorized' }, 401);
    }
    const mt = maintActive();
    if (mt && user.role !== 'admin' && !['/api/me', '/api/logout', '/api/settings', '/api/events'].includes(pathname)) {
        return sendJson(res, { error: 'maintenance', maintenance: mt }, 503);
    }
    const guard = key => {
        const r = db.settings.rooms[key];
        if (r && r.on && user.role !== 'admin') {
            sendJson(res, { error: 'room_maintenance', room: key, message: r.message || '' }, 503);
            return true;
        }
        return false;
    };
    if (pathname === '/api/settings') {
        return sendJson(res, { maintenance: mt, rooms: db.settings.rooms });
    }
    if (pathname === '/api/me') {
        return sendJson(res, { me: publicUser(user), maintenance: mt });
    }
    if (pathname === '/api/people') {
        return sendJson(res, db.users.map(publicUser));
    }
    if (pathname === '/api/avatar' && isPost) {
        const data = await readJson(req);
        const i = data.img;
        if (i === '') {
            delete user.avatar;
        }
        else if (typeof i === 'string' && /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(i) && i.length < 150000) {
            user.avatar = i;
        }
        else {
            return sendJson(res, { error: 'صورة غير صالحة' }, 400);
        }
        saveDb();
        broadcast({ t: 'people' });
        return sendJson(res, { ok: 1 });
    }
    if (pathname === '/api/stats' && user.role !== 'student') {
        return sendJson(res, { students: db.users.filter(x => x.role === 'student').length, teachers: db.users.filter(x => x.role === 'teacher').length, posts: db.posts.filter(x => user.role === 'admin' || x.byId === user.id).length });
    }
    if (pathname === '/api/users' && req.method === 'GET' && user.role !== 'student') {
        return sendJson(res, (user.role === 'admin' ? db.users : db.users.filter(x => x.role === 'student')).map(adminUser));
    }
    if (pathname === '/api/users' && isPost && user.role !== 'student') {
        const data = await readJson(req);
        const name = cleanName(data.name);
        if (name.length < 2) {
            return sendJson(res, { error: 'أدخل الاسم الكامل' }, 400);
        }
        if (user.role === 'admin' && data.role === 'teacher') {
            const pw = String(data.pass || '');
            if (pw.length < 6) {
                return sendJson(res, { error: 'كلمة المرور 6 أحرف على الأقل' }, 400);
            }
            if (db.users.some(x => x.role !== 'student' && String(x.user).toLowerCase() === name.toLowerCase())) {
                return sendJson(res, { error: 'هذا الاسم مسجل مسبقا' }, 400);
            }
            db.users.push({
                id: crypto.randomUUID(), name, user: name, role: 'teacher', ph: hashPassword(pw), by: user.id, at: Date.now()
            });
            saveDb();
            logEv('user_add', user, 'معلم ' + name);
            broadcast({ t: 'people' });
            return sendJson(res, { ok: 1 });
        }
        const code = generateCode();
        db.users.push({
            id: crypto.randomUUID(), name, role: 'student', code, by: user.id, at: Date.now()
        });
        saveDb();
        logEv('user_add', user, 'طالب ' + name);
        broadcast({ t: 'people' });
        return sendJson(res, { ok: 1, code });
    }
    if (pathname.startsWith('/api/users/') && user.role !== 'student') {
        const a = pathname.split('/');
        const id = a[3];
        const tg = db.users.find(x => x.id === id);
        const can = tg && (user.role === 'admin' || tg.role === 'student');
        if (!can) {
            return sendJson(res, { error: 'غير مسموح' }, 403);
        }
        if (req.method === 'DELETE') {
            if (user.role !== 'admin' && tg.by !== user.id) {
                return sendJson(res, { error: 'غير مسموح' }, 403);
            }
            if (id === 'u1') {
                return sendJson(res, { error: 'لا يمكن حذف الأدمن' }, 400);
            }
            logEv('user_del', user, tg.name);
            db.users = db.users.filter(x => x.id !== id);
            for (const [k, v] of sessions) {
                if (v.id === id) {
                    sessions.delete(k);
                }
            }
            saveDb();
            broadcast({ t: 'people' });
            return sendJson(res, { ok: 1 });
        }
        if (isPost && a[4] === 'code' && tg.role === 'student') {
            tg.code = generateCode();
            saveDb();
            logEv('code_new', user, tg.name);
            return sendJson(res, { ok: 1, code: tg.code });
        }
        if (isPost && a[4] === 'pass' && user.role === 'admin' && tg.role !== 'student') {
            const data = await readJson(req);
            const pw = String(data.pass || '');
            if (pw.length < 6) {
                return sendJson(res, { error: 'كلمة المرور 6 أحرف على الأقل' }, 400);
            }
            tg.ph = hashPassword(pw);
            for (const [k, v] of sessions) {
                if (v.id === id) {
                    sessions.delete(k);
                }
            }
            saveDb();
            logEv('pass_reset', user, tg.name);
            return sendJson(res, { ok: 1 });
        }
    }
    const rk = url.searchParams.get('room');
    if ((pathname === '/api/posts' || pathname === '/api/polls') && req.method === 'GET' && rk && guard('teacher:' + rk)) {
        return;
    }
    if ((pathname === '/api/posts' || pathname === '/api/polls') && isPost && guard('teacher:' + user.id)) {
        return;
    }
    if (pathname.startsWith('/api/criteria') && req.method === 'GET' && guard('criteria')) {
        return;
    }
    if (pathname === '/api/posts' && req.method === 'GET') {
        return sendJson(res, db.posts.filter(x => x.byId === url.searchParams.get('room')).map(x => ({ ...x, files: x.files.filter(f => db.files[f]).map(f => ({ id: f, ...db.files[f] })) })));
    }
    if (pathname === '/api/posts' && isPost && user.role !== 'student') {
        const data = await readJson(req);
        const t = String(data.title || '').trim().slice(0, 120);
        if (!t) {
            return sendJson(res, { error: 'اكتب عنوانا' }, 400);
        }
        db.posts.unshift({
            id: crypto.randomUUID(), by: user.name, byId: user.id, title: t, text: String(data.text || '').slice(0, 5000), files: (Array.isArray(data.files) ? data.files : []).filter(f => db.files[f]).slice(0, 20), at: Date.now()
        });
        saveDb();
        logEv('post_add', user, t);
        broadcast({ t: 'post' });
        return sendJson(res, { ok: 1 });
    }
    if (pathname.startsWith('/api/posts/') && req.method === 'DELETE') {
        const x = db.posts.find(z => z.id === pathname.split('/')[3]);
        if (x && (user.role === 'admin' || x.byId === user.id)) {
            db.posts = db.posts.filter(z => z !== x);
            saveDb();
            logEv('post_del', user, x.title);
            broadcast({ t: 'post' });
        }
        return sendJson(res, { ok: 1 });
    }
    if (pathname === '/api/upload' && req.method === 'PUT') {
        const forChat = url.searchParams.get('chat') === '1';
        const limit = forChat ? CHAT_MAX : MAXUP;
        const tooBig = 'الملف كبير جدا (الحد ' + (forChat ? '100' : '300') + 'MB)';
        if (forChat && guard('chat')) {
            req.resume();
            return;
        }
        if (user.role === 'student' && !forChat) {
            req.resume();
            return sendJson(res, { error: 'غير مسموح' }, 403);
        }
        if ((+req.headers['content-length'] || 0) > limit) {
            req.resume();
            return sendJson(res, { error: tooBig }, 413);
        }
        let name = 'file';
        try {
            name = decodeURIComponent(req.headers['x-name'] || 'file');
        }
        catch { }
        name = name.replace(/[\x00-\x1f\\\/]/g, '').slice(0, 150) || 'file';
        if (forChat && !CHAT_EXT.includes(name.split('.').pop().toLowerCase())) {
            req.resume();
            return sendJson(res, { error: 'نوع الملف غير مسموح' }, 400);
        }
        const id = crypto.randomUUID();
        const fp = path.join(UPLOAD_DIR, id);
        const ws = fs.createWriteStream(fp);
        let n = 0;
        let bad = false;
        req.on('data', c => {
            n += c.length;
            if (n > limit && !bad) {
                bad = true;
                req.unpipe(ws);
                ws.destroy();
                fs.unlink(fp, () => { });
                sendJson(res, { error: tooBig }, 413);
            }
        });
        req.pipe(ws);
        ws.on('finish', () => {
            if (bad) {
                return;
            }
            db.files[id] = { name, size: n, by: user.id };
            saveDb();
            logEv('upload', user, name + (forChat ? ' (شات)' : ''));
            sendJson(res, { id });
        });
        ws.on('error', () => { });
        return;
    }
    if (pathname.startsWith('/file/')) {
        const id = pathname.slice(6);
        if (!/^[0-9a-f-]{36}$/.test(id) || !db.files[id]) {
            return sendJson(res, { error: 'غير موجود' }, 404);
        }
        const f = db.files[id];
        const fp = path.join(UPLOAD_DIR, id);
        if (!fs.existsSync(fp)) {
            return sendJson(res, { error: 'غير موجود' }, 404);
        }
        const ext = f.name.split('.').pop().toLowerCase();
        const st = fs.statSync(fp);
        const dl = url.searchParams.get('dl') || !SAFE_TYPES[ext];
        const h = {
            'Content-Type': SAFE_TYPES[ext] || 'application/octet-stream', 'Cache-Control': 'private, max-age=3600', 'Accept-Ranges': 'bytes',
            'Content-Disposition': dl ? "attachment; filename*=UTF-8''" + encodeURIComponent(f.name) : 'inline'
        };
        if (ext !== 'pdf') {
            h['Content-Security-Policy'] = "sandbox; default-src 'none'";
        }
        let a = 0;
        let b = st.size - 1;
        let c = 200;
        const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
        if (m && (m[1] || m[2])) {
            a = m[1] ? +m[1] : st.size - +m[2];
            if (m[1] && m[2]) {
                b = Math.min(+m[2], b);
            }
            if (a < 0) {
                a = 0;
            }
            if (a > b || a >= st.size) {
                res.writeHead(416, { 'Content-Range': 'bytes */' + st.size });
                return res.end();
            }
            c = 206;
            h['Content-Range'] = 'bytes ' + a + '-' + b + '/' + st.size;
        }
        h['Content-Length'] = b - a + 1;
        res.writeHead(c, h);
        return fs.createReadStream(fp, { start: a, end: b }).pipe(res);
    }
    if (pathname === '/api/polls' && req.method === 'GET') {
        return sendJson(res, db.polls.filter(x => x.room === url.searchParams.get('room')).map(x => pollSummary(x, user)));
    }
    if (pathname === '/api/polls' && isPost && user.role !== 'student') {
        const data = await readJson(req);
        const t = String(data.title || '').trim().slice(0, 120);
        const opts = (Array.isArray(data.opts) ? data.opts : []).map(o => String(o || '').trim().slice(0, 80)).filter(Boolean).slice(0, 8);
        const mins = Math.min(10080, Math.max(1, Math.floor(+data.mins || 0)));
        if (!t) {
            return sendJson(res, { error: 'اكتب عنوان التصويت' }, 400);
        }
        if (opts.length < 2) {
            return sendJson(res, { error: 'أضف خيارين على الأقل' }, 400);
        }
        if (!mins) {
            return sendJson(res, { error: 'حدد مدة التصويت' }, 400);
        }
        db.polls.unshift({
            id: crypto.randomUUID(), room: user.id, byName: user.name, title: t, opts: opts.map(o => ({ t: o, v: [] })), at: Date.now(), end: Date.now() + mins * 60000
        });
        db.polls = db.polls.slice(0, 200);
        saveDb();
        logEv('poll_add', user, t);
        broadcast({ t: 'poll' });
        return sendJson(res, { ok: 1 });
    }
    if (pathname.startsWith('/api/polls/')) {
        const a = pathname.split('/');
        const x = db.polls.find(z => z.id === a[3]);
        if (!x) {
            return sendJson(res, { error: 'غير موجود' }, 404);
        }
        if (req.method === 'DELETE') {
            if (user.role === 'admin' || x.room === user.id) {
                db.polls = db.polls.filter(z => z !== x);
                saveDb();
                logEv('poll_del', user, x.title);
                broadcast({ t: 'poll' });
            }
            return sendJson(res, { ok: 1 });
        }
        if (isPost && a[4] === 'vote') {
            const data = await readJson(req);
            const i = Math.floor(+data.opt);
            if (Date.now() >= x.end) {
                return sendJson(res, { error: 'انتهى وقت التصويت' }, 400);
            }
            if (!(i >= 0 && i < x.opts.length)) {
                return sendJson(res, { error: 'خيار غير صالح' }, 400);
            }
            x.opts.forEach(o => {
                o.v = o.v.filter(id => id !== user.id);
            });
            x.opts[i].v.push(user.id);
            saveDb();
            logEv('vote', user, x.title + ' ← ' + x.opts[i].t);
            broadcast({ t: 'poll' });
            return sendJson(res, { ok: 1 });
        }
    }
    if (pathname.startsWith('/api/chat') && guard('chat')) {
        return;
    }
    if (pathname === '/api/chat' && req.method === 'GET') {
        return sendJson(res, db.chat.slice(-100).map(chatView));
    }
    if (pathname === '/api/chat' && isPost) {
        const data = await readJson(req);
        const t = String(data.text || '').trim();
        const ids = (Array.isArray(data.files) ? data.files : []).filter(f => db.files[f] && db.files[f].by === user.id).slice(0, 6);
        if (!t && !ids.length) {
            return sendJson(res, { ok: 1 });
        }
        const m = {
            id: crypto.randomUUID(), by: user.name, byId: user.id, role: user.role, text: t.slice(0, 1000), files: ids, at: Date.now()
        };
        db.chat.push(m);
        dropOldChat();
        saveDb();
        logEv('chat', user, t.slice(0, 120) + (ids.length ? ' [+' + ids.length + ' ملف]' : ''));
        broadcast({ t: 'chat', m: chatView(m) });
        return sendJson(res, { ok: 1 });
    }
    if (pathname === '/api/preview') {
        const u = url.searchParams.get('url') || '';
        const hit = previewCache.get(u);
        if (hit && hit.e > Date.now()) {
            return sendJson(res, hit.v || {});
        }
        let r = null;
        try {
            r = await preview(u);
        }
        catch { }
        previewCache.set(u, { v: r, e: Date.now() + (r ? 3600000 : 60000) });
        if (previewCache.size > 300) {
            previewCache.delete(previewCache.keys().next().value);
        }
        return sendJson(res, r || {});
    }
    if (pathname === '/api/chat/clear' && isPost && user.role === 'admin') {
        const data = await readJson(req);
        const n = Math.min(500, Math.floor(+data.count || 0));
        if (!(n >= 1)) {
            return sendJson(res, { error: 'حدد عدد الرسائل' }, 400);
        }
        const pick = [];
        for (let i = db.chat.length - 1; i >= 0 && pick.length < n; i--) {
            if (!data.userId || db.chat[i].byId === data.userId) {
                pick.push(db.chat[i]);
            }
        }
        removeChatMsgs(pick);
        saveDb();
        const who = data.userId ? (db.users.find(u => u.id === data.userId) || {}).name : '';
        logEv('chat_clear', user, 'حذف ' + pick.length + ' رسالة' + (who ? ' للمستخدم ' + who : ''));
        broadcast({ t: 'chatDel', ids: pick.map(m => m.id) });
        return sendJson(res, { ok: 1, removed: pick.length });
    }
    if (pathname.startsWith('/api/chat/')) {
        const id = pathname.split('/')[3];
        const m = db.chat.find(x => x.id === id);
        if (!m) {
            return sendJson(res, { error: 'غير موجود' }, 404);
        }
        if (req.method === 'PATCH') {
            if (m.byId !== user.id) {
                return sendJson(res, { error: 'غير مسموح' }, 403);
            }
            const data = await readJson(req);
            const t = String(data.text || '').trim().slice(0, 1000);
            if (!t) {
                return sendJson(res, { error: 'الرسالة فارغة' }, 400);
            }
            m.text = t;
            m.edited = true;
            saveDb();
            logEv('chat_edit', user, t.slice(0, 120));
            broadcast({ t: 'chatEdit', m: chatView(m) });
            return sendJson(res, { ok: 1 });
        }
        if (req.method === 'DELETE') {
            if (m.byId !== user.id && user.role !== 'admin') {
                return sendJson(res, { error: 'غير مسموح' }, 403);
            }
            removeChatMsgs([m]);
            saveDb();
            logEv('chat_del', user, (m.byId === user.id ? '' : 'رسالة ' + m.by + ': ') + String(m.text).slice(0, 100));
            broadcast({ t: 'chatDel', ids: [id] });
            return sendJson(res, { ok: 1 });
        }
    }
    if (pathname === '/api/ai' && isPost) {
        if (guard('ai')) {
            return;
        }
        const data = await readJson(req);
        const now = Date.now();
        const hits = (aiHits.get(user.id) || []).filter(t => now - t < 600000);
        if (hits.length >= 20) {
            return sendJson(res, { error: 'عدد كبير من الأسئلة انتظر قليلا ثم حاول' }, 429);
        }
        const hist = (Array.isArray(data.messages) ? data.messages : []).filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string').slice(-12).map(m => ({ role: m.role, content: m.content.slice(0, 2000) }));
        if (!hist.length || hist[hist.length - 1].role !== 'user') {
            return sendJson(res, { error: 'اكتب سؤالا أولا' }, 400);
        }
        hits.push(now);
        aiHits.set(user.id, hits);
        const r = await askGroq(hist);
        logEv('ai', user, 'سؤال ' + hist[hist.length - 1].content.slice(0, 200) + (r.error ? ' | ' + r.error : ''));
        return sendJson(res, r, r.error ? 502 : 200);
    }
    if (pathname === '/api/criteria' && req.method === 'GET') {
        return sendJson(res, db.criteria);
    }
    if (pathname === '/api/criteria/request' && isPost && user.role !== 'student') {
        const data = await readJson(req);
        const act = String(data.action || '');
        const text = String(data.text || '').replace(/\s*\n\s*/g, ' ').trim().slice(0, 800);
        const f = critFind(data.sectionId, data.itemId);
        if (!['add', 'edit', 'del'].includes(act) || !f) {
            return sendJson(res, { error: 'طلب غير صالح' }, 400);
        }
        if (act !== 'del' && text.length < 2) {
            return sendJson(res, { error: 'اكتب النص' }, 400);
        }
        if (act !== 'add' && !f.i) {
            return sendJson(res, { error: 'النقطة غير موجودة' }, 400);
        }
        const r = {
            id: crypto.randomUUID(), by: user.id, byName: user.name, at: Date.now(), action: act, sectionId: data.sectionId, sectionTitle: f.s.title, itemId: data.itemId || '', old: f.i ? f.i.t : '', text, status: 'pending'
        };
        if (user.role === 'admin') {
            applyCrit(r);
            r.status = 'approved';
            r.decidedBy = user.name;
            db.critReq.unshift(r);
            db.critReq = db.critReq.slice(0, 200);
            saveDb();
            logEv('crit_ok', user, 'تعديل مباشر ' + f.s.title);
            broadcast({ t: 'crit' });
            return sendJson(res, { ok: 1, applied: true });
        }
        db.critReq.unshift(r);
        db.critReq = db.critReq.slice(0, 200);
        saveDb();
        logEv('crit_req', user, (act === 'add' ? 'إضافة' : act === 'edit' ? 'تعديل' : 'حذف') + ' في «' + f.s.title + '»');
        broadcast({ t: 'critreq' });
        return sendJson(res, { ok: 1 });
    }
    if (pathname === '/api/criteria/requests' && req.method === 'GET' && user.role !== 'student') {
        return sendJson(res, db.critReq.filter(r => user.role === 'admin' || r.by === user.id));
    }
    if (pathname.startsWith('/api/criteria/requests/') && isPost && user.role === 'admin') {
        const a = pathname.split('/');
        const r = db.critReq.find(x => x.id === a[4]);
        if (!r || r.status !== 'pending') {
            return sendJson(res, { error: 'الطلب غير موجود أو تمت معالجته' }, 404);
        }
        if (a[5] === 'approve') {
            r.status = applyCrit(r) ? 'approved' : 'invalid';
        }
        else if (a[5] === 'reject') {
            r.status = 'rejected';
        }
        else {
            return sendJson(res, { error: '404' }, 404);
        }
        r.decidedBy = user.name;
        r.decidedAt = Date.now();
        saveDb();
        logEv(r.status === 'approved' ? 'crit_ok' : 'crit_no', user, r.byName + ': ' + r.sectionTitle);
        broadcast({ t: 'crit' });
        return sendJson(res, { ok: 1, status: r.status });
    }
    if (pathname.startsWith('/api/admin/') && user.role === 'admin') {
        if (pathname === '/api/admin/log') {
            const type = (url.searchParams.get('type') || '').split(',').filter(Boolean);
            const qs = (url.searchParams.get('q') || '').trim().toLowerCase();
            const lim = Math.min(1000, +url.searchParams.get('limit') || 200);
            return sendJson(res, db.log.filter(e => (!type.length || type.includes(e.type)) && (!qs || (e.name + ' ' + e.text).toLowerCase().includes(qs))).slice(-lim).reverse());
        }
        if (pathname === '/api/admin/rooms' && req.method === 'GET') {
            return sendJson(res, roomList());
        }
        if (pathname === '/api/admin/rooms' && isPost) {
            const data = await readJson(req);
            const key = String(data.key || '');
            const r = roomList().find(x => x.key === key);
            if (!r) {
                return sendJson(res, { error: 'غرفة غير معروفة' }, 400);
            }
            if (data.on) {
                db.settings.rooms[key] = { on: true, message: String(data.message || '').slice(0, 200) };
            }
            else {
                delete db.settings.rooms[key];
            }
            saveDb();
            logEv('room_maint', user, (data.on ? 'تفعيل' : 'إيقاف') + ' الصيانة ' + r.name);
            broadcast({ t: 'settings' });
            return sendJson(res, { ok: 1 });
        }
        if (pathname === '/api/admin/maintenance' && isPost) {
            const data = await readJson(req);
            if (data.on === false) {
                db.settings.maintenance = null;
                saveDb();
                logEv('maint', user, 'إيقاف صيانة الموقع');
                broadcast({ t: 'settings' });
                return sendJson(res, { ok: 1 });
            }
            const msg = String(data.message || '').trim().slice(0, 500);
            const until = Math.floor(+data.until || 0);
            if (msg.length < 3) {
                return sendJson(res, { error: 'اكتب رسالة توضيحية للمستخدمين' }, 400);
            }
            if (!(until > Date.now() + 30000 && until < Date.now() + 30 * 86400000)) {
                return sendJson(res, { error: 'حدد وقت انتهاء الصيانة' }, 400);
            }
            db.settings.maintenance = {
                on: true, message: msg, at: Date.now(), until, by: user.name
            };
            saveDb();
            logEv('maint', user, 'تفعيل صيانة الموقع حتى ' + new Date(until).toLocaleString('ar-JO') + ': ' + msg.slice(0, 120));
            broadcast({ t: 'settings' });
            return sendJson(res, { ok: 1 });
        }
        if (pathname === '/api/admin/reset' && isPost) {
            const data = await readJson(req);
            const w = data.what;
            const t = String(data.teacherId || 'all');
            const all = t === 'all';
            let n = 0;
            if (w === 'chat') {
                n = db.chat.length;
                removeChatMsgs([...db.chat]);
                broadcast({ t: 'chatDel', all: 1 });
            }
            else if (w === 'posts') {
                const gone = db.posts.filter(x => all || x.byId === t);
                n = gone.length;
                db.posts = db.posts.filter(x => !gone.includes(x));
                gone.forEach(x => x.files.forEach(dropFile));
                broadcast({ t: 'post' });
            }
            else if (w === 'polls') {
                const gone = db.polls.filter(x => all || x.room === t);
                n = gone.length;
                db.polls = db.polls.filter(x => !gone.includes(x));
                broadcast({ t: 'poll' });
            }
            else if (w === 'log') {
                n = db.log.length;
                db.log = [];
            }
            else {
                return sendJson(res, { error: 'خيار غير معروف' }, 400);
            }
            saveDb();
            logEv('reset', user, w + ' (' + (all ? 'الكل' : ((db.users.find(u => u.id === t) || {}).name || '')) + ') : ' + n);
            return sendJson(res, { ok: 1, removed: n });
        }
    }
    if (pathname === '/api/events') {
        res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', 'X-Accel-Buffering': 'no' });
        const c = { id: user.id, res: res };
        streamClients.add(c);
        res.write(':ok\n\n');
        req.on('close', () => {
            streamClients.delete(c);
            if (![...streamClients].some(x => x.id === user.id)) {
                voiceRooms.forEach((set, r) => {
                    if (set.delete(user.id)) {
                        voiceStates.delete(user.id);
                        broadcastVoice(r);
                    }
                });
            }
        });
        return;
    }
    if (pathname === '/api/voice' && guard('voice')) {
        return;
    }
    if (pathname === '/api/voice' && isPost) {
        const data = await readJson(req);
        const r = String(data.room || 'main');
        if (data.t === 'list') {
            return sendJson(res, { list: voiceList(r) });
        }
        if (data.t === 'state') {
            if (getVoiceRoom(r).has(user.id)) {
                voiceStates.set(user.id, { m: !!data.m, d: !!data.d, s: !!data.s });
                broadcastVoice(r);
            }
            return sendJson(res, { ok: 1 });
        }
        if (data.t === 'join') {
            getVoiceRoom(r).add(user.id);
            logEv('voice_join', user, '');
            broadcastVoice(r);
            return sendJson(res, { peers: [...getVoiceRoom(r)].filter(x => x !== user.id) });
        }
        if (data.t === 'leave') {
            getVoiceRoom(r).delete(user.id);
            voiceStates.delete(user.id);
            logEv('voice_leave', user, '');
            broadcastVoice(r);
            return sendJson(res, { ok: 1 });
        }
        if (data.t === 'sig') {
            if ([...voiceRooms.values()].some(set => set.has(user.id) && set.has(data.to))) {
                broadcast({ t: 'sig', from: user.id, data: data.data }, data.to);
            }
            return sendJson(res, { ok: 1 });
        }
    }
    sendJson(res, { error: '404' }, 404);
}

http.createServer((req, res) => {
    setSecurityHeaders(res);
    handleRequest(req, res).catch(e => {
        console.error(e && e.message);
        try {
            if (!res.headersSent) {
                sendJson(res, { error: 'خطأ في الخادم' }, 500);
            }
            else {
                res.end();
            }
        }
        catch { }
    });
})
    .listen(PORT, () => console.log('الموقع يعمل http://localhost:' + PORT));
process.on('uncaughtException', e => console.error('خطأ', e.message));

const HTML = String.raw`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#2563eb"><meta name="referrer" content="strict-origin-when-cross-origin"><link rel="icon" type="image/png" href="/brand?v=2"><link rel="apple-touch-icon" href="/brand?v=2"><title>BtecLab</title>
<style>
:root {
    --c: #2563eb;
    --c2: #e8f0fe;
    --t: #0f172a;
    --m: #64748b;
    --b: #e3e8f2;
    --bg: #f4f6fb;
    --w: #fff;
    --ot: #eceff6;
    --r: 16px;
    --sh: 0 1px 2px #0f172a0d,0 10px 28px -14px #0f172a30;
}

[data-theme=dark] {
    --c: #60a5fa;
    --c2: #1a2630;
    --t: #e9edef;
    --m: #8696a0;
    --b: #222d34;
    --bg: #0b141a;
    --w: #111b21;
    --ot: #202c33;
    --sh: 0 1px 0 #ffffff0a inset,0 14px 34px -16px #000c;
    color-scheme: dark;
}

* {
    box-sizing: border-box;
    margin: 0;
    font-family: "Segoe UI","Noto Sans Arabic",Tahoma,Arial,sans-serif;
}

html {
    scroll-behavior: smooth;
}

body {
    background: var(--bg);
    color: var(--t);
    min-height: 100vh;
    min-height: 100dvh;
    -webkit-font-smoothing: antialiased;
    transition: background .3s,color .3s;
}

button {
    cursor: pointer;
    border: 0;
    font: inherit;
    font-weight: 600;
    color: inherit;
    background: none;
}

button:disabled {
    opacity: .6;
    cursor: wait;
}

a {
    color: var(--c);
}

svg.i {
    flex: none;
}

::selection {
    background: #d9a006;
    color: #111;
}

::-moz-selection {
    background: #d9a006;
    color: #111;
}

.hide {
    display: none!important;
}

.btn,
.vbtn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: .5rem;
    padding: .65rem 1.1rem;
    border-radius: 12px;
    background: #2563eb;
    color: #fff;
    font-size: .95rem;
    transition: transform .15s,filter .15s;
    box-shadow: 0 8px 18px -10px #2563eb;
    text-decoration: none;
}

[data-theme=dark] .btn,
[data-theme=dark] .vbtn {
    background: #3b82f6;
}

.btn:hover,
.vbtn:hover {
    filter: brightness(1.08);
    transform: translateY(-1px);
}

.btn:active,
.vbtn:active {
    transform: none;
}

.btn.g,
.vbtn.g,
button.g {
    background: var(--c2);
    color: var(--c);
    box-shadow: none;
}

.btn.r {
    background: #fee2e2;
    color: #b91c1c;
    box-shadow: none;
}

[data-theme=dark] .btn.r {
    background: #3b1824;
    color: #fca5a5;
}

.vbtn.r {
    background: #dc2626;
    color: #fff;
    box-shadow: none;
}

.btn.wide {
    width: 100%;
}

.ib {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    display: inline-grid;
    place-items: center;
    color: var(--m);
}

.ib:hover {
    background: var(--c2);
    color: var(--c);
}

.ib.d:hover {
    background: #fee2e2;
    color: #b91c1c;
}

input,
textarea,
select {
    width: 100%;
    padding: .72rem .9rem;
    border: 1px solid var(--b);
    border-radius: 12px;
    font: inherit;
    font-size: .95rem;
    background: var(--w);
    color: var(--t);
    outline: none;
    transition: border .15s,box-shadow .15s;
    margin-bottom: .7rem;
}

input:focus,
textarea:focus,
select:focus {
    border-color: var(--c);
    box-shadow: 0 0 0 4px color-mix(in srgb,var(--c) 20%,transparent);
}

input[type=range] {
    padding: 0;
    border: 0;
    box-shadow: none;
    margin: 0;
}

input[type=checkbox] {
    width: auto;
    margin: 0;
}

.fl {
    display: block;
    font-size: .82rem;
    color: var(--m);
    margin: .2rem 0 .35rem;
    font-weight: 600;
}

.card {
    background: var(--w);
    border: 1px solid var(--b);
    border-radius: var(--r);
    padding: 1.2rem;
    box-shadow: var(--sh);
}

.card h3 {
    font-size: 1.05rem;
    margin-bottom: .4rem;
}

.sub {
    color: var(--m);
    font-size: .9rem;
    margin-bottom: 1rem;
    line-height: 1.6;
}

.err {
    color: #dc2626;
    font-size: .88rem;
    min-height: 1.2rem;
    margin: .2rem 0 .5rem;
}

.tag {
    font-size: .72rem;
    background: var(--c2);
    color: var(--c);
    padding: .15rem .6rem;
    border-radius: 99px;
    font-weight: 700;
}

.av {
    border-radius: 50%;
    object-fit: cover;
    background: var(--c2);
    color: var(--c);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    flex: none;
}

.who {
    display: flex;
    align-items: center;
    gap: .7rem;
}

.who b {
    font-size: 1.05rem;
}

@keyframes in {
    from {
        opacity: 0;
        transform: translateY(8px);
    }
    to {
        opacity: 1;
        transform: none;
    }
}

@keyframes pop {
    from {
        opacity: 0;
        transform: scale(.96);
    }
    to {
        opacity: 1;
        transform: none;
    }
}

@keyframes fade {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}

@keyframes flt {
    0%,
    100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-5px);
    }
}

@media (prefers-reduced-motion: reduce) {
    * {
        animation: none!important;
        transition: none!important;
        scroll-behavior: auto!important;
    }
}

.login {
    min-height: 100vh;
    min-height: 100dvh;
    display: grid;
    grid-template-columns: 1.05fr 1fr;
}

.lbrand {
    position: relative;
    color: #fff;
    padding: 2.4rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 2rem;
    order: 2;
    text-shadow: 0 2px 14px rgba(5,30,90,.55);
    background: linear-gradient(to top,rgba(8,40,120,.55),rgba(8,40,120,0) 55%),linear-gradient(rgba(59,130,246,.42),rgba(59,130,246,.42)),url(/hero) 28% center/cover no-repeat #3b82f6;
}

.lbrand h1 {
    font-size: 2.1rem;
    margin: 0 0 .6rem;
}

.lbrand p {
    font-size: 1.1rem;
    line-height: 1.8;
    max-width: 30ch;
}

.lbrand small {
    font-size: .8rem;
    line-height: 1.8;
}

html[dir=ltr] .lbrand {
    order: 0;
}

.lform {
    display: grid;
    place-items: center;
    padding: 2rem;
}

.lc {
    width: min(420px,100%);
    animation: in .35s;
}

.lc h2 {
    font-size: 1.5rem;
    margin: .6rem 0 .2rem;
}

.swl {
    text-align: center;
    margin-top: 1.2rem;
}

.swl a {
    font-size: .9rem;
    text-decoration: none;
    font-weight: 600;
}

#cbox {
    display: flex;
    justify-content: center;
    margin: .3rem 0 .6rem;
    min-height: 65px;
}

.gear {
    position: fixed;
    top: 14px;
    inset-inline-end: 14px;
    z-index: 5;
    width: 42px;
    height: 42px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    background: var(--w);
    color: var(--m);
    border: 1px solid var(--b);
    box-shadow: var(--sh);
}

.moe {
    height: 84px;
    width: 84px;
    border-radius: 50%;
    object-fit: cover;
    background: #fff;
    box-shadow: 0 6px 22px rgba(5,30,90,.35);
}

.cred .moe {
    height: 116px;
    width: 116px;
}

.emb {
    display: flex;
    align-items: center;
    gap: .7rem;
    background: #ffffff1f;
    border: 1px solid #ffffff33;
    border-radius: 14px;
    padding: .7rem 1rem;
    color: #fff;
    width: fit-content;
}

.emb div {
    display: flex;
    flex-direction: column;
    line-height: 1.35;
}

.emb small {
    opacity: .8;
    font-size: .72rem;
}

.lc .emb,
.xs .emb,
.card .emb {
    background: var(--c2);
    border-color: var(--b);
    color: var(--c);
}

.xs .moe {
    height: 40px;
    width: 40px;
    box-shadow: none;
    border: 1px solid var(--b);
}

.xs .emb {
    padding: .5rem;
    border-radius: 12px;
}

.xs .emb div {
    display: none;
}

.lc .moe-slot {
    display: none;
}

.app {
    display: grid;
    grid-template-columns: 262px 1fr;
    min-height: 100vh;
    min-height: 100dvh;
}

aside {
    background: var(--w);
    border-inline-end: 1px solid var(--b);
    padding: 1.1rem .8rem;
    position: sticky;
    top: 0;
    height: 100vh;
    height: 100dvh;
    display: flex;
    flex-direction: column;
    gap: .25rem;
}

.brand {
    display: flex;
    align-items: center;
    gap: .7rem;
    padding: .2rem .5rem 1rem;
    font-weight: 800;
}

.nav,
.nav2 {
    display: flex;
    align-items: center;
    gap: .8rem;
    width: 100%;
    padding: .72rem .9rem;
    border-radius: 12px;
    color: var(--m);
    text-align: start;
    transition: .15s;
}

.nav:hover,
.nav2:hover {
    background: var(--c2);
    color: var(--c);
}

.nav.on {
    background: var(--c2);
    color: var(--c);
}

.dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: #ef4444;
    margin-inline-start: auto;
}

.spc {
    flex: 1;
}

main {
    padding: 1.6rem;
    max-width: 1020px;
    width: 100%;
    margin: 0 auto;
}

.top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.4rem;
    gap: 1rem;
}

.top h1 {
    font-size: 1.5rem;
}

.chip {
    display: flex;
    align-items: center;
    gap: .6rem;
    background: var(--w);
    border: 1px solid var(--b);
    padding: .3rem 1rem .3rem .35rem;
    border-radius: 99px;
    cursor: pointer;
}

.chip>div {
    display: flex;
    flex-direction: column;
    line-height: 1.25;
}

.chip small {
    color: var(--m);
    font-size: .72rem;
}

.sec {
    display: none;
}

.sec.on {
    display: block;
    animation: in .28s;
}

.ph {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
    gap: .8rem;
    flex-wrap: wrap;
}

.ph h2 {
    font-size: 1.25rem;
}

.grid {
    display: grid;
    grid-template-columns: repeat(auto-fill,minmax(240px,1fr));
    gap: .9rem;
}

.rm {
    display: flex;
    align-items: center;
    gap: .9rem;
    cursor: pointer;
    transition: .18s;
    animation: in .3s;
}

.rm:hover {
    border-color: var(--c);
    transform: translateY(-3px);
}

.rm small {
    color: var(--m);
}

.empty {
    text-align: center;
    color: var(--m);
    padding: 2.5rem 1rem;
}

.empty p {
    margin-top: .6rem;
}

.seg {
    display: flex;
    background: var(--bg);
    border: 1px solid var(--b);
    border-radius: 12px;
    padding: 3px;
    gap: 3px;
    width: fit-content;
    max-width: 100%;
}

.seg button {
    padding: .45rem .9rem;
    border-radius: 9px;
    color: var(--m);
    font-size: .88rem;
    white-space: nowrap;
}

.seg button.on {
    background: var(--w);
    color: var(--c);
    box-shadow: var(--sh);
}

.frow {
    display: flex;
    gap: .7rem;
    align-items: center;
    flex-wrap: wrap;
}

.frow input {
    flex: 1;
    min-width: 160px;
    margin: 0;
}

.fn {
    color: var(--m);
    font-size: .82rem;
    flex: 1;
}

.post {
    margin-bottom: 1rem;
    animation: in .3s;
}

.meta {
    display: flex;
    gap: .6rem;
    align-items: center;
    color: var(--m);
    font-size: .82rem;
}

.post h3 {
    margin: .55rem 0 .3rem;
    font-size: 1.1rem;
}

.txt {
    white-space: pre-wrap;
    word-break: break-word;
    line-height: 1.75;
    opacity: .9;
}

.pf video,
.pf img {
    width: 100%;
    border-radius: 12px;
    margin-top: .7rem;
    max-height: 440px;
    background: #000;
    object-fit: contain;
}

.pf audio {
    width: 100%;
    margin-top: .7rem;
}

.file {
    display: flex;
    align-items: center;
    gap: .8rem;
    border: 1px solid var(--b);
    border-radius: 14px;
    padding: .6rem .8rem;
    margin-top: .6rem;
}

.fi {
    flex: 1;
    min-width: 0;
}

.fi b {
    display: block;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: .92rem;
}

.fi small {
    color: var(--m);
}

.lgo {
    display: inline-grid;
    place-items: center;
    border-radius: 12px;
    overflow: hidden;
    background: #fff;
    border: 1px solid var(--b);
    flex: none;
}

.lgo.rd {
    border-radius: 50%;
}

.lgo img {
    width: 68%;
    height: 68%;
    object-fit: contain;
}

.lgo b {
    display: none;
    color: #fff;
    font-weight: 800;
    font-size: .78rem;
}

.lgo.fb {
    background: var(--fc);
    border-color: var(--fc);
}

.lgo.fb img {
    display: none;
}

.lgo.fb b {
    display: block;
}

.lp {
    display: flex;
    gap: .7rem;
    margin-top: .55rem;
    background: var(--bg);
    border: 1px solid var(--b);
    border-radius: 12px;
    overflow: hidden;
    color: var(--t);
    text-decoration: none;
    max-width: 360px;
}

.lp img {
    width: 88px;
    object-fit: cover;
    flex: none;
}

.lp img.pic {
    width: 44px;
    height: 44px;
    margin: .6rem;
    border-radius: 10px;
    object-fit: contain;
    background: #fff;
    padding: 4px;
    align-self: center;
}

.lp div {
    padding: .55rem .7rem;
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
}

.lp small {
    color: var(--m);
    font-size: .72rem;
}

.lp b {
    font-size: .85rem;
}

.lp span {
    font-size: .78rem;
    color: var(--m);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.poll {
    margin-bottom: 1rem;
    animation: in .3s;
}

.opt {
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: .6rem;
    width: 100%;
    padding: .8rem 1rem;
    margin-top: .5rem;
    border: 1px solid var(--b);
    border-radius: 12px;
    overflow: hidden;
    text-align: start;
    background: var(--w);
    font-weight: 600;
    isolation: isolate;
}

.opt .bar {
    position: absolute;
    inset-block: 0;
    inset-inline-start: 0;
    background: var(--c2);
    z-index: -1;
    transition: width .5s;
}

.opt.mine {
    border-color: var(--c);
}

.opt.mine .bar {
    background: color-mix(in srgb,var(--c) 28%,transparent);
}

.opt:disabled {
    cursor: default;
    opacity: 1;
}

.opt .pc {
    color: var(--m);
    font-size: .82rem;
    white-space: nowrap;
}

.pm2 {
    display: flex;
    gap: .8rem;
    color: var(--m);
    font-size: .8rem;
    margin-top: .7rem;
    flex-wrap: wrap;
    align-items: center;
}

.orow {
    display: flex;
    gap: .5rem;
    align-items: flex-start;
}

.orow input {
    flex: 1;
}

.chatc {
    padding: .8rem;
}

.chat {
    height: min(540px,calc(100dvh - 300px));
    min-height: 300px;
    overflow: auto;
    display: flex;
    flex-direction: column;
    gap: .6rem;
    padding: .5rem;
}

.msg {
    max-width: min(78%,520px);
    padding: .55rem .85rem;
    border-radius: 16px;
    animation: in .2s;
}

.msg.me {
    align-self: flex-start;
    background: #2563eb;
    color: #fff;
    border-end-start-radius: 4px;
}

.msg.ot {
    align-self: flex-end;
    background: var(--ot);
    border-end-end-radius: 4px;
}

.msg.me a {
    color: #fff;
}

.mh {
    display: flex;
    align-items: center;
    gap: .5rem;
    margin-bottom: .3rem;
}

.mh b {
    font-size: .82rem;
}

.mt {
    white-space: pre-wrap;
    word-break: break-word;
    line-height: 1.55;
}

.tm {
    display: block;
    opacity: .6;
    font-size: .68rem;
    margin-top: .2rem;
}

.cin {
    display: flex;
    gap: .6rem;
    padding: .6rem .4rem .2rem;
}

.cin input {
    margin: 0;
    flex: 1;
}

.stats {
    display: grid;
    grid-template-columns: repeat(3,1fr);
    gap: .8rem;
    margin-bottom: 1rem;
}

.st {
    display: flex;
    gap: .8rem;
    align-items: center;
    background: var(--w);
    border: 1px solid var(--b);
    border-radius: var(--r);
    padding: 1rem;
    box-shadow: var(--sh);
}

.st svg {
    color: var(--c);
    background: var(--c2);
    padding: 9px;
    border-radius: 12px;
    box-sizing: content-box;
}

.st b {
    font-size: 1.4rem;
    display: block;
}

.st small {
    color: var(--m);
}

.tw {
    overflow: auto;
    margin-top: .8rem;
}

table {
    width: 100%;
    border-collapse: collapse;
    font-size: .92rem;
}

th,
td {
    padding: .7rem .6rem;
    text-align: start;
    border-bottom: 1px solid var(--b);
    white-space: nowrap;
}

th {
    color: var(--m);
    font-weight: 600;
    font-size: .8rem;
}

.nm {
    display: flex;
    align-items: center;
    gap: .6rem;
}

code.cd {
    font-family: Consolas,monospace;
    font-weight: 700;
    letter-spacing: 0;
    background: var(--c2);
    color: var(--c);
    padding: .25rem .6rem;
    border-radius: 8px;
}

.act {
    text-align: end;
}

.lh {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
}

.srch {
    display: flex;
    align-items: center;
    gap: .5rem;
    background: var(--bg);
    border: 1px solid var(--b);
    border-radius: 12px;
    padding: 0 .8rem;
    color: var(--m);
}

.srch input {
    border: 0;
    background: none;
    margin: 0;
    box-shadow: none!important;
    padding: .6rem 0;
    width: 180px;
}

.gen {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    background: var(--c2);
    border: 1px dashed var(--c);
    border-radius: 14px;
    padding: .9rem 1.1rem;
    margin-top: .9rem;
    animation: pop .25s;
}

.gen code {
    font-size: 1.5rem;
    font-family: Consolas,monospace;
    font-weight: 800;
    letter-spacing: 0;
    color: var(--c);
    display: block;
}

.gen small {
    color: var(--m);
}

.vg {
    display: grid;
    grid-template-columns: repeat(auto-fill,minmax(150px,1fr));
    gap: .8rem;
    margin-bottom: 1.2rem;
}

.vc {
    background: var(--bg);
    border: 2px solid var(--b);
    border-radius: 18px;
    padding: 1rem .6rem;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: .4rem;
    transition: .18s;
    animation: pop .25s;
}

.vc.sp {
    border-color: #22c55e;
    box-shadow: 0 0 0 4px #22c55e33;
}

.vc .ic {
    min-height: 18px;
    color: #ef4444;
    display: flex;
    gap: .3rem;
}

.vc input[type=range] {
    width: 90%;
}

#scr {
    display: grid;
    gap: .7rem;
    margin-bottom: 1rem;
}

.sv {
    background: #000;
    border-radius: 14px;
    overflow: hidden;
    position: relative;
}

.sv video {
    width: 100%;
    margin: 0;
    max-height: 480px;
    display: block;
}

.sl {
    position: absolute;
    top: 8px;
    inset-inline-end: 8px;
    background: #0009;
    color: #fff;
    padding: .15rem .7rem;
    border-radius: 99px;
    font-size: .8rem;
    z-index: 2;
}

.sv button {
    position: absolute;
    top: 8px;
    inset-inline-start: 8px;
    padding: .3rem .7rem;
    font-size: .8rem;
    z-index: 2;
    border-radius: 9px;
    display: flex;
    gap: .3rem;
    align-items: center;
}

.vbar {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: .6rem;
    flex-wrap: wrap;
    background: var(--bg);
    border-radius: 18px;
    padding: .8rem;
}

.vctl {
    display: flex;
    gap: .6rem;
}

.vbtn {
    border-radius: 99px;
    padding: .8rem 1.2rem;
}

.modal {
    position: fixed;
    inset: 0;
    background: #050a1ab8;
    backdrop-filter: blur(5px);
    display: grid;
    place-items: center;
    z-index: 60;
    padding: 1rem;
    animation: fade .2s;
}

.modal>.card {
    width: min(520px,100%);
    max-height: 92vh;
    overflow: auto;
    animation: pop .22s;
}

.mh2 {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
}

.mh2 h2 {
    font-size: 1.2rem;
}

.prof {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: .9rem;
}

.prof small {
    display: block;
    margin-top: .3rem;
}

.row2 {
    display: flex;
    gap: .6rem;
    flex-wrap: wrap;
    margin-bottom: 1rem;
}

.sg h4 {
    font-size: .8rem;
    color: var(--m);
    margin: .6rem 0 .2rem;
}

.srow {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding: .75rem 0;
    border-bottom: 1px solid var(--b);
    flex-wrap: wrap;
}

.srow>div:first-child {
    display: flex;
    gap: .6rem;
    align-items: center;
}

.tg {
    position: relative;
    width: 46px;
    height: 26px;
    display: inline-block;
}

.tg input {
    opacity: 0;
    width: 0;
    height: 0;
    position: absolute;
}

.tg span {
    position: absolute;
    inset: 0;
    background: var(--b);
    border-radius: 99px;
    transition: .2s;
}

.tg span::before {
    content: "";
    position: absolute;
    width: 20px;
    height: 20px;
    top: 3px;
    inset-inline-start: 3px;
    background: #fff;
    border-radius: 50%;
    transition: .2s;
}

.tg input:checked+span {
    background: var(--c);
}

.tg input:checked+span::before {
    transform: translateX(-20px);
}

.note {
    display: flex;
    gap: .6rem;
    align-items: flex-start;
    color: var(--m);
    font-size: .84rem;
    margin: 1rem 0;
    line-height: 1.6;
    background: var(--bg);
    padding: .7rem .9rem;
    border-radius: 12px;
}

.modal.guest .auth {
    display: none!important;
}

.toast {
    position: fixed;
    bottom: 5.6rem;
    left: 50%;
    transform: translateX(-50%);
    background: #0f172a;
    color: #fff;
    padding: .6rem 1.2rem;
    border-radius: 99px;
    z-index: 99;
    animation: in .2s;
    font-size: .9rem;
}

details {
    border: 1px solid var(--b);
    border-radius: 14px;
    background: var(--w);
    margin-bottom: .7rem;
    overflow: hidden;
}

summary {
    cursor: pointer;
    padding: 1rem 1.1rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: .6rem;
    list-style: none;
}

summary::-webkit-details-marker {
    display: none;
}

details[open] summary {
    background: var(--c2);
    color: var(--c);
}

.dc {
    padding: .5rem 1.1rem 1rem;
}

.dc li {
    margin: .55rem 0;
    line-height: 1.75;
    list-style: none;
    display: flex;
    gap: .55rem;
    align-items: flex-start;
}

.bd {
    font-size: .68rem;
    padding: .1rem .55rem;
    border-radius: 99px;
    font-weight: 700;
    flex: none;
    margin-top: .3rem;
}

.bd.o {
    background: #dcfce7;
    color: #166534;
}

.bd.g {
    background: #fef3c7;
    color: #92400e;
}

[data-theme=dark] .bd.o {
    background: #12361f;
    color: #86efac;
}

[data-theme=dark] .bd.g {
    background: #3a2c0c;
    color: #fcd34d;
}

.callout {
    display: flex;
    gap: .7rem;
    background: var(--c2);
    color: var(--t);
    border-radius: 14px;
    padding: .9rem 1.1rem;
    margin-bottom: 1rem;
    line-height: 1.7;
    font-size: .92rem;
}

.callout svg {
    color: var(--c);
    margin-top: .2rem;
}

.refs li {
    margin: .4rem 0;
    list-style: none;
    line-height: 1.6;
    font-size: .9rem;
}

.refs a {
    word-break: break-all;
}

@keyframes rpop {
    from {
        opacity: 0;
        transform: scale(.6);
    }
    to {
        opacity: 1;
        transform: none;
    }
}

.cred {
    text-align: center;
    padding: 2.2rem 1.2rem;
}

.cred .moe-slot {
    display: flex;
    justify-content: center;
    margin-bottom: 1.2rem;
}

.cred h3 {
    font-size: 1.3rem;
}

.cred p {
    color: var(--m);
    line-height: 1.9;
    margin-top: .6rem;
}

.cred .by {
    margin-top: 1.2rem;
    font-weight: 700;
    font-size: 1.05rem;
}

html[dir=ltr] .nav,
html[dir=ltr] .nav2 {
    text-align: left;
}

html[dir=ltr] .msg.me {
    align-self: flex-end;
    border-end-start-radius: 16px;
    border-end-end-radius: 4px;
}

html[dir=ltr] .msg.ot {
    align-self: flex-start;
    border-end-end-radius: 16px;
    border-end-start-radius: 4px;
}

html[dir=ltr] .tg input:checked+span::before {
    transform: translateX(20px);
}

html[dir=ltr] #room .ph .btn svg {
    transform: scaleX(-1);
}

@media (max-width: 860px) {
    .login {
        grid-template-columns: 1fr;
    }
    .lbrand {
        order: 0;
    }
    .lbrand h1 {
        font-size: 1.45rem;
        margin: .4rem 0 .2rem;
    }
    .lbrand {
        min-height: 230px;
        padding: 1.2rem;
        background-position: 25% 30%;
    }
    .lbrand p {
        font-size: .9rem;
    }
    .lbrand small {
        display: none;
    }
    .app {
        grid-template-columns: 1fr;
    }
    aside {
        position: fixed;
        inset: auto 0 0 0;
        height: auto;
        flex-direction: row;
        padding: .35rem .4rem calc(.35rem + env(safe-area-inset-bottom));
        border-inline-end: 0;
        border-top: 1px solid var(--b);
        z-index: 40;
        background: color-mix(in srgb,var(--w) 90%,transparent);
        backdrop-filter: blur(16px);
        gap: 0;
    }
    .brand,
    .spc {
        display: none;
    }
    .nav,
    .nav2 {
        flex-direction: column;
        gap: 2px;
        padding: .4rem .1rem;
        font-size: .6rem;
        flex: 1;
        align-items: center;
        text-align: center;
        min-width: 0;
    }
    .nav span,
    .nav2 span {
        max-width: 100%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .dot {
        position: absolute;
        margin: 0;
        transform: translate(10px,-4px);
    }
    .nav {
        position: relative;
    }
    main {
        padding: 1rem 1rem calc(5.6rem + env(safe-area-inset-bottom));
    }
    .top h1 {
        font-size: 1.2rem;
    }
    .chip>div {
        display: none;
    }
    .chip {
        padding: .3rem;
    }
    .stats {
        gap: .5rem;
    }
    .st {
        padding: .7rem;
        flex-direction: column;
        align-items: flex-start;
        gap: .4rem;
    }
    .st b {
        font-size: 1.1rem;
    }
    .msg {
        max-width: 88%;
    }
    .chat {
        height: calc(100dvh - 330px);
    }
    .srch input {
        width: 120px;
    }
    .toast {
        bottom: 6.4rem;
    }
}

.rb {
    position: fixed;
    bottom: 1.3rem;
    inset-inline-end: 1.3rem;
    z-index: 30;
    transition: transform .45s ease;
}

.rbb {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: var(--w);
    border: 1px solid var(--b);
    box-shadow: var(--sh);
    position: relative;
    animation: flt 3.2s ease-in-out infinite;
    padding: 0;
}

.rbp {
    position: absolute;
    bottom: 88px;
    inset-inline-end: 0;
    width: min(230px,78vw);
    background: var(--w);
    border: 1px solid var(--b);
    border-radius: 18px;
    padding: .4rem;
    box-shadow: var(--sh);
    display: flex;
    flex-direction: column;
    gap: .1rem;
    max-height: min(66vh,480px);
    overflow: auto;
    clip-path: inset(0 0 100% 0);
    opacity: 0;
    pointer-events: none;
    transition: clip-path .45s ease,opacity .3s;
}

.rb.open .rbp {
    clip-path: inset(0);
    opacity: 1;
    pointer-events: auto;
}

.rb.open .rbb {
    animation: none;
}

.rbi {
    display: flex;
    align-items: center;
    gap: .6rem;
    padding: .35rem .5rem;
    border-radius: 11px;
    text-decoration: none;
    color: var(--t);
    font-size: .8rem;
}

.rbi:hover {
    background: var(--c2);
}

.rbi span:not(.lgo) {
    flex: 1;
}

.rn {
    color: var(--m);
    font-size: .68rem;
}

.rbb .lgo {
    position: absolute;
    animation: rpop .35s both;
}

@media (max-width: 860px) {
    .rb {
        bottom: 5.3rem;
        inset-inline-end: .9rem;
    }
    .rb.hid {
        transform: translateY(calc(56px + .9rem));
    }
    .nav[data-v=v6] {
        display: none;
    }
}

.stu {
    border: 1px solid var(--b);
    border-radius: 14px;
    margin-bottom: .55rem;
    background: var(--w);
    overflow: hidden;
    animation: in .25s;
}

.stu summary {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: .8rem;
    padding: .7rem .9rem;
    cursor: pointer;
    list-style: none;
}

.stu summary::-webkit-details-marker {
    display: none;
}

.stu summary svg {
    color: var(--m);
    transition: transform .2s;
}

.stu[open] summary svg {
    transform: rotate(180deg);
}

.stu[open] summary {
    background: var(--c2);
}

.sb {
    padding: .9rem;
    border-top: 1px solid var(--b);
}

.ig {
    display: grid;
    grid-template-columns: repeat(auto-fit,minmax(150px,1fr));
    gap: .8rem;
    margin-bottom: .9rem;
}

.inf small {
    display: block;
    color: var(--m);
    font-size: .74rem;
    margin-bottom: .2rem;
}

.inf b {
    font-size: .92rem;
}

.sa {
    display: flex;
    gap: .5rem;
    flex-wrap: wrap;
}

textarea {
    resize: none;
    height: 7.5rem;
    overflow: auto;
}

.auth .btn.r {
    margin-top: 1rem;
}

.av.h {
    background: hsl(var(--h) 75% 90%);
    color: hsl(var(--h) 55% 30%);
}

[data-theme=dark] .av.h {
    background: hsl(var(--h) 22% 26%);
    color: hsl(var(--h) 80% 76%);
}

.msg.ot {
    background: hsl(var(--h) 80% 93%);
}

[data-theme=dark] .msg.ot {
    background: hsl(var(--h) 18% 20%);
}

.msg .nmc {
    color: hsl(var(--h) 65% 33%);
}

[data-theme=dark] .msg .nmc {
    color: hsl(var(--h) 80% 72%);
}

.cimg {
    max-width: 100%;
    max-height: 300px;
    border-radius: 12px;
    display: block;
    margin-bottom: .35rem;
}

.cvid {
    width: 340px;
    max-width: 100%;
    max-height: 300px;
    border-radius: 12px;
    background: #000;
    display: block;
    margin-bottom: .35rem;
}

.cfile {
    display: flex;
    gap: .6rem;
    align-items: center;
    text-decoration: none;
    color: inherit;
    background: #0000000d;
    border-radius: 12px;
    padding: .45rem .6rem;
    margin-bottom: .35rem;
}

.msg.me .cfile {
    background: #ffffff26;
}

.cfile small {
    display: block;
    opacity: .7;
}

.ctray {
    display: flex;
    gap: .5rem;
    overflow: auto;
    padding: .5rem .3rem;
}

.tchip {
    display: flex;
    align-items: center;
    gap: .5rem;
    background: var(--bg);
    border: 1px solid var(--b);
    border-radius: 12px;
    padding: .3rem .5rem;
    flex: none;
    max-width: 230px;
}

.tchip span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: .8rem;
}

.tp {
    width: 40px;
    height: 40px;
    object-fit: cover;
    border-radius: 8px;
}

.cin .attach {
    flex: none;
    width: 42px;
    height: 42px;
    color: var(--m);
}

.crec {
    display: flex;
    align-items: center;
    gap: .8rem;
    padding: .6rem .4rem .2rem;
}

.crec .rt {
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    min-width: 3ch;
}

.wave {
    flex: 1;
    height: 26px;
    border-radius: 99px;
    background: repeating-linear-gradient(90deg,var(--c) 0 3px,transparent 3px 8px);
    opacity: .45;
    animation: wv 1s linear infinite;
}

@keyframes wv {
    to {
        background-position: 16px 0;
    }
}

.caud {
    width: 250px;
    max-width: 100%;
    height: 40px;
    display: block;
    margin-bottom: .35rem;
}

.rbt {
    width: 46px;
    height: 22px;
    margin: 0 auto;
    border-radius: 12px 12px 0 0;
    background: var(--w);
    border: 1px solid var(--b);
    border-bottom: 0;
    color: var(--m);
    padding: 0;
    display: grid;
    place-items: center;
}

.rbt svg {
    width: 16px;
    height: 16px;
    transition: transform .3s;
}

.rb.hid .rbt svg {
    transform: rotate(180deg);
}

.rb.hid {
    transform: translateY(calc(56px + 1.3rem));
}

.cons {
    display: flex;
    gap: .6rem;
    align-items: flex-start;
    font-size: .85rem;
    color: var(--m);
    margin: .2rem 0 .8rem;
    line-height: 1.6;
    cursor: pointer;
}

.cons input {
    margin-top: .25rem;
}

.legl,
.legl2 {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
    margin-top: 1rem;
    font-size: .8rem;
}

.legl a {
    color: var(--m);
    text-decoration: none;
}

.legl a:hover {
    color: var(--c);
}

.legl2 a {
    font-weight: 600;
    text-decoration: none;
    font-size: .9rem;
}

.ckb {
    position: fixed;
    inset-inline: 1rem;
    bottom: 1rem;
    z-index: 90;
    max-width: 640px;
    margin-inline: auto;
    background: var(--w);
    border: 1px solid var(--b);
    border-radius: 16px;
    box-shadow: var(--sh);
    padding: 1rem 1.2rem;
    display: flex;
    gap: 1rem;
    align-items: center;
    animation: in .3s;
}

.ckb p {
    font-size: .85rem;
    color: var(--m);
    line-height: 1.6;
    margin: .2rem 0;
}

.ckb a {
    font-size: .85rem;
}

.ckb .btn {
    flex: none;
}

.mto {
    position: fixed;
    inset: 0;
    z-index: 85;
    background: var(--bg);
    display: grid;
    place-items: center;
    padding: 1rem;
    overflow: auto;
}

.mtc {
    width: min(520px,100%);
    text-align: center;
    padding: 2rem;
}

.mti {
    width: 72px;
    height: 72px;
    border-radius: 50%;
    background: var(--c2);
    color: var(--c);
    display: grid;
    place-items: center;
    margin: 0 auto 1rem;
}

.mtmsg {
    white-space: pre-wrap;
    line-height: 1.8;
    margin: 1rem 0;
}

.mtt {
    background: var(--c2);
    border-radius: 14px;
    padding: .9rem;
    margin: 1rem 0;
}

.mtt b {
    display: block;
    font-size: 1.05rem;
}

.mtt small {
    color: var(--m);
}

#mtc {
    display: block;
    font-size: 1.7rem;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    color: var(--c);
    margin-top: .3rem;
}

.tiles {
    display: grid;
    grid-template-columns: repeat(auto-fit,minmax(170px,1fr));
    gap: .8rem;
    margin-bottom: 1rem;
}

.tile {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: .3rem;
    text-align: start;
    background: var(--w);
    border: 1px solid var(--b);
    border-radius: var(--r);
    padding: 1rem;
    box-shadow: var(--sh);
    transition: .15s;
}

.tile:hover {
    border-color: var(--c);
    transform: translateY(-2px);
}

.tile svg {
    color: var(--c);
    background: var(--c2);
    padding: 9px;
    border-radius: 12px;
    box-sizing: content-box;
    margin-bottom: .3rem;
}

.tile small {
    color: var(--m);
    font-size: .78rem;
}

.tile.on {
    border-color: #16a34a;
    background: #16a34a14;
}

.tile.on svg {
    color: #16a34a;
    background: #16a34a26;
}

.tile.on small {
    color: #15803d;
    font-weight: 700;
}

#gm .tg input:checked+span {
    background: #16a34a;
}

.callout.ok {
    background: #16a34a1a;
}

.callout.ok svg {
    color: #16a34a;
}

.modal>.card.gmc {
    width: min(780px,100%);
}

.lf2 {
    display: flex;
    gap: .6rem;
    flex-wrap: wrap;
    align-items: center;
    margin-bottom: .8rem;
}

.lf2 select {
    width: auto;
    margin: 0;
}

.lf2 .srch {
    flex: 1;
}

.logs {
    max-height: 60vh;
    overflow: auto;
    border: 1px solid var(--b);
    border-radius: 14px;
}

.lg {
    display: grid;
    grid-template-columns: 120px minmax(150px,220px) 130px 1fr;
    gap: .6rem;
    align-items: center;
    padding: .55rem .8rem;
    border-bottom: 1px solid var(--b);
    font-size: .82rem;
}

.lg:last-child {
    border-bottom: 0;
}

.lg .lt {
    color: var(--m);
    font-size: .75rem;
}

.lg .who {
    display: flex;
    align-items: center;
    gap: .4rem;
    flex-wrap: wrap;
}

.lx {
    word-break: break-word;
}

.lg-ok {
    background: #dcfce7!important;
    color: #166534!important;
}

.lg-bad {
    background: #fee2e2!important;
    color: #b91c1c!important;
}

.lg-warn {
    background: #fef3c7!important;
    color: #92400e!important;
}

.rq {
    border: 1px solid var(--b);
    border-radius: 14px;
    padding: .9rem;
    margin-bottom: .7rem;
}

.df {
    border-radius: 10px;
    padding: .5rem .7rem;
    margin: .3rem 0;
    font-size: .88rem;
    white-space: pre-wrap;
}

.df.old {
    background: #fee2e2;
    color: #7f1d1d;
    text-decoration: line-through;
}

.df.new {
    background: #dcfce7;
    color: #14532d;
}

.sadbox {
    text-align: center;
    padding: 2rem 1rem;
}

.sadbox img {
    width: min(260px,70%);
    border-radius: 18px;
}

.sadbox h3 {
    margin: 1rem 0 .3rem;
}

.sadbox p {
    color: var(--m);
}

.locked>*:not(.sadbox):not(.ph):not(.aih) {
    display: none!important;
}

.chatc {
    position: relative;
}

.slash {
    position: absolute;
    inset-inline: .8rem;
    bottom: 4.8rem;
    background: var(--w);
    border: 1px solid var(--b);
    border-radius: 14px;
    box-shadow: var(--sh);
    padding: .4rem;
    z-index: 5;
    animation: pop .15s;
}

.sli {
    display: flex;
    gap: .7rem;
    align-items: center;
    width: 100%;
    padding: .55rem .7rem;
    border-radius: 10px;
    text-align: start;
}

.sli:hover {
    background: var(--c2);
}

.sli span {
    color: var(--m);
    font-size: .82rem;
}

.sform {
    display: flex;
    gap: .7rem;
    flex-wrap: wrap;
    align-items: flex-end;
    padding: .4rem;
}

.sform label {
    display: flex;
    flex-direction: column;
    font-size: .75rem;
    color: var(--m);
    gap: .2rem;
}

.sform input,
.sform select {
    margin: 0;
    width: auto;
    min-width: 120px;
}

.mf {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: .5rem;
}

.macts {
    display: inline-flex;
    gap: .1rem;
    opacity: 0;
    transition: .15s;
}

.msg:hover .macts,
.msg:focus-within .macts {
    opacity: 1;
}

.macts .ib {
    width: 26px;
    height: 26px;
    color: inherit;
}

@media (hover: none) {
    .macts {
        opacity: .8;
    }
}

.medit {
    display: flex;
    gap: .3rem;
    align-items: center;
}

.medit input {
    margin: 0;
    padding: .4rem .6rem;
    color: var(--t);
}

.msg.ai .mt pre {
    background: #0000000d;
    border-radius: 10px;
    padding: .6rem;
    overflow: auto;
    direction: ltr;
    text-align: left;
    margin: .3rem 0;
    font-size: .82rem;
    white-space: pre-wrap;
}

.msg.ai .mt code {
    background: #0000000d;
    padding: .05rem .3rem;
    border-radius: 6px;
    direction: ltr;
    unicode-bidi: embed;
}

.msg.typing .mt {
    opacity: .6;
}

.kb {
    min-width: 120px;
    direction: ltr;
}

.ia {
    margin-inline-start: auto;
    display: inline-flex;
    flex: none;
}

.ct {
    flex: 1;
}

@media (max-width: 860px) {
    .lg {
        grid-template-columns: 1fr;
        gap: .25rem;
    }
    .ckb {
        bottom: 5.4rem;
        flex-direction: column;
        align-items: stretch;
    }
}

.ailogo {
    width: 20px;
    height: 20px;
    border-radius: 6px;
    object-fit: cover;
    background: #000;
    flex: none;
}

.aiw {
    position: fixed;
    bottom: 1.3rem;
    inset-inline-end: 1.3rem;
    width: min(380px,calc(100vw - 2rem));
    height: min(580px,calc(100dvh - 2.6rem));
    background: var(--w);
    border: 1px solid var(--b);
    border-radius: 20px;
    box-shadow: 0 24px 60px -12px #0007;
    z-index: 70;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    animation: pop .2s;
}

.aih {
    display: flex;
    align-items: center;
    gap: .7rem;
    padding: .8rem 1rem;
    border-bottom: 1px solid var(--b);
}

.aih .ailogo {
    width: 36px;
    height: 36px;
    border-radius: 11px;
}

.aih>div {
    flex: 1;
    display: flex;
    flex-direction: column;
}

.aih small {
    color: var(--m);
    font-size: .72rem;
}

.aib {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-height: 0;
}

.aiw .chat {
    flex: 1;
    height: auto;
    min-height: 0;
}

.aiw .cin {
    padding: .6rem .8rem .2rem;
}

.aif {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: .5rem;
    padding: .3rem .8rem .7rem;
}

.aif small {
    color: var(--m);
    font-size: .72rem;
}

.aiw .sadbox {
    flex: 1;
    overflow: auto;
}

@media (max-width: 860px) {
    .aiw {
        bottom: 5rem;
        inset-inline: .6rem;
        width: auto;
        height: min(560px,calc(100dvh - 6.4rem));
    }
}

.moe.sq {
    border-radius: 0;
    object-fit: contain;
    background: transparent;
    box-shadow: none;
    border: 0;
}

.xs .moe.sq {
    height: 44px;
    width: 44px;
    border: 0;
}

.lbsub {
    font-size: 1.15rem;
    font-weight: 600;
    opacity: .95;
    margin: -.2rem 0 .8rem;
}

.sh {
    font-size: .78rem;
    color: var(--m);
    font-weight: 700;
    margin: 1.8rem 0 .8rem;
}

#v4 .stats {
    margin-bottom: .2rem;
}

#v4 .tiles {
    gap: 1rem;
    margin-bottom: .4rem;
}

#v4 .tile {
    padding: 1.2rem;
}

#v4 .card {
    padding: 1.4rem;
}

#v4 .seg {
    margin-bottom: 1.2rem;
}

#v4 .stu {
    margin-bottom: .7rem;
}

.tchip small {
    color: var(--m);
    font-size: .72rem;
}

.docc {
    background: #0000000d;
    border-radius: 12px;
    overflow: hidden;
    min-width: 230px;
    max-width: 300px;
    margin-bottom: .35rem;
}

.msg.me .docc {
    background: #00000026;
}

.post .docc {
    background: var(--bg);
    max-width: 340px;
}

.dprev {
    height: 110px;
    display: grid;
    place-items: center;
    overflow: hidden;
    background: #0000000f;
}

.dprev.has {
    height: auto;
    max-height: 170px;
    display: block;
    background: #fff;
}

.dprev canvas {
    width: 100%;
    display: block;
}

.dtxt {
    margin: 0;
    padding: .6rem .8rem;
    font-size: .7rem;
    white-space: pre-wrap;
    color: #334155;
    background: #fff;
    max-height: 170px;
    overflow: hidden;
}

.dmeta {
    display: flex;
    align-items: center;
    gap: .6rem;
    padding: .55rem .7rem;
}

.dtx {
    flex: 1;
    min-width: 0;
}

.dtx b {
    display: block;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: .9rem;
}

.dtx small {
    opacity: .75;
    font-size: .72rem;
}

.dact {
    display: flex;
    border-top: 1px solid #00000014;
}

.dact a {
    flex: 1;
    text-align: center;
    padding: .55rem;
    font-weight: 700;
    font-size: .85rem;
    color: inherit;
    text-decoration: none;
}

.dact a+a {
    border-inline-start: 1px solid #00000014;
}

.dact a:hover {
    background: #00000010;
}
</style></head><body>
<div class="login" id="L">
<button class="gear" onclick="openPrefs()" title="الإعدادات"><i data-i="settings"></i></button>
<div class="lbrand"><div class="moe-slot"></div><div><h1>BtecLab</h1><div class="lbsub">مختبر بيتك للأداء والتميز</div><p>منصة رسمية لتسهيل التواصل بين الطلاب والمعلمين ومتابعة الواجبات</p></div>
<small>© 2026 <span>جميع الحقوق محفوظة</span> · <span>صنع من قبل</span> <b>محمد نضال عبد الحليم الإبراهيم</b></small></div>
<div class="lform"><div class="lc"><h2 id="lt">تسجيل دخول الطالب</h2><p class="sub" id="ls">أدخل رمز الطالب الخاص بك</p>
<div id="fst"><label class="fl">رمز الطالب</label><input id="lcode" placeholder="XXXX-XXXX" autocomplete="off" autocapitalize="characters" maxlength="9" style="direction:ltr;text-align:center;letter-spacing:1px;font-weight:700;font-size:1.1rem" oninput="this.value=this.value.toUpperCase()"></div>
<div id="ftc" class="hide"><label class="fl">الاسم الكامل</label><input id="lname" autocomplete="username" maxlength="60"><label class="fl">كلمة المرور</label><input id="lpass" type="password" autocomplete="current-password"></div>
<label class="cons"><input type="checkbox" id="lacc"><span>قرأت سياسة الخصوصية وشروط الاستخدام وأوافق عليهما</span></label>
<div id="cbox"></div><div class="err" id="le"></div>
<button class="btn wide" id="lbtn" onclick="login()"><i data-i="login"></i><span>دخول</span></button>
<div class="swl"><a href="#" id="sw">هل أنت معلم سجل دخولك من هنا</a></div>
<div class="legl"><a href="/legal#privacy" target="_blank" rel="noopener">سياسة الخصوصية</a><a href="/legal#terms" target="_blank" rel="noopener">شروط الاستخدام</a><a href="/legal#cookies" target="_blank" rel="noopener">سياسة الكوكيز</a></div></div></div></div>

<div class="app hide" id="A">
<aside><div class="brand"><div class="moe-slot xs" data-logo="brand"></div><span>BtecLab</span></div>
<button class="nav on" data-v="v1"><i data-i="book"></i><span>واجبات الأساتذة</span></button>
<button class="nav" data-v="v2"><i data-i="chat"></i><span>المحادثة</span><b class="dot hide" id="cd"></b></button>
<button class="nav" data-v="v3"><i data-i="mic"></i><span>الغرفة الصوتية</span></button>
<button class="nav" type="button" onclick="openAi()"><img class="ailogo" src="/ai-logo" alt=""><span>المساعد الذكي</span></button>
<button class="nav adm" data-v="v4"><i data-i="dash"></i><span id="anl">لوحة الإدارة</span></button>
<button class="nav" data-v="v5"><i data-i="award"></i><span>معايير D</span></button>
<button class="nav" data-v="v6"><i data-i="info"></i><span>الحقوق</span></button>
<div class="spc"></div><button class="nav2" onclick="openPrefs()"><i data-i="settings"></i><span>الإعدادات</span></button></aside>
<main><div class="top"><h1 id="pt">واجبات الأساتذة</h1><div class="chip" onclick="openPrefs()"><span id="ma"></span><div><b id="un"></b><small id="ur"></small></div></div></div>

<section class="sec on" id="v1">
<div id="rooms"><div class="ph"><h2>اختر الأستاذ</h2></div><div class="grid" id="rl"></div></div>
<div id="room" class="hide"><div class="ph"><div class="who" id="rn"></div><button class="btn g" onclick="backRooms()"><i data-i="back"></i><span>رجوع</span></button></div>
<div class="seg" id="rtabs" style="margin-bottom:1rem"><button class="on" data-v="rw">الواجبات</button><button data-v="rpoll">التصويتات</button></div>
<div id="rw"><div class="card hide" id="pform" style="margin-bottom:1rem"><h3>نشر واجب جديد</h3><input id="ptitle" placeholder="عنوان الواجب" maxlength="120"><textarea id="ptext" rows="4" placeholder="اكتب التعليمات هنا" maxlength="5000"></textarea>
<div class="frow"><label class="btn g"><i data-i="clip"></i><span>إرفاق ملفات</span><input type="file" id="pfiles" multiple hidden></label><button class="btn" id="pbtn" onclick="publish()"><i data-i="send"></i><span>نشر</span></button></div><div class="ctray hide" id="ptray"></div><div class="err" id="perr"></div></div>
<div id="pl"></div></div>
<div id="rpoll" class="hide"><div class="card hide" id="qform" style="margin-bottom:1rem"><h3>إنشاء تصويت جديد</h3><p class="sub">اكتب عنوان التصويت وخياراته (اثنان أو أكثر) وحدد المدة</p>
<label class="fl">عنوان التصويت</label><input id="qtitle" placeholder="مثال ما أنسب موعد للاختبار" maxlength="120">
<label class="fl">الخيارات</label><div id="qopts"></div><button class="btn g" onclick="addOpt()" style="margin-bottom:1rem"><i data-i="plus"></i><span>إضافة خيار</span></button>
<label class="fl">مدة التصويت</label><select id="qdur"><option value="10">10 دقائق</option><option value="30">30 دقيقة</option><option value="60">ساعة واحدة</option><option value="360">6 ساعات</option><option value="1440" selected>يوم واحد</option><option value="4320">3 أيام</option><option value="10080">أسبوع</option></select>
<button class="btn" id="qbtn" onclick="makePoll()"><i data-i="check"></i><span>نشر التصويت</span></button><div class="err" id="qerr"></div></div>
<div id="ql"></div></div></div></section>

<section class="sec" id="v2"><div class="card chatc" id="cdrop"><div class="chat" id="cl"></div>
<div class="slash hide" id="slash"></div>
<div class="ctray hide" id="ctray"></div>
<div class="cin"><label class="ib attach" title="إرفاق صورة أو فيديو"><i data-i="clip"></i><input type="file" id="cfiles" accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.zip" multiple hidden></label><button class="ib attach" id="cmic" type="button" title="رسالة صوتية" onclick="startRec()"><i data-i="mic"></i></button><input id="ci" placeholder="اكتب رسالة" maxlength="1000" autocomplete="off"><button class="btn" id="csend" onclick="sendChat()" title="إرسال"><i data-i="send"></i></button></div><div class="crec hide" id="crec"><button class="ib d" type="button" onclick="cancelRec()" title="إلغاء"><i data-i="trash"></i></button><span class="rt" id="rtime">0:00</span><span class="wave"></span><button class="btn" type="button" onclick="finishRec()" title="إرسال"><i data-i="send"></i></button></div><div class="err" id="cerr"></div></div></section>

<section class="sec" id="v3"><div class="ph" style="justify-content:flex-end"><span class="tag" id="vc">0 متصل</span></div>
<div class="card"><div id="scr" class="hide"></div><div class="vg" id="vp"></div>
<div class="vbar"><button class="vbtn" id="vb" onclick="toggleVoice()"></button>
<div id="vctl" class="hide vctl"><button class="vbtn g" id="mb" onclick="toggleMute()" title="كتم المايك"></button><button class="vbtn g" id="db" onclick="toggleDeaf()" title="كتم الصوت (لا تسمع أحدا)"></button><button class="vbtn g" id="shb" onclick="toggleShare()" title="مشاركة الشاشة"></button></div>
<button class="vbtn g" onclick="openSet()" title="إعدادات الصوت"><i data-i="settings"></i></button></div></div></section>

<section class="sec" id="v4">
<div class="stats"><div class="st"><i data-i="users"></i><div><b id="s1">0</b><small>الطلاب</small></div></div><div class="st adm2"><i data-i="grad"></i><div><b id="s2">0</b><small>المعلمون</small></div></div><div class="st"><i data-i="file"></i><div><b id="s3">0</b><small>المنشورات</small></div></div></div>
<h3 class="sh adm2">أدوات الإدارة</h3>
<div class="tiles adm2">
<button class="tile" type="button" onclick="openLog()"><i data-i="scroll"></i><b>سجل النشاط</b><small>كل ما يحدث في الموقع</small></button>
<button class="tile" type="button" onclick="openMaint()"><i data-i="wrench"></i><b>صيانة الموقع</b><small id="tms">غير مفعلة</small></button>
<button class="tile" type="button" onclick="openRooms()"><i data-i="door"></i><b>صيانة الغرف</b><small>إغلاق غرفة مؤقتا</small></button>
<button class="tile" type="button" onclick="openReset()"><i data-i="rotate"></i><b>إعادة التعيين</b><small>الشات والواجبات والتصويتات</small></button>
<button class="tile" type="button" onclick="openReqs()"><i data-i="award"></i><b>طلبات معايير D</b><small id="rqs">لا توجد طلبات</small></button></div>
<h3 class="sh">الحسابات</h3>
<div class="seg adm2" id="atabs" style="margin-bottom:1rem"><button class="on" data-v="ps">الطلاب</button><button data-v="tp">المعلمون</button></div>
<div id="ps"><div class="card"><h3>إضافة طالب</h3><p class="sub">اكتب اسم الطالب فقط وسينشأ له رمز دخول تلقائيا</p>
<div class="frow"><input id="sname" placeholder="الاسم الكامل للطالب" maxlength="60"><button class="btn" onclick="addStudent()"><i data-i="userplus"></i><span>إنشاء رمز</span></button></div><div id="gen"></div><div class="err" id="aerr"></div></div>
<div class="card" style="margin-top:1rem"><div class="lh"><h3>قائمة الطلاب <span class="tag" id="scnt">0</span></h3><div class="srch"><i data-i="search"></i><input id="ssr" placeholder="ابحث بالاسم"></div></div><div class="tw" id="stl"></div></div></div>
<div id="tp" class="hide"><div class="card"><h3>إضافة معلم</h3><p class="sub">يدخل المعلم باسمه الكامل وكلمة المرور التي تحددها له</p>
<div class="frow"><input id="tname" placeholder="الاسم الكامل للمعلم" maxlength="60"><input id="tpass" type="password" placeholder="كلمة المرور (6 أحرف على الأقل)" autocomplete="new-password"><button class="btn" onclick="addTeacher()"><i data-i="userplus"></i><span>إضافة</span></button></div><div class="err" id="terr"></div></div>
<div class="card" style="margin-top:1rem"><h3>قائمة المعلمين</h3><div class="tw" id="tl"></div></div></div></section>

<section class="sec" id="v5"><div class="ph" style="justify-content:flex-end"><div class="frow" style="gap:.5rem;flex:none"><span class="tag hide" id="cpend"></span><button class="btn g hide" id="cedit" type="button" onclick="toggleCritEdit()"><i data-i="pencil"></i><span id="cedt">طلب تعديل</span></button></div></div>
<div class="callout"><i data-i="info"></i><div>هذه الصفحة إرشادية لمساعدتك على الوصول إلى علامة D. المعايير الرسمية الدقيقة لكل وحدة موجودة في مواصفة الوحدة وتكليف معلمك فاعتمد عليهما أولا<br>العلامة <span class="bd o">رسمي</span> تعني أن المعلومة مأخوذة من وثائق بيرسون و<span class="bd g">إرشاد</span> تعني ممارسة جيدة وليست معيارا رسميا</div></div>
<div id="crit"></div>
</section>

<section class="sec" id="v6"><div class="card cred"><div class="moe-slot"></div><h3>BtecLab</h3><p>منصة رسمية لتسهيل التواصل بين الطلاب والمعلمين ومتابعة الواجبات<br>جميع الحقوق محفوظة © 2026</p><div class="by"><span>صنع من قبل</span><br>محمد نضال عبد الحليم الإبراهيم</div><div class="legl2"><a href="/legal#privacy" target="_blank" rel="noopener">سياسة الخصوصية</a><a href="/legal#terms" target="_blank" rel="noopener">شروط الاستخدام</a><a href="/legal#cookies" target="_blank" rel="noopener">سياسة الكوكيز</a></div></div></section>
</main></div>

<div class="aiw hide" id="aiw" role="dialog" aria-label="المساعد الذكي"><div class="aih"><img class="ailogo" src="/ai-logo" alt=""><div><b>مساعد Groq الذكي</b><small>يعمل بنموذج Llama عبر Groq</small></div><button class="ib" type="button" onclick="closeAi()" aria-label="إغلاق"><i data-i="x"></i></button></div>
<div class="aib"><div class="chat" id="al"></div><div class="err" id="aierr"></div></div>
<div class="cin"><input id="ai" placeholder="اسأل مساعد Groq" maxlength="1500" autocomplete="off"><button class="btn" id="asend" type="button" onclick="askAi()" title="إرسال"><i data-i="send"></i></button></div>
<div class="aif"><small>قد يخطئ المساعد تحقق من المعلومات المهمة</small><button class="btn g" type="button" onclick="clearAi()"><i data-i="trash"></i><span>محادثة جديدة</span></button></div></div>
<div class="mto hide" id="mto"><div class="card mtc"><div class="mti"><i data-i="wrench" data-s="34"></i></div><h2>الموقع تحت الصيانة</h2><p class="mtmsg" id="mtm"></p>
<div class="mtt"><small>الوقت المتوقع للعودة</small><b id="mtu"></b><span id="mtc"></span></div>
<button class="btn" id="mth" type="button" onclick="maintHome()"><i data-i="home"></i><span>العودة للصفحة الرئيسية</span></button></div></div>
<div class="ckb hide" id="ckb" role="dialog" aria-live="polite" aria-label="الكوكيز"><div><b>الكوكيز</b><p>يستخدم الموقع كوكيز أساسيا لتسجيل الدخول وتخزينا محليا لحفظ إعداداتك ولا نستخدم كوكيز إعلانية</p><a href="/legal#cookies" target="_blank" rel="noopener">سياسة الكوكيز</a></div><button class="btn" id="ckok" type="button">موافق</button></div>
<div class="modal hide" id="gm"><div class="card gmc"><div class="mh2"><h2 id="gmt"></h2><button class="ib" type="button" onclick="closeM('gm')"><i data-i="x"></i></button></div><div id="gmb"></div></div></div>

<div class="rb hide" id="rb"><div class="rbp" id="rbp"></div><button class="rbt" id="rbt" type="button" aria-label="إخفاء وإظهار"><i data-i="chev"></i></button><button class="rbb" id="rbbtn" aria-label="المراجع"></button></div>

<div class="modal hide guest" id="pm"><div class="card"><div class="mh2"><h2>الإعدادات</h2><button class="ib" onclick="closeM('pm')"><i data-i="x"></i></button></div>
<div class="auth"><div class="prof"><div id="pav"></div><div><b id="pname"></b><span class="tag" id="prole"></span></div></div>
<div class="row2"><label class="btn g"><i data-i="camera"></i><span>تغيير الصورة</span><input type="file" id="pfile" accept="image/*" hidden></label><button class="btn g" id="prm"><i data-i="trash"></i><span>إزالة الصورة</span></button><button class="btn hide" id="psave"><i data-i="check"></i><span>حفظ</span></button></div></div>
<div class="sg"><h4>التفضيلات</h4>
<div class="srow"><div><i data-i="globe"></i><span>اللغة</span></div><div class="seg" id="sgl"><button data-v="ar">العربية</button><button data-v="en">English</button></div></div>
<div class="srow"><div><i data-i="sun"></i><span>المظهر</span></div><div class="seg" id="sgt"><button data-v="light">أبيض</button><button data-v="dark">أسود</button><button data-v="auto">تلقائي</button></div></div>
<div class="srow"><div><i data-i="type"></i><span>حجم الخط</span></div><div class="seg" id="sgf"><button data-v="s">صغير</button><button data-v="m">متوسط</button><button data-v="l">كبير</button></div></div>
<div class="srow"><div><i data-i="bell"></i><span>المؤثرات الصوتية</span></div><label class="tg"><input type="checkbox" id="snd"><span></span></label></div></div>
<div class="sg"><div class="srow"><div><i data-i="info"></i><span>الحقوق والسياسات</span></div><button class="btn g" type="button" onclick="closeM('pm');go('v6')"><span>فتح</span></button></div></div>
<div class="auth"><button class="btn r wide" onclick="logout()"><i data-i="logout"></i><span>تسجيل الخروج</span></button></div></div></div>

<div class="modal hide" id="sm"><div class="card"><div class="mh2"><h2>إعدادات الصوت</h2><button class="ib" onclick="closeM('sm')"><i data-i="x"></i></button></div>
<label class="fl">الميكروفون</label><select id="sd"></select><label class="fl">مكبر الصوت</label><select id="sk"></select>
<label class="fl">مستوى الميكروفون <b id="gv">100</b>%</label><input type="range" id="sg" min="0" max="200" value="100" style="margin-bottom:1rem">
<label class="fl">مستوى صوت الجميع</label><input type="range" id="so" min="0" max="100" value="100" style="margin-bottom:1rem">
<div class="srow"><span>إلغاء الضوضاء</span><label class="tg"><input type="checkbox" id="sn" checked><span></span></label></div>
<div class="srow"><span>إلغاء الصدى</span><label class="tg"><input type="checkbox" id="se" checked><span></span></label></div>
<div class="srow"><span>ضبط مستوى الصوت تلقائيا</span><label class="tg"><input type="checkbox" id="sa" checked><span></span></label></div>
<h4 class="fl" style="margin-top:1rem">اختصارات لوحة المفاتيح</h4>
<div class="srow"><span>كتم المايك</span><button class="btn g kb" id="kbm" type="button" onclick="capKey('mute')">تحديد</button></div>
<div class="srow"><span>كتم الصوت</span><button class="btn g kb" id="kbd" type="button" onclick="capKey('deaf')">تحديد</button></div>
<button class="btn wide" style="margin-top:1rem" onclick="closeM('sm')"><span>تم</span></button></div></div>

<script>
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
    d.innerHTML = (mine ? '' : '<div class="mh">' + avatarHtml(m.byId, 26) + '<b class="nmc">' + escapeHtml(m.by) + '</b><span class="tag">' + ROLE_NAMES[m.role] + '</span></div>') + (m.files || []).map(chatMedia).join('') + (m.text ? '<div class="mt" data-raw="' + escapeHtml(m.text) + '">' + linkify(m.text) + '</div>' : '') +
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
    'معايير علامة D (Distinction)': 'Criteria for grade D (Distinction)', 'رسمي': 'Official', 'إرشاد': 'Guidance', 'رابط': 'Link', 'المراجع': 'References'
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
</script></body></html>
`;

const LOGO = Buffer.from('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y8u///77ffv2KRQKxqm2YsWK2bNno4Cwp2VU6XQ6g8Gg1+sRaWmaRrMAOnFAtEf85/P5TDAym81GImVt73TZsmW7d+8GAFhZWV29etXb27sL70uv10dGRu7YsQNp+AAA+Hz+yy+/vHr1ahTXgF40M99s9j8kMjMzFy1a1Da0btCgQbt27WIUO7stZDLZ4cOHd+7c2TZ+ob6+Pjs7+76C1gaDIS8vLzs7m1Eobova2trVq1ejrQGO4+05539yaG1tPXLkyIgRIxi3AofDCQsLexIpm2Zv//OO69evz5kzRyAQMFNA//79v/nmG+bsqrspajU3NzNeLrFYfPDgQQjhzp07HR0duVyuk5PTb7/91vYHl5aWjh8/nsvlcrncCRMmMPcll8uPHz/+/vvvu7m5MUEyu3bt6swzs7Z929zc/OuvvzJhiMhImTx5cnR0NPOTzP58M/kfPxISEl599dW2VoCbm9uaNWtQ7fduBblczkSzAgA+/vhjmqaHDx/OvPLCCy+0lTb6/fff21qFTJWhgoICdALq6Og4ceLE77//HpVFoiiqkzlWVlb2xRdftHXpsdnsF1988dy5cx2VQjPDTP6HRFJS0uuvv97W82dpaTlv3rzY2NgnGp3eUeTn569du3bBggWff/65XC6naTo+Pn7q1Km+vr4hISExMTFt2SuXy995553AwMDhw4dv3769bbxQamrq9evXa2tru2RFJUkyOTl5+fLlbYWPBALBjBkzoqOjzbQ3e/u7wB2YnZ194MCBv/76q6amhlmIhg4d+tprr7344osuLi53Xd/JQNEE931do9EIBAKCIJhrmB+p1WoJgkD1zpGr7J/a6QTI5fILFy788ccf8fHxKPcZefLDwsIWL178wgsvoFAFsz/P7O3vGlRUVBw9evTgwYM5OTnMi87OzqGhoS+99NKwYcOYUHkz2gmDwZCRkREeHh4REYFEEBB69+796quvzp07lwk0MsNM/q6HWq2Ojo7ev3//lStXmCQcgiD8/PzCwsKmTp3aNonVfP70TzZRUVHR+fPnw8PDUXovepHL5Q4dOnTBggVTpkxhMhTMMJO/243mzMzMY8eOnT59GilSoNclEsmQIUOmTp0aEhLi4eFxbyDdc95p5eXlcXFxZ86cSUxMbGxsZN7q1avXiy++OGfOnLYiKGaYyd8dBzGznisUitjY2IiIiAsXLsjlcuYaKyurgICAiRMnjhs3ztPTs20+zDO/d73L3jGZTCUlJVeuXDl//nxycnJDQwNzpYWFxahRo2bMmDFp0iTGyWfe25vJ/5Th1q1bsbGxp06dun79OhMmCAAQi8X9+/cPDg4ODg728fH5pzz8Zw/Nzc35+fmXL1+OjY3Nzs5umzgkFosHDRoUFhY2adIkLy8vs31kJv+zsKGFEN68eTM2Nvb06dMZGRnNzc3MZTiOu7q6BgUFjRw5MigoyMPDo535OU8RtFptSUlJWlpafHx8UlJSaWmpyWRqy3kfH5/Q0NDJkyf7+Pgw0obmpd5M/mcKNE2XlJRcvXo1Ojo6LS2toqKi7SPg8/nu7u6DBw8OCAjw9/f39PS0srLqqmO2R4RCobh161ZmZmZ6enpqampxcXFLS0vbCxwdHf38/MaPHx8cHOzl5cVkCpphJv8zbgsAABoaGtLT0+Pi4pKSkvLz8+/KnEcRuB4eHr6+vr6+vt7e3s7OzlKp9MmpjD8KKIpSq9W1tbUFBQU5OTk5OTk3b96sqqq6SwVMJBJ5eHgEBQUFBwcPHTrUycmprXFkXufN5H/uoNfrKyoqUlJSkpOT09LSioqK2noHGNrY2dm5urp6eHj069fPw8PDycnJzs5OLBa3TTfotB/c2toqk8lqa2uLi4sLCgqKiorKy8vr6upQQYS2EIvFvXv3DggICAoKGjJkSJ8+fcyBD2bym3EfGAyGW7du3bx5MyMjIz09vaioqK6uDpWyuAtCodDW1tbGxsbFxcXNzc3JycnZ2dnW1lYqlSL1HoFAwOFwHs5SoCjKaDQimQClUqlUKpubm6urq2tqasrLyysrK5F2wF2WPGOz2NnZ9enTx8/PLyAgAE1VnT9DmWEm/9MNuVxeVVVVWFiYl5eXm5tbVVVVXV2tUqnaOsz+9kQxjMvlCoVCiUQiFostLCz4fL5EIpFKpWKxmCAIDofD4/EY0R5Ecr1ebzAYkEawSqVSqVRarVatVre0tKjV6tbWVoPBgJQ/7gVBEBYWFg4ODi4uLkjDy9PT09XV1c7O7in1VpjJb0Z3RGtrq1wur62tvXXrVmlpaUVFRVVVFarb1draqtPp/mlSeHSwWCw+ny8UCq2trW1tbZ2cnHr27NmrV6/evXs7Ozv36NFDLBab2W4mvxmdB4qikHGuUCiQgFdjYyMS8FIoFAqFQqvVItF+pOHFLOB3hdwgkwEp+XG5XD6fL5VKra2tLS0t0R89evSws7OzsrKSSCQCgaB7+h3NMJPfjP+BSbxHol2I/IxuL/MHjuM4jrPZbBaLhWGYeQ03k98MM8x4NmGe3c0ww0x+M8www0x+M8www0x+M8www0x+M8www0x+M8www0x+M8www0x+M8www0x+M8www0x+M8www0x+M8www0x+M8www0x+M8www0x+M8www0x+M8www0x+M8www0x+M8ww4zHh/wEXIogEtjFHPgAAAABJRU5ErkJggg==', 'base64');
const HERO = Buffer.from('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', 'base64');
const SAD = Buffer.from('/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAGvAggDASIAAhEBAxEB/8QAHQABAAAHAQEAAAAAAAAAAAAAAAEDBAUGBwgCCf/EAFYQAAICAQMDAQQEBg0ICAMJAAABAgMEBQYRBxIhMQgTQVEUImFxFRYygZGSGCM0U1RVcnSUobGy0TM1QkNSc4KTFyQnYnWiwdJERVYlNjdjg4Sjs/D/xAAaAQEAAwEBAQAAAAAAAAAAAAAAAQMEBQIG/8QAJxEBAAICAgIBBAIDAQAAAAAAAAECAxEEIRIxQRMUMlEFIjNCUmH/2gAMAwEAAhEDEQA/AOqQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEHOK9Wl+cRkpejTAiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAN8FJqOoUabh5GZkWdlOPXK2xpctRim34+5GNdTepWj9NNvy1PVrZQdrlVjKMHPut7W4p8ei8epwfvfqbuPfu4svWcjKuxpZMIxnj4ts1UkoqPiPPx4A7B/ZWdLGuPwzlL/wDaT/wNab/9sXJwNf8AdbMxsDUNK9zB++yqpxn7zz3LjlePQ1DtP2ed+700LG13R8DGtwsnu93KeTGEnxJp+H6eUzcewPY8ws3b6s3pfm4Wre+mnViXRlD3fjtfPHr6gYr+zT3r/E2i/qz/AMT0vbP3w/K0TR2vshP/ABNmfsMdjfxprP68f8DZuw+k229h7fr0TFw6s6quc7Fdl0wnY+588c8egHDO++rW6d9bht1u/JyNPssrhX7jDtshWu1ccpc+p1/7LWXlZ3R/Tb82+6++WRkczum5Sf7Y+PLNk/ixoX8S6b/Rof4FZiYWNg1KnFx6sepNtQqgoxTfr4QE4AADnXrp7Re5OmG+p6Dpem6dk4yxqrveXqXdzLnleH9h0UYX1L6WaH1P0j8Haqp0ftsLfpGPGKtfbzxHua9PIGjenvth2Z2tzq3tRhadpqpk424lU5ydnK4XHL8epujZHW/ZfUTVp6Vt7ULsjLrqd8o2USguxNJvl/ejSnUL2PMfD0KE9k25mdqjuipV5d0Yw9355fPHr6Gnt2dHOoHSrS463qdawKLLVjqzFyuZtvl8fV88fVA+hKnF+E0/zkT55dM+se4unm5FqTyLc6u6CothmWTmowck3JLn14R2hsTrZs3qNql2mbezrr8mmr301ZRKC7eUuU396Az0BeUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYh1L6jaR010F6nq1s61c5U4/bW5qVva3FPj0XgyjOzKtPxbcm+XbXVCU5P7EuXx+g4f9oXrn/0l5i0XSVXPQMe2F9FkqnC52drUk/Ppy/kBg28d5691a3YszM7I5ObOqmGPVKSpjL8mLSbfHr6nWPQXoFj9PdO/CmuUK3XMmqVGRRNwtphHv5i4+PXhIwL2QunGq4uZkbt1DDxpaVmYsqaHPhzVkbFz9V+no/J1WlwgJdGNTi1qqimumtekK4qMV9yRNS4AAAAAAAAAAAAAlwScrCxs2v3eTj03wT5UbYKS5+5k4Ac6e0P7PX4zK3c+2auNUXarsfujXTGmEHy0kvyvCOTtvanZomv4WUr78aFWRXK2Vcmm4KabXj18L0Pp3OKlFp+U/Bzr7Q/s8Lc8bt0baqS1Tw8mqdsa6Y0Qg+XFcfleEBuzZm89J33oVOt6JdOzCulKMHOPbL6r4fhl/PnZ0m6sav0w1+OVhzhbjX9tN8L+6cYVuacnGKf5Xqd7bM3hpe+9Ax9e0ayyzByXJVysh2SfbJp8r70BfQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD9AUuqZU8TTcvIr476qZzjz6cqLf/oBzX7XnUbTJ6dXszEycurWcXJqyrFGLjB1uEv9JPz6rwar9mzpxpfUTed1Osxyo0YVCy6pVPtUrIzXhtp8r7DDtz7u1HqjvyjVNcjTDIy7acexY8e1dqaj4+3g782DsLR+nm36NG0aE/cVOUlZdxKx9z5acuAMix8anFrVdNUKoL0jCKSX6CaO5AACHd9g7kBEAAAAAAAAAAAAAJGfiQz8O/EtclXfXKqXb68SXD/tJ4A4R68dB8npnnPUdLhKzb904U0Tst95d39vMu5JeF4ZlXs3+0BXtevG2fr6rr0xfteFOilux3WWc/XfP5P1n5OuNV0vF1jAyMLLqjZVdXKt8pNpSTTa59H5Pnt1q2bp3TzqPqGgaPO/6JixqlXK2fdNOUFL1+9gfROqyNsFOEoyT+KfKPRpL2Wd76Rq/T7A27VqMsnWMCuy3KqkpOUIytlw3J+H6r4m7QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAByZ7WPVrXMHXrNj4P/AFPHqjTlvKotlC2fdCXMHw+O3ydV6jkSxMHJyIJOVNU7En6NpN/+h84+qO/8zqXuy/cGfi0Yt8qoUOultx4h4T8gQ6cdQJdPNbu1WOjafq07KXUqs2PdGD7k+5fb4NwL22N0pJfi3pH68/8AE5xAHcGx/aq2dqm3cfK3VqOPpWrTlL3uNVVZOMUn9Xzw/VeTC98e2Rk6VuTJxNr6fpuqaTBQdWVb7yMptxXd4+x8o5U5fJB8sDb/AFH9pbdXULTcXCVMNF+j3O73uBfZGU+Vx2vz6fEuPTP2nN0bP0zH0CeJRqysyu76Tm2znau9pcc8+iNHE3FhZZkVwq5VkpqMOHx9Zvx5A+plU3KuDfq4pvg9muOgmgbl2z0/p0/dkrpamsi2bdt3vZdja7frcmxwAAAADkADF9/dRdv9OtNpztfzHi15E3VS+xy7ppc8Pg5ey/bS3VNW0w0HSVGScVPunzx8wOySXkZEMWmy61uNdcHOT49Elyz5n2793VZKU1uPV49zb4WXZwuX954e+t1Si4y3Jq7Ulw08uxpr9IHdFHtKdMMrJrxqdxKV1s1XCPuLPMm+EvT5mzoy7uT5YV2SrsjZCbhOL7lJPhp/M639k3qvrO477tn6jxk04WPPKWZdZKd025rw236LkDpk0R7U/TfO3btXGy9A0fHvzsbIeRl3pQhZ7mNcueZPy0vHg3uvKPFtML65V2QU4STjKLXKafqmB8/ugXUXO6e71rjh4ePlPV51YNnvm/2uLsX1lx8T6B8+eDgD2j8enRes2s1aZTXhV0+4lXHHioKD93F8rj08+Tpv2T9SztW6UQytQy8jLv8Ap98fe32OcuFxwuWBuUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFrf+Z8/wDm1n91ny9uX7dZ/Kf9p9Qtb/zPn/zaz+6z5gwx7MvPWPUubLbeyC545blwgMi6d9PNZ6ja8tJ0bH99OEVbfzNQ7au5KUlz6vydQL2LNnySf4f1rz/u/wDAzv2ftg5uxOn+Jp2t6fjY+rQstdk6+2cnCUuYrvXr4+Bs5LhAc7fsK9nr/wCf61//AB/4Giut3RDO6Wak8nGjZboF04U42TdOPvLJ9ndJOK9PRnfk2kuTlj2xd8aHqOBhbTx8qUtX0/NjfkU+7aUYSrfDUvR+qA01tboBv7eehY2uaNpVV+DkqTrm8iEW+G0/DfzTMa3jsrXOnet/gjXsdYucq43KMLFLiL9HyvuN5dAPaMwNnaC9s7mdOJp2DRKWHdXVOdltspuXbLj4eX58Gm+qPUTP6n7plr+o42Nj3e6jQoY6ai4x54flt8+QOiPZ+697V29sXE0jc+uZUtWll2eLYWWvtlJdq7vJ03CamuV6ep8sITcJJptNPlNfA7S9lHqPp2sbSq2vkalk5WvUSuyLI3KUv2ruXH136+q8Ab/AXoQk+EAcu31NH9cPaMxum+RHSdDhj5utVWr6Tj5EJqMK3HlSTXr8CT7QXtAY2xKL9uaLKq/XJftWTVdXNKqmdb4lGS4Xd5XxOK8vNys++V2XkW5FsvyrLZuUn97YGS9RepOs9SNfv1fU5umNri44ldknTU1HjmKb8NmJvy+TKNhdNNx9Sc3Iw9uYcMi7HrVtissUEo88er9fJtuXskbkWwoZUceb3V9LcJYf0iv3HuP9pS+f5wOe0uXwbA2d0J31vzRIa3oOmVZGDZOVcbJXxi3KL4fhshvfohvXp1pEdX3Bp9GPiStVKnC+M33NPhcL7mbs9nvrrsXYPTbH0TX9Ttxs6GTdbKEceU12ylynylwBzhvHZmsbD1uzRNex44+dXCNkoRmpJKS5XlEdk6jmadujTJYWVkYzsyqYTdNjg5Rc1ynx8DLfaD3lo2/OpOXreg5EsjBsx6a42Sg4NuMeH4fk1tCcq5KcJOMotNNPhpgfVCMl2ryv0jvXwaf3HzF/G7cP8e6p/Sp/4mbdJ+tuu9P9yfTLsqeoY+UoY9/0y2diqr7k3KK59eEwMo9q/ZGt6fv/ADt15ONGGk6jZXTj296bnKNS5XHqvRm0/Y+3toj2hHZ6ypfhmN9+W6Ox8e6+r559Cy+1VuvSt69LNs63ol8r8HI1Gz3c3Bxb4hJPw/K8pmDex03Lq1Y38NNu/tiB28AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACi1v/M+f/NrP7rPmHTlTwtThlVpOdFysin6cqXK/sPp5rf+Z8/+bWf3WfL2/wDy1n8p/wBoH0Q6Jb+zuomwMTcGq141GVdbZW4U+IpRlwvVmeO6vj8uH6yPl5ja1qmHUqcbUs2ipeVCq6UYr8yZM/GXXF/851L+kz/xA7G9oX2gKdj0Xbb0Odd+tTXu8qFtcu2uqdb+tGS/0vKOYenGwde6ubo+iYznlunstzLbb+Jxp7lFtOXq1yYXlZeRm2u7JvtvtaSc7ZuUn+dnQvsUzUN7665NJfg1er4/1kQNiZfsa7Goxrro6prTcISkk7IceF/JON8ur3N86+Gu2TS5Xnjk+omZkwrw75qdbca5SSbXD4R83upG9cvfu5rNWzMLCwrYwVHu8SvshxFvh8fPyBipv/2Muf8ApOzv/DbP78TQK9TsL2Q+n2lYm3ob4hff+E8n32JKpyXu1BSXlL158AdIr0KHXM6WnaPnZlfa7KKLLYKXo3GLaX9RWx9DQftk5eRh9OdNljZF1EpalGMnXNxbXu5+Hx8AOTuoe+dQ6i7pydxanTRTlXxhCUKE1FKMUl6/cWzbumw1fXtNwLXNVZWVVTNw9VGUkm/6y2ttvk6F9jDEx8zfOsrIx6rlDT1KPvIKXa/eR8rn0YHU2wOn+j9PNBx9G0qtzhQpL6RbGPvZpyb4lJLz6mT8JfAJcHi++GPVO2yXbCEXJv7lyBor2yJKXS3HSa5/CVXj/hkcTPk2x193zi9S+ozv29mZd+n2VU0RrsUoRVqbTfa/Hq/U21sD2PdMzNuVXbyuzcbV5WT7q8S+Mq+zn6r9PXgDk3y0QNx9duguT0xynqOlqdu3rJ10VW3WqVrtcW5JxS9Fw/Jp2S4A8kU+CAAqJ5+Vbi14lmTdLGrbcKnNuEX80vRG7vY5/wDxZs/8Nu/vRNEm9vY5f/azZ/4bd/eiB28AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACi1v8AzRnfzaz+6z5fZNcoX2KUXF9z8NcfE+pskpJp+nHozjz2kelO5de6kZmqaHoqs0+OHSu+pxhFOMX3eCa1m06hEzEe3OHA488FdpGJDM1fCxLeey/Irql2vzw5JPj9J2Ln+x7sOGBkzxLdanlKmcqovIjxKfa+1fk/PghLixrgnYudk4MnPFybqJNcN1TcW1+YzHc/Rre+z68O3W9FniQzciOLQ3ZF99kvSPhl4fs0dU//AKXt/wCdD/EDX/4f1d+uq5/H84n/AIlBKTk+W+X8y67n2vquz9Yv0fWsV4udj8e8qck+3lcryvsZaQIr1Og/Y2vyn1DzKZXXvGWnWONbk+znvj6L05Of6KZ5F1dNce6dklGK+bb4R377Omy9S2Z04xdP1zToYeqRvulJPtc+yUuV5XwA2lHjjwag9pzYes7/ANh0Ymi11Ttwsr6XarLO1KuNcuePm/JuBLhcEjNupxcS6/IaVNUHOxtcpRS5f9QHy1srlXJxkmn8muDb3s19Stv9Md0alqO4bb6sfIw1TB01Obcu9P0+4svX7cWibq6m6hqm3r6r9OtrpVc6odsW1BJ+PvNc8gd1/suOmP8ADdS/okjR/X72h5b9l+BNtXOOhr3dyyHCVV/vEn3R55/J8mhORyBvT2QKcfI6n5Ky66bYLTrGlak1z3R49fiduOyFceZSjFc8ct8Hy50/UcnTMuvKxbZ12VyUk4ya54fPD4+Bsjf/ALRG7+omiVaPqSw8aiu6N8Z4kZQnzFNJN8+nkDoP2ieu+Ds/Ht21pdONmay3F3V5VHfVGmcJfWi/9r0OLLGm+Uz3kZV2VNzvtnbP07pybf6WSQAAAHXnse9PdKjoi30rMn8JysvwnHuXuvd/V+HHPJyXp+Dfqebj4WLD3l+RZGquHPHdJvhI739mvaGt7G6bx0fX8KWFmrMut91KSf1Xxw+V9wG1QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeLk3XJR9Wnwa/wA+i2GRKvLTlPjiSk+eUzYTRiO58K2OZLIcF7qSjFS5+Jt4N9ZNT8snLrM1iY+HLXtE9PNN0GmndunWPFttyK8dYtNcYVw4i33Ljzzyi/8AQP2laNHw3oG9s1VYmPXO2vUbpWW22zcvyX6+EuTcGq6Rh6xhWYedj031zTS95BS7G013JP4rk5I6sdJc3p7nPIxo3XaLOUa6su2UVKc3HlrhfI98zj+M+VfSeNmi0eM+3dGjaptjqTouJrGHDG1XT/eudFl1XKjOL45SkvDTMc3z122ZsbK1DSc/Va69YxaXOONKubUpOPdBcpfHx+k4Mwd37g0nFjiYGuali48G3GqnIlGMW/XhJ8FBqGo5mr5U8vOyr8q+fHdZdNzk+FwuW/Jz2pfeo29snqJuzN3Ll4tWJdl9ndTVJuMe2Kj4b+4xjkcfee6aJ5FsKq1zOclGK+bb4A2R0C6dYfUvfP4Lzcy/EhjY7zIzpSbcoSj4fPwfJ9BaoqKUfkuDQPs2dCMzYMo7n1x5GLrVlduNLDcoSrVblFqXK+Pg6BAFr3V/92NX/mV39xl0KbU8KOpadlYU5OMMiqVUpL1SkuG/6wPltN8yfPzPJvHqL7Le69v6xnPbmFdqOiY1KtWXdbXGTSjzP6vK9PPw+BpBxaA8l/2bsjXN+6o9K29h/TMxVSudfeo8RXq+X96LAba9mne2g7C6g2atuHN+h4bwrKVZ2Sl9duPC4Sb+DAx3efRne2wdKjqu4dIeJiStVKs97CX1mnwuE/sZaNmbG17f2p2aZt7CeZl11O6Vfeo8QTSb5b+bR9DNC1zavVLQIahgxxtY0t2yjH39HMe+Pr9WS9SuxNA0DbztzsLSdPwXCt99tGPGElFeX5S5+AHIXT32TtzaxrN1G8cbJ0XAjQ5130zrscrOVxHjn5c/oNc9Zdg4nTTfWVtzCy7sumiuuatuSUn3R5+B051E9rHbWjaNVfs7KxtZ1F3qE8e+qyCjXw+Zc8Lzzx+k5V6l7+y+pe679x5uJRiX3QhB1UybilFcL18gYsGmX3amy9b3rm24mh4f0q+mv3s498Y8R5458s3BpXs3VLZt2p67l5uDqtVN1s8aHZKC7U3Fc/aki6mC943DxbJWs6lr3o3svXd370wHouE8ladkU5WT9ZLsrVi5fn1Powlwc9+yV05wtH2vXvarMyJ5er0Tx7aJJe7go2vhp+v+idCFL2AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGObpzKZVrEUv22MlJrj4eTILp+7rlL5LkwHOzZ52TK+xJSaS8GvhYfO+/0y8rJ411+0hJyn2r1bSRgPtA6tl7H2ZTlW6ThZscu943bkx7lDug/rRXwZnsW018H8zJq9Fwty7alhalj15MLYzhzbBTcG013Ln0Zu5170r16ZuJWtpfNfDw7tRzKMTHh3XX2Rrrj6cyk+Ev0s6I6Teyxr73Ir964dmn4mJ2X0OqyFiusjNPskvPhrkwnrZ0U1DpPqyzcF32aHOyFeLl2WL3kre3ufhenDTL5039qXcW0NO0zQMzGxcvCqu4uzMiU53dkp8yfr54TZxnTdh/iTtj/AOndI/olf+AWytsJprb2kpp8prEh4f6D1tXdWlb00XG1vRch34OR3e7m4uLfDafh/ai8J8gQjFRSS+BEAAAAPFtMLq5V2RUoSXbKLXKkvkzmn2xNvaRpOydHnpul4WHOWoOMpUURg2ux+G0jpktuv7fwNyaZfp+oY9V1dtc4JzrU3W5JrujyvD8gfL+S49CHk3zvf2Td4YW48nH2rhSz9Ih2+5vyL4RnP6q55X38lh/YsdUv4jo/pUP8QLB0u6wa70s1OeZp6WZVKqVf0TIsl7lOTTcu1P18EeoHWbc+/dft1ezLv0xWVQqeLh5E41fVXHPHPqy/fsV+qX8R0f0qH+JZN2dEt39PsCjVN0YFeHp9mRCh2QujNpv7F9iYgYFw3559TIdj7I1TfOsLT9NodzglZdxJR7K+5Jvz950btrplsndewtNxdIyrsjBozZZEMx0xjdbJN8wlyue3k2fi6Rp2nWO3D0/ExpyXDlTTGLa+1pHRw8PeptLJfkxG4iFm2RsbS9h6NVp2AveuLlzkWQirZpvnhtfAl6hufOzdyV7c2tg42q6li21z1PGv5jGnGlxzNP0k/PoZVTBTuri/ClJL7jNdM0PB02TtpxqlkSj2zv7ErJr5OXqy/l5fpVilVPHp9S02sqcDBxtPxo42HjVY1EOe2uqCjFfckVA9Acd0QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADYPFsnGuUl6pchEzpYN050FWsWE2rU1J8ePBjHH6Coz82zOvdtiSlxxwvQp14j55O/xcX06R+3Iy5PO23qqPdZFP0ckn+kz7Awo4OLGiDbiuX5+0x/bGBY7Xkzri6XFpN/Pn5GUx8I5vOzed/GPUNvFxeNdypM/S8LUq1XnYmPlVqXcoX1qaT+fDObvaK9nd6nLI3ZtaiTy39bLxk4V0U0wr8yiuF5+qjpw8W1wtjKFkVOMlw4y8pr5MxNb55dL+s24uleVkXadXDMquq9yqMuU3XUu7u5ik/DOkenXtYbb1XRq3u/Ir0/WLb5QVGNROUOzlKL58+XyzOupnRTbfUbSaMG6j8HvGsldCeDCFcpy7WkpPj0OVsr2VepmN725adiKqrumpfS4c9q88/1Ad1xtjKKkpLhrn1PafJ8yK907jwsuFstV1JumxPtlkT7W0/T19PBude2fvaEUlo+hvhcc9k//cB2gDn3YvtcbVzNu1XbxyfoWsOc1ZTiY05VqPP1Wn5+BkP7LDpb/G2Z/Q5gbhBzn1E9rvQ8LSaLNjWV6hnu7i2vNx5wjGvh+U+V554NeP20t7p8fgbQ/wBSf/uA7OfCId8f9qP6TjCftm73urlW9H0VKSa5UZ8rn/iNL27m3HZbOf4W1Vd0m+FfZx5/OB3xvTrrsbYWsy0bXtStx81VxtcIUSmu2Xp5Xg5m9ozrzjdRGtvaGqMjQq51ZVeS4Sha7VFpxafw8/IxPa3RPqH1P0lbg02iGdjynKlW5WWlPmPhr63ngz7p77Iuv5mtW175qng6aqW4W4WTCU3ZyuFxw/HHIGotj9Q9Z2Ndk2YK9/Xfjzx/dXSn7uHd6yik+FI3N7OO391ynburU7r7tFy6J0UTtyHP9sjJcrtb8ej8nROxOk+3Nh7eq0PFxK8+quc7FfmVQnY+588N8eiLxrWjwjp0KMDGpprrk5OFcVFJceeEvBowZZi8bnpTmr/Sde2KSyqsCDy75NU4695N8c8Rj5b/AKi4bF6zbO6i5+Rgbd1CzIyMer31kZ0yhxHnj4/aWnMxY52FkYs5NQvrlU2vVKS4fByb1P6a6t0u1Kefo+Tl1aRfKNNWQr+LJS7eWpKPD45TNn8hjmdWhm4d4j+s+30Ai1JcppkTkv2dPaHjpsMbaO6LksZL3eFkKM7Lrrp2ek3y/Hn1Os1JS9GmctvRAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC167nzwcPvhFNyfa0/kXNvhNv4GD65nQzc2U6pydfCXD+Zp4uL6mSIZ+Rl8K/8AqgT55+3yeklyu70588HmPlckfQ70x1pzK/uWQaZrWNh3fRIt/Rv9GTXMuWzJ16GuafF9fH+3H+02NH0RxOZhjHaNOjxbzavY3waw65dU8vpbp2i6hi149lWVqMMfK95FycKuG5OKT9eEbOkk15ODfaoysh9Y9Yx3da6IwolGpyfbF+6j5S9DG1O2do7s0ve+gY2u6NbO3Byu73c5wcG+G0/D9PKZeJQjLw4pp/M1b7ML56K6B/8Arf8A9sjagGDdQOkG2+omix0nOx1hVRujd7zDrjCfKTXHPHp5NdfsMtifxlrX/Nj/AO038AOV+onse04mj1T2LZlZmou5KyGbfGMFXw+WvHrzwa6XsmdUvjp2n8fzyJ3aAOY9j+x1pWVtzHs3fkZ+LrLlL31WJfGVaXP1eHx8uC/fsMtifxlrX/Nj/wC038gBoOr2Nti02wsjqOstwkpJOyPHj8xumvbWjQrjD8E4D7Vxy8eH+BcwBIxMLHwqlVjY9VFa89lUVFc/cifwAAJGb+5Lv5D/ALCeyRm/uS7+Q/7Ca+4eb+pa9RXaZo2Hr9Gbp+bTXZVfjyhzKCbh3eG48+jKJF82h+7Lf93/AOp3OX/hly+P/khxn1y6K53SfWFnYTn+ArrY1Yd87k7pTUO58peV5TNkeyR1R1rN1l7KzJ13YMab81ZFsnK3u5j45b9DeXWPpdg9UttLAy53xvw3PIxVXNRUruxqKlz8PJwvuzam4+k+5Y6bqco4uoQqhf8A9XubXa3ylyvu9DhOs+kqfJE110G37qfUfp9Rr2r10V5Usi2hxpi1Htg0kbFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAebJquLk/RLkD1yC1vcWnL/Xr9BbsvdUoXOONXCyv4SbaLaYMlp1EKrZqR8sl5HJjuBulWWyWVGFUOPDXL8le9xad+/r9AtgyVnUwRmpMb2qc/Now6u66agpcpc/FmAyjy2/tLtrurLUZquvh1QfMZL1fgtZ1eFhmlfKfcsHIyRe3SCXCHkiQfoblCu0PT46hluE5yh2rv5Xx4ZnK8IxLan7vn/u3/ajLV6HC51pnLqXS4tdUWndd1lO19XspnOFkMK6UZRfDi1CXDR859vZ2VuDfej5GsZFuoW352PC2eTJzdke+K4bfquDrL2wtX1DSNhaZPT83JxJXZ3urHTY4OcHXLmL49Uao9jjSdP1bfGsLPwsfKVGAravfVqXu5qyPElz6P7TI0uytO0zC0jErw9PxaMTGr57KqYKEY8+XwkVIAAAAAAAAAAAAAAAZIzf3Jd/If9hPZIzv3Jd/If8AYTX3Dzb1LXyLvtnKqxMyTul2d8VFc/PktK9CZjfuuj+XH+0+gy0i+OYlycU+NolsL1OdPaX6EZ+8757u0J5GZqkYVUSwl2qCqipOU+X559Dov4cFPqSX4Oyv9zP+6z552HEXszdRsbZe9JY24NbvxNIeNbXXRKUpVe/lKPHEV458Pydywl3RTXxXJ8vMB/8A29jfzqP99H1Bp/yMP5K/sA9gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWTdNsq8KHZNx5mueHxyi9P0MN3PZP8JSh3NrtTUW/Bo4tPLJDPyLTFJ0tS/MR4RDn0PR34hzN7Q7VxwFFL4ESDfHwJBLh8gnYuLdmylGiHc4rlrnjwSeeHwzzFomdQa1G0QTHjWrH+kdv7U3288/EkqXKFbRPonpcdCzq8DIsttlwnBqP2sq/xuyfT6NX+llk7eUSsmORHT83Ix4RnPGondw3wn2xb/wDQzZePj3N7rqZbxEVq0R7VWj3Xwp3NZqubKOVkQpWnynzRVxW/rRXzfH9ZnfskdOMLSdtVb4pzL55eqU2Y1mPJLsgo2+Gn6/6JondPVjUerVukbd1LT8TConn1c247l3/Wfb8X9p2z072Ph9Otp4m28HJvyaMVzcbLuO590nJ88ePicfN4+c+Hp0ccWiv9vbJV6AAqWABLyb68Wmd9r7a64ucnxzwkuWBM5HJy3v72xr9J3Hdi7SwNO1XSowg4ZN6shJy4+suPHoyx4Htp7kuzcerL0DR6sedkY22KVjcIN+X6/BAdgAwnZXWHZvUDPu07bmq/TMmir304OqUOI8pc8tfNozSM1JeAPQAAsG8d86DsHS46ruHN+h4c7VSrOxy5m+eFwl9jLRs7rJsrf+pz0zbusLMy4VO6Vfupx4gmk3y0vmh1a6a4fVLar0XMysjGjXasiuVHHMpxT4T5+D5OFc7RtxdJ9504GqTv0nMrlVZb7m7z7qUk/Li/K4Xp9gH0g+BJy1zjWr/uP+wtWz936PvfQ6dY0LK+l4VkpVxt7HHmUXw/D8+penHlcPymI6naJjcaa4ivTyTcXzk0/wAtf2lVuCuFeqWxhFRXCXC8IoapOqcWvLi+UfQ1mb4tuPMeNtS2Min1KS/B2V/uZ/3WUdOt1VaJZqmbJVVU1ztsaTfbGPLb/qOTfaB9otbpb2/tHLT0r9qv+n0uyq5zXPdD4fV8o+fmJidS7ETuNtB4EX+Hsb+dR/vn0/qa9zD+Sv7D5+9BOn2B1I309N1LKycarHx5ZinRx3SlCUfD5+Hk7X1jWpX9uPjSaqil9Zcpt/IsxYbZZ1V4yZYpG5ZBk61hYlrquuUZpc8cEr8Y9O/fv6mYZY5WPulKTl82+Tz2y+Z0o/jq67linmW31DNobg0+c1GN3lvheGXJSTXqjXCUk+U+GV2Dq2Tg2SmpOzuXHE5Noqy/x8xG6S94+Zv8oZ0Cj0rMnnYVd84xjKXPKj6FYc6Y1OpbYnfYACEgHI5AAAAAAAAAAAAAAAAAAAAAAAAAAAAAGwBIvxab+7vrg21xy15Pc7Ywi5SfheS2vcunJte9l+qz1Wtp7q8WtX5Y9q2jz06zuim6W+Iyb88lvL9qG5+65xpqrtpSXDnH4lly8l5d7tcIwbXHEfCO3xrZZjV4cvLFIn+svB5kyK9BJc8I1q5VOnajbp8pzqhF98e18lM/rS558lfiV6ZKiLyL7oWfGMUXLE0DTs2n3tORa48tefBjtyMdLTMwurim0a2x5Sk49vc+3n058Hnjh/cV2qYdeDlumuTlFJPl+pRt8Js00mLR5V+VVomJ7RPLb+tFPxJdsl818mQ8t8o9q3tx8mrhcX1Sqcn6x7lxyvtF5667Kz25R6m4lGF18w6cXHqx6o5eFxCqCjFeYfBHehyJrvs+vB1TR9X0PNz9SyqdQpsyZZly8Uxkm3z6v0OtMTMqy6Y21S5hL0bOFyMdq2mZjTq471mNRKeOUjw7I+jaX3s19vrrns3p/qlmkaxn21agqVcq40Smmnz2+V9xn1K3bYF18KKbLZviFcXOT+SS5Zxl7QPtEWbxvloO2Mlx0iuULY5lTnVbOfDUoNc/k+TXfUHq9uff24bdXtysjT++uNPuMO6cK2o+OeOfV/EzToJ0ByeoN1Wu6z7yjQ13Oq2myPfO6El9Vxfw9SdSjbFti9CN6b+0/F1rTdOjbpV9/u5Xe/jGSSlxJ8Pz48m/c72L9q1YV88TWNYsyY1ydUJOCUp8eE/HzOhMDBxdOxo4+Hj049K8qFUFGPL9XwipIS+eO6elvUHpJhVavqVdmlVZNn0eNuNlruk+HLh9r548G1egntK4+38H8Ab0y1Vg4tUpUZrjO262xz54l6+OGzqjX9BwdxabdgZ+PVdVbCUE7IKTg5Ra7lyvD4Zy/wBRfY/lp2l40tj25epZ0ruLoZdsIRjXx6r0888AdM7T3XpW9NEo1vRsh34ORz7uxxcW+Hw/D+1F45XzPmxuTF3j061a7bedqGdg5GJx3UY+VLsj3Lu8dr4+Jc+n/WbdPT/XJatXlXanN0yp9znXznBc8eeOfXwB9E3w0cLe1y+OsmVx/Acb+6zcuyfa223m7Xlkbruhg6332cY+PROVbS/I8/acx9Q98al1Y3p+GMvGx6MvIjVjRrp5UXx4i/P3gde+yUv+xjT/AOdZH983Ia29n3Z2sbD6bYeia5RCjNrvuslCE1NdspcryvsNkgYfufDuhnSyXHiubSi+fV8FmfPb6LybEyKK8itwsimmuPK9DBdWxI4WbZRBtqPHl/cdfg8jyj6c/DncrFqfKHJfWfUtwZfVjUNF03U86EcmdNFePDIlCtucIrjjnjy2ZH0/9kvcuo686d6Y1um6Z7mTV2LfCcveeO1cefHqdR0YWi4+m052VpmFblSbcbbKIym5L0+txyeXuvLnFxddflfDkxfb3yWmax1tojPWlYiVh250z0XpbtWvTdJcrrI3Sl9LthFXSUny4uSX5Pj0JnPo2TJ222/l2SkvXiT5Ja5XHJ1eLh+lXW+2HNk87bewAaVYAALjhbgyMGiNEK4SjHnhvkqPxsy3/qqv6yy8DgzzxcUzuYWxmvEaiV6/GzL/AHur+sj+NmV+9Vf1llH6CPs8X6PrX/a9R3bk96Uq6u3nz6l2W5dO4/ysuf5LMMl5fHxCiviyu/BxWnrp6rybx7bCxMurMpV1MuYP08E8xTaU5PLti5Nx934Xw55MrXocnNj+neauhiv51iwACpYAAAAAAAAAAAAAAAAAAAAAD8Fk1vXFhJ01NO3jlp+nBeL/APJyX2M15y53fWk3zLjya+Jhi8za3qGXk5JrqI+UVdfOSSsm+7/vP1Lh+Lmoy4aqiv8AiRk+BpuPh0KuEe748yXLK1LhHu/Oms6xxqEV40T+UsYp2zGOG7Mmco2xTbUWmjHn4l9hkm6c6PYsaM5KxSTaXyLPRpGVkY30muMXXw3y5fI1cbJMV88k+2bNWPLxpHpSiS5Qi016pjlJep0IlQh2L7SMbLIJqMpRT+Ck0OV80TsOOPO7jMlONfHrH15PF5iI7jZEd9JLnOT5k3J/NvkRXe+1eraRWZsNNjUnh2XSnz5Ul8CijN1zUl8GmeaX8q7iNJmPGdMr0TQ1iw99kR/bpJpxfDXBOy9uYuXkSulKcHJccR44KjRcyedgwusUVJtppLwV3Jwb5Lxedz26tKVmsMK1nRLNMryMtdzxMet2ym3y1FLl+PzGObb3Ph7n0enVdJyLp4d3coSacOXF8Pw/tNrWQjODhNJxl4aflNfIw3XZ10XvCox6KaamnGNcVH19fQ28XkXyWilu4Zs+KtI8qtY7p6S426tcyNXu3HuDEnf2/tWNk9tceEl4X5i77Y2Lpm2tLWnylPVWrJT+kZ8Y22+fh3Nei+BnOlaHLMqlfd9Wpx5g4vy2Wpx4m+Pg+DZi+la0xWO4UXtkivcqBaFpXp+CsD+jw/wK3Grjg0qnGgqKueVCpdkU/uXguOFq9uHXGpU0zhzy3KPLL5LW9JnBxlHy1x4rPGXJas68Nw9VrFo/JaMDcOTh1xp4jOCl5cuW+DJsHWcXPsddM25JctNcGJZ0NOjXzi22ynz5Ul44KSqydFkZwbTXHo/UqtxaZY8qxqXqme1J1M7hsbkg1yWPD3Pj/R4/SZONvxUYvgnfjPp/75L9U508fJvWmyM1P2qMjQNJy7pX5Ol4N9svyrLaIyk/ztGsd/8Asz7Q6ga+9Zyr8zAsdUavc4ShCviPPnjt9TY34zaf++S/VH4zYH75L9Uj6GT9J+rT9uSN+eyRuXD3DKrZlDztI91Bq3LyIRn3/wCkuPHgzDpv7ImHLSMXO3fkZ2HrNOQ5unGthKvtjJOL54frwdDw3Lp8pKPdLmT4/JLtGS48Hm1LV6tD1W9bepIx7YpfJcERyOTy9DMH3F/ni/7o/wBhm7MQ3Lh215k8qSSrm1GL5+PBs4NojJ2zcqJ8OnnOXO38Jr/bkWiK8rua458+TMNForydEqrsSaakvu8slS2niKL7Z28/DmRfh5Vce6T+1F8E21aEjC1DR8bFVHMpc8vmUOX5LfLR55Uve4C95Q/RyfD/AEEfxa1BN/Uh+uUWRRkYFrpsm4yXniMizHSu94r9vFpnX96vOVj24lzqt4UkuePUlryQlKc3zNt/a/JFeng6FYmI79s/z0iACQIN8cDkhLlrwCTuQ7/hwT8GOLO1rMlONfHhx9eSv9zoP7/k/oKL54pOtS9Ur5Rva3YuXLGnKSrhLuj28SJShOU0lHzJ8IuvZodf1oXZDkvKTXhlVpmvxneoZdVMIPxFxj55KL5rRu1Kra44mYiZXfQsKeHgwhdCKt5fLXyLkQj5InGtabWmZdKsajUAAIegAAAAAAAAAAAAAAAAAAAAB5sj3RcfmuDD87b+VRfL3EJWVpc93pwZkGk00/Quw5rYp3VXkxReO2DYOs5OHa5uU7V28dspPgr/AMbb36Y8PzyZeM/Q8bNq7IxjS+ee6EVyUH4oU/HJs/VRq+tx793r2yzjy16rPSwahmSz8l5EoqLfHhP5F90TVsLF06FN90VLl8pooMzbuXTe4Y9cra+Py3wi2ZOPbi2uq6PbNLlr5Gqa4s9IpWVMWvincwySehYept5OPf2Vz9FGPhcFsy9u5VV8o0Vu2tLxLlLkt9eZfVBRrusgl8pPg9fTcr+E2v8A4mKYM1J6t0Wy47R67S76LMa11WQ4kvVEPDIzk7JOU5OUn8Wzw2/mjXE6j+09qfnp64+4hP0IOT4+A5545PUT+kb/AGnV5WRVFRrvsivkpcFyxNyZOJQqpVq1p/lSl5LO2kQfny/UpvhxX/KHuuS1fTIHuy5r9zw/WLfqV9Wao5fdxdN8TrXpFFvS4+X6SP6P0nivHx0tFqdJtkvaNWTYZeTVFQhdZGHp2qXg8Ln4nnn4HqK4+PJoisR3Cre+kQAekgAAECIIEARBKXhcxfKbJ71DMfpkW/rMlKKRDsX2nm1K2/KERMx6VFeo5kZxk8i18NPhyLr+N10fXHh+syxdkftHavkVX42O/uFlct6+pX38b7vX6PD9Zku3c8smKhZhVTS8rufPBZe3n4cEUvgefs8X6TPIyT1tVX6lfZY5VTlRF+lcJcJHj8I5v8Jt/WZI7R2R+0sjDSI1p48rftP/AAjm/wAJt/WZJssnbPusnKUn8W+QopenI4PUY6xO4hEzM+5CIB7QEH6B+gg1KUVN9qb8v5IiZ1Gz50hy/kG2vgi+zztPwMWqvHhVlTT8uceGSPw9X/F+N+gyRnyW/Gi2cdY+Vo9PPyIS+t4J+ZlLLu97GuFS8Ltj6E7E0nKzIwspqcoN8dyfoXzlisbv0rikzOqoYuk5WXGNlNLlW3w5cl+r2pXCcJ/SZ8xafHai66bgx0/FVEZOSTb5a+ZVnHzcu951E9Oli49axufaC8eCIBkaAAAAAAAAAAAAAAAAAAAAAAAAAAAOBwABDgoNT0enUorubhJPnuivLLgCa2ms7hFqxMalhuXtzLqvlDHqdla9JNpcltvx7MW113R7Jr1XJsNolTxMeyXdOmEpfNxN2Pn3r+UMt+JWfTXykl58eC6/h+KS/wCoY36DKngYrTX0evz/AN1Foe0cd/8AxFq/MiyeXiyf5IePt71/GVkzNTjmwjW8emmKknKUF54KhYejcfu+zn+SXP8AFDHS/dFv6EW3N21l1XuONCVtfC4k2k+Sa5sVuq2mHmcV47mNq/CydEw8dVO2FvH+lOHkn/hPQvj7n/lli/F7Uv4P/wCZD8XtS/g//mQnDhmd+aYvkj/VffwloX/5P/LH4S0NfCr/AJZYvxe1L+D/APmRFbe1L09x/wCZEfRw/wDafqZP+TWc/Hyp+7xqq41wfKlFcclui0viZFibVVlEZZFk67HzzFceCeto4/8ACLf0Ispy8WOPGFc8fJadyxfuXzHK+ZlH4o4/8It/QiD2hjv/AOIt/Qj39/iR9rkYx3L5juRd8vbWVVe440HZWl4k2iS9vai1/kP60XV5WOY3t4nDePhbuUOUXKrbmf3xUqWotrl8rwi7LaOPx/l7f6jxfmYqzraa4Lz8MX5Q5Rk09pUKL7b7OfzFpe3tQhz+0cpfHuRNOZjt8otgvX4W/uXwInhJp+ePtPRpiYn0rH6EO5EX6HmMfeTjFLy3wTvpHa5YOJp19cPfZc67ZPjtUfHqNVwMXT5KqrIlZan9aLXoip07Qbo3e8y1Kqutd6aafPDKHV76srUbLqpd0JJcP8xgpabZtVt0vtGqRuO1LBOcoxiuXJ8JHvJotxLPd3RcZcc8cknzFpx/SRnZZc+ZylJv4vyzb/bfXpR5RpHuQ54PK+quGRUXJr7Xwj1Oo7kiZn0j3LngNpPgrnoOfXBydHhLlvlFDGLlNRS5baSK65a2/GUzS0dSclXj6TmZVSuppc4P0aaMm0jTY1YEIZVNfvU3z3JP4lyhCuuPbBRjFfCK4Rzcn8hPqsNdOLE92lhX4v6j/BW/+JErJ0vLwq/eX09keeOW0Zpmahj4EFO+fapPhFq1HcOJKhe5jC+fP5M14GPl5rT1Gy+DHEe+2OYeX9Dt946oW8rjtkvBlmh6pRm1e6jGFVq5brgvCXzMTysh5uR3quFfPC7Y+hk23tHnhc5F3MbZJx7PhxyTzYr47t1ZHGm3lqPS+IAHMdAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4+IAAAAAAAAAABrlAAW/O0XGza+ztVXnnuglyW6e06Ixbhfa5ceF4MhHBbXNevqVdsNJ9wwhbc1Jf6jx/KRCeg6hVHvdPCj5bUvQzjhEHFNcNeC/77L8qvtafDXn0vIaad9jT9frsktf/AORsT6FjfvFf6qKXO0XGzq1Dj3XD55gkmX4+fWJ/HSq/FtPywRr7WRX5zLPxRxf3+7+ot2btnJru7caDsr4/KckvJqrzsdp0otxskdrMknJcvhN+S+6fLR8K33ryXY2uOJR8Io3t3UX/AKleP+8jzLb2fGLlKpJJc/lLwectseXrzRSL070uWvazj5eLCGLdLuUlzxyuUY/XKVc4zXrFpnlQc5KPHlvjj7TI8LakbMeMsmdldnnmMWmiN4uPXxmfb1EXy22t2br2TmVxra900+eYSZSPNyf367n+UzJa9qYtdkZ++tbi+eHx5Lv9Cx+PNNf6qM08rFXqldr4wXt7lg1FGbqcnCDnbKK5acvQqY7d1Ftd1HC/lIzKvHqq/wAnXCDfrwuCZwV251/9Y1D3HFr/ALTtaNP29RhW++cpWPjjtklwXdIcAyWva07s0VrFY1AADy9AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQ4IgCDLXr2Hk5eIoYvPf3eUpceC6gmtvGdw82r5RqWNaFouTi5crcqmKj28Llp+TJV6AHrJktknysilIrGoAAeHsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//Z', 'base64');
const LEGAL = String.raw`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>السياسات والشروط</title>
<style>body{font-family:"Segoe UI",Tahoma,Arial,sans-serif;background:#f4f6fb;color:#0f172a;margin:0;line-height:1.9}main{max-width:820px;margin:0 auto;padding:1.5rem 1.2rem 4rem}
nav{position:sticky;top:0;background:#fff;border-bottom:1px solid #e3e8f2;padding:.7rem 1rem;display:flex;gap:1rem;flex-wrap:wrap;align-items:center}nav a{color:#2563eb;text-decoration:none;font-weight:600}nav .sp{flex:1}
h1{font-size:1.6rem}h2{font-size:1.25rem;margin-top:2.2rem;padding-top:1rem;border-top:1px solid #e3e8f2}h3{font-size:1rem;margin:1.2rem 0 .2rem}p,li{color:#334155}ul{padding-inline-start:1.3rem}
.note{background:#e8f0fe;border-radius:12px;padding:.8rem 1rem;margin:1rem 0}small{color:#64748b}</style></head><body>
<nav><a href="/">العودة للموقع</a><span class="sp"></span><a href="#privacy">سياسة الخصوصية</a><a href="#terms">شروط الاستخدام</a><a href="#cookies">سياسة الكوكيز</a></nav>
<main><h1>BtecLab</h1><p><small>آخر تحديث 2026</small></p>
<div class="note">هذه النصوص إرشادية لتنظيم استخدام المنصة داخل الشعبة وتحتاج إلى مراجعة الجهة التعليمية المسؤولة قبل اعتمادها رسميا</div>

<h2 id="privacy">سياسة الخصوصية</h2>
<h3>البيانات التي نجمعها</h3>
<ul><li>الاسم الكامل ونوع الحساب (طالب أو معلم أو أدمن) ورمز الطالب أو كلمة مرور المعلم (كلمات المرور مخزنة مشفرة)</li>
<li>الصورة الشخصية إذا اخترت رفعها</li>
<li>ما تكتبه وترسله داخل المنصة الرسائل والملفات والصور والفيديوهات والرسائل الصوتية والواجبات والتصويتات</li>
<li>سجل نشاط يسجل العمليات المهمة مثل الدخول والخروج ودخول الغرفة الصوتية وإرسال الرسائل والأسئلة الموجهة للمساعد الذكي ويظهر للأدمن فقط</li>
<li>عنوان الشبكة (IP) لأغراض الأمان وتحديد محاولات الدخول الخاطئة</li>
<li>وقت موافقتك على هذه السياسة والشروط</li></ul>
<h3>كيف نستخدم البيانات</h3>
<p>نستخدمها لتشغيل المنصة وتنظيم التواصل بين الطلاب والمعلمين ومتابعة الواجبات وحماية الحسابات ومعالجة المخالفات لا نبيع البيانات ولا نستخدمها للإعلانات</p>
<h3>الخدمات الخارجية</h3>
<ul><li>المساعد الذكي الأسئلة التي تكتبها للمساعد ترسل إلى خدمة Groq لتوليد الإجابة فلا تكتب فيه معلومات شخصية أو حساسة</li>
<li>الأيقونات والشعارات تحمل من مواقع خارجية مثل Iconify وSimple Icons وDuckDuckGo عند عرض شعارات الملفات والمراجع</li>
<li>معاينة الروابط عند إرسال رابط يقوم الخادم بجلب عنوان الصفحة وصورتها لعرض معاينة</li>
<li>الكابتشا إذا فعلت فهي خدمة من Google أو Cloudflare</li></ul>
<h3>الاحتفاظ والحذف</h3>
<p>تبقى البيانات ما دام الحساب فعالا أو حتى يحذفها الأدمن أو صاحبها يستطيع الأدمن حذف الرسائل والواجبات والتصويتات والحسابات وسجل النشاط يمكنك طلب تصحيح بياناتك أو حذفها من الإدارة</p>
<h3>الأمان</h3>
<p>نستخدم كلمات مرور مشفرة وجلسات محمية وحدودا لمحاولات الدخول لكن لا يوجد نظام آمن بالكامل فلا تشارك رمزك مع أحد</p>

<h2 id="terms">شروط الاستخدام</h2>
<ul><li>المنصة مخصصة لطلاب الشعبة ومعلميها لأغراض تعليمية فقط</li>
<li>رمز الطالب شخصي ولا يجوز مشاركته أو استخدام حساب غيرك</li>
<li>احترم الجميع ويمنع التنمر والإساءة والمحتوى المخالف للآداب أو القوانين أو الأنظمة المدرسية</li>
<li>يمنع رفع الملفات الضارة أو انتهاك حقوق الآخرين أو نشر معلومات خاصة بغيرك</li>
<li>يمنع محاولة اختراق المنصة أو تعطيلها أو تجاوز صلاحياتك</li>
<li>الغش الأكاديمي ممنوع والمساعد الذكي أداة للفهم والتعلم وليس بديلا عن عملك</li>
<li>للأدمن والمعلمين حق حذف أي محتوى مخالف وتعليق الحساب ومراجعة سجل النشاط</li>
<li>قد تتوقف المنصة أو بعض غرفها للصيانة وسيظهر ذلك مع رسالة توضيحية ووقت متوقع</li>
<li>المساعد الذكي قد يخطئ فتحقق من المعلومات المهمة</li>
<li>باستخدامك المنصة وتسجيل الدخول فإنك توافق على هذه الشروط وعلى سياسة اهلخصوصية وقد نحدثها عند الحاجة</li></ul>

<h2 id="cookies">سياسة الكوكيز</h2>
<p>نستخدم الحد الأدنى من الكوكيز والتخزين المحلي ولا نستخدم كوكيز إعلانية أو تتبعية</p>
<ul><li><b>sid</b>: كوكيز أساسي لبقاء الجلسة بعد تسجيل الدخول محمي من السكربتات (HttpOnly) ومدته 12 ساعة</li>
<li><b>التخزين المحلي في المتصفح</b>: لحفظ تفضيلاتك مثل اللغة والمظهر وحجم الخط والمؤثرات الصوتية واختصارات لوحة المفاتيح وحالة الفقاعة وموافقتك على هذا البنر</li>
<li>الخدمات الخارجية المذكورة أعلاه (الكابتشا والأيقونات) قد تضع كوكيز خاصة بها حسب سياساتها</li></ul>
<p>يمكنك حذف الكوكيز والتخزين المحلي من إعدادات المتصفح لكن حذف كوكيز الجلسة يعني تسجيل الخروج</p>
</main></body></html>`;
const AILOGO = Buffer.from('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', 'base64');
const BRAND = Buffer.from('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', 'base64');