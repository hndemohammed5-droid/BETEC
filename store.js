'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const URI = process.env.MONGODB_URI || '';
const DATA_DIR = path.join(__dirname, 'data');
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const TICK_MS = 3000;
const CHUNK = 4000000;
const MAX_FILE = (Number(process.env.MAX_SYNC_MB) || 100) * 1024 * 1024;

let client = null;
let stateCol = null;
let bucket = null;
let running = false;
let dbStamp = '';
const sentKeys = new Map();
const sentFiles = new Map();
const skipped = new Set();

const hash = s => crypto.createHash('sha1').update(s).digest('hex');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const stampOf = st => st.size + ':' + Math.round(st.mtimeMs);

async function connect() {
    let lib;
    try {
        lib = require('mongodb');
    }
    catch (e) {
        throw new Error('مكتبة mongodb غير مثبتة، خلي Build Command على Render: npm install');
    }
    let last;
    for (let i = 1; i <= 4; i++) {
        try {
            client = new lib.MongoClient(URI, { serverSelectionTimeoutMS: 15000 });
            await client.connect();
            const mdb = client.db();
            stateCol = mdb.collection('state');
            bucket = new lib.GridFSBucket(mdb, { bucketName: 'uploads' });
            await stateCol.find({}).limit(1).toArray();
            return;
        }
        catch (e) {
            last = e;
            console.log('MongoDB محاولة ' + i + ' فشلت: ' + e.message);
            await sleep(3000);
        }
    }
    throw last;
}

async function restore() {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    const docs = await stateCol.find({}).toArray();
    if (docs.length) {
        const parts = {};
        for (const d of docs) {
            (parts[d.k] = parts[d.k] || []).push(d);
        }
        const db = {};
        for (const k of Object.keys(parts)) {
            const v = parts[k].sort((a, b) => a.i - b.i).map(d => d.v).join('');
            db[k] = JSON.parse(v);
            sentKeys.set(k, hash(v));
        }
        fs.writeFileSync(DB_FILE, JSON.stringify(db));
        console.log('تم استرجاع البيانات من MongoDB');
    }
    const files = await bucket.find({}).toArray();
    for (const f of files) {
        const name = path.basename(f.filename);
        const p = path.join(UPLOAD_DIR, name);
        await new Promise((res, rej) => {
            const out = fs.createWriteStream(p);
            const inp = bucket.openDownloadStream(f._id);
            inp.on('error', rej);
            out.on('error', rej);
            out.on('finish', res);
            inp.pipe(out);
        });
        sentFiles.set(name, stampOf(fs.statSync(p)));
    }
    if (files.length) {
        console.log('تم استرجاع ' + files.length + ' ملف من MongoDB');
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
    for (const k of Object.keys(db)) {
        const v = JSON.stringify(db[k]);
        const h = hash(v);
        if (sentKeys.get(k) === h) {
            continue;
        }
        const chunks = [];
        for (let i = 0; i < v.length; i += CHUNK) {
            chunks.push(v.slice(i, i + CHUNK));
        }
        if (!chunks.length) {
            chunks.push('');
        }
        await stateCol.bulkWrite(chunks.map((c, i) => ({
            replaceOne: {
                filter: { _id: k + '#' + i },
                replacement: { _id: k + '#' + i, k, i, n: chunks.length, v: c },
                upsert: true
            }
        })));
        await stateCol.deleteMany({ k, i: { $gte: chunks.length } });
        sentKeys.set(k, h);
    }
    dbStamp = stampOf(st);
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
        const old = await bucket.find({ filename: n }).toArray();
        for (const o of old) {
            await bucket.delete(o._id);
        }
        await new Promise((res, rej) => {
            const inp = fs.createReadStream(p);
            const out = bucket.openUploadStream(n);
            inp.on('error', rej);
            out.on('error', rej);
            out.on('finish', res);
            inp.pipe(out);
        });
        sentFiles.set(n, stamp);
    }
    for (const n of [...sentFiles.keys()]) {
        if (!seen.has(n)) {
            const old = await bucket.find({ filename: n }).toArray();
            for (const o of old) {
                await bucket.delete(o._id);
            }
            sentFiles.delete(n);
        }
    }
}

async function tick() {
    if (running) {
        return;
    }
    running = true;
    try {
        await pushDb();
        await pushFiles();
    }
    catch (e) {
        console.log('MongoDB مزامنة فشلت: ' + e.message);
    }
    running = false;
}

async function start() {
    if (!URI) {
        console.log('MONGODB_URI غير مضبوط: البيانات محلية فقط وبتضيع عند إعادة تشغيل Render');
        return;
    }
    await connect();
    await restore();
    console.log('MongoDB متصل: البيانات محفوظة');
    setInterval(tick, TICK_MS);
    const bye = async () => {
        await sleep(2000);
        while (running) {
            await sleep(100);
        }
        await tick();
        try {
            await client.close();
        }
        catch { }
        process.exit(0);
    };
    process.on('SIGTERM', bye);
    process.on('SIGINT', bye);
}

module.exports = { start };
