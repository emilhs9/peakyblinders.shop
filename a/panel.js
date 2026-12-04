document.addEventListener('DOMContentLoaded', () => {
  const girisEkran = document.getElementById('girisEkran');
  const adminEkran = document.getElementById('adminEkran');
  const girisForm = document.getElementById('girisForm');
  const girisAd = document.getElementById('girisAd');
  const girisSifre = document.getElementById('girisSifre');
  const girisXeta = document.getElementById('girisXeta');
  const adminBildiris = document.getElementById('adminBildiris');

  const KURSLAR = {
    GBP: 1.0,
    USD: 1.3113,
    EUR: 1.1962,
    CAD: 1.8713,
    AUD: 1.9759,
    JPY: 208.8597
  };
  const SIMVOLLAR = { GBP: '£', USD: '$', EUR: '€', CAD: '$', AUD: '$', JPY: '¥' };

  let statikRejim = false;
  let mehsulSiyahi = [];
  let ziyaretSiyahi = [];
  let statistikaData = null;

  function yaddasAl(acar, varsayilan = '') {
    try {
      const d = localStorage.getItem(acar);
      return d !== null ? d : varsayilan;
    } catch (e) {
      return varsayilan;
    }
  }

  function yaddasYaz(acar, deyer) {
    try {
      localStorage.setItem(acar, String(deyer));
    } catch (e) { }
  }

  function yaddasSil(acar) {
    try {
      localStorage.removeItem(acar);
    } catch (e) { }
  }

  function yaddasJsonAl(acar, varsayilan) {
    try {
      const xam = localStorage.getItem(acar);
      if (!xam) return varsayilan;
      const p = JSON.parse(xam);
      if (Array.isArray(varsayilan)) return Array.isArray(p) ? p : varsayilan;
      if (varsayilan && typeof varsayilan === 'object') return (p && typeof p === 'object' && !Array.isArray(p)) ? p : varsayilan;
      return p;
    } catch (e) {
      return varsayilan;
    }
  }

  function yaddasJsonYaz(acar, deyer) {
    try {
      localStorage.setItem(acar, JSON.stringify(deyer));
    } catch (e) { }
  }

  function bildiris(metn) {
    if (!adminBildiris) return;
    adminBildiris.textContent = metn;
    adminBildiris.classList.add('goster');
    clearTimeout(adminBildiris._t);
    adminBildiris._t = setTimeout(() => adminBildiris.classList.remove('goster'), 2400);
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function statikBildirisGoster() {
    const el = document.getElementById('statikBildiris');
    if (el) el.classList.remove('gizli');
  }

  function statikRejimeKec() {
    statikRejim = true;
    try { sessionStorage.setItem('peaky_statik_api', '1'); } catch (e) { }
    statikBildirisGoster();
  }

  function qiymetCedveli(gbpQiymet) {
    const prices = {};
    const formattedPrices = {};
    const gbpNum = Number(gbpQiymet) || 0;
    Object.keys(KURSLAR).forEach(k => {
      const val = k === 'GBP'
        ? (Number.isInteger(gbpNum) ? gbpNum : Math.round(gbpNum * 100) / 100)
        : Math.round(gbpNum * KURSLAR[k]);
      prices[k] = val;
      formattedPrices[k] = `${SIMVOLLAR[k]}${val}`;
    });
    return { prices, formattedPrices };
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

  function adminDeyisAl() {
    const d = yaddasJsonAl('peaky_admin_deyisiklik', null);
    if (!d) return { elave: [], duzelis: {}, silinen: [] };
    return {
      elave: Array.isArray(d.elave) ? d.elave : [],
      duzelis: (d.duzelis && typeof d.duzelis === 'object') ? d.duzelis : {},
      silinen: Array.isArray(d.silinen) ? d.silinen : []
    };
  }

  function statikMehsulBirlesdir(esas) {
    const deyis = adminDeyisAl();
    const silinen = new Set(deyis.silinen);
    const birlesmis = [];
    const gorulen = new Set();

    deyis.elave.forEach(p => {
      if (!p || !p.id || silinen.has(p.id) || gorulen.has(p.id)) return;
      gorulen.add(p.id);
      birlesmis.push(deyis.duzelis[p.id] ? { ...p, ...deyis.duzelis[p.id] } : p);
    });
    esas.forEach(p => {
      if (!p || !p.id || silinen.has(p.id) || gorulen.has(p.id)) return;
      gorulen.add(p.id);
      birlesmis.push(deyis.duzelis[p.id] ? { ...p, ...deyis.duzelis[p.id] } : p);
    });
    return birlesmis;
  }

  function mehsulObyektiYenile(movcud, payload) {
    const hedef = JSON.parse(JSON.stringify(movcud));
    if (payload.name && String(payload.name).trim()) hedef.name = String(payload.name).trim();
    if (payload.category && String(payload.category).trim()) hedef.category = String(payload.category).trim();
    if (payload.image && String(payload.image).trim()) {
      hedef.image = String(payload.image).trim();
      hedef.featuredImage = hedef.image;
    }
    const qiymet = Math.round((parseFloat(payload.price) || 0) * 100) / 100;
    if (qiymet > 0) {
      const { prices, formattedPrices } = qiymetCedveli(qiymet);
      hedef.price = prices.GBP;
      hedef.prices = prices;
      hedef.formattedPrices = formattedPrices;
      if (Array.isArray(hedef.variants)) {
        hedef.variants.forEach(v => {
          if (Array.isArray(v.sizes)) {
            v.sizes.forEach(s => {
              s.price = prices.GBP;
              s.prices = prices;
              s.formattedPrices = formattedPrices;
            });
          }
        });
      }
    }
    if (payload.color && String(payload.color).trim() && Array.isArray(hedef.variants) && hedef.variants[0]) {
      hedef.variants[0].color = String(payload.color).trim();
    }
    if (payload.sizes !== undefined && Array.isArray(hedef.variants) && hedef.variants[0]) {
      const olcular = String(payload.sizes || '').split(',').map(x => x.trim()).filter(Boolean);
      if (olcular.length > 0) {
        hedef.variants[0].sizes = olcular.map(s => ({
          size: s,
          price: hedef.price,
          prices: hedef.prices || {},
          formattedPrices: hedef.formattedPrices || {}
        }));
      }
    }
    return hedef;
  }

  function statikStatistikaHesabla(qeydler) {
    const ipler = new Set();
    const ziyaretciler = new Set();
    const sehifeSay = {};
    const brauzerSay = {};
    const cihazSay = {};
    const gunSay = {};
    let girisSay = 0;
    let muddetCem = 0;
    let muddetSay = 0;

    qeydler.forEach(z => {
      if (z.ip && z.ip !== 'Yerli') ipler.add(z.ip);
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
    });

    if (ipler.size === 0 && qeydler.length > 0) ipler.add(qeydler[0].ip || 'Yerli');

    const sirala = (obj, lim) => Object.entries(obj)
      .sort((a, b) => b[1] - a[1])
      .slice(0, lim)
      .map(([ad, say]) => ({ ad, say }));

    const sebet = yaddasJsonAl('peaky_sebet', []);
    return {
      umumiBaxis: qeydler.length,
      girisSay,
      unikalIp: ipler.size,
      unikalZiyaretci: ziyaretciler.size,
      ortaMuddet: muddetSay > 0 ? Math.round(muddetCem / muddetSay) : 0,
      sebetSay: sebet.length > 0 ? 1 : 0,
      sehifeler: sirala(sehifeSay, 8),
      brauzerler: sirala(brauzerSay, 6),
      cihazlar: sirala(cihazSay, 6),
      gunler: Object.entries(gunSay).sort((a, b) => a[0].localeCompare(b[0])).slice(-14).map(([ad, say]) => ({ ad, say })),
      yandexMetrikaId: yaddasAl('peaky_metrika_id', '')
    };
  }

  function ekraniDeyis(girisdir) {
    if (girisdir) {
      girisEkran.classList.add('gizli');
      adminEkran.classList.remove('gizli');
      mehsullariYukle();
      ziyaretleriYukle();
    } else {
      adminEkran.classList.add('gizli');
      girisEkran.classList.remove('gizli');
      girisSifre.value = '';
      girisAd.focus();
    }
  }

  async function sessiyaniYoxla() {
    try {
      const r = await fetch('/a/api/a/yoxla', { cache: 'no-store' });
      const ct = r.headers.get('content-type') || '';
      if (r.ok && ct.includes('application/json')) {
        const d = await r.json();
        statikRejim = false;
        ekraniDeyis(Boolean(d && d.giris));
        return;
      }
      statikRejimeKec();
    } catch (e) {
      statikRejimeKec();
    }
    let statikGiris = false;
    try { statikGiris = sessionStorage.getItem('peaky_admin_statik') === '1'; } catch (e) { }
    ekraniDeyis(statikGiris);
  }

  if (girisForm) {
    girisForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      girisXeta.textContent = '';
      const ad = girisAd.value;
      const sifre = girisSifre.value;

      if (!statikRejim) {
        try {
          const r = await fetch('/a/api/a/giris', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ad, sifre })
          });
          if (r.status === 401) {
            girisXeta.textContent = 'Ad və ya şifrə yanlışdır';
            return;
          }
          if (r.ok) {
            ekraniDeyis(true);
            return;
          }
          if (r.status === 404 || r.status === 405) {
            statikRejimeKec();
          } else {
            girisXeta.textContent = 'Giriş xətası baş verdi';
            return;
          }
        } catch (err) {
          statikRejimeKec();
        }
      }

      if (ad === 'a' && sifre === 'a') {
        try { sessionStorage.setItem('peaky_admin_statik', '1'); } catch (ex) { }
        statikBildirisGoster();
        ekraniDeyis(true);
      } else {
        girisXeta.textContent = 'Ad və ya şifrə yanlışdır';
      }
    });
  }

  const cixisBtn = document.getElementById('adminCixis');
  if (cixisBtn) {
    cixisBtn.addEventListener('click', async () => {
      try { sessionStorage.removeItem('peaky_admin_statik'); } catch (e) { }
      if (!statikRejim) {
        await fetch('/a/api/a/cixis', { method: 'POST' }).catch(() => { });
      }
      ekraniDeyis(false);
    });
  }

  const tablar = document.querySelectorAll('.adminTab');
  const bolmeXerit = {
    mehsullar: document.getElementById('tabMehsullar'),
    ziyaretciler: document.getElementById('tabZiyaretciler'),
    analitika: document.getElementById('tabAnalitika')
  };

  tablar.forEach(tab => {
    tab.addEventListener('click', () => {
      const hedef = tab.getAttribute('data-bolme');
      tablar.forEach(t => t.classList.toggle('aktiv', t === tab));
      Object.keys(bolmeXerit).forEach(k => {
        if (bolmeXerit[k]) bolmeXerit[k].classList.toggle('gizli', k !== hedef);
      });
      if (hedef === 'ziyaretciler' || hedef === 'analitika') {
        ziyaretleriYukle();
      }
    });
  });

  const mehsulAxtar = document.getElementById('mehsulAxtar');
  const mehsulKatSecim = document.getElementById('mehsulKatSecim');
  const mehsulCedvel = document.getElementById('mehsulCedvel');
  const mehsulSayBasliq = document.getElementById('mehsulSayBasliq');
  const mehsulForm = document.getElementById('mehsulForm');
  const mehsulFormBasliq = document.getElementById('mehsulFormBasliq');
  const yeniMehsulBtn = document.getElementById('yeniMehsulBtn');
  const mehsulIxracBtn = document.getElementById('mehsulIxracBtn');
  const mehsulFormBagla = document.getElementById('mehsulFormBagla');

  function mehsulCedveliCek() {
    if (!mehsulCedvel) return;
    const q = (mehsulAxtar.value || '').trim().toLowerCase();
    const kat = mehsulKatSecim.value || '';
    const suzulmus = mehsulSiyahi.filter(p => {
      if (kat && p.category !== kat) return false;
      if (q && !(p.name || '').toLowerCase().includes(q) && !(p.id || '').toLowerCase().includes(q)) return false;
      return true;
    });
    if (mehsulSayBasliq) mehsulSayBasliq.textContent = `Məhsullar (${suzulmus.length})`;

    mehsulCedvel.innerHTML = suzulmus.map(p => `
      <tr>
        <td><img src="${esc(p.featuredImage || p.image)}" alt="" class="cedvelSekil"></td>
        <td><strong>${esc(p.name)}</strong><div style="font-size:0.75rem; color:#666666;">${esc(p.id)}</div></td>
        <td>${esc(p.category)}</td>
        <td>£${esc(p.price)}</td>
        <td>
          <div class="emellerQutu">
            <button type="button" class="btnAg btnKicik" data-duzelis="${esc(p.id)}">Düzəliş</button>
            <button type="button" class="btnEsas btnKicik" data-sil="${esc(p.id)}">Sil</button>
          </div>
        </td>
      </tr>
    `).join('') || '<tr><td colspan="5">Məhsul tapılmadı.</td></tr>';
  }

  async function mehsullariYukle() {
    if (!statikRejim) {
      try {
        const r = await fetch('/a/api/a/mehsullar', { cache: 'no-store' });
        if (r.status === 401) {
          ekraniDeyis(false);
          return;
        }
        if (r.ok) {
          const d = await r.json();
          mehsulSiyahi = Array.isArray(d.products) ? d.products : [];
          mehsulCedveliCek();
          return;
        }
        if (r.status === 404 || r.status === 405) statikRejimeKec();
      } catch (e) {
        statikRejimeKec();
      }
    }

    try {
      const r = await fetch('/products.json', { cache: 'no-store' });
      const d = await r.json();
      const esas = Array.isArray(d.products) ? d.products : [];
      mehsulSiyahi = statikMehsulBirlesdir(esas);
      mehsulCedveliCek();
    } catch (e) { }
  }

  if (mehsulAxtar) mehsulAxtar.addEventListener('input', mehsulCedveliCek);
  if (mehsulKatSecim) mehsulKatSecim.addEventListener('change', mehsulCedveliCek);

  if (mehsulIxracBtn) {
    mehsulIxracBtn.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify({ products: mehsulSiyahi }, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'products.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      bildiris('products.json ixrac edildi');
    });
  }

  const mehsulDataIxracBtn = document.getElementById('mehsulDataIxracBtn');
  if (mehsulDataIxracBtn) {
    mehsulDataIxracBtn.addEventListener('click', () => {
      const data = { products: mehsulSiyahi };
      const mezmun = `window.PEAKY_PRODUCTS_DATA=${JSON.stringify(data)};\n// emilhs9\n`;
      const blob = new Blob([mezmun], { type: 'application/javascript;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'products-data.js';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      bildiris('products-data.js ixrac edildi');
    });
  }

  function formaAc(mal) {
    document.getElementById('mId').value = mal ? mal.id : '';
    document.getElementById('mAd').value = mal ? mal.name : '';
    document.getElementById('mKat').value = mal ? mal.category : 'T-shirts';
    document.getElementById('mQiymet').value = mal ? mal.price : '';
    document.getElementById('mSekil').value = mal ? (mal.featuredImage || mal.image) : '/images/img-08-no-f-king-fighting-hoodie.jpg';
    const v0 = mal && Array.isArray(mal.variants) && mal.variants[0] ? mal.variants[0] : null;
    document.getElementById('mReng').value = v0 && v0.color ? v0.color : 'Black';
    document.getElementById('mOlcular').value = v0 && Array.isArray(v0.sizes) ? v0.sizes.map(s => s.size).join(', ') : 'S, M, L, XL, XXL';
    mehsulFormBasliq.textContent = mal ? `Düzəliş: ${mal.name}` : 'Yeni məhsul';
    mehsulForm.classList.remove('gizli');
    document.getElementById('mAd').focus();
  }

  if (yeniMehsulBtn) yeniMehsulBtn.addEventListener('click', () => formaAc(null));
  if (mehsulFormBagla) mehsulFormBagla.addEventListener('click', () => mehsulForm.classList.add('gizli'));

  if (mehsulCedvel) {
    mehsulCedvel.addEventListener('click', async (e) => {
      const duzBtn = e.target.closest('[data-duzelis]');
      if (duzBtn) {
        const id = duzBtn.getAttribute('data-duzelis');
        const p = mehsulSiyahi.find(x => x.id === id);
        if (p) formaAc(p);
        return;
      }
      const silBtn = e.target.closest('[data-sil]');
      if (silBtn) {
        const id = silBtn.getAttribute('data-sil');
        if (!statikRejim) {
          const r = await fetch(`/a/api/a/mehsul?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
          if (r.ok) {
            bildiris('Məhsul silindi');
            await mehsullariYukle();
            return;
          }
          if (r.status !== 404 && r.status !== 405) return;
          statikRejimeKec();
        }
        const deyis = adminDeyisAl();
        const elavedeVar = deyis.elave.some(x => x.id === id);
        deyis.elave = deyis.elave.filter(x => x.id !== id);
        delete deyis.duzelis[id];
        if (!elavedeVar && !deyis.silinen.includes(id)) deyis.silinen.push(id);
        yaddasJsonYaz('peaky_admin_deyisiklik', deyis);
        bildiris('Məhsul silindi');
        await mehsullariYukle();
      }
    });
  }

  if (mehsulForm) {
    mehsulForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = document.getElementById('mId').value.trim();
      const payload = {
        id,
        name: document.getElementById('mAd').value.trim(),
        category: document.getElementById('mKat').value,
        price: parseFloat(document.getElementById('mQiymet').value),
        image: document.getElementById('mSekil').value.trim(),
        color: document.getElementById('mReng').value.trim(),
        sizes: document.getElementById('mOlcular').value.trim()
      };

      if (!payload.name || !(payload.price > 0)) {
        bildiris('Ad və müsbət qiymət tələb olunur');
        return;
      }

      if (!statikRejim) {
        const r = await fetch('/a/api/a/mehsul', {
          method: id ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (r.ok) {
          mehsulForm.classList.add('gizli');
          bildiris(id ? 'Məhsul yeniləndi' : 'Yeni məhsul əlavə edildi');
          await mehsullariYukle();
          return;
        }
        if (r.status !== 404 && r.status !== 405) {
          const err = await r.json().catch(() => ({}));
          bildiris(err.error || 'Xəta baş verdi');
          return;
        }
        statikRejimeKec();
      }

      const deyis = adminDeyisAl();
      if (id) {
        const cari = mehsulSiyahi.find(x => x.id === id);
        if (!cari) {
          bildiris('Məhsul tapılmadı');
          return;
        }
        const yenilenmis = mehsulObyektiYenile(cari, payload);
        const elaveIdx = deyis.elave.findIndex(x => x.id === id);
        if (elaveIdx !== -1) deyis.elave[elaveIdx] = yenilenmis;
        else deyis.duzelis[id] = yenilenmis;
      } else {
        const yeniId = slugYarat(payload.name, mehsulSiyahi);
        const { prices, formattedPrices } = qiymetCedveli(payload.price);
        const olcular = payload.sizes ? payload.sizes.split(',').map(x => x.trim()).filter(Boolean) : ['One Size'];
        const reng = payload.color || 'Black';
        const sekil = payload.image || '/images/img-08-no-f-king-fighting-hoodie.jpg';
        const yeniMal = {
          id: yeniId,
          name: payload.name,
          category: payload.category,
          price: prices.GBP,
          image: sekil,
          featuredImage: sekil,
          productUrl: `/product/?id=${yeniId}`,
          variants: [{
            color: reng,
            colorHex: reng.toLowerCase() === 'black' ? '#111111' : '#666666',
            sizes: (olcular.length ? olcular : ['One Size']).map(s => ({ size: s, price: prices.GBP, prices, formattedPrices }))
          }],
          prices,
          formattedPrices
        };
        deyis.elave.unshift(yeniMal);
      }
      yaddasJsonYaz('peaky_admin_deyisiklik', deyis);
      mehsulForm.classList.add('gizli');
      bildiris(id ? 'Məhsul yeniləndi' : 'Yeni məhsul əlavə edildi');
      await mehsullariYukle();
    });
  }

  const ziyaretAxtar = document.getElementById('ziyaretAxtar');
  const ziyaretHadise = document.getElementById('ziyaretHadise');
  const ziyaretCedvel = document.getElementById('ziyaretCedvel');
  const ziyaretStat = document.getElementById('ziyaretStat');

  function hadiseEtiketi(h) {
    if (h === 'giris') return '<span class="nisan qara">Giriş</span>';
    if (h === 'cixis') return '<span class="nisan boz">Çıxış</span>';
    return '<span class="nisan">Səhifə</span>';
  }

  function ziyaretCedveliCek() {
    if (!ziyaretCedvel) return;
    const q = (ziyaretAxtar.value || '').trim().toLowerCase();
    const had = ziyaretHadise.value || '';
    const suzulmus = ziyaretSiyahi.filter(z => {
      if (had && z.hadise !== had) return false;
      if (q) {
        const metn = `${z.ip} ${z.sehife} ${z.brauzer} ${z.cihaz}`.toLowerCase();
        if (!metn.includes(q)) return false;
      }
      return true;
    });

    ziyaretCedvel.innerHTML = suzulmus.map(z => `
      <tr>
        <td style="white-space:nowrap;">${esc(z.vaxt)}</td>
        <td>${hadiseEtiketi(z.hadise)}</td>
        <td>${esc(z.sehife)}</td>
        <td><strong>${esc(z.ip)}</strong></td>
        <td>${esc(z.brauzer)}</td>
        <td>${esc(z.cihaz)}</td>
        <td>${esc(z.ekran || '-')}</td>
        <td>${z.muddet > 0 ? `${z.muddet}s` : '-'}</td>
      </tr>
    `).join('') || '<tr><td colspan="8">Hələ qeyd yoxdur.</td></tr>';
  }

  function blokCek(basliq, siyahilar) {
    const maks = Math.max(1, ...siyahilar.map(x => x.say));
    const ic = siyahilar.length
      ? siyahilar.map(x => `
          <div class="metrikaSetir">
            <div class="metrikaSetirUst">
              <span class="metrikaSetirAd">${esc(x.ad || '/')}</span>
              <strong>${x.say}</strong>
            </div>
            <div class="metrikaZolaq"><div class="metrikaDolu" style="width:${Math.round((x.say / maks) * 100)}%"></div></div>
          </div>
        `).join('')
      : '<div style="font-size:0.8125rem; color:#666666;">Məlumat yoxdur</div>';
    return `<div class="metrikaBlok"><div class="metrikaBasliq">${basliq}</div>${ic}</div>`;
  }

  function analitikaCek() {
    if (!statistikaData) return;
    const s = statistikaData;
    const kartlarHtml = `
      <div class="statKart"><div class="statEtiket">Ümumi giriş</div><div class="statDeyer">${s.girisSay}</div></div>
      <div class="statKart"><div class="statEtiket">Səhifə baxışı</div><div class="statDeyer">${s.umumiBaxis}</div></div>
      <div class="statKart"><div class="statEtiket">Unikal IP</div><div class="statDeyer">${s.unikalIp}</div></div>
      <div class="statKart"><div class="statEtiket">Orta müddət</div><div class="statDeyer">${s.ortaMuddet}s</div></div>
    `;
    if (ziyaretStat) ziyaretStat.innerHTML = kartlarHtml;

    const analitikaStat = document.getElementById('analitikaStat');
    if (analitikaStat) {
      analitikaStat.innerHTML = `
        <div class="statKart"><div class="statEtiket">Vizitlər (Giriş)</div><div class="statDeyer">${s.girisSay}</div></div>
        <div class="statKart"><div class="statEtiket">Unikal ziyarətçi</div><div class="statDeyer">${s.unikalZiyaretci}</div></div>
        <div class="statKart"><div class="statEtiket">Orta müddət</div><div class="statDeyer">${s.ortaMuddet}s</div></div>
        <div class="statKart"><div class="statEtiket">Aktiv səbət</div><div class="statDeyer">${s.sebetSay}</div></div>
      `;
    }

    const metrikaIdGiris = document.getElementById('metrikaIdGiris');
    const metrikaStatus = document.getElementById('metrikaStatus');
    const metrikaXariciLink = document.getElementById('metrikaXariciLink');
    if (metrikaIdGiris && document.activeElement !== metrikaIdGiris) {
      metrikaIdGiris.value = s.yandexMetrikaId || '';
    }
    if (metrikaStatus) {
      metrikaStatus.textContent = s.yandexMetrikaId
        ? `Yandex.Metrika #${s.yandexMetrikaId} mağaza səhifələrində aktivdir`
        : 'Aktiv sayğac təyin edilməyib (yerli telemetriya aktivdir)';
    }
    if (metrikaXariciLink) {
      metrikaXariciLink.href = s.yandexMetrikaId
        ? `https://metrika.yandex.com/dashboard?id=${encodeURIComponent(s.yandexMetrikaId)}`
        : 'https://metrika.yandex.com/';
    }

    const bolmelerEl = document.getElementById('analitikaBolmeler');
    if (bolmelerEl) {
      bolmelerEl.innerHTML =
        blokCek('Ən çox baxılan səhifələr', s.sehifeler || []) +
        blokCek('Brauzerlər', s.brauzerler || []) +
        blokCek('Cihazlar və OS', s.cihazlar || []) +
        blokCek('Əsas göstəricilər', [
          { ad: 'Səhifə baxışı', say: s.umumiBaxis },
          { ad: 'Unikal IP', say: s.unikalIp },
          { ad: 'Aktiv səbətli hesab', say: s.sebetSay }
        ]);
    }

    const qrafikEl = document.getElementById('analitikaQrafik');
    if (qrafikEl) {
      const gunler = s.gunler || [];
      const maksGun = Math.max(1, ...gunler.map(g => g.say));
      qrafikEl.innerHTML = `
        <div class="metrikaBasliq">Günlük dinamika</div>
        <div class="qrafikZolaq">
          ${gunler.length ? gunler.map(g => `
            <div class="qrafikSutunQutu">
              <div class="qrafikSay">${g.say}</div>
              <div class="qrafikSutun" style="height:${Math.max(4, Math.round((g.say / maksGun) * 86))}px"></div>
              <div class="qrafikTarix">${esc((g.ad || '').slice(5))}</div>
            </div>
          `).join('') : '<div style="font-size:0.8125rem; color:#666666; padding:12px;">Hələ qrafik məlumatı yoxdur.</div>'}
        </div>
      `;
    }
  }

  function statikIpYenileVeGoster() {
    let cachedIp = '';
    try { cachedIp = sessionStorage.getItem('peaky_real_ip') || ''; } catch (e) { }
    if (cachedIp) {
      let deyisdi = false;
      ziyaretSiyahi.forEach(z => {
        if (z && (!z.ip || z.ip === 'Yerli')) {
          z.ip = cachedIp;
          deyisdi = true;
        }
      });
      if (deyisdi) yaddasJsonYaz('peaky_ziyaretler', ziyaretSiyahi);
      return;
    }
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const vaxtBitme = ctrl ? setTimeout(() => ctrl.abort(), 2500) : null;
    fetch('https://api.ipify.org?format=json', ctrl ? { signal: ctrl.signal } : {})
      .then(r => r.ok ? r.json() : null)
      .then(d => {
        if (vaxtBitme) clearTimeout(vaxtBitme);
        if (d && d.ip) {
          const realIp = String(d.ip).trim();
          try { sessionStorage.setItem('peaky_real_ip', realIp); } catch (e) { }
          let deyisdi = false;
          ziyaretSiyahi.forEach(z => {
            if (z && (!z.ip || z.ip === 'Yerli')) {
              z.ip = realIp;
              deyisdi = true;
            }
          });
          if (deyisdi) {
            yaddasJsonYaz('peaky_ziyaretler', ziyaretSiyahi);
            statistikaData = statikStatistikaHesabla(ziyaretSiyahi);
            ziyaretCedveliCek();
            analitikaCek();
          }
        }
      })
      .catch(() => {
        if (vaxtBitme) clearTimeout(vaxtBitme);
      });
  }

  async function ziyaretleriYukle() {
    if (!statikRejim) {
      try {
        const r = await fetch('/a/api/a/ziyaretler', { cache: 'no-store' });
        if (r.status === 401) {
          ekraniDeyis(false);
          return;
        }
        if (r.ok) {
          const d = await r.json();
          ziyaretSiyahi = Array.isArray(d.qeydler) ? d.qeydler : [];
          statistikaData = d.statistika || null;
          ziyaretCedveliCek();
          analitikaCek();
          return;
        }
        if (r.status === 404 || r.status === 405) statikRejimeKec();
      } catch (e) {
        statikRejimeKec();
      }
    }

    ziyaretSiyahi = yaddasJsonAl('peaky_ziyaretler', []);
    statikIpYenileVeGoster();
    statistikaData = statikStatistikaHesabla(ziyaretSiyahi);
    ziyaretCedveliCek();
    analitikaCek();
  }

  if (ziyaretAxtar) ziyaretAxtar.addEventListener('input', ziyaretCedveliCek);
  if (ziyaretHadise) ziyaretHadise.addEventListener('change', ziyaretCedveliCek);

  const ziyaretYenile = document.getElementById('ziyaretYenile');
  const analitikaYenile = document.getElementById('analitikaYenile');
  const ziyaretTemizle = document.getElementById('ziyaretTemizle');
  if (ziyaretYenile) ziyaretYenile.addEventListener('click', ziyaretleriYukle);
  if (analitikaYenile) analitikaYenile.addEventListener('click', ziyaretleriYukle);
  if (ziyaretTemizle) {
    ziyaretTemizle.addEventListener('click', async () => {
      if (!statikRejim) {
        const r = await fetch('/a/api/a/ziyaretler', { method: 'DELETE' });
        if (r.ok) {
          bildiris('Ziyarət qeydləri təmizləndi');
          ziyaretleriYukle();
          return;
        }
        if (r.status === 404 || r.status === 405) statikRejimeKec();
      }
      yaddasSil('peaky_ziyaretler');
      bildiris('Ziyarət qeydləri təmizləndi');
      ziyaretleriYukle();
    });
  }

  const metrikaForm = document.getElementById('metrikaForm');
  if (metrikaForm) {
    metrikaForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const val = document.getElementById('metrikaIdGiris').value.replace(/[^0-9]/g, '').slice(0, 20);
      if (!statikRejim) {
        const r = await fetch('/a/api/a/ayar', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ yandexMetrikaId: val })
        });
        if (r.ok) {
          bildiris('Yandex.Metrika sayğacı yeniləndi');
          ziyaretleriYukle();
          return;
        }
        if (r.status === 404 || r.status === 405) statikRejimeKec();
      }
      yaddasYaz('peaky_metrika_id', val);
      bildiris('Yandex.Metrika sayğacı yeniləndi');
      ziyaretleriYukle();
    });
  }

  window.addEventListener('storage', (e) => {
    if (!e.key) return;
    if (e.key === 'peaky_ziyaretler' || e.key === 'peaky_sebet' || e.key === 'peaky_metrika_id') {
      if (!adminEkran.classList.contains('gizli')) ziyaretleriYukle();
    } else if (e.key === 'peaky_admin_deyisiklik') {
      if (!adminEkran.classList.contains('gizli')) mehsullariYukle();
    }
  });

  sessiyaniYoxla();
});
// emilhs9
