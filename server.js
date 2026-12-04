const crypto = require('crypto');
const fs = require('fs');
const http = require('http');
const path = require('path');
const zlib = require('zlib');

const ESAS_QOVLUQ = __dirname;
const DATA_FAYL = path.join(ESAS_QOVLUQ, 'store_data.json');
const AUTH_FAYL = path.join(ESAS_QOVLUQ, '.peaky_auth.json');
const MEHSUL_JSON = path.join(ESAS_QOVLUQ, 'products.json');
const MEHSUL_JS = path.join(ESAS_QOVLUQ, 'products-data.js');
const ADMIN_HTML = path.join(ESAS_QOVLUQ, 'a', 'index.html');
const VAULT_FAYL = path.join(ESAS_QOVLUQ, 'a', 'v.bin');

const VARSAYILAN_SCRYPT = 'a12986f3cb91a020487ddf8f2ec48413:4eae5fcfc6a957ed5512a3da8100b0f1529195c8698e150d6d3a68c76ade829e';
const SCRYPT_PARAM = { N: 16384, r: 8, p: 1 };
const PBKDF2_ITERS = 310000;
const BLOK_LIMIT = 5;
const BLOK_MUDDET_MS = 15 * 60 * 1000;

const GZIP_EXT = new Set(['.html', '.css', '.js', '.json', '.svg']);
const STATIK_KES_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp', '.svg', '.ico']);
const MIME_NOV = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.bin': 'application/octet-stream',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const KURSLAR = {
  GBP: 1.0,
  USD: 1.3113,
  EUR: 1.1962,
  CAD: 1.8713,
  AUD: 1.9759,
  JPY: 208.8597
};
const SIMVOLLAR = { GBP: '£', USD: '$', EUR: '€', CAD: '$', AUD: '$', JPY: '¥' };
const GZIP_KES = new Map();
const GIRIS_CEHDLƏRI = new Map();

function sesiyyaAcariAl() {
  if (process.env.PEAKY_SESSION_KEY) {
    return crypto.createHash('sha256').update(process.env.PEAKY_SESSION_KEY).digest();
  }
  try {
    if (fs.existsSync(AUTH_FAYL)) {
      const xam = JSON.parse(fs.readFileSync(AUTH_FAYL, 'utf8'));
      if (xam && xam.sessionKey) return Buffer.from(xam.sessionKey, 'hex');
    }
  } catch (e) { }
  return crypto.randomBytes(32);
}

const SESSION_KEY = sesiyyaAcariAl();

function authQeydiniAl() {
  const envStr = String(process.env.PEAKY_AUTH_SCRYPT || '').trim();
  if (envStr.includes(':')) return envStr;
  try {
    if (fs.existsSync(AUTH_FAYL)) {
      const xam = JSON.parse(fs.readFileSync(AUTH_FAYL, 'utf8'));
      if (xam && typeof xam.scrypt === 'string' && xam.scrypt.includes(':')) return xam.scrypt;
    }
  } catch (e) { }
  return VARSAYILAN_SCRYPT;
}

function scryptHesabla(ad, sifre, saltHex) {
  const salt = Buffer.from(saltHex, 'hex');
  return crypto.scryptSync(Buffer.from(`${ad}\0${sifre}`, 'utf8'), salt, 32, SCRYPT_PARAM);
}

function parolDogrula(ad, sifre) {
  const xam = authQeydiniAl();
  const hisseler = xam.split(':');
  if (hisseler.length !== 2) return false;
  try {
    const gozlenilen = Buffer.from(hisseler[1], 'hex');
    const hesablanan = scryptHesabla(ad, sifre, hisseler[0]);
    if (gozlenilen.length !== hesablanan.length) return false;
    return crypto.timingSafeEqual(gozlenilen, hesablanan);
  } catch (e) {
    return false;
  }
}

function vaultDesifrele(ad, sifre, buf) {
  if (!Buffer.isBuffer(buf) || buf.length <= 44) throw new Error('Invalid vault');
  const salt = buf.subarray(0, 16);
  const iv = buf.subarray(16, 28);
  const tag = buf.subarray(buf.length - 16);
  const enc = buf.subarray(28, buf.length - 16);
  const key = crypto.pbkdf2Sync(Buffer.from(`${ad}\0${sifre}`, 'utf8'), salt, PBKDF2_ITERS, 32, 'sha256');
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(enc), decipher.final()]);
}

function vaultSifrele(ad, sifre, plainBuf) {
  const salt = crypto.randomBytes(16);
  const iv = crypto.randomBytes(12);
  const key = crypto.pbkdf2Sync(Buffer.from(`${ad}\0${sifre}`, 'utf8'), salt, PBKDF2_ITERS, 32, 'sha256');
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const enc = Buffer.concat([cipher.update(plainBuf), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([salt, iv, enc, tag]);
}

function parolYenileCli(kohneAd, kohneSifre, yeniAd, yeniSifre) {
  if (!yeniAd || !yeniSifre || yeniSifre.length < 8) {
    console.error('Yeni sifre en az 8 simvol olmalidir.');
    process.exit(1);
  }
  const movcudVault = fs.readFileSync(VAULT_FAYL);
  const aciq = vaultDesifrele(kohneAd, kohneSifre, movcudVault);
  const yeniVault = vaultSifrele(yeniAd, yeniSifre, aciq);
  fs.writeFileSync(VAULT_FAYL, yeniVault);

  const saltHex = crypto.randomBytes(16).toString('hex');
  const hashHex = scryptHesabla(yeniAd, yeniSifre, saltHex).toString('hex');
  const scryptStr = `${saltHex}:${hashHex}`;
  const skHex = crypto.randomBytes(32).toString('hex');
  fs.writeFileSync(AUTH_FAYL, JSON.stringify({ scrypt: scryptStr, sessionKey: skHex }, null, 2), 'utf8');
  console.log('Parol ve sifrelenmis kasa yenilendi (.peaky_auth.json).');
  console.log(`PEAKY_AUTH_SCRYPT=${scryptStr}`);
}

if (process.argv[2] === '--parol') {
  const [, , , kohneAd, kohneSifre, yeniAd, yeniSifre] = process.argv;
  parolYenileCli(kohneAd || '', kohneSifre || '', yeniAd || '', yeniSifre || '');
  process.exit(0);
}

function bazaOxu() {
  const varsayilan = { accounts: {}, sessions: {}, visits: [], settings: { yandexMetrikaId: '' } };
  try {
    if (!fs.existsSync(DATA_FAYL)) return varsayilan;
    const xam = JSON.parse(fs.readFileSync(DATA_FAYL, 'utf8'));
    return {
      accounts: xam && typeof xam.accounts === 'object' ? xam.accounts : {},
      sessions: xam && typeof xam.sessions === 'object' ? xam.sessions : {},
      visits: Array.isArray(xam && xam.visits) ? xam.visits : [],
      settings: xam && typeof xam.settings === 'object' ? xam.settings : { yandexMetrikaId: '' }
    };
  } catch (e) {
    return varsayilan;
  }
}

function bazaYaz(melumat) {
  const muveqqeti = `${DATA_FAYL}.tmp`;
  fs.writeFileSync(muveqqeti, JSON.stringify(melumat, null, 2), 'utf8');
  fs.renameSync(muveqqeti, DATA_FAYL);
}

function ipAl(req) {
  const xff = String(req.headers['x-forwarded-for'] || '').trim();
  if (xff) return xff.split(',')[0].trim();
  const xri = String(req.headers['x-real-ip'] || '').trim();
  if (xri) return xri;
  const uzaq = String((req.socket && req.socket.remoteAddress) || '');
  return uzaq.startsWith('::ffff:') ? uzaq.slice(7) : uzaq;
}

function bloklanibmi(ip) {
  const q = GIRIS_CEHDLƏRI.get(ip);
  if (!q) return false;
  if (q.until > Date.now()) return true;
  if (q.until > 0 && q.until <= Date.now()) GIRIS_CEHDLƏRI.delete(ip);
  return false;
}

function cehdQeydEt(ip, ugurlu) {
  if (ugurlu) {
    GIRIS_CEHDLƏRI.delete(ip);
    return;
  }
  const q = GIRIS_CEHDLƏRI.get(ip) || { n: 0, until: 0 };
  q.n += 1;
  if (q.n >= BLOK_LIMIT) q.until = Date.now() + BLOK_MUDDET_MS;
  GIRIS_CEHDLƏRI.set(ip, q);
  if (GIRIS_CEHDLƏRI.size > 5000) {
    const birinci = GIRIS_CEHDLƏRI.keys().next().value;
    GIRIS_CEHDLƏRI.delete(birinci);
  }
}

function uaTehilEt(uaRaw) {
  const ua = uaRaw || '';
  let brauzer = 'Naməlum';
  let m;
  if ((m = ua.match(/Edg(?:A|iOS)?\/(\d+)/))) brauzer = `Edge ${m[1]}`;
  else if ((m = ua.match(/(?:OPR|Opera)\/(\d+)/))) brauzer = `Opera ${m[1]}`;
  else if ((m = ua.match(/Firefox\/(\d+)/))) brauzer = `Firefox ${m[1]}`;
  else if ((m = ua.match(/Chrome\/(\d+)/)) && !ua.includes('Chromium')) brauzer = `Chrome ${m[1]}`;
  else if (ua.includes('Safari/') && ua.includes('Version/')) {
    const sm = ua.match(/Version\/(\d+(?:\.\d+)?)/);
    brauzer = sm ? `Safari ${sm[1]}` : 'Safari';
  } else if (ua.includes('HeadlessChrome')) brauzer = 'Headless Chrome';
  else if (ua) brauzer = ua.slice(0, 28);

  let tip = 'Masaüstü';
  if (/iPad|Tablet|PlayBook|Silk/i.test(ua)) tip = 'Planşet';
  else if (/Mobile|iPhone|Android.*Mobile|Windows Phone/i.test(ua)) tip = 'Mobil';

  let osAd = 'Digər';
  if (ua.includes('iPhone')) osAd = 'iPhone';
  else if (ua.includes('iPad')) osAd = 'iPadOS';
  else if (ua.includes('Android')) osAd = 'Android';
  else if (ua.includes('Windows')) osAd = 'Windows';
  else if (ua.includes('Mac OS X') || ua.includes('Macintosh')) osAd = 'macOS';
  else if (ua.includes('Linux')) osAd = 'Linux';

  return { brauzer, cihaz: `${tip} · ${osAd}` };
}

function tokenImzala(sid, exp) {
  const payload = `${sid}.${exp}`;
  const sig = crypto.createHmac('sha256', SESSION_KEY).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function kukidenTokenAl(req) {
  const xam = String(req.headers.cookie || '');
  const hisse = xam.split(';');
  for (const h of hisse) {
    const idx = h.indexOf('=');
    if (idx === -1) continue;
    const ad = h.slice(0, idx).trim();
    if (ad === 'pb_s') return decodeURIComponent(h.slice(idx + 1).trim());
  }
  return '';
}

function sessiyaYoxla(req, csrfTeleb) {
  const tok = kukidenTokenAl(req);
  if (!tok) return null;
  const parts = tok.split('.');
  if (parts.length !== 3) return null;
  const [sid, expStr, sig] = parts;
  const exp = Number(expStr);
  if (!sid || !Number.isFinite(exp) || exp < Date.now()) return null;
  const gozlenilen = crypto.createHmac('sha256', SESSION_KEY).update(`${sid}.${expStr}`).digest('base64url');
  try {
    const a = Buffer.from(sig);
    const b = Buffer.from(gozlenilen);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  } catch (e) {
    return null;
  }
  const baza = bazaOxu();
  const s = baza.sessions && baza.sessions[sid];
  if (!s || !s.exp || s.exp < Date.now()) return null;
  if (csrfTeleb) {
    const cHdr = String(req.headers['x-p-c'] || '');
    try {
      const ca = Buffer.from(cHdr);
      const cb = Buffer.from(String(s.csrf || ''));
      if (ca.length === 0 || ca.length !== cb.length || !crypto.timingSafeEqual(ca, cb)) return null;
    } catch (e) {
      return null;
    }
  }
  return { sid, csrf: s.csrf };
}

function qiymetCedveli(gbpQiymet) {
  const prices = {};
  const formattedPrices = {};
  const gbpNum = Number(gbpQiymet) || 0;
  for (const [k, kurs] of Object.entries(KURSLAR)) {
    const val = k === 'GBP'
      ? (Number.isInteger(gbpNum) ? gbpNum : Math.round(gbpNum * 100) / 100)
      : Math.round(gbpNum * kurs);
    prices[k] = val;
    formattedPrices[k] = `${SIMVOLLAR[k]}${val}`;
  }
  return { prices, formattedPrices };
}

function mehsullariOxu() {
  const xam = JSON.parse(fs.readFileSync(MEHSUL_JSON, 'utf8'));
  return Array.isArray(xam.products) ? xam.products : [];
}

function mehsullariYaz(siyahi) {
  const payload = { products: siyahi };
  fs.writeFileSync(MEHSUL_JSON, JSON.stringify(payload, null, 2), 'utf8');
  fs.writeFileSync(MEHSUL_JS, `window.PEAKY_PRODUCTS_DATA=${JSON.stringify(payload)};\n// emilhs9\n`, 'utf8');
  for (const key of GZIP_KES.keys()) {
    if (key.startsWith(`${MEHSUL_JSON}|`) || key.startsWith(`${MEHSUL_JS}|`)) {
      GZIP_KES.delete(key);
    }
  }
}

function slugYarat(ad, movcud) {
  const esas = String(ad || 'mehsul').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'mehsul';
  const idler = new Set(movcud.map(p => p.id));
  let namized = esas;
  let say = 2;
  while (idler.has(namized)) {
    namized = `${esas}-${say}`;
    say += 1;
  }
  return namized;
}

function gizli404(res) {
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end('Not found');
}

function jsonGonder(res, status, payload, kukiler) {
  const govde = Buffer.from(JSON.stringify(payload), 'utf8');
  const basliqlar = {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': govde.length,
    'Cache-Control': 'no-store'
  };
  if (kukiler && kukiler.length > 0) basliqlar['Set-Cookie'] = kukiler;
  res.writeHead(status, basliqlar);
  res.end(govde);
}

function jsonGovdeOxu(req) {
  return new Promise((resolve, reject) => {
    const hisseler = [];
    let cem = 0;
    req.on('data', chunk => {
      cem += chunk.length;
      if (cem > 2 * 1024 * 1024) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      hisseler.push(chunk);
    });
    req.on('end', () => {
      try {
        const metn = Buffer.concat(hisseler).toString('utf8') || '{}';
        resolve(JSON.parse(metn));
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

function faylGonder(req, res, fsYol) {
  let st;
  try {
    st = fs.statSync(fsYol);
  } catch (e) {
    return gizli404(res);
  }
  const ext = path.extname(fsYol).toLowerCase();
  const mime = MIME_NOV[ext] || 'application/octet-stream';
  const kesBasliq = STATIK_KES_EXT.has(ext)
    ? 'public, max-age=86400'
    : 'public, max-age=0, must-revalidate';

  const gzipQebul = String(req.headers['accept-encoding'] || '').toLowerCase().includes('gzip') && GZIP_EXT.has(ext) && st.size >= 512;
  let body;
  const basliqlar = {
    'Content-Type': mime,
    'Cache-Control': kesBasliq,
    'Last-Modified': st.mtime.toUTCString()
  };

  if (gzipQebul) {
    const acar = `${fsYol}|${st.mtimeMs}`;
    body = GZIP_KES.get(acar);
    if (!body) {
      body = zlib.gzipSync(fs.readFileSync(fsYol), { level: 6 });
      GZIP_KES.set(acar, body);
    }
    basliqlar['Content-Encoding'] = 'gzip';
    basliqlar.Vary = 'Accept-Encoding';
  } else {
    body = fs.readFileSync(fsYol);
  }

  basliqlar['Content-Length'] = body.length;
  res.writeHead(200, basliqlar);
  if (req.method === 'HEAD') res.end();
  else res.end(body);
}

function girisYoludurmu(urlYol) {
  const temiz = urlYol.replace(/\/+$/, '');
  if (temiz === '/a' || temiz.endsWith('/a')) {
    const diskYol = path.join(ESAS_QOVLUQ, urlYol.replace(/^\/+/, ''));
    if (!fs.existsSync(diskYol) || fs.statSync(diskYol).isDirectory()) {
      return true;
    }
  }
  return false;
}

function gizliFayldirmi(pathname) {
  const qara = ['/a/v.bin', '/server.js', '/package.json', '/store_data.json', '/.peaky_auth.json', '/.gitignore'];
  const kicik = pathname.toLowerCase();
  if (qara.includes(kicik)) return true;
  if (kicik.startsWith('/.agents') || kicik.startsWith('/.git')) return true;
  return false;
}

function indikiVaxt() {
  return new Date().toISOString().replace('T', ' ').slice(0, 19);
}

function vaxtTeqdimEt(req, res) {
  const parsed = new URL(req.url, 'http://localhost');
  const pathname = decodeURIComponent(parsed.pathname);

  if (req.method === 'GET' && pathname === '/_s') {
    const deviceId = String(parsed.searchParams.get('deviceId') || '').trim();
    if (!deviceId) return jsonGonder(res, 400, { error: 'deviceId is required' });
    const baza = bazaOxu();
    const hesab = baza.accounts[deviceId];
    if (!hesab) {
      return jsonGonder(res, 200, { exists: false, cart: [], favorites: [], currency: 'GBP', coupon: '' });
    }
    return jsonGonder(res, 200, {
      exists: true,
      cart: hesab.cart || [],
      favorites: hesab.favorites || [],
      currency: hesab.currency || 'GBP',
      coupon: hesab.coupon || ''
    });
  }

  if (req.method === 'POST' && pathname === '/_s') {
    return jsonGovdeOxu(req).then(data => {
      const deviceId = String(data.deviceId || '').trim();
      if (!deviceId) return jsonGonder(res, 400, { error: 'deviceId is required' });
      const baza = bazaOxu();
      baza.accounts[deviceId] = {
        cart: Array.isArray(data.cart) ? data.cart : [],
        favorites: Array.isArray(data.favorites) ? data.favorites : [],
        currency: String(data.currency || 'GBP'),
        coupon: String(data.coupon || ''),
        updatedAt: indikiVaxt()
      };
      bazaYaz(baza);
      jsonGonder(res, 200, { ok: true });
    }).catch(() => jsonGonder(res, 400, { error: 'Invalid JSON' }));
  }

  if (req.method === 'GET' && pathname === '/_c') {
    const baza = bazaOxu();
    return jsonGonder(res, 200, { t: (baza.settings && baza.settings.yandexMetrikaId) || '' });
  }

  if (req.method === 'POST' && pathname === '/_e') {
    return jsonGovdeOxu(req).catch(() => ({})).then(data => {
      let hadise = String((data && data.hadise) || 'sehife').slice(0, 16);
      if (!['giris', 'sehife', 'cixis'].includes(hadise)) hadise = 'sehife';
      const { brauzer, cihaz } = uaTehilEt(req.headers['user-agent'] || '');
      const baza = bazaOxu();
      const yeniId = baza.visits.length ? (baza.visits[0].id + 1) : 1;
      const qeyd = {
        id: yeniId,
        ziyaretciId: String((data && data.ziyaretciId) || '').slice(0, 80),
        hadise,
        sehife: String((data && data.sehife) || '/').slice(0, 200),
        ip: String((data && data.ip) || ipAl(req)).slice(0, 64),
        brauzer,
        cihaz,
        ekran: String((data && data.ekran) || '').slice(0, 40),
        referans: String((data && data.referans) || '').slice(0, 200),
        muddet: Math.max(0, Math.min(86400, parseInt((data && data.muddet) || 0, 10) || 0)),
        vaxt: indikiVaxt()
      };
      baza.visits.unshift(qeyd);
      if (baza.visits.length > 1000) baza.visits.length = 1000;
      bazaYaz(baza);
      res.writeHead(204, { 'Cache-Control': 'no-store' });
      res.end();
    });
  }

  if (req.method === 'POST' && pathname === '/_u') {
    const clientIp = ipAl(req);
    if (bloklanibmi(clientIp)) return gizli404(res);
    return jsonGovdeOxu(req).then(data => {
      const ad = String((data && data.u) || '');
      const sifre = String((data && data.p) || '');
      if (!parolDogrula(ad, sifre)) {
        cehdQeydEt(clientIp, false);
        return gizli404(res);
      }
      cehdQeydEt(clientIp, true);
      const sid = crypto.randomBytes(24).toString('base64url');
      const csrf = crypto.randomBytes(24).toString('base64url');
      const exp = Date.now() + 86400 * 1000;
      const baza = bazaOxu();
      for (const [k, v] of Object.entries(baza.sessions)) {
        if (!v || !v.exp || v.exp < Date.now()) delete baza.sessions[k];
      }
      baza.sessions[sid] = { csrf, exp };
      bazaYaz(baza);

      const tok = tokenImzala(sid, exp);
      const secureFlag = String(req.headers['x-forwarded-proto'] || '').includes('https') ? '; Secure' : '';
      const vaultB64 = fs.readFileSync(VAULT_FAYL).toString('base64');
      return jsonGonder(res, 200, { ok: true, c: csrf, b: vaultB64 }, [
        `pb_s=${tok}; Path=/; HttpOnly; SameSite=Strict${secureFlag}; Max-Age=86400`
      ]);
    }).catch(() => gizli404(res));
  }

  if (req.method === 'POST' && pathname === '/_l') {
    const s = sessiyaYoxla(req, true);
    if (s) {
      const baza = bazaOxu();
      delete baza.sessions[s.sid];
      bazaYaz(baza);
    }
    return jsonGonder(res, 200, { ok: true }, ['pb_s=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0']);
  }

  if (req.method === 'GET' && pathname === '/_p/0') {
    const s = sessiyaYoxla(req, false);
    if (!s) return gizli404(res);
    const vaultB64 = fs.readFileSync(VAULT_FAYL).toString('base64');
    return jsonGonder(res, 200, { ok: true, c: s.csrf, b: vaultB64 });
  }

  if (req.method === 'GET' && pathname === '/_p/1') {
    if (!sessiyaYoxla(req, true)) return gizli404(res);
    return jsonGonder(res, 200, { products: mehsullariOxu() });
  }

  if (req.method === 'POST' && pathname === '/_p/1') {
    if (!sessiyaYoxla(req, true)) return gizli404(res);
    return jsonGovdeOxu(req).then(data => {
      const ad = String(data.name || '').trim();
      const kat = String(data.category || 'T-shirts').trim();
      const sekil = String(data.image || '/images/img-08-no-f-king-fighting-hoodie.jpg').trim();
      const reng = String(data.color || 'Black').trim() || 'Black';
      const qiymet = Math.round((parseFloat(data.price) || 0) * 100) / 100;
      let olcular = [];
      if (typeof data.sizes === 'string') olcular = data.sizes.split(',').map(x => x.trim()).filter(Boolean);
      else if (Array.isArray(data.sizes)) olcular = data.sizes.map(x => String(x).trim()).filter(Boolean);
      if (olcular.length === 0) olcular = ['One Size'];
      if (!ad || qiymet <= 0) return jsonGonder(res, 400, { error: 'Ad və müsbət qiymət tələb olunur' });

      const siyahi = mehsullariOxu();
      const yeniId = slugYarat(ad, siyahi);
      const { prices, formattedPrices } = qiymetCedveli(qiymet);
      const yeniMal = {
        id: yeniId,
        name: ad,
        category: kat,
        price: prices.GBP,
        image: sekil,
        featuredImage: sekil,
        productUrl: `/product/?id=${yeniId}`,
        variants: [{
          color: reng,
          colorHex: reng.toLowerCase() === 'black' ? '#111111' : '#666666',
          sizes: olcular.map(s => ({ size: s, price: prices.GBP, prices, formattedPrices }))
        }],
        prices,
        formattedPrices
      };
      siyahi.unshift(yeniMal);
      mehsullariYaz(siyahi);
      jsonGonder(res, 201, { ok: true, product: yeniMal });
    }).catch(() => jsonGonder(res, 400, { error: 'Yanlış JSON' }));
  }

  if (req.method === 'PUT' && pathname === '/_p/1') {
    if (!sessiyaYoxla(req, true)) return gizli404(res);
    return jsonGovdeOxu(req).then(data => {
      const pId = String(data.id || '').trim();
      const siyahi = mehsullariOxu();
      const hedef = siyahi.find(p => p.id === pId);
      if (!hedef) return jsonGonder(res, 404, { error: 'Məhsul tapılmadı' });
      if (data.name && String(data.name).trim()) hedef.name = String(data.name).trim();
      if (data.category && String(data.category).trim()) hedef.category = String(data.category).trim();
      if (data.image && String(data.image).trim()) {
        hedef.image = String(data.image).trim();
        hedef.featuredImage = hedef.image;
      }
      if (data.price !== undefined) {
        const qiymet = Math.round((parseFloat(data.price) || 0) * 100) / 100;
        if (qiymet <= 0) return jsonGonder(res, 400, { error: 'Qiymət müsbət olmalıdır' });
        const { prices, formattedPrices } = qiymetCedveli(qiymet);
        hedef.price = prices.GBP;
        hedef.prices = prices;
        hedef.formattedPrices = formattedPrices;
        for (const v of hedef.variants || []) {
          for (const s of v.sizes || []) {
            s.price = prices.GBP;
            s.prices = prices;
            s.formattedPrices = formattedPrices;
          }
        }
      }
      if (data.color && String(data.color).trim() && Array.isArray(hedef.variants) && hedef.variants[0]) {
        hedef.variants[0].color = String(data.color).trim();
      }
      if (data.sizes !== undefined && Array.isArray(hedef.variants) && hedef.variants[0]) {
        const olcular = typeof data.sizes === 'string'
          ? data.sizes.split(',').map(x => x.trim()).filter(Boolean)
          : (Array.isArray(data.sizes) ? data.sizes.map(x => String(x).trim()).filter(Boolean) : []);
        if (olcular.length > 0) {
          hedef.variants[0].sizes = olcular.map(s => ({
            size: s,
            price: hedef.price,
            prices: hedef.prices || {},
            formattedPrices: hedef.formattedPrices || {}
          }));
        }
      }
      mehsullariYaz(siyahi);
      jsonGonder(res, 200, { ok: true, product: hedef });
    }).catch(() => jsonGonder(res, 400, { error: 'Yanlış JSON' }));
  }

  if (req.method === 'DELETE' && pathname === '/_p/1') {
    if (!sessiyaYoxla(req, true)) return gizli404(res);
    const pId = String(parsed.searchParams.get('id') || '').trim();
    const siyahi = mehsullariOxu();
    const yeniSiyahi = siyahi.filter(p => p.id !== pId);
    if (yeniSiyahi.length === siyahi.length) return jsonGonder(res, 404, { error: 'Məhsul tapılmadı' });
    mehsullariYaz(yeniSiyahi);
    return jsonGonder(res, 200, { ok: true, qalan: yeniSiyahi.length });
  }

  if (req.method === 'GET' && pathname === '/_p/2') {
    if (!sessiyaYoxla(req, true)) return gizli404(res);
    const baza = bazaOxu();
    const qeydler = baza.visits.slice(0, 300);
    const ipler = new Set();
    const ziyaretciler = new Set();
    const sehifeSay = {};
    const brauzerSay = {};
    const cihazSay = {};
    const gunSay = {};
    let girisSay = 0;
    let muddetCem = 0;
    let muddetSay = 0;

    for (const z of baza.visits) {
      if (z.ip) ipler.add(z.ip);
      if (z.ziyaretciId) ziyaretciler.add(z.ziyaretciId);
      if (z.hadise === 'giris') girisSay += 1;
      if (z.muddet > 0) {
        muddetCem += z.muddet;
        muddetSay += 1;
      }
      if (z.hadise !== 'cixis') {
        const s = z.sehife || '/';
        sehifeSay[s] = (sehifeSay[s] || 0) + 1;
      }
      if (z.brauzer) brauzerSay[z.brauzer] = (brauzerSay[z.brauzer] || 0) + 1;
      if (z.cihaz) cihazSay[z.cihaz] = (cihazSay[z.cihaz] || 0) + 1;
      const gun = String(z.vaxt || '').slice(0, 10);
      if (gun) gunSay[gun] = (gunSay[gun] || 0) + 1;
    }

    const sirala = (obj, lim) => Object.entries(obj)
      .sort((a, b) => b[1] - a[1])
      .slice(0, lim)
      .map(([ad, say]) => ({ ad, say }));

    const sebetSay = Object.values(baza.accounts).filter(h => Array.isArray(h.cart) && h.cart.length > 0).length;

    return jsonGonder(res, 200, {
      qeydler,
      statistika: {
        umumiBaxis: baza.visits.length,
        girisSay,
        unikalIp: ipler.size,
        unikalZiyaretci: ziyaretciler.size,
        ortaMuddet: muddetSay > 0 ? Math.round(muddetCem / muddetSay) : 0,
        sebetSay,
        sehifeler: sirala(sehifeSay, 8),
        brauzerler: sirala(brauzerSay, 6),
        cihazlar: sirala(cihazSay, 6),
        gunler: Object.entries(gunSay).sort((a, b) => a[0].localeCompare(b[0])).slice(-14).map(([ad, say]) => ({ ad, say })),
        yandexMetrikaId: (baza.settings && baza.settings.yandexMetrikaId) || ''
      }
    });
  }

  if (req.method === 'DELETE' && pathname === '/_p/2') {
    if (!sessiyaYoxla(req, true)) return gizli404(res);
    const baza = bazaOxu();
    baza.visits = [];
    bazaYaz(baza);
    return jsonGonder(res, 200, { ok: true });
  }

  if (req.method === 'POST' && pathname === '/_p/3') {
    if (!sessiyaYoxla(req, true)) return gizli404(res);
    return jsonGovdeOxu(req).then(data => {
      const ymId = String(data.yandexMetrikaId || '').replace(/[^0-9]/g, '').slice(0, 20);
      const baza = bazaOxu();
      baza.settings = baza.settings || {};
      baza.settings.yandexMetrikaId = ymId;
      bazaYaz(baza);
      jsonGonder(res, 200, { ok: true, yandexMetrikaId: ymId });
    }).catch(() => jsonGonder(res, 400, { error: 'Yanlış JSON' }));
  }

  if (pathname.startsWith('/_p/') || pathname.startsWith('/api/')) {
    return gizli404(res);
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return gizli404(res);
  }

  if (gizliFayldirmi(pathname)) {
    return gizli404(res);
  }

  if (girisYoludurmu(pathname)) {
    return faylGonder(req, res, ADMIN_HTML);
  }

  const temizRel = path.normalize(pathname).replace(/^([/\\])+/, '');
  let fsYol = path.resolve(ESAS_QOVLUQ, temizRel);
  if (!fsYol.startsWith(ESAS_QOVLUQ)) {
    return gizli404(res);
  }

  try {
    if (fs.existsSync(fsYol) && fs.statSync(fsYol).isDirectory()) {
      if (!pathname.endsWith('/')) {
        res.writeHead(301, { Location: `${pathname}/` });
        res.end();
        return;
      }
      fsYol = path.join(fsYol, 'index.html');
    }
  } catch (e) { }

  return faylGonder(req, res, fsYol);
}

const port = Number(process.env.PORT || 8080);
http.createServer(vaxtTeqdimEt).listen(port, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${port}`);
});
// emilhs9
