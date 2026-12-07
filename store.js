'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DATA_DIR = path.join(__dirname, 'data');
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const TICK_MS = 5000;
const PING_MS = 10000;
const STATS_MS = 60000;
const CHUNK = 200000;
const FREE_LIMIT = 512 * 1024 * 1024;
const MAX_FILE = (Number(process.env.MAX_SYNC_MB) || 25) * 1024 * 1024;

function collectUris() {
    const found = [];
    Object.keys(process.env).forEach(k => {
        const m = k.match(/^MONGODB_URI(?:_(\d+))?$/);
        const v = (process.env[k] || '').trim();
        if (m && v) {
            found.push({ n: m[1] ? +m[1] : 1, v });
        }
    });
    found.sort((a, b) => a.n - b.n);
    const seen = new Set();
    return found.map(x => x.v).filter(v => !seen.has(v) && seen.add(v));
}

const URIS = collectUris();
const shards = URIS.map((uri, i) => {
    const host = (uri.match(/@([^/?]+)/) || [])[1] || 'mongodb';
    const dbName = (uri.match(/@[^/]+\/([^?]*)/) || [])[1] || '';
    return {
        i, uri, host, dbName, label: 'MongoDB ' + (i + 1), client: null, col: null, bucket: null,
        state: 'connecting', ms: 0, error: '', lastOk: 0, fails: 0, usedBytes: 0, syncErr: '', stats: {}, since: 0
    };
});

let running = false;
let dbStamp = '';
let started = false;
const sentChunks = new Map();
const where = new Map();
const maxI = {};
const sentFiles = new Map();
const fileWhere = new Map();
const skipped = new Set();

const hash = s => crypto.createHash('sha1').update(s).digest('hex');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const stampOf = st => st.size + ':' + Math.round(st.mtimeMs);
const shardOf = id => shards.length ? parseInt(hash(id).slice(0, 8), 16) % shards.length : 0;
const withTimeout = (p, ms, msg) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error(msg || 'timeout')), ms))]);
const anyDown = () => shards.some(s => s.state === 'down' || s.state === 'connecting');

async function connectShard(sh, lib) {
    let last;
    for (let t = 1; t <= 4; t++) {
        try {
            if (sh.client) {
                try {
                    await sh.client.close();
                }
                catch { }
            }
            sh.client = new lib.MongoClient(sh.uri, { serverSelectionTimeoutMS: 15000 });
            await sh.client.connect();
            const mdb = sh.client.db();
            sh.col = mdb.collection('state');
            sh.bucket = new lib.GridFSBucket(mdb, { bucketName: 'uploads' });
            await sh.col.find({}).limit(1).toArray();
            sh.state = 'ok';
            sh.error = '';
            sh.lastOk = Date.now();
            sh.since = Date.now();
            return;
        }
        catch (e) {
            last = e;
            sh.state = 'down';
            sh.error = String(e.message || e).slice(0, 300);
            console.log(sh.label + ' محاولة ' + t + ' فشلت: ' + sh.error);
            await sleep(3000);
        }
    }
    throw last;
}

async function pingShard(sh) {
    if (!sh.client) {
        return;
    }
    const t0 = Date.now();
    try {
        await withTimeout(sh.client.db().command({ ping: 1 }), 5000, 'انتهت مهلة الاتصال (5 ثواني)');
        sh.ms = Date.now() - t0;
        sh.lastOk = Date.now();
        sh.fails = 0;
        sh.error = '';
        if (sh.usedBytes > FREE_LIMIT * 0.98) {
            sh.state = 'down';
            sh.error = 'مساحة قاعدة البيانات شبه ممتلئة';
        }
        else if (sh.usedBytes > FREE_LIMIT * 0.9) {
            sh.state = 'slow';
            sh.error = 'مساحة قاعدة البيانات أكثر من 90%';
        }
        else if (sh.syncErr) {
            sh.state = 'slow';
            sh.error = 'فشلت مزامنة سابقة: ' + sh.syncErr;
        }
        else if (sh.ms >= 900) {
            sh.state = 'slow';
            sh.error = 'الاتصال بطيء';
        }
        else {
            sh.state = 'ok';
        }
    }
    catch (e) {
        sh.fails++;
        sh.state = 'down';
        sh.error = String(e.message || e).slice(0, 300);
    }
}

async function statsShard(sh) {
    if (!sh.client || sh.state === 'down') {
        return;
    }
    try {
        const s = await withTimeout(sh.client.db().command({ dbStats: 1 }), 8000);
        sh.usedBytes = (s.dataSize || 0) + (s.indexSize || 0);
        sh.stats = { collections: s.collections || 0, objects: s.objects || 0, avgObjSize: Math.round(s.avgObjSize || 0), dataSize: s.dataSize || 0, storageSize: s.storageSize || 0, indexes: s.indexes || 0, indexSize: s.indexSize || 0 };
    }
    catch { }
}

async function restore() {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    const all = [];
    for (const sh of shards) {
        const docs = await sh.col.find({}).toArray();
        docs.forEach(d => all.push({ d, s: sh.i }));
    }
    if (all.length) {
        const parts = {};
        for (const { d, s } of all) {
            where.set(d._id, s);
            const cur = (parts[d.k] = parts[d.k] || {});
            const old = cur[d.i];
            if (!old || s === shardOf(d._id)) {
                cur[d.i] = { d, s };
            }
        }
        const db = {};
        for (const k of Object.keys(parts)) {
            const idx = Object.keys(parts[k]).map(Number).sort((a, b) => a - b);
            const v = idx.map(i => parts[k][i].d.v).join('');
            maxI[k] = idx[idx.length - 1];
            try {
                db[k] = JSON.parse(v);
            }
            catch (e) {
                console.log('تعذر قراءة القسم ' + k + ' من MongoDB: ' + e.message);
                continue;
            }
            for (const i of idx) {
                const { d, s } = parts[k][i];
                if (s === shardOf(d._id)) {
                    sentChunks.set(d._id, hash(d.v));
                }
            }
        }
        fs.writeFileSync(DB_FILE, JSON.stringify(db));
        console.log('تم استرجاع البيانات من MongoDB (' + shards.length + ' قواعد)');
    }
    const found = new Map();
    for (const sh of shards) {
        const files = await sh.bucket.find({}).toArray();
        for (const f of files) {
            const name = path.basename(f.filename);
            const cur = found.get(name);
            fileWhere.set(name, cur ? cur.s : sh.i);
            if (!cur || sh.i === shardOf(name)) {
                found.set(name, { f, s: sh.i });
                fileWhere.set(name, sh.i);
            }
        }
    }
    for (const [name, { f, s }] of found) {
        const p = path.join(UPLOAD_DIR, name);
        await new Promise((res, rej) => {
            const out = fs.createWriteStream(p);
            const inp = shards[s].bucket.openDownloadStream(f._id);
            inp.on('error', rej);
            out.on('error', rej);
            out.on('finish', res);
            inp.pipe(out);
        });
        if (s === shardOf(name)) {
            sentFiles.set(name, stampOf(fs.statSync(p)));
        }
    }
    if (found.size) {
        console.log('تم استرجاع ' + found.size + ' ملف من MongoDB');
    }
}

async function pushDb() {
    let st;
    try {
        st = fs.statSync(DB_FILE);
    }
    catch {
        return;
    }
    if (stampOf(st) === dbStamp) {
        return;
    }
    let db;
    try {
        db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    }
    catch {
        return;
    }
    let allOk = true;
    for (const k of Object.keys(db)) {
        const v = JSON.stringify(db[k]);
        const chunks = [];
        for (let i = 0; i < v.length; i += CHUNK) {
            chunks.push(v.slice(i, i + CHUNK));
        }
        if (!chunks.length) {
            chunks.push('');
        }
        const ops = shards.map(() => []);
        const pend = [];
        chunks.forEach((c, i) => {
            const id = k + '#' + i;
            const hc = hash(c);
            if (sentChunks.get(id) === hc) {
                return;
            }
            const t = shardOf(id);
            ops[t].push({ replaceOne: { filter: { _id: id }, replacement: { _id: id, k, i, v: c }, upsert: true } });
            pend.push([id, hc, t]);
        });
        const stale = (maxI[k] === undefined ? -1 : maxI[k]) >= chunks.length;
        if (!pend.length && !stale) {
            continue;
        }
        try {
            for (let t = 0; t < shards.length; t++) {
                if (ops[t].length) {
                    try {
                        await shards[t].col.bulkWrite(ops[t]);
                        shards[t].syncErr = '';
                    }
                    catch (e) {
                        shards[t].syncErr = String(e.message || e).slice(0, 200);
                        throw e;
                    }
                }
            }
            for (const [id, hc, t] of pend) {
                sentChunks.set(id, hc);
                const old = where.get(id);
                if (old !== undefined && old !== t) {
                    await shards[old].col.deleteOne({ _id: id }).catch(() => { });
                }
                where.set(id, t);
            }
            if (stale) {
                for (const sh of shards) {
                    await sh.col.deleteMany({ k, i: { $gte: chunks.length } });
                }
                for (const id of [...where.keys()]) {
                    const m = id.match(/^(.*)#(\d+)$/);
                    if (m && m[1] === k && +m[2] >= chunks.length) {
                        where.delete(id);
                        sentChunks.delete(id);
                    }
                }
            }
            maxI[k] = chunks.length - 1;
        }
        catch (e) {
            allOk = false;
            console.log('MongoDB مزامنة فشلت (' + k + '): ' + e.message);
        }
    }
    if (allOk) {
        dbStamp = stampOf(st);
    }
}

async function dropFrom(shardIdx, name) {
    const sh = shards[shardIdx];
    const old = await sh.bucket.find({ filename: name }).toArray();
    for (const o of old) {
        await sh.bucket.delete(o._id);
    }
}

async function pushFiles() {
    let names;
    try {
        names = fs.readdirSync(UPLOAD_DIR);
    }
    catch {
        return;
    }
    const seen = new Set();
    for (const n of names) {
        const p = path.join(UPLOAD_DIR, n);
        let st;
        try {
            st = fs.statSync(p);
        }
        catch {
            continue;
        }
        if (!st.isFile()) {
            continue;
        }
        seen.add(n);
        const stamp = stampOf(st);
        if (sentFiles.get(n) === stamp || Date.now() - st.mtimeMs < 3000) {
            continue;
        }
        if (st.size > MAX_FILE) {
            if (!skipped.has(n)) {
                skipped.add(n);
                console.log('ملف كبير ما انحفظ بـ MongoDB (أكبر من ' + Math.round(MAX_FILE / 1048576) + 'MB): ' + n);
            }
            continue;
        }
        const t = shardOf(n);
        try {
            await dropFrom(t, n);
            await new Promise((res, rej) => {
                const inp = fs.createReadStream(p);
                const out = shards[t].bucket.openUploadStream(n);
                inp.on('error', rej);
                out.on('error', rej);
                out.on('finish', res);
                inp.pipe(out);
            });
            const old = fileWhere.get(n);
            if (old !== undefined && old !== t) {
                await dropFrom(old, n).catch(() => { });
            }
            fileWhere.set(n, t);
            sentFiles.set(n, stamp);
            shards[t].syncErr = '';
        }
        catch (e) {
            shards[t].syncErr = String(e.message || e).slice(0, 200);
            console.log('MongoDB رفع ملف فشل (' + n + '): ' + e.message);
        }
    }
    for (const n of [...sentFiles.keys()]) {
        if (!seen.has(n)) {
            try {
                for (let s = 0; s < shards.length; s++) {
                    await dropFrom(s, n);
                }
                sentFiles.delete(n);
                fileWhere.delete(n);
            }
            catch { }
        }
    }
}

async function tick() {
    if (running) {
        return;
    }
    running = true;
    try {
        if (!anyDown()) {
            await pushDb();
            await pushFiles();
        }
    }
    catch (e) {
        console.log('MongoDB مزامنة فشلت: ' + e.message);
    }
    running = false;
}

function status() {
    const chunks = shards.map(() => 0);
    const filesN = shards.map(() => 0);
    where.forEach(v => {
        if (chunks[v] !== undefined) {
            chunks[v]++;
        }
    });
    fileWhere.forEach(v => {
        if (filesN[v] !== undefined) {
            filesN[v]++;
        }
    });
    return {
        configured: shards.length > 0,
        shards: shards.map(s => ({
            id: s.i, label: s.label, host: s.host, db: s.dbName, state: s.state, ms: s.ms, error: s.error, fails: s.fails, since: s.since,
            lastOk: s.lastOk, usedMB: Math.round(s.usedBytes / 1048576 * 10) / 10, limitMB: Math.round(FREE_LIMIT / 1048576),
            stats: s.stats, chunks: chunks[s.i], files: filesN[s.i]
        })),
        totalUsedMB: Math.round(shards.reduce((a, x) => a + x.usedBytes, 0) / 1048576 * 10) / 10,
        totalLimitMB: Math.round(shards.length * FREE_LIMIT / 1048576),
        ok: shards.filter(s => s.state === 'ok').length,
        slow: shards.filter(s => s.state === 'slow').length,
        down: shards.filter(s => s.state === 'down' || s.state === 'connecting').length
    };
}

async function retry() {
    let lib = null;
    try {
        lib = require('mongodb');
    }
    catch { }
    for (const sh of shards) {
        if (sh.state === 'down' && lib) {
            try {
                await connectShardOnce(sh, lib);
            }
            catch { }
        }
        await pingShard(sh);
        await statsShard(sh);
    }
    return status();
}

async function connectShardOnce(sh, lib) {
    if (sh.client) {
        try {
            await sh.client.close();
        }
        catch { }
    }
    sh.client = new lib.MongoClient(sh.uri, { serverSelectionTimeoutMS: 8000 });
    await sh.client.connect();
    const mdb = sh.client.db();
    sh.col = mdb.collection('state');
    sh.bucket = new lib.GridFSBucket(mdb, { bucketName: 'uploads' });
}

async function start() {
    if (!shards.length) {
        console.log('MONGODB_URI غير مضبوط: البيانات محلية فقط وبتضيع عند إعادة تشغيل Render');
        return;
    }
    let lib;
    try {
        lib = require('mongodb');
    }
    catch (e) {
        throw new Error('مكتبة mongodb غير مثبتة، خلي Build Command على Render: npm install');
    }
    await Promise.all(shards.map(sh => connectShard(sh, lib)));
    await restore();
    for (const sh of shards) {
        await statsShard(sh);
        await pingShard(sh);
    }
    started = true;
    console.log('MongoDB متصل (' + shards.length + '): البيانات محفوظة وموزعة');
    setInterval(tick, TICK_MS);
    setInterval(() => shards.forEach(sh => pingShard(sh)), PING_MS);
    setInterval(() => shards.forEach(sh => statsShard(sh)), STATS_MS);
    const bye = async () => {
        await sleep(2000);
        while (running) {
            await sleep(100);
        }
        await tick();
        for (const sh of shards) {
            try {
                await sh.client.close();
            }
            catch { }
        }
        process.exit(0);
    };
    process.on('SIGTERM', bye);
    process.on('SIGINT', bye);
}

module.exports = { start, status, retry };
