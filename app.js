if (typeof document === 'undefined') {
  // Node.js / Passenger (cPanel, Plesk və s.) startup faylı app.js olanda
  // brauzer kodunu yox, real serveri işə salır.
  require('./server.js');
} else {
document.addEventListener('DOMContentLoaded', () => {
  const funtSvg = '<svg class="" aria-hidden="true" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path fill="currentColor" d="M0 272C0 263.2 7.164 256 16 256H240C248.8 256 256 263.2 256 272C256 280.8 248.8 288 240 288H16C7.164 288 0 280.8 0 272zM168 64C119.4 64 80 103.4 80 152V278.1C80 336.9 67.02 394.9 42.12 448H304C312.8 448 320 455.2 320 464C320 472.8 312.8 480 304 480H16C10.35 480 5.124 477 2.242 472.2C-.641 467.3-.7504 461.3 1.954 456.3L3.066 454.3C32.55 400.2 48 339.7 48 278.1V152C48 85.73 101.7 32 168 32H175.1C188 32 200.8 34.08 213.1 38.16L293.1 64.82C301.4 67.62 305.1 76.68 303.2 85.06C300.4 93.44 291.3 97.97 282.9 95.18L202.1 68.52C193.1 65.53 184.6 64 175.1 64L168 64z"></path></svg>';
  const dollarSvg = '<svg class="" aria-hidden="true" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path fill="currentColor" d="M176 64.78C207.7 67.45 237.9 73.82 259.8 79.15C268.4 81.24 273.6 89.89 271.5 98.48C269.5 107.1 260.8 112.3 252.2 110.2C219.2 102.2 170.2 92.71 127.9 96.25C106.8 98.02 88.75 102.9 75.32 111.7C62.43 120.2 53.01 132.6 49.36 151.9C46.56 166.7 48.33 177.5 52.35 185.7C56.46 194.2 63.66 201.6 74.26 208.4C96.21 222.4 128.3 230.9 164.1 240.3L165.7 240.7C199.4 249.5 236.3 259.2 262.9 276.2C276.9 285.1 288.1 296.5 296.4 311.8C303.1 327.3 305.9 345.2 302.1 365.5C295.6 399.8 271.4 422.9 239.4 435.4C220.8 442.7 199.2 446.6 176 447.4V496C176 504.8 168.8 512 160 512C151.2 512 144 504.8 144 496V446.5C137.8 445.1 131.5 445.3 125.1 444.3L125 444.3C98.79 440.4 59.31 431.4 25.67 416.9C17.55 413.4 13.81 403.1 17.31 395.9C20.81 387.8 30.22 384 38.33 387.5C68.67 400.6 105.3 409 129.7 412.7C168.6 418.2 202.8 415.4 227.7 405.6C252.2 396 266.7 380.3 270.6 359.6C273.4 344.8 271.7 334.1 267.6 325.8C263.5 317.4 256.3 309.9 245.7 303.2C223.8 289.2 191.7 280.6 155.9 271.2L154.3 270.8C120.6 262 83.71 252.3 57.06 235.4C43.14 226.5 31.01 215 23.57 199.7C16.05 184.2 14.07 166.3 17.91 146C23.2 118 37.72 98.08 57.81 84.94C77.36 72.16 101.3 66.38 125.2 64.37C131.4 63.85 137.7 63.58 144 63.51V16C144 7.164 151.2 0 160 0C168.8 0 176 7.164 176 16V64.78Z"></path></svg>';
  const euroSvg = '<svg class="" aria-hidden="true" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><path fill="currentColor" d="M48 224C39.16 224 32 216.8 32 208C32 199.2 39.16 192 48 192H73.28C100.8 99.47 186.5 32 288 32H336.1C345.8 32 352.1 39.16 352.1 48C352.1 56.84 345.8 64 336.1 64H288C204.4 64 133.3 117.4 106.9 192H304C312.8 192 320 199.2 320 208C320 216.8 312.8 224 304 224H98.65C96.91 234.4 96 245.1 96 256C96 266.9 96.91 277.6 98.65 288H304C312.8 288 320 295.2 320 304C320 312.8 312.8 320 304 320H106.9C133.3 394.6 204.4 448 288 448H336.1C345.8 448 352.1 455.2 352.1 464C352.1 472.8 345.8 480 336.1 480H288C186.5 480 100.8 412.5 73.28 320H48C39.16 320 32 312.8 32 304C32 295.2 39.16 288 48 288H66.27C64.77 277.5 64 266.9 64 256C64 245.1 64.77 234.5 66.27 224H48z"></path></svg>';
  const yenSvg = '<svg class="" aria-hidden="true" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path fill="currentColor" d="M160 220.6L291 38.65C296.2 31.48 306.2 29.85 313.4 35.02C320.5 40.18 322.1 50.18 316.1 57.35L196.1 224H272C280.8 224 288 231.2 288 240C288 248.8 280.8 256 272 256H176V320H272C280.8 320 288 327.2 288 336C288 344.8 280.8 352 272 352H176V464C176 472.8 168.8 480 160 480C151.2 480 144 472.8 144 464V352H48C39.16 352 32 344.8 32 336C32 327.2 39.16 320 48 320H144V256H48C39.16 256 32 248.8 32 240C32 231.2 39.16 224 48 224H123L3.017 57.35C-2.147 50.18-.5187 40.18 6.652 35.02C13.82 29.85 23.82 31.48 28.99 38.65L160 220.6z"></path></svg>';

  const mezenne = {
    GBP: { simvol: '£', kurs: 1.0, htmlSimvol: funtSvg, ad: 'Pound' },
    USD: { simvol: '$', kurs: 1.3113, htmlSimvol: dollarSvg, ad: 'United States Dollar' },
    EUR: { simvol: '€', kurs: 1.1962, htmlSimvol: euroSvg, ad: 'Euro' },
    CAD: { simvol: '$', kurs: 1.8713, htmlSimvol: dollarSvg + '<sub>c</sub>', ad: 'Canadian Dollar' },
    AUD: { simvol: '$', kurs: 1.9759, htmlSimvol: dollarSvg + '<sub>A</sub>', ad: 'Australian Dollar' },
    JPY: { simvol: '¥', kurs: 208.8597, htmlSimvol: yenSvg, ad: 'Japanese Yen' }
  };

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

  let cariValyuta = yaddasAl('peaky_valyuta', 'GBP');
  if (!mezenne[cariValyuta]) cariValyuta = 'GBP';

  let kuponKodu = yaddasAl('peaky_kupon', '');

  function cihazIdAl() {
    let id = yaddasAl('peaky_device_id', '');
    if (!id) {
      const m = document.cookie.match(/(?:^|;\s*)peaky_device_id=([^;]+)/);
      if (m) id = decodeURIComponent(m[1]);
    }
    if (!id) {
      id = (window.crypto && crypto.randomUUID)
        ? crypto.randomUUID()
        : 'dev-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
    }
    yaddasYaz('peaky_device_id', id);
    document.cookie = 'peaky_device_id=' + encodeURIComponent(id) + '; path=/; max-age=315360000; SameSite=Lax';
    return id;
  }

  const cihazId = cihazIdAl();

  function idbAc() {
    return new Promise((resolve) => {
      if (!window.indexedDB) { resolve(null); return; }
      const req = indexedDB.open('PeakyStoreDB', 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('account')) {
          db.createObjectStore('account');
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
  }

  async function idbYaz(melumat) {
    try {
      const db = await idbAc();
      if (!db) return;
      const tx = db.transaction('account', 'readwrite');
      tx.objectStore('account').put(melumat, cihazId);
    } catch (e) { }
  }

  async function idbOxu() {
    try {
      const db = await idbAc();
      if (!db) return null;
      return await new Promise((resolve) => {
        const tx = db.transaction('account', 'readonly');
        const req = tx.objectStore('account').get(cihazId);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch (e) {
      return null;
    }
  }

  function statikRejimdedirmi() {
    try {
      return sessionStorage.getItem('peaky_statik_api') === '1';
    } catch (e) {
      return false;
    }
  }

  function statikRejimiIsarele() {
    try {
      sessionStorage.setItem('peaky_statik_api', '1');
    } catch (e) { }
  }

  function hesabiBackendSaxla() {
    const simdi = Date.now();
    try { localStorage.setItem('peaky_updated_at', String(simdi)); } catch (e) { }
    const melumat = {
      deviceId: cihazId,
      cart: sebet,
      favorites: favoriler,
      currency: cariValyuta,
      coupon: kuponKodu
    };
    idbYaz(melumat);
    if (statikRejimdedirmi()) return;
    fetch('/api/state', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(melumat),
      keepalive: true
    }).then(res => {
      if (!res.ok) statikRejimiIsarele();
    }).catch(() => { });
  }

  let sebet = yaddasJsonAl('peaky_sebet', []);
  let favoriler = yaddasJsonAl('peaky_favoriler', []);
  let aktivSiyahiYenile = () => {};

  let mehsullar = [];
  if (window.PEAKY_PRODUCTS_DATA && Array.isArray(window.PEAKY_PRODUCTS_DATA.products)) {
    mehsullar = window.PEAKY_PRODUCTS_DATA.products;
  }

  const sebetQutu = document.getElementById('sebetQutu');
  const arxaFon = document.getElementById('qutuFon');
  const sebetAcDugmeler = document.querySelectorAll('.sebetAc');
  const sebetBaglaDugme = document.getElementById('sebetBagla');
  const sebetSiyahi = document.getElementById('sebetSiyahi');
  const sebetCem = document.getElementById('sebetCem');

  const favoriQutu = document.getElementById('favQutu');
  const favoriAcDugmeler = document.querySelectorAll('.favAc');
  const favoriBaglaDugme = document.getElementById('favBagla');
  const favoriSiyahi = document.getElementById('favSiyahi');
  const favoriSayac = document.getElementById('favSay');

  const urekBosSvg = '<svg viewBox="0 0 512 512" aria-hidden="true"><path fill="currentColor" d="M256 448l-30.16-27.44C118.7 323.4 48 259.4 48 180.9 48 117 98.11 67.15 162 67.15c36.12 0 70.79 16.81 94 43.31 23.21-26.5 57.88-43.31 94-43.31 63.89 0 114 49.85 114 113.7 0 78.47-70.7 142.5-177.8 239.7L256 448zM162 99.15c-46.31 0-82 35.42-82 81.7 0 64.94 64.61 123.5 162.5 212.3L256 405.4l13.5-12.26C367.4 304.3 432 245.8 432 180.9c0-46.28-35.69-81.7-82-81.7-33.89 0-66.16 20.47-80.74 51.18L256 178.1l-13.26-27.77C228.2 119.6 195.9 99.15 162 99.15z"></path></svg>';
  const urekDoluSvg = '<svg viewBox="0 0 512 512" aria-hidden="true"><path fill="currentColor" d="M47.6 300.4L228.3 469.1c7.5 7 17.4 10.9 27.7 10.9s20.2-3.9 27.7-10.9L464.4 300.4c30.4-28.3 47.6-68 47.6-109.5v-5.8c0-69.9-50.5-129.5-119.4-141C347 36.5 300.6 51.4 268 84L256 96 244 84c-32.6-32.6-79-47.5-124.6-39.9C50.5 55.6 0 115.2 0 185.1v5.8c0 41.5 17.2 81.2 47.6 109.5z"></path></svg>';

  const baxisModal = document.getElementById('baxisModal');
  const baxisBagla = document.getElementById('baxisBagla');
  const baxisSekil = document.getElementById('baxisSekil');
  const baxisBasliq = document.getElementById('baxisBasliq');
  const baxisQiymet = document.getElementById('baxisQiymet');
  const baxisSebeteAt = document.getElementById('baxisAt');
  const baxisOlculer = document.querySelectorAll('#baxisModal .olcuBtn');

  const valyutaDugme = document.getElementById('valAc');
  const valyutaMenyu = document.getElementById('valMenyu');
  const valyutaVariantlar = document.querySelectorAll('.valSecim');
  const headerValyutaSimvol = document.getElementById('valSimvol');
  const footerValyutalar = document.querySelectorAll('.valNisan');

  const axtarisDugme = document.getElementById('axtarAc');
  const axtarisModal = document.getElementById('axtarModal');
  const axtarisBagla = document.getElementById('axtarBagla');
  const axtarisGiris = document.getElementById('axtarGiris');
  const axtarisNetice = document.getElementById('axtarNetice');

  const mobilMenyuDugme = document.getElementById('menyuAc');
  const mobilMenyuQutu = document.getElementById('mobilMenyu');
  const mobilMenyuBagla = document.getElementById('mobilMenyuBagla');

  const bildirisQutu = document.getElementById('bildiris');

  let aktivModalMehsul = null;
  let secilenOlcu = 'M';

  function bildirisGoster(metn) {
    if (!bildirisQutu) return;
    bildirisQutu.textContent = metn;
    bildirisQutu.classList.add('goster');
    clearTimeout(bildirisQutu._taymer);
    bildirisQutu._taymer = setTimeout(() => {
      bildirisQutu.classList.remove('goster');
    }, 2400);
  }

  function qiymetFormat(gbpDeyer, pId) {
    const v = mezenne[cariValyuta] || mezenne.GBP;
    if (pId && mehsullar && mehsullar.length > 0) {
      const p = mehsullar.find(x => x.id === pId);
      if (p && p.prices && p.prices[cariValyuta] !== undefined) {
        return `${v.simvol}${p.prices[cariValyuta]}`;
      }
    }
    const netice = Math.round(Number(gbpDeyer) * v.kurs);
    return `${v.simvol}${netice}`;
  }

  function qiymetleriYenile() {
    document.querySelectorAll('[data-qiymet]').forEach(el => {
      const pId = el.getAttribute('data-mehsul');
      const esas = parseFloat(el.getAttribute('data-qiymet'));
      if (!isNaN(esas)) {
        el.textContent = qiymetFormat(esas, pId);
      }
    });

    if (headerValyutaSimvol && mezenne[cariValyuta]) {
      headerValyutaSimvol.innerHTML = mezenne[cariValyuta].htmlSimvol;
    }

    valyutaVariantlar.forEach(variant => {
      variant.classList.toggle('aktiv', variant.getAttribute('data-valyuta') === cariValyuta);
    });

    document.querySelectorAll('.valNisan').forEach(span => {
      const kod = span.getAttribute('data-valyuta') || 'GBP';
      span.classList.toggle('aktiv', kod === cariValyuta);
    });

    sebetiYenile();
    favorileriYenile();
  }

  function valyutaDeyis(yeniKod) {
    if (!mezenne[yeniKod]) return;
    cariValyuta = yeniKod;
    yaddasYaz('peaky_valyuta', cariValyuta);
    hesabiBackendSaxla();
    qiymetleriYenile();
    aktivSiyahiYenile();
    bildirisGoster(`${cariValyuta} (${mezenne[cariValyuta].simvol})`);
  }

  function sebetiYaddaSaxla() {
    yaddasJsonYaz('peaky_sebet', sebet);
    hesabiBackendSaxla();
  }

  const etiketSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>';
  const zibilSvg = '<svg width="13" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>';

  function bagQiymetFormat(deyer, simvol) {
    const num = Number(deyer) || 0;
    return `${simvol}${num.toFixed(2)}`;
  }

  const tesdiqSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>';
  const beyenSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg>';

  function sebetSayacYenile(say) {
    document.querySelectorAll('.sebetAc').forEach(btn => {
      let nisan = btn.querySelector('.sebetSayac');
      if (!nisan) {
        nisan = document.createElement('span');
        nisan.className = 'sebetSayac';
        btn.appendChild(nisan);
      }
      if (say > 0) {
        nisan.textContent = String(say);
        nisan.style.display = 'inline-flex';
      } else {
        nisan.textContent = '0';
        nisan.style.display = 'none';
      }
    });
  }

  function sebetSetirHtml(mal, sira, tekQiymet, simvol, secimler) {
    const reng = mal.color || 'Black';
    return `
      <div class="cantaSetir">
        <a href="/product/?id=${mal.id}" style="flex-shrink:0;">
          <img src="${mal.image}" alt="${mal.title}" class="cantaSekil">
        </a>
        <div class="cantaMelumat">
          <a href="/product/?id=${mal.id}" style="text-decoration:none; color:inherit;">
            <h4 class="cantaAd">${mal.title}</h4>
          </a>
          <div class="cantaDetal">${reng} (size ${mal.size || 'M'})</div>
          <div class="cantaQiymet reqemEyni" data-qiymet="${mal.basePrice}" data-mehsul="${mal.id}">
            ${etiketSvg}
            <span>${bagQiymetFormat(tekQiymet, simvol)}</span>
          </div>
        </div>
        <div class="cantaIdare">
          <div class="cantaSayAraliq">
            <button type="button" class="cantaSayBtn" data-emel="azalt" data-sira="${sira}" aria-label="Decrease quantity">-</button>
            <div class="cantaSayQutu">
              <span class="cantaSayEtiket">Quantity</span>
              <select class="cantaSaySecim" data-sira="${sira}" aria-label="Quantity">
                ${secimler}
              </select>
            </div>
            <button type="button" class="cantaSayBtn" data-emel="artir" data-sira="${sira}" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="cantaSil" data-emel="sil" data-sira="${sira}">
            ${zibilSvg}
            <span>Remove</span>
          </button>
        </div>
      </div>
    `;
  }

  function sebetHadiseBagla(konteyner) {
    if (!konteyner || konteyner.dataset.sebetBagli) return;
    konteyner.dataset.sebetBagli = '1';
    konteyner.addEventListener('click', (e) => {
      const d = e.target.closest('[data-emel]');
      if (!d) return;
      const emel = d.getAttribute('data-emel');
      const idx = parseInt(d.getAttribute('data-sira'), 10);
      if (isNaN(idx) || !sebet[idx]) return;

      if (emel === 'sil') {
        sebet.splice(idx, 1);
      } else if (emel === 'artir') {
        sebet[idx].quantity = (Number(sebet[idx].quantity) || 1) + 1;
      } else if (emel === 'azalt') {
        const indiki = Number(sebet[idx].quantity) || 1;
        if (indiki > 1) {
          sebet[idx].quantity = indiki - 1;
        } else {
          sebet.splice(idx, 1);
        }
      }
      sebetiYaddaSaxla();
      sebetiYenile();
    });

    konteyner.addEventListener('change', (e) => {
      const sel = e.target.closest('.cantaSaySecim');
      if (!sel) return;
      const idx = parseInt(sel.getAttribute('data-sira'), 10);
      const yeniSay = parseInt(sel.value, 10);
      if (isNaN(idx) || !sebet[idx] || isNaN(yeniSay) || yeniSay < 1) return;
      sebet[idx].quantity = yeniSay;
      sebetiYaddaSaxla();
      sebetiYenile();
    });
  }

  function bagSehifesiYenile(cemValyuta, simvol, htmlSiyahi) {
    const siyahiEl = document.getElementById('bagSehifeSiyahi');
    if (!siyahiEl) return;

    const cemEl = document.getElementById('bagSehifeCem');
    const mesajEl = document.getElementById('bagKuponMesaj');
    const sagPanel = document.querySelector('.bagSag');

    if (sebet.length === 0) {
      siyahiEl.innerHTML = '<div class="bagBos"><p>Your bag is empty.</p><a href="/men/" class="elaveBaxBtn">Continue Shopping</a></div>';
      if (cemEl) cemEl.textContent = bagQiymetFormat(0, simvol);
      if (sagPanel) sagPanel.classList.add('bos');
      return;
    }

    if (sagPanel) sagPanel.classList.remove('bos');
    siyahiEl.innerHTML = htmlSiyahi;
    sebetHadiseBagla(siyahiEl);

    let yekun = cemValyuta;
    if (kuponKodu.toUpperCase() === 'TAKE10') {
      yekun = cemValyuta * 0.9;
      if (mesajEl) mesajEl.textContent = 'TAKE10 applied (10% off)';
    } else if (mesajEl) {
      mesajEl.textContent = '';
    }
    if (cemEl) cemEl.textContent = bagQiymetFormat(yekun, simvol);
  }

  function sebetiYenile() {
    const sebetAyaq = document.querySelector('#sebetQutu .qutuAyaq');
    const v = mezenne[cariValyuta] || mezenne.GBP;

    if (sebet.length === 0) {
      sebetSayacYenile(0);
      if (sebetSiyahi) sebetSiyahi.innerHTML = '<div class="qutuBos"><p>Your bag is empty.</p></div>';
      if (sebetCem) sebetCem.textContent = bagQiymetFormat(0, v.simvol);
      if (sebetAyaq) sebetAyaq.style.display = 'none';
      bagSehifesiYenile(0, v.simvol, '');
      return;
    }

    if (sebetAyaq) sebetAyaq.style.display = 'block';

    let cemValyuta = 0;
    let umumiSay = 0;
    let html = '';

    sebet.forEach((mal, sira) => {
      let tekQiymet = Math.round(Number(mal.basePrice) * v.kurs);
      if (mehsullar && mehsullar.length > 0) {
        const p = mehsullar.find(x => x.id === mal.id);
        if (p && p.prices && p.prices[cariValyuta] !== undefined) {
          tekQiymet = p.prices[cariValyuta];
        }
      }
      cemValyuta += tekQiymet * mal.quantity;
      umumiSay += mal.quantity;

      const maksSecim = Math.max(10, Number(mal.quantity) || 1);
      const secimler = Array.from({ length: maksSecim }, (_, i) => i + 1).map(n =>
        `<option value="${n}" ${n === mal.quantity ? 'selected' : ''}>${n}</option>`
      ).join('');
      html += sebetSetirHtml(mal, sira, tekQiymet, v.simvol, secimler);
    });

    sebetSayacYenile(umumiSay);

    if (sebetSiyahi) {
      sebetSiyahi.innerHTML = html;
      let yekun = cemValyuta;
      const mesajEl = document.getElementById('kuponMesaj');
      if (kuponKodu.toUpperCase() === 'TAKE10') {
        yekun = cemValyuta * 0.9;
        if (mesajEl) mesajEl.textContent = 'TAKE10 applied (10% off)';
      } else if (mesajEl) {
        mesajEl.textContent = '';
      }
      if (sebetCem) sebetCem.textContent = bagQiymetFormat(yekun, v.simvol);
    }

    bagSehifesiYenile(cemValyuta, v.simvol, html);
  }

  let elaveQutuEl = null;

  function elaveBaglaFunksiya() {
    if (elaveQutuEl) {
      elaveQutuEl.classList.remove('aktiv');
    }
  }

  function elaveBildirisGoster(mal, olcu, reng) {
    if (!elaveQutuEl) {
      elaveQutuEl = document.createElement('div');
      elaveQutuEl.id = 'elaveQutu';
      elaveQutuEl.className = 'elaveQutu';
      elaveQutuEl.setAttribute('role', 'dialog');
      elaveQutuEl.setAttribute('aria-label', 'Added to Bag');
      document.body.appendChild(elaveQutuEl);

      document.addEventListener('click', (e) => {
        if (!elaveQutuEl || !elaveQutuEl.classList.contains('aktiv')) return;
        if (elaveQutuEl.contains(e.target) || e.target.closest('.sebetAc, .mAtBtn, #baxisAt, #detalAt, .favAtBtn, .tovsiyeArtirBtn')) return;
        elaveBaglaFunksiya();
      });
    }

    const umumiSay = sebet.reduce((c, x) => c + (Number(x.quantity) || 1), 0);
    const qiymetMetn = qiymetFormat(mal.basePrice, mal.id);

    elaveQutuEl.innerHTML = `
      <div class="elaveBas">
        <div class="elaveBasSol">
          ${tesdiqSvg}
          <span>Added to Bag</span>
        </div>
        <button type="button" class="elaveBagla" aria-label="Close">&times;</button>
      </div>
      <div class="elaveOrta">
        <a href="/product/?id=${mal.id}" class="elaveSekilQutu">
          <img src="${mal.image}" alt="${mal.title}" class="elaveSekil">
        </a>
        <div class="elaveMelumat">
          <a href="/product/?id=${mal.id}" class="elaveAd">${mal.title}</a>
          <div class="elaveQiymet reqemEyni">${qiymetMetn}</div>
          <div class="elaveDetal">${reng} (size ${olcu})</div>
        </div>
      </div>
      <div class="elaveBtnler">
        <a href="/bag/" class="elaveBaxBtn">View Bag (${umumiSay})</a>
        <a href="/bag/" class="elaveOdenisBtn">Checkout</a>
      </div>
      <div class="elaveAyaq">
        <div class="elaveCatdirilma">${beyenSvg}<span>Next day delivery available</span></div>
        <button type="button" class="elaveDavamBtn">Continue Shopping</button>
      </div>
    `;

    const sebetBtn = document.querySelector('.sebetAc');
    const basliqEl = document.querySelector('.basliq');
    const basliqRect = basliqEl ? basliqEl.getBoundingClientRect() : null;
    const bagRect = sebetBtn ? sebetBtn.getBoundingClientRect() : null;
    const topPx = basliqRect ? Math.max(52, Math.round(basliqRect.bottom + 6)) : 62;
    const rightPx = bagRect && bagRect.right > 0 ? Math.max(12, Math.round(window.innerWidth - bagRect.right)) : 16;
    elaveQutuEl.style.top = `${topPx}px`;
    elaveQutuEl.style.right = `${rightPx}px`;

    const baglaBtn = elaveQutuEl.querySelector('.elaveBagla');
    const davamBtn = elaveQutuEl.querySelector('.elaveDavamBtn');
    if (baglaBtn) baglaBtn.addEventListener('click', elaveBaglaFunksiya);
    if (davamBtn) davamBtn.addEventListener('click', elaveBaglaFunksiya);

    elaveQutuEl.classList.remove('aktiv');
    void elaveQutuEl.offsetWidth;
    requestAnimationFrame(() => {
      if (elaveQutuEl) elaveQutuEl.classList.add('aktiv');
    });
  }

  function sebeteAt(mal) {
    const reng = mal.color || 'Black';
    const olcu = mal.size || 'M';
    const varOlan = sebet.find(x => x.id === mal.id && x.size === olcu && (x.color || 'Black') === reng);
    if (varOlan) {
      varOlan.quantity += 1;
    } else {
      sebet.push({
        id: mal.id,
        title: mal.title,
        basePrice: mal.basePrice,
        size: olcu,
        color: reng,
        image: mal.image,
        quantity: 1
      });
    }
    sebetiYaddaSaxla();
    sebetiYenile();
    elaveBildirisGoster(mal, olcu, reng);
  }

  function sebetiAc() {
    elaveBaglaFunksiya();
    if (sebetQutu && arxaFon) {
      if (favoriQutu) favoriQutu.classList.remove('aktiv');
      sebetQutu.classList.add('aktiv');
      arxaFon.classList.add('aktiv');
      document.body.style.overflow = 'hidden';
    }
  }

  function sebetiBagla() {
    if (sebetQutu && arxaFon) {
      sebetQutu.classList.remove('aktiv');
      arxaFon.classList.remove('aktiv');
      document.body.style.overflow = '';
    }
  }

  sebetAcDugmeler.forEach(duyme => duyme.addEventListener('click', (e) => {
    e.preventDefault();
    sebetiAc();
  }));

  if (sebetBaglaDugme) sebetBaglaDugme.addEventListener('click', sebetiBagla);
  function favoriDugmeHtml(pId) {
    const aktiv = favoriler.includes(pId);
    return `<button type="button" class="urekBtn ${aktiv ? 'aktiv' : ''}" data-fav="${pId}" aria-label="Toggle favorite">${aktiv ? urekDoluSvg : urekBosSvg}</button>`;
  }

  function favorileriYaddaSaxla() {
    yaddasJsonYaz('peaky_favoriler', favoriler);
    hesabiBackendSaxla();
  }

  function favoriDugmeleriYenile() {
    document.querySelectorAll('.urekBtn').forEach(btn => {
      const id = btn.getAttribute('data-fav');
      const aktiv = favoriler.includes(id);
      btn.classList.toggle('aktiv', aktiv);
      btn.innerHTML = aktiv ? urekDoluSvg : urekBosSvg;
    });
  }

  function favorileriYenile() {
    if (favoriSayac) {
      if (favoriler.length > 0) {
        favoriSayac.textContent = favoriler.length.toString();
        favoriSayac.style.display = 'block';
      } else {
        favoriSayac.textContent = '0';
        favoriSayac.style.display = 'none';
      }
    }

    favoriDugmeleriYenile();

    if (!favoriSiyahi) return;

    if (favoriler.length === 0) {
      favoriSiyahi.innerHTML = '<div class="qutuBos"><p>Your favorites list is empty.</p></div>';
      return;
    }

    let html = '';
    favoriler.forEach(id => {
      const p = mehsullar.find(x => x.id === id);
      if (!p) return;
      const qiymet = qiymetFormat(p.price, p.id);
      const sekil = p.featuredImage || p.image;
      html += `
        <div class="favSetir" style="display:flex; gap:14px; padding:14px 0; border-bottom:1px solid #222; align-items:center;">
          <a href="/product/?id=${p.id}" style="flex-shrink:0;">
            <img src="${sekil}" alt="${p.name}" class="favSekil" style="width:68px; height:80px; object-fit:cover;">
          </a>
          <div class="favMelumat" style="flex:1;">
            <a href="/product/?id=${p.id}" style="color:inherit; text-decoration:none;">
              <h4 class="favAd" style="font-family:var(--serif); font-size:0.95rem; margin-bottom:4px;">${p.name}</h4>
            </a>
            <div class="favQiymet reqemEyni" style="font-weight:700; margin-bottom:8px;">${qiymet}</div>
            <div class="favEmeller">
              <button type="button" class="favAtBtn" data-fav-at="${p.id}">Add to Bag</button>
              <button type="button" class="favSilBtn" data-fav-sil="${p.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    });

    favoriSiyahi.innerHTML = html || '<div class="qutuBos"><p>Your favorites list is empty.</p></div>';
  }

  function favoriDeyis(pId) {
    if (!pId) return;
    const idx = favoriler.indexOf(pId);
    if (idx === -1) {
      favoriler.push(pId);
      const p = mehsullar.find(x => x.id === pId);
      bildirisGoster(p ? `${p.name} added to favorites` : 'Added to favorites');
    } else {
      favoriler.splice(idx, 1);
    }
    favorileriYaddaSaxla();
    favorileriYenile();
  }

  function favoriAc() {
    if (favoriQutu && arxaFon) {
      if (sebetQutu) sebetQutu.classList.remove('aktiv');
      favoriQutu.classList.add('aktiv');
      arxaFon.classList.add('aktiv');
      document.body.style.overflow = 'hidden';
    }
  }

  function favoriBagla() {
    if (favoriQutu && arxaFon) {
      favoriQutu.classList.remove('aktiv');
      if (!sebetQutu || !sebetQutu.classList.contains('aktiv')) {
        arxaFon.classList.remove('aktiv');
        document.body.style.overflow = '';
      }
    }
  }

  favoriAcDugmeler.forEach(duyme => duyme.addEventListener('click', (e) => {
    e.preventDefault();
    favoriAc();
  }));

  if (favoriBaglaDugme) favoriBaglaDugme.addEventListener('click', favoriBagla);

  if (favoriSiyahi) {
    favoriSiyahi.addEventListener('click', (e) => {
      const atBtn = e.target.closest('[data-fav-at]');
      if (atBtn) {
        const id = atBtn.getAttribute('data-fav-at');
        const p = mehsullar.find(x => x.id === id);
        if (p) {
          favoriBagla();
          sebeteAt({
            id: p.id,
            title: p.name,
            basePrice: p.price,
            image: p.featuredImage || p.image,
            size: varsayilanOlcuAl(p),
            color: (p.variants && p.variants[0] && p.variants[0].color) || 'Black'
          });
        }
        return;
      }
      const silBtn = e.target.closest('[data-fav-sil]');
      if (silBtn) {
        const id = silBtn.getAttribute('data-fav-sil');
        favoriDeyis(id);
      }
    });
  }

  document.addEventListener('click', (e) => {
    const urekBtn = e.target.closest('.urekBtn');
    if (!urekBtn) return;
    e.preventDefault();
    e.stopPropagation();
    const id = urekBtn.getAttribute('data-fav');
    favoriDeyis(id);
  });

  if (arxaFon) arxaFon.addEventListener('click', () => {
    sebetiBagla();
    favoriBagla();
    mobilMenyuBaglaFunksiya();
  });

  sebetHadiseBagla(sebetSiyahi);

  const kuponAcBtn = document.getElementById('kuponAc');
  const kuponQutuEl = document.getElementById('kuponQutu');
  const kuponGirisEl = document.getElementById('kuponGiris');
  const kuponTetbiqBtn = document.getElementById('kuponTetbiq');

  if (kuponAcBtn && kuponQutuEl) {
    kuponAcBtn.addEventListener('click', () => {
      const aciq = kuponAcBtn.getAttribute('aria-expanded') === 'true';
      kuponAcBtn.setAttribute('aria-expanded', aciq ? 'false' : 'true');
      kuponQutuEl.classList.toggle('bagli', aciq);
    });
  }

  if (kuponTetbiqBtn && kuponGirisEl) {
    if (kuponKodu) kuponGirisEl.value = kuponKodu;
    kuponTetbiqBtn.addEventListener('click', () => {
      const kod = kuponGirisEl.value.trim().toUpperCase();
      if (kod === 'TAKE10') {
        kuponKodu = 'TAKE10';
        yaddasYaz('peaky_kupon', kuponKodu);
        hesabiBackendSaxla();
        sebetiYenile();
        bildirisGoster('Coupon TAKE10 applied');
      } else if (!kod) {
        kuponKodu = '';
        yaddasSil('peaky_kupon');
        hesabiBackendSaxla();
        sebetiYenile();
      } else {
        const mesajEl = document.getElementById('kuponMesaj');
        if (mesajEl) {
          mesajEl.style.color = '#b91c1c';
          mesajEl.textContent = 'Invalid coupon code';
        }
      }
    });
  }

  async function hesabiYukle() {
    let serverCavab = null;
    if (!statikRejimdedirmi()) {
      try {
        const res = await fetch(`/api/state?deviceId=${encodeURIComponent(cihazId)}`, { cache: 'no-store' });
        if (res.ok) {
          const ct = res.headers.get('content-type') || '';
          if (ct.includes('application/json')) serverCavab = await res.json();
          else statikRejimiIsarele();
        } else {
          statikRejimiIsarele();
        }
      } catch (e) { }
    }

    if (serverCavab && serverCavab.exists) {
      const yerliVaxt = Number(yaddasAl('peaky_updated_at', '0')) || 0;
      const yerliBos = sebet.length === 0 && favoriler.length === 0 && yerliVaxt === 0;
      if (yerliBos) {
        sebet = Array.isArray(serverCavab.cart) ? serverCavab.cart : sebet;
        favoriler = Array.isArray(serverCavab.favorites) ? serverCavab.favorites : favoriler;
        if (!yaddasAl('peaky_valyuta', '') && serverCavab.currency && mezenne[serverCavab.currency]) {
          cariValyuta = serverCavab.currency;
        }
        if (!yaddasAl('peaky_kupon', '') && typeof serverCavab.coupon === 'string') {
          kuponKodu = serverCavab.coupon;
        }
        yaddasJsonYaz('peaky_sebet', sebet);
        yaddasJsonYaz('peaky_favoriler', favoriler);
        yaddasYaz('peaky_valyuta', cariValyuta);
        if (kuponKodu) yaddasYaz('peaky_kupon', kuponKodu);
        idbYaz({ deviceId: cihazId, cart: sebet, favorites: favoriler, currency: cariValyuta, coupon: kuponKodu });
      } else {
        hesabiBackendSaxla();
      }
    } else {
      const idbMelumat = await idbOxu();
      if (idbMelumat) {
        if ((!sebet || sebet.length === 0) && Array.isArray(idbMelumat.cart) && idbMelumat.cart.length > 0) {
          sebet = idbMelumat.cart;
          yaddasJsonYaz('peaky_sebet', sebet);
        }
        if ((!favoriler || favoriler.length === 0) && Array.isArray(idbMelumat.favorites) && idbMelumat.favorites.length > 0) {
          favoriler = idbMelumat.favorites;
          yaddasJsonYaz('peaky_favoriler', favoriler);
        }
      }
      if (sebet.length > 0 || favoriler.length > 0) {
        hesabiBackendSaxla();
      }
    }
    qiymetleriYenile();
    aktivSiyahiYenile();
  }

  hesabiYukle();

  function sonBaxilanElaveEt(pId) {
    if (!pId) return;
    const siyahi = yaddasJsonAl('peaky_son_baxilan', []).filter(x => x !== pId);
    siyahi.unshift(pId);
    yaddasJsonYaz('peaky_son_baxilan', siyahi.slice(0, 8));
  }

  function mehsulOlculeriAl(mal, rengAdi) {
    const vars = Array.isArray(mal && mal.variants) ? mal.variants : [];
    const varSec = rengAdi ? vars.find(v => v.color === rengAdi) : vars[0];
    const hedef = varSec || vars[0];
    if (hedef && Array.isArray(hedef.sizes) && hedef.sizes.length > 0) {
      return hedef.sizes.map(s => s.size);
    }
    return ['S', 'M', 'L', 'XL', 'XXL'];
  }

  function varsayilanOlcuAl(mal, rengAdi) {
    const olculer = mehsulOlculeriAl(mal, rengAdi);
    if (olculer.includes('M')) return 'M';
    if (olculer.includes('12')) return '12';
    return olculer[0] || 'M';
  }

  function baxisAc(mal) {
    aktivModalMehsul = mal;
    const olculer = mehsulOlculeriAl(mal);
    secilenOlcu = varsayilanOlcuAl(mal);
    sonBaxilanElaveEt(mal.id);
    if (baxisSekil) {
      baxisSekil.src = mal.featuredImage || mal.image;
      baxisSekil.alt = mal.name || mal.title;
    }
    if (baxisBasliq) baxisBasliq.textContent = mal.name || mal.title;
    if (baxisQiymet) {
      const q = mal.price !== undefined ? mal.price : mal.basePrice;
      baxisQiymet.setAttribute('data-qiymet', q);
      baxisQiymet.setAttribute('data-mehsul', mal.id);
      baxisQiymet.textContent = qiymetFormat(q, mal.id);
    }

    const baxisOlcuQutu = baxisModal ? baxisModal.querySelector('.olcuSecimler') : null;
    if (baxisOlcuQutu) {
      baxisOlcuQutu.innerHTML = olculer.map(sz =>
        `<button type="button" class="olcuBtn ${sz === secilenOlcu ? 'aktiv' : ''}" data-olcu="${sz}">${sz}</button>`
      ).join('');
      baxisOlcuQutu.querySelectorAll('.olcuBtn').forEach(pill => {
        pill.addEventListener('click', () => {
          baxisOlcuQutu.querySelectorAll('.olcuBtn').forEach(p => p.classList.remove('aktiv'));
          pill.classList.add('aktiv');
          secilenOlcu = pill.getAttribute('data-olcu') || secilenOlcu;
        });
      });
    }

    if (baxisModal) {
      baxisModal.classList.add('aktiv');
      document.body.style.overflow = 'hidden';
    }
  }

  function baxisBaglaFunksiya() {
    if (baxisModal) {
      baxisModal.classList.remove('aktiv');
      document.body.style.overflow = '';
    }
  }

  if (baxisBagla) baxisBagla.addEventListener('click', baxisBaglaFunksiya);
  if (baxisModal) {
    baxisModal.addEventListener('click', (e) => {
      if (e.target === baxisModal) baxisBaglaFunksiya();
    });
  }

  baxisOlculer.forEach(pill => {
    pill.addEventListener('click', () => {
      baxisOlculer.forEach(p => p.classList.remove('aktiv'));
      pill.classList.add('aktiv');
      secilenOlcu = pill.getAttribute('data-olcu') || 'M';
    });
  });

  if (baxisSebeteAt) {
    baxisSebeteAt.addEventListener('click', () => {
      if (aktivModalMehsul) {
        const ad = aktivModalMehsul.name || aktivModalMehsul.title;
        const q = aktivModalMehsul.price !== undefined ? aktivModalMehsul.price : aktivModalMehsul.basePrice;
        const reng = (aktivModalMehsul.variants && aktivModalMehsul.variants[0] && aktivModalMehsul.variants[0].color) || 'Black';
        sebeteAt({
          id: aktivModalMehsul.id,
          title: ad,
          basePrice: q,
          image: aktivModalMehsul.featuredImage || aktivModalMehsul.image,
          size: secilenOlcu,
          color: reng
        });
        baxisBaglaFunksiya();
      }
    });
  }

  function basSehifeVitrin(siyahi) {
    const qefes = document.getElementById('vitrinQefes');
    if (!qefes || !siyahi || siyahi.length === 0) return;

    const secilmisler = siyahi.slice(0, 8);
    qefes.innerHTML = secilmisler.map((p, i) => `
      <a href="/product/?id=${p.id}" class="mKart" data-mehsul="${p.id}">
        <div class="mSekilQutu">
          <img src="${p.featuredImage || p.image}" alt="${p.name}" class="mSekil"${i < 4 ? ' fetchpriority="high"' : ''}>
          ${favoriDugmeHtml(p.id)}
        </div>
        <div class="mMelumat">
          <h3 class="mAd">${p.name}</h3>
        </div>
      </a>
    `).join('');
  }

  function basSehifeSlayder(siyahi) {
    const zolaq = document.getElementById('slayderZolaq');
    if (!zolaq || !siyahi || siyahi.length === 0) return;

    const nizam = [
      { id: 'solomons-bakery-oversized-sweatshi', name: 'Solomons Bakery Oversized Sweatshirt', price: 35, image: '/images/img-15-solomons-bakery-oversized-swea.png' },
      { id: 'bleak-midwinter-oversized-jumper', name: 'Bleak Midwinter Oversized Sweatshirt', price: 40, image: '/images/img-16-bleak-midwinter-oversized-swea.png' },
      { id: 'the-streets-belong-to-us-t-shirt', name: 'The Streets Belong to Us T-Shirt', price: 22, image: '/images/img-17-the-streets-belong-to-us-t-shi.png' },
      { id: 'peaky-blinders-women-t-shirt', name: 'Take Over T-Shirt', price: 22, image: '/images/img-18-take-over-t-shirt.png' },
      { id: 'peaky-blinders-merch-hoodie', name: 'No F**king Fighting Hoodie', price: 47, image: '/images/img-19-no-f-king-fighting-hoodie.png' },
      { id: 'peaky-blinders-by-order-hoodie', name: 'Peaky Blinders Bakerboy Hoodie', price: 47, image: '/images/img-20-peaky-blinders-bakerboy-hoodie.png' },
      { id: 'king-of-hearts-t-shirt', name: 'King of Hearts T-Shirt', price: 22, image: '/images/img-21-king-of-hearts-t-shirt.png' },
      { id: 'bleak-midwinter-t-shirt', name: 'Bleak Midwinter T-Shirt', price: 22, image: '/images/img-22-bleak-midwinter-t-shirt.png' },
      { id: 'solomons-bakery-t-shirt', name: 'Solomons Bakery T-Shirt', price: 22, image: '/images/img-23-solomons-bakery-t-shirt.png' },
      { id: 'the-final-message-t-shirt', name: 'Letter to Tom Shelby T-Shirt', price: 22, image: '/images/img-24-letter-to-tom-shelby-t-shirt.png' },
      { id: 'peaky-blinders-king-of-hearts-t-shirt', name: 'King of Hearts (Back Print) T-Shirt', price: 30, image: '/images/img-35-king-of-hearts-backprint.png' },
      { id: 'shelby-co-ltd-t-shirt', name: 'Shelby Co. Ltd T-Shirt', price: 22, image: '/images/img-36-shelby-co-ltd-t-shirt.png' }
    ];

    zolaq.innerHTML = nizam.map((c, i) => {
      const tap = siyahi.find(x => x.id === c.id) || c;
      const basliq = c.name;
      const sekil = c.image || tap.image;
      const qiym = c.price || tap.price;
      return `
        <a href="/product/?id=${c.id}" class="slKart" data-mehsul="${c.id}">
          <div class="slSekilQutu">
            <img src="${sekil}" alt="${basliq}" class="mSekil" decoding="async"${i >= 8 ? ' loading="lazy"' : ''}>
            ${favoriDugmeHtml(c.id)}
          </div>
          <div class="slMelumat">
            <h3 class="slAd">${basliq}</h3>
            <div class="slQiymet reqemEyni" data-qiymet="${qiym}" data-mehsul="${c.id}">${qiymetFormat(qiym, c.id)}</div>
          </div>
        </a>
      `;
    }).join('') + '<div class="slBosluq" aria-hidden="true"></div>';

    slayderQulaqAs(zolaq);
  }

  function slayderQulaqAs(zolaq) {
    const solOx = document.getElementById('slayderSol');
    const sagOx = document.getElementById('slayderSag');
    if (!zolaq) return;

    const oxYenile = () => {
      const surusme = zolaq.scrollLeft;
      const maks = zolaq.scrollWidth - zolaq.clientWidth;
      if (solOx) solOx.style.display = surusme > 15 ? 'flex' : 'none';
      if (sagOx) sagOx.style.display = (maks > 15 && surusme < maks - 15) ? 'flex' : 'none';
    };

    if (sagOx) {
      sagOx.onclick = () => {
        zolaq.scrollTo({ left: zolaq.scrollWidth, behavior: 'smooth' });
        setTimeout(oxYenile, 350);
      };
    }

    if (solOx) {
      solOx.onclick = () => {
        zolaq.scrollTo({ left: 0, behavior: 'smooth' });
        setTimeout(oxYenile, 350);
      };
    }

    let basildi = false;
    let basX = 0;
    let surusIlk = 0;
    let cekildi = false;

    zolaq.onmousedown = (e) => {
      basildi = true;
      cekildi = false;
      basX = e.pageX - zolaq.offsetLeft;
      surusIlk = zolaq.scrollLeft;
      zolaq.style.scrollBehavior = 'auto';
      zolaq.style.cursor = 'grabbing';
    };

    window.addEventListener('mouseup', () => {
      if (!basildi) return;
      basildi = false;
      zolaq.style.scrollBehavior = 'smooth';
      zolaq.style.cursor = 'grab';
      oxYenile();
    });

    zolaq.onmousemove = (e) => {
      if (!basildi) return;
      e.preventDefault();
      const x = e.pageX - zolaq.offsetLeft;
      const addim = (x - basX);
      if (Math.abs(addim) > 5) cekildi = true;
      zolaq.scrollLeft = surusIlk - addim;
    };

    zolaq.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', (e) => {
        if (cekildi) e.preventDefault();
      });
    });

    zolaq.addEventListener('scroll', oxYenile, { passive: true });
    window.addEventListener('resize', oxYenile);
    oxYenile();
  }

  function sehifeBolmesiTap() {
    const yol = window.location.pathname.toLowerCase();
    if (yol.includes('t-shirts')) return 't-shirts';
    if (yol.includes('sweatshirts')) return 'sweatshirts';
    if (yol.includes('accessories')) return 'accessories';
    if (yol.includes('oversized')) return 'oversized';
    if (yol.includes('women')) return 'women';
    if (yol.includes('men')) return 'men';
    if (yol.includes('gift-guide')) return 'gift-guide';
    return null;
  }

  function mehsulMetni(p) {
    return `${p.id || ''} ${p.name || ''} ${p.productUrl || ''}`.toLowerCase();
  }

  function qadinXususiMi(p) {
    const m = mehsulMetni(p);
    if (/\b(women|womens|woman)\b/.test(m) || m.includes('-women')) return true;
    const olculer = mehsulOlculerSiyahi(p);
    return ['8', '10', '12', '14', '16', '18'].some(sz => olculer.includes(sz));
  }

  function qadinMehsuludurmu(p) {
    if (qadinXususiMi(p)) return true;
    const m = mehsulMetni(p);
    return m.includes('polly') || m.includes('grace');
  }

  function oversizeMehsuludurmu(p) {
    return mehsulMetni(p).includes('oversiz');
  }

  function hediyyeMehsuludurmu(p) {
    if (p.category === 'Accessories') return true;
    return /(christmas|festive|winter|gift|bleak)/.test(mehsulMetni(p));
  }

  function mehsulFiltrle(siyahi, bolme) {
    if (!bolme) return siyahi.slice();
    switch (bolme) {
      case 't-shirts':
        return siyahi.filter(p => p.category === 'T-shirts');
      case 'sweatshirts':
        return siyahi.filter(p => p.category === 'Hoodies & Sweatshirts');
      case 'accessories':
        return siyahi.filter(p => p.category === 'Accessories');
      case 'oversized':
        return siyahi.filter(oversizeMehsuludurmu);
      case 'men':
        return siyahi.filter(p => (p.category === 'T-shirts' || p.category === 'Hoodies & Sweatshirts') && !qadinXususiMi(p));
      case 'women':
        return siyahi.filter(qadinMehsuludurmu);
      case 'gift-guide':
        return siyahi.filter(hediyyeMehsuludurmu);
      default:
        return siyahi.slice();
    }
  }

  function mehsulOlculerSiyahi(p) {
    const netice = new Set();
    if (p && Array.isArray(p.variants)) {
      p.variants.forEach(v => {
        if (Array.isArray(v.sizes)) {
          v.sizes.forEach(s => {
            if (s && s.size) netice.add(String(s.size));
          });
        }
      });
    }
    return [...netice];
  }

  function mehsulRenglerSiyahi(p) {
    const netice = new Set();
    if (p && Array.isArray(p.variants)) {
      p.variants.forEach(v => {
        if (v && v.color) netice.add(String(v.color));
      });
    }
    return [...netice];
  }

  function aktivQiymetDeyeri(p) {
    if (p && p.prices && p.prices[cariValyuta] !== undefined) {
      const n = Number(p.prices[cariValyuta]);
      if (!isNaN(n)) return n;
    }
    const v = mezenne[cariValyuta] || mezenne.GBP;
    const gbp = Number(p && p.price) || 0;
    return cariValyuta === 'GBP' ? gbp : Math.round(gbp * v.kurs);
  }

  function qiymetMetniTemizle(xam) {
    const t = String(xam || '').replace(',', '.').replace(/[^0-9.]/g, '');
    if (!t) return '';
    const ilk = t.indexOf('.');
    const duz = ilk === -1 ? t : t.slice(0, ilk + 1) + t.slice(ilk + 1).replace(/\./g, '');
    return duz;
  }

  function filtrHalAl(bolme) {
    const butun = yaddasJsonAl('peaky_filtrler', {});
    const xam = butun && typeof butun[bolme] === 'object' ? butun[bolme] : {};
    const sirala = ['featured', 'price-asc', 'price-desc'].includes(xam.sirala) ? xam.sirala : 'featured';
    return {
      sirala,
      nov: typeof xam.nov === 'string' ? xam.nov : '',
      olcu: typeof xam.olcu === 'string' ? xam.olcu : '',
      reng: typeof xam.reng === 'string' ? xam.reng : '',
      minQiymet: qiymetMetniTemizle(xam.minQiymet),
      maxQiymet: qiymetMetniTemizle(xam.maxQiymet),
      aciq: Boolean(xam.aciq)
    };
  }

  function filtrHalYaz(bolme, hal) {
    const butun = yaddasJsonAl('peaky_filtrler', {});
    butun[bolme] = hal;
    yaddasJsonYaz('peaky_filtrler', butun);
  }

  function variantUygunMu(p, hal) {
    if (!hal.olcu && !hal.reng) return true;
    const vars = Array.isArray(p && p.variants) ? p.variants : [];
    if (vars.length === 0) return false;
    return vars.some(v => {
      if (hal.reng && v.color !== hal.reng) return false;
      if (hal.olcu) {
        const olculer = Array.isArray(v.sizes) ? v.sizes.map(s => String(s.size)) : [];
        if (!olculer.includes(hal.olcu)) return false;
      }
      return true;
    });
  }

  function atributFiltrle(siyahi, hal) {
    const minVal = hal.minQiymet !== '' ? parseFloat(hal.minQiymet) : NaN;
    const maxVal = hal.maxQiymet !== '' ? parseFloat(hal.maxQiymet) : NaN;
    return siyahi.filter(p => {
      if (hal.nov && p.category !== hal.nov) return false;
      if (!variantUygunMu(p, hal)) return false;
      if (!isNaN(minVal) || !isNaN(maxVal)) {
        const q = aktivQiymetDeyeri(p);
        if (!isNaN(minVal) && q < minVal) return false;
        if (!isNaN(maxVal) && q > maxVal) return false;
      }
      return true;
    });
  }

  function siralaMehsullar(siyahi, sirala) {
    const indeksli = siyahi.map((p, idx) => ({ p, idx }));
    if (sirala === 'price-asc') {
      indeksli.sort((a, b) => (aktivQiymetDeyeri(a.p) - aktivQiymetDeyeri(b.p)) || (a.idx - b.idx));
    } else if (sirala === 'price-desc') {
      indeksli.sort((a, b) => (aktivQiymetDeyeri(b.p) - aktivQiymetDeyeri(a.p)) || (a.idx - b.idx));
    } else if (sirala === 'name-asc') {
      indeksli.sort((a, b) => (a.p.name || '').localeCompare(b.p.name || '') || (a.idx - b.idx));
    }
    return indeksli.map(x => x.p);
  }

  function kataloqQefesiQur(siyahi, hedefQefes, hal) {
    const qefes = hedefQefes || document.getElementById('mehsulQefes') || document.querySelector('.kataloqQefes');
    if (!qefes) return;

    if (!siyahi || siyahi.length === 0) {
      qefes.innerHTML = '<div class="filtrBos"><p>No products match the selected filters.</p><button type="button" class="filtrSifirla" data-sifirla="1">Reset Filters</button></div>';
      return;
    }

    qefes.innerHTML = siyahi.map((p, i) => `
      <article class="mKart" data-mehsul="${p.id}">
        <div class="mSekilQutu">
          <a href="/product/?id=${p.id}" style="display:block;">
            <img src="${p.featuredImage || p.image}" alt="${p.name}" class="mSekil" decoding="async"${i < 4 ? ' fetchpriority="high"' : (i >= 8 ? ' loading="lazy"' : '')}>
          </a>
          ${favoriDugmeHtml(p.id)}
          <button class="baxisBtn" data-mehsul="${p.id}" aria-label="Quick view ${p.name}">Quick View</button>
        </div>
        <div class="mMelumat">
          <a href="/product/?id=${p.id}" style="text-decoration:none; color:inherit;">
            <h3 class="mAd">${p.name}</h3>
          </a>
          <div class="mQiymet reqemEyni" data-qiymet="${p.price}" data-mehsul="${p.id}">${qiymetFormat(p.price, p.id)}</div>
          <button class="mAtBtn" data-mehsul="${p.id}">Add to Bag</button>
        </div>
      </article>
    `).join('');

    qefes.querySelectorAll('.baxisBtn').forEach(d => {
      d.addEventListener('click', (e) => {
        e.preventDefault();
        const id = d.getAttribute('data-mehsul');
        const tap = mehsullar.find(x => x.id === id);
        if (tap) baxisAc(tap);
      });
    });

    qefes.querySelectorAll('.mAtBtn').forEach(d => {
      d.addEventListener('click', (e) => {
        e.preventDefault();
        const id = d.getAttribute('data-mehsul');
        const tap = mehsullar.find(x => x.id === id);
        if (tap) {
          const secReng = (hal && hal.reng && mehsulRenglerSiyahi(tap).includes(hal.reng))
            ? hal.reng
            : ((tap.variants && tap.variants[0] && tap.variants[0].color) || 'Black');
          const olculer = mehsulOlculeriAl(tap, secReng);
          const secOlcu = (hal && hal.olcu && olculer.includes(hal.olcu))
            ? hal.olcu
            : varsayilanOlcuAl(tap, secReng);
          sebeteAt({
            id: tap.id,
            title: tap.name,
            basePrice: tap.price,
            image: tap.featuredImage || tap.image,
            size: secOlcu,
            color: secReng
          });
        }
      });
    });
  }

  function olcuSiraIndeksi(sz) {
    const sira = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL', '3XL', 'XXXXL', '4XL', 'XXXXXL', '5XL', '8', '10', '12', '14', '16', '18', '10oz', 'One Size'];
    const i = sira.indexOf(sz);
    return i === -1 ? 999 : i;
  }

  function filtrPanelIdareQur(esasAlCb, qefesAlCb, bolme) {
    const panelEl = document.querySelector('.bolmePanel');
    if (!panelEl) return () => {};

    panelEl._esasAlCb = esasAlCb;
    panelEl._qefesAlCb = qefesAlCb;
    panelEl._bolme = bolme;

    const siralaQutu = panelEl.querySelector('.bolmeSirala');
    const secimSirala = document.getElementById('siralaSecim');
    const sayEl = document.getElementById('bolmeSay') || panelEl.querySelector('.bolmeSay');

    let idareQutu = panelEl.querySelector('.bolmeIdare');
    if (!idareQutu && siralaQutu) {
      idareQutu = document.createElement('div');
      idareQutu.className = 'bolmeIdare';
      const filtrAcBtn = document.createElement('button');
      filtrAcBtn.type = 'button';
      filtrAcBtn.id = 'filtrAcBtn';
      filtrAcBtn.className = 'filtrDugme';
      filtrAcBtn.textContent = 'Filters';
      idareQutu.appendChild(filtrAcBtn);
      panelEl.insertBefore(idareQutu, siralaQutu);
      idareQutu.appendChild(siralaQutu);
    }

    const filtrAcBtn = document.getElementById('filtrAcBtn');
    let filtrPanel = document.getElementById('filtrPanel');
    if (!filtrPanel) {
      filtrPanel = document.createElement('div');
      filtrPanel.id = 'filtrPanel';
      filtrPanel.className = 'filtrPanel';
      filtrPanel.innerHTML = `
        <div class="filtrQrup" id="filtrNovQrup">
          <label for="filtrNov">Category:</label>
          <select id="filtrNov" class="filtrSecim" data-filtr="nov"></select>
        </div>
        <div class="filtrQrup" id="filtrOlcuQrup">
          <label for="filtrOlcu">Size:</label>
          <select id="filtrOlcu" class="filtrSecim" data-filtr="olcu"></select>
        </div>
        <div class="filtrQrup" id="filtrRengQrup">
          <label for="filtrReng">Colour:</label>
          <select id="filtrReng" class="filtrSecim" data-filtr="reng"></select>
        </div>
        <div class="filtrQrup filtrQiymetQrup" id="filtrQiymetQrup">
          <label for="filtrQiymetMin">Price (<span id="filtrValSimvol">£</span>):</label>
          <div class="qiymetAraliq">
            <input type="text" id="filtrQiymetMin" class="qiymetGiris" data-filtr="minQiymet" placeholder="Min" inputmode="decimal" autocomplete="off" aria-label="Minimum price">
            <span class="qiymetTire">-</span>
            <input type="text" id="filtrQiymetMax" class="qiymetGiris" data-filtr="maxQiymet" placeholder="Max" inputmode="decimal" autocomplete="off" aria-label="Maximum price">
          </div>
        </div>
        <button type="button" class="filtrSifirla" id="filtrSifirla">Clear All</button>
      `;
      panelEl.insertAdjacentElement('afterend', filtrPanel);
    }

    const aktivSay = (hal) => [hal.nov, hal.olcu, hal.reng, hal.minQiymet || hal.maxQiymet].filter(Boolean).length;

    const secimDoldur = (sel, ilkEtiket, siyahilar, secilen) => {
      const imza = `${ilkEtiket}|${siyahilar.join(',')}`;
      if (sel.dataset.imza !== imza) {
        sel.dataset.imza = imza;
        sel.innerHTML = `<option value="">${ilkEtiket}</option>` + siyahilar.map(v => `<option value="${v}">${v}</option>`).join('');
      }
      const hedef = siyahilar.includes(secilen) ? secilen : '';
      if (sel.value !== hedef) sel.value = hedef;
      return hedef;
    };

    const variantlariYenile = (esaslar, hal, girisleriYenile) => {
      const novler = [...new Set(esaslar.map(p => p.category).filter(Boolean))];
      const olculer = [...new Set(esaslar.flatMap(mehsulOlculerSiyahi))].sort((a, b) => olcuSiraIndeksi(a) - olcuSiraIndeksi(b));
      const rengler = [...new Set(esaslar.flatMap(mehsulRenglerSiyahi))].sort();

      const novQrup = document.getElementById('filtrNovQrup');
      const novSel = document.getElementById('filtrNov');
      if (novQrup && novSel) {
        novQrup.style.display = novler.length > 1 ? 'flex' : 'none';
        hal.nov = novler.length > 1 ? secimDoldur(novSel, 'All Categories', novler, hal.nov) : '';
      }

      const olcuQrup = document.getElementById('filtrOlcuQrup');
      const olcuSel = document.getElementById('filtrOlcu');
      if (olcuQrup && olcuSel) {
        olcuQrup.style.display = olculer.length > 1 ? 'flex' : 'none';
        hal.olcu = olculer.length > 1 ? secimDoldur(olcuSel, 'All Sizes', olculer, hal.olcu) : '';
      }

      const rengQrup = document.getElementById('filtrRengQrup');
      const rengSel = document.getElementById('filtrReng');
      if (rengQrup && rengSel) {
        rengQrup.style.display = rengler.length > 1 ? 'flex' : 'none';
        hal.reng = rengler.length > 1 ? secimDoldur(rengSel, 'All Colours', rengler, hal.reng) : '';
      }

      const valSimvol = document.getElementById('filtrValSimvol');
      if (valSimvol) {
        valSimvol.textContent = (mezenne[cariValyuta] || mezenne.GBP).simvol;
      }

      const minEl = document.getElementById('filtrQiymetMin');
      const maxEl = document.getElementById('filtrQiymetMax');
      if (girisleriYenile) {
        if (minEl && document.activeElement !== minEl) minEl.value = hal.minQiymet;
        if (maxEl && document.activeElement !== maxEl) maxEl.value = hal.maxQiymet;
      }

      const sifBtn = document.getElementById('filtrSifirla');
      if (sifBtn) {
        const aktiv = aktivSay(hal) > 0 || hal.sirala !== 'featured';
        sifBtn.style.display = aktiv ? 'inline-block' : 'none';
      }
    };

    const sifirla = () => {
      const b = panelEl._bolme;
      const cari = filtrHalAl(b);
      filtrHalYaz(b, { sirala: 'featured', nov: '', olcu: '', reng: '', minQiymet: '', maxQiymet: '', aciq: cari.aciq });
      tetbiqEt(true);
    };

    const tetbiqEt = (girisleriYenile = true) => {
      const b = panelEl._bolme;
      const esaslar = panelEl._esasAlCb();
      const hal = filtrHalAl(b);
      const qefes = panelEl._qefesAlCb();

      if (secimSirala && secimSirala.value !== hal.sirala) {
        secimSirala.value = hal.sirala;
      }

      variantlariYenile(esaslar, hal, girisleriYenile);
      filtrHalYaz(b, hal);

      const say = aktivSay(hal);
      if (filtrAcBtn) {
        filtrAcBtn.textContent = say > 0 ? `Filters (${say})` : 'Filters';
        filtrAcBtn.classList.toggle('aktiv', hal.aciq || say > 0);
        filtrAcBtn.setAttribute('aria-expanded', (hal.aciq || say > 0) ? 'true' : 'false');
      }
      filtrPanel.classList.toggle('aciq', hal.aciq || say > 0);

      const suzulmus = atributFiltrle(esaslar, hal);
      const siralanmis = siralaMehsullar(suzulmus, hal.sirala);

      if (sayEl) {
        sayEl.textContent = `Showing ${siralanmis.length} Product${siralanmis.length === 1 ? '' : 's'}`;
      }

      kataloqQefesiQur(siralanmis, qefes, hal);
      if (qefes) {
        const bosBtn = qefes.querySelector('[data-sifirla]');
        if (bosBtn) bosBtn.addEventListener('click', sifirla);
      }
    };

    if (!panelEl.dataset.bagli) {
      panelEl.dataset.bagli = '1';

      if (secimSirala) {
        secimSirala.addEventListener('change', (e) => {
          const b = panelEl._bolme;
          const hal = filtrHalAl(b);
          hal.sirala = e.target.value;
          filtrHalYaz(b, hal);
          tetbiqEt(true);
        });
      }

      if (filtrAcBtn) {
        filtrAcBtn.addEventListener('click', () => {
          const b = panelEl._bolme;
          const hal = filtrHalAl(b);
          hal.aciq = !filtrPanel.classList.contains('aciq');
          filtrHalYaz(b, hal);
          filtrPanel.classList.toggle('aciq', hal.aciq);
          filtrAcBtn.classList.toggle('aktiv', hal.aciq || aktivSay(hal) > 0);
          filtrAcBtn.setAttribute('aria-expanded', hal.aciq ? 'true' : 'false');
        });
      }

      filtrPanel.querySelectorAll('.filtrSecim').forEach(sel => {
        sel.addEventListener('change', (e) => {
          const b = panelEl._bolme;
          const acar = sel.getAttribute('data-filtr');
          const cari = filtrHalAl(b);
          cari[acar] = e.target.value;
          filtrHalYaz(b, cari);
          tetbiqEt(true);
        });
      });

      filtrPanel.querySelectorAll('.qiymetGiris').forEach(inp => {
        const yenileQiymet = () => {
          const b = panelEl._bolme;
          const acar = inp.getAttribute('data-filtr');
          const temiz = qiymetMetniTemizle(inp.value);
          if (inp.value !== temiz) inp.value = temiz;
          const cari = filtrHalAl(b);
          cari[acar] = temiz;
          filtrHalYaz(b, cari);
          tetbiqEt(false);
        };
        inp.addEventListener('input', yenileQiymet);
        inp.addEventListener('change', yenileQiymet);
      });

      const sifBtn = document.getElementById('filtrSifirla');
      if (sifBtn) {
        sifBtn.addEventListener('click', sifirla);
      }
    }

    return tetbiqEt;
  }

  function bolmeSehifesiQur() {
    const bolme = sehifeBolmesiTap();
    if (!bolme) return;

    const tetbiqEt = filtrPanelIdareQur(
      () => mehsulFiltrle(mehsullar, bolme),
      () => document.getElementById('mehsulQefes') || document.querySelector('.kataloqQefes'),
      bolme
    );
    aktivSiyahiYenile = tetbiqEt;
    tetbiqEt();
  }

  function mehsulDetaliQur() {
    const basliqEl = document.getElementById('detalBasliq');
    if (!basliqEl) return;

    const parametr = new URLSearchParams(window.location.search);
    const id = parametr.get('id');

    let mal = mehsullar.find(p => p.id === id) || mehsullar[0];
    if (!mal) return;

    sonBaxilanElaveEt(mal.id);

    document.title = `${mal.name} | Peaky Blinders Official Store`;
    basliqEl.textContent = mal.name;

    const corekBasliq = document.getElementById('detalYolBasliq');
    if (corekBasliq) corekBasliq.textContent = mal.name;

    const sekilEl = document.getElementById('detalSekil');
    if (sekilEl) {
      sekilEl.src = mal.featuredImage || mal.image;
      sekilEl.alt = mal.name;
      if (sekilEl.parentElement) {
        sekilEl.parentElement.style.position = 'relative';
        const eskiBtn = sekilEl.parentElement.querySelector('.urekBtn');
        if (eskiBtn) eskiBtn.remove();
        sekilEl.parentElement.insertAdjacentHTML('beforeend', favoriDugmeHtml(mal.id));
      }
    }

    const qiymetEl = document.getElementById('detalQiymet');
    if (qiymetEl) {
      qiymetEl.setAttribute('data-qiymet', mal.price);
      qiymetEl.setAttribute('data-mehsul', mal.id);
      qiymetEl.textContent = qiymetFormat(mal.price, mal.id);
    }

    const bolmeKecid = document.getElementById('detalBolme');
    if (bolmeKecid) {
      bolmeKecid.textContent = mal.category || 'Collection';
      if (mal.category === 'T-shirts') bolmeKecid.href = '/t-shirts/';
      else if (mal.category === 'Hoodies & Sweatshirts') bolmeKecid.href = '/sweatshirts/';
      else if (mal.category === 'Accessories') bolmeKecid.href = '/accessories/';
      else bolmeKecid.href = '/t-shirts/';
    }

    const variantlar = Array.isArray(mal.variants) ? mal.variants.filter(v => v && v.color) : [];
    let detalReng = (variantlar[0] && variantlar[0].color) || 'Black';
    let detalOlcu = varsayilanOlcuAl(mal, detalReng);

    const olcuQutuWrap = document.querySelector('.detalOlcuQutu');
    const olcuQutu = document.querySelector('.olcuSecimler');

    const olculeriCek = (reng) => {
      if (!olcuQutu) return;
      const olcuSiyahisi = mehsulOlculeriAl(mal, reng);
      if (!olcuSiyahisi.includes(detalOlcu)) {
        detalOlcu = varsayilanOlcuAl(mal, reng);
      }
      olcuQutu.innerHTML = olcuSiyahisi.map(sz =>
        `<button type="button" class="olcuBtn ${sz === detalOlcu ? 'aktiv' : ''}" data-olcu="${sz}">${sz}</button>`
      ).join('');
      olcuQutu.querySelectorAll('.olcuBtn').forEach(pill => {
        pill.addEventListener('click', () => {
          olcuQutu.querySelectorAll('.olcuBtn').forEach(p => p.classList.remove('aktiv'));
          pill.classList.add('aktiv');
          detalOlcu = pill.getAttribute('data-olcu') || detalOlcu;
        });
      });
    };

    if (olcuQutuWrap && variantlar.length > 0) {
      let rengQutu = document.querySelector('.detalRengQutu');
      if (!rengQutu) {
        rengQutu = document.createElement('div');
        rengQutu.className = 'detalRengQutu';
        olcuQutuWrap.parentNode.insertBefore(rengQutu, olcuQutuWrap);
      }
      rengQutu.innerHTML = `
        <div class="detalOlcuEtiket">Colour: <span id="detalRengAd">${detalReng}</span></div>
        <div class="rengSecimler">
          ${variantlar.map(v => `
            <button type="button" class="rengBtn ${v.color === detalReng ? 'aktiv' : ''}" data-reng="${v.color}" title="${v.color}" aria-label="${v.color}">
              <span class="rengDaire" style="background-color:${v.colorHex || '#111111'};"></span>
              <span class="rengMetn">${v.color}</span>
            </button>
          `).join('')}
        </div>
      `;
      rengQutu.querySelectorAll('.rengBtn').forEach(btn => {
        btn.addEventListener('click', () => {
          detalReng = btn.getAttribute('data-reng') || detalReng;
          rengQutu.querySelectorAll('.rengBtn').forEach(b => b.classList.remove('aktiv'));
          btn.classList.add('aktiv');
          const rengAdEl = document.getElementById('detalRengAd');
          if (rengAdEl) rengAdEl.textContent = detalReng;
          olculeriCek(detalReng);
        });
      });
    }

    olculeriCek(detalReng);

    const atDugme = document.getElementById('detalAt');
    if (atDugme && !atDugme.dataset.bagli) {
      atDugme.dataset.bagli = '1';
      atDugme.addEventListener('click', () => {
        sebeteAt({
          id: mal.id,
          title: mal.name,
          basePrice: mal.price,
          image: mal.featuredImage || mal.image,
          size: detalOlcu,
          color: detalReng
        });
      });
    }
  }

  function mehsulAxtarisUygunmu(p, qLower) {
    if (!qLower) return true;
    const hisse = qLower.split(/\s+/).filter(Boolean);
    const tamMetn = [
      p.name || '',
      p.category || '',
      p.id || '',
      ...mehsulRenglerSiyahi(p),
      ...mehsulOlculerSiyahi(p)
    ].join(' ').toLowerCase();
    return hisse.every(h => tamMetn.includes(h));
  }

  function axtarSonAl() {
    return yaddasJsonAl('peaky_axtar_son', []);
  }

  function axtarSonElaveEt(sorgu) {
    const q = (sorgu || '').trim();
    if (!q) return;
    const evvelki = axtarSonAl().filter(x => x.toLowerCase() !== q.toLowerCase());
    evvelki.unshift(q);
    yaddasJsonYaz('peaky_axtar_son', evvelki.slice(0, 6));
  }

  function axtarisGoster(sorgu) {
    if (!axtarisNetice) return;
    const q = (sorgu || '').trim().toLowerCase();

    const uygunlar = q
      ? mehsullar.filter(p => mehsulAxtarisUygunmu(p, q))
      : mehsullar.slice(0, 8);

    const sonAxtar = axtarSonAl();
    const sonHtml = (!q && sonAxtar.length > 0)
      ? `<div class="axtarSonQutu"><div class="axtarSonBasliq"><span>Recent Searches</span><button type="button" class="axtarSonSil" id="axtarSonSil">Clear</button></div><div class="axtarSonCikler">${sonAxtar.map(s => `<button type="button" class="axtarSonCik" data-sorgu="${s}">${s}</button>`).join('')}</div></div>`
      : '';

    if (uygunlar.length === 0) {
      axtarisNetice.innerHTML = sonHtml + '<p style="text-align:center; padding:2rem; color:#888;">No products found.</p>';
      return;
    }

    axtarisNetice.innerHTML = sonHtml + uygunlar.map(p => `
      <div class="axtarSetir" data-id="${p.id}" style="display:flex; gap:12px; align-items:center; padding:10px 0; border-bottom:1px solid #333; cursor:pointer;">
        <img src="${p.featuredImage || p.image}" alt="${p.name}" style="width:48px; height:58px; object-fit:cover;">
        <div>
          <div style="font-weight:700; font-family:var(--serif); font-size:0.92rem; color:#fff;">${p.name}</div>
          <div style="color:#aaa; font-size:0.85rem;" data-qiymet="${p.price}" data-mehsul="${p.id}">${qiymetFormat(p.price, p.id)}</div>
        </div>
      </div>
    `).join('');

    const sonSilBtn = document.getElementById('axtarSonSil');
    if (sonSilBtn) {
      sonSilBtn.addEventListener('click', () => {
        yaddasSil('peaky_axtar_son');
        axtarisGoster('');
      });
    }

    axtarisNetice.querySelectorAll('.axtarSonCik').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = btn.getAttribute('data-sorgu') || '';
        if (axtarisGiris) axtarisGiris.value = s;
        axtarisGoster(s);
      });
    });

    axtarisNetice.querySelectorAll('.axtarSetir').forEach(setir => {
      setir.addEventListener('click', () => {
        const id = setir.getAttribute('data-id');
        if (q) axtarSonElaveEt(sorgu);
        window.location.href = `/product/?id=${id}`;
      });
    });
  }

  function axtarisAcFunksiya() {
    if (axtarisModal) {
      axtarisModal.classList.add('aktiv');
      document.body.style.overflow = 'hidden';
      if (axtarisGiris) {
        axtarisGiris.value = '';
        setTimeout(() => axtarisGiris.focus(), 80);
      }
      axtarisGoster('');
    }
  }

  function axtarisBaglaFunksiya() {
    if (axtarisModal) {
      axtarisModal.classList.remove('aktiv');
      document.body.style.overflow = '';
    }
  }

  function axtarisToolbarTeminEt(goster) {
    const netice = document.getElementById('axtarQefes');
    if (!netice) return null;
    let panel = document.getElementById('axtarPanel');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'axtarPanel';
      panel.className = 'bolmePanel';
      panel.innerHTML = `
        <div class="bolmeSay" id="bolmeSay">Showing 0 Products</div>
        <div class="bolmeSirala">
          <label for="siralaSecim">Sort:</label>
          <select id="siralaSecim" class="siralaSecim">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      `;
      netice.parentNode.insertBefore(panel, netice);
    }
    panel.style.display = goster ? 'flex' : 'none';
    const filtrPanel = document.getElementById('filtrPanel');
    if (filtrPanel && !goster) filtrPanel.classList.remove('aciq');
    return panel;
  }

  function sehifeAxtarisiIcraEt(sorgu, urlYenile = true, hamisi = false) {
    const netice = document.getElementById('axtarQefes');
    if (!netice) return;

    const q = (sorgu || '').trim();
    if (!q && !hamisi) {
      axtarisToolbarTeminEt(false);
      const sonlar = axtarSonAl();
      if (sonlar.length > 0) {
        netice.innerHTML = `
          <div class="axtarBos">
            <div class="axtarSonCikler axtarSonAciq">
              <span class="axtarSonEtiket">Recent searches:</span>
              ${sonlar.map(s => `<button type="button" class="axtarSonCik" data-sorgu="${s}">${s}</button>`).join('')}
              <button type="button" class="axtarSonSil" id="axtarSehifeSonSil">Clear</button>
            </div>
          </div>
        `;
        netice.querySelectorAll('.axtarSonCik').forEach(b => {
          b.addEventListener('click', () => {
            const giris = document.getElementById('axtarSehifeGiris');
            if (giris) giris.value = b.getAttribute('data-sorgu') || '';
            sehifeAxtarisiIcraEt(b.getAttribute('data-sorgu') || '', true, false);
          });
        });
        const silBtn = document.getElementById('axtarSehifeSonSil');
        if (silBtn) silBtn.addEventListener('click', () => {
          yaddasSil('peaky_axtar_son');
          sehifeAxtarisiIcraEt('', false, false);
        });
      } else {
        netice.innerHTML = '';
      }
      if (urlYenile) {
        history.pushState(null, '', window.location.pathname);
      }
      aktivSiyahiYenile = () => {};
      return;
    }

    if (q && urlYenile) axtarSonElaveEt(q);

    if (urlYenile) {
      history.pushState(null, '', q ? `?search=${encodeURIComponent(q)}` : '?all=1');
    }

    const qLower = q.toLowerCase();
    const esasUygun = hamisi && !q
      ? mehsullar.slice()
      : mehsullar.filter(p => mehsulAxtarisUygunmu(p, qLower));

    if (esasUygun.length === 0) {
      axtarisToolbarTeminEt(false);
      netice.innerHTML = `<div class="axtarBos"><p>No products found matching "${q}".</p></div>`;
      aktivSiyahiYenile = () => {};
      return;
    }

    axtarisToolbarTeminEt(true);
    const tetbiqEt = filtrPanelIdareQur(
      () => esasUygun,
      () => document.getElementById('axtarQefes'),
      'axtar'
    );
    aktivSiyahiYenile = tetbiqEt;
    tetbiqEt(true);
  }

  function axtarisSehifesiniQur() {
    const form = document.getElementById('axtarSehifeForm');
    const giris = document.getElementById('axtarSehifeGiris');
    const gonderBtn = document.getElementById('axtarSehifeGonder');
    const netice = document.getElementById('axtarQefes');
    if (!form || !giris || !netice) return;

    let axtarTaymer = null;

    giris.addEventListener('input', () => {
      const q = giris.value.trim();
      if (gonderBtn) {
        if (q.length > 0) {
          gonderBtn.style.opacity = '1';
          gonderBtn.style.pointerEvents = 'auto';
        } else {
          gonderBtn.style.opacity = '0';
          gonderBtn.style.pointerEvents = 'none';
        }
      }
      clearTimeout(axtarTaymer);
      if (!q) {
        history.replaceState(null, '', window.location.pathname);
        sehifeAxtarisiIcraEt('', false, false);
        return;
      }
      axtarTaymer = setTimeout(() => {
        const sonQ = giris.value.trim();
        history.replaceState(null, '', sonQ ? `?search=${encodeURIComponent(sonQ)}` : window.location.pathname);
        sehifeAxtarisiIcraEt(giris.value, false, false);
      }, 4000);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      clearTimeout(axtarTaymer);
      sehifeAxtarisiIcraEt(giris.value, true, false);
    });

    const parametrler = new URLSearchParams(window.location.search);
    const ilkinSorgu = parametrler.get('search') || parametrler.get('q') || '';
    const hamisi = parametrler.get('all') === '1';
    if (ilkinSorgu.trim()) {
      giris.value = ilkinSorgu.trim();
      if (gonderBtn) {
        gonderBtn.style.opacity = '1';
        gonderBtn.style.pointerEvents = 'auto';
      }
      sehifeAxtarisiIcraEt(ilkinSorgu.trim(), false, false);
    } else if (hamisi) {
      if (gonderBtn) {
        gonderBtn.style.opacity = '0';
        gonderBtn.style.pointerEvents = 'none';
      }
      sehifeAxtarisiIcraEt('', false, true);
    } else {
      if (gonderBtn) {
        gonderBtn.style.opacity = '0';
        gonderBtn.style.pointerEvents = 'none';
      }
      sehifeAxtarisiIcraEt('', false, false);
      giris.focus();
    }

    window.addEventListener('popstate', () => {
      const p = new URLSearchParams(window.location.search);
      const s = p.get('search') || p.get('q') || '';
      const h = p.get('all') === '1';
      giris.value = s;
      if (gonderBtn) {
        if (s.trim().length > 0) {
          gonderBtn.style.opacity = '1';
          gonderBtn.style.pointerEvents = 'auto';
        } else {
          gonderBtn.style.opacity = '0';
          gonderBtn.style.pointerEvents = 'none';
        }
      }
      sehifeAxtarisiIcraEt(s, false, h);
    });
  }

  if (axtarisDugme) {
    axtarisDugme.addEventListener('click', (e) => {
      if (window.location.pathname.replace(/\/+$/, '').endsWith('/search')) {
        e.preventDefault();
        const sehifeGiris = document.getElementById('axtarSehifeGiris');
        if (sehifeGiris) sehifeGiris.focus();
      }
    });
  }

  if (axtarisBagla) axtarisBagla.addEventListener('click', axtarisBaglaFunksiya);
  if (axtarisModal) {
    axtarisModal.addEventListener('click', (e) => {
      if (e.target === axtarisModal) axtarisBaglaFunksiya();
    });
  }

  if (axtarisGiris) {
    let modalAxtarTaymer = null;
    axtarisGiris.addEventListener('input', (e) => {
      clearTimeout(modalAxtarTaymer);
      const val = e.target.value;
      if (!val.trim()) {
        axtarisGoster('');
        return;
      }
      modalAxtarTaymer = setTimeout(() => {
        axtarisGoster(axtarisGiris.value);
      }, 4000);
    });
    axtarisGiris.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        clearTimeout(modalAxtarTaymer);
        axtarisGoster(axtarisGiris.value);
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      elaveBaglaFunksiya();
      axtarisBaglaFunksiya();
      baxisBaglaFunksiya();
      sebetiBagla();
      mobilMenyuBaglaFunksiya();
    }
  });

  if (valyutaDugme && valyutaMenyu) {
    valyutaDugme.addEventListener('click', (hadise) => {
      hadise.stopPropagation();
      const aciqdir = valyutaMenyu.classList.contains('aktiv');
      valyutaMenyu.classList.toggle('aktiv', !aciqdir);
      valyutaDugme.setAttribute('aria-expanded', (!aciqdir).toString());
    });

    document.addEventListener('click', (hadise) => {
      if (!valyutaMenyu.contains(hadise.target) && hadise.target !== valyutaDugme && !valyutaDugme.contains(hadise.target)) {
        valyutaMenyu.classList.remove('aktiv');
        valyutaDugme.setAttribute('aria-expanded', 'false');
      }
    });

    valyutaVariantlar.forEach(variant => {
      variant.addEventListener('click', (hadise) => {
        hadise.stopPropagation();
        const kod = variant.getAttribute('data-valyuta');
        if (kod) {
          valyutaDeyis(kod);
          valyutaMenyu.classList.remove('aktiv');
          valyutaDugme.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  document.querySelectorAll('.valNisan').forEach(duyme => {
    duyme.addEventListener('click', () => {
      const kod = duyme.getAttribute('data-valyuta') || 'GBP';
      valyutaDeyis(kod);
    });
  });

  qiymetleriYenile();

  function mobilMenyuAcFunksiya() {
    if (mobilMenyuQutu && arxaFon) {
      mobilMenyuQutu.classList.add('aktiv');
      arxaFon.classList.add('aktiv');
      document.body.style.overflow = 'hidden';
    }
  }

  function mobilMenyuBaglaFunksiya() {
    if (mobilMenyuQutu && arxaFon) {
      mobilMenyuQutu.classList.remove('aktiv');
      arxaFon.classList.remove('aktiv');
      document.body.style.overflow = '';
    }
  }

  if (mobilMenyuDugme) mobilMenyuDugme.addEventListener('click', mobilMenyuAcFunksiya);
  if (mobilMenyuBagla) mobilMenyuBagla.addEventListener('click', mobilMenyuBaglaFunksiya);

  const odenisDugmeleri = document.querySelectorAll('.odenisBtn');
  odenisDugmeleri.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      bildirisGoster('Redirecting to secure checkout...');
    });
  });

  function hamisiKecidiYoxla() {
    const yol = window.location.pathname;
    if ((yol === '/' || yol === '/index.html') && window.location.hash === '#all') {
      window.location.replace('/search/?all=1');
      return true;
    }
    return false;
  }

  document.querySelectorAll('a[href="/#all"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = '/search/?all=1';
    });
  });

  window.addEventListener('hashchange', hamisiKecidiYoxla);

  window.addEventListener('storage', (e) => {
    if (!e.key) return;
    if (e.key === 'peaky_sebet') {
      sebet = yaddasJsonAl('peaky_sebet', []);
      sebetiYenile();
    } else if (e.key === 'peaky_favoriler') {
      favoriler = yaddasJsonAl('peaky_favoriler', []);
      favorileriYenile();
    } else if (e.key === 'peaky_valyuta') {
      const yeni = yaddasAl('peaky_valyuta', 'GBP');
      if (mezenne[yeni]) {
        cariValyuta = yeni;
        qiymetleriYenile();
        aktivSiyahiYenile();
      }
    } else if (e.key === 'peaky_kupon') {
      kuponKodu = yaddasAl('peaky_kupon', '');
      sebetiYenile();
    } else if (e.key === 'peaky_filtrler') {
      aktivSiyahiYenile();
    } else if (e.key === 'peaky_admin_deyisiklik' && esasMehsullar.length > 0) {
      mehsullar = adminMehsulBirlesdir(esasMehsullar);
      basSehifeVitrin(mehsullar);
      basSehifeSlayder(mehsullar);
      aktivSiyahiYenile();
      qiymetleriYenile();
    }
  });

  window.addEventListener('pageshow', () => {
    const yeniVal = yaddasAl('peaky_valyuta', '');
    if (yeniVal && mezenne[yeniVal] && yeniVal !== cariValyuta) {
      cariValyuta = yeniVal;
      qiymetleriYenile();
    }
    sebet = yaddasJsonAl('peaky_sebet', sebet);
    favoriler = yaddasJsonAl('peaky_favoriler', favoriler);
    kuponKodu = yaddasAl('peaky_kupon', kuponKodu);
    if (esasMehsullar.length > 0) {
      mehsullar = adminMehsulBirlesdir(esasMehsullar);
    }
    sebetiYenile();
    favorileriYenile();
    aktivSiyahiYenile();
  });

  function bagSehifesiQur() {
    const qefesEl = document.getElementById('bagSehifeSiyahi');
    if (!qefesEl) return;

    const kuponAc = document.getElementById('bagKuponAc');
    const kuponQutu = document.getElementById('bagKuponQutu');
    const kuponGiris = document.getElementById('bagKuponGiris');
    const kuponTetbiq = document.getElementById('bagKuponTetbiq');

    if (kuponAc && kuponQutu) {
      kuponAc.addEventListener('click', () => {
        const aciq = kuponAc.getAttribute('aria-expanded') === 'true';
        kuponAc.setAttribute('aria-expanded', aciq ? 'false' : 'true');
        kuponQutu.classList.toggle('bagli', aciq);
      });
    }

    if (kuponTetbiq && kuponGiris) {
      if (kuponKodu) kuponGiris.value = kuponKodu;
      kuponTetbiq.addEventListener('click', () => {
        const kod = kuponGiris.value.trim().toUpperCase();
        if (kod === 'TAKE10') {
          kuponKodu = 'TAKE10';
          yaddasYaz('peaky_kupon', kuponKodu);
          if (kuponGirisEl) kuponGirisEl.value = kuponKodu;
          hesabiBackendSaxla();
          sebetiYenile();
          bildirisGoster('Coupon TAKE10 applied');
        } else if (!kod) {
          kuponKodu = '';
          yaddasSil('peaky_kupon');
          if (kuponGirisEl) kuponGirisEl.value = '';
          hesabiBackendSaxla();
          sebetiYenile();
        } else {
          const m = document.getElementById('bagKuponMesaj');
          if (m) {
            m.style.color = '#b91c1c';
            m.textContent = 'Invalid coupon code';
          }
        }
      });
    }

    const paypalBtn = document.getElementById('bagPaypalBtn');
    const kartBtn = document.getElementById('bagKartBtn');
    if (paypalBtn) paypalBtn.addEventListener('click', () => bildirisGoster('Redirecting to PayPal checkout...'));
    if (kartBtn) kartBtn.addEventListener('click', () => bildirisGoster('Redirecting to secure card checkout...'));

    const tovsiyeQefes = document.getElementById('tovsiyeQefes');
    if (tovsiyeQefes && mehsullar.length > 0) {
      const sebetIdler = new Set(sebet.map(x => x.id));
      const aksesuarlar = mehsullar.filter(p => p.category === 'Accessories' && !sebetIdler.has(p.id));
      const digerleri = mehsullar.filter(p => p.category !== 'Accessories' && !sebetIdler.has(p.id));
      const siyahilar = [...aksesuarlar, ...digerleri].slice(0, 8);

      tovsiyeQefes.innerHTML = siyahilar.map(p => `
        <div class="tovsiyeKart">
          <div class="tovsiyeSekilQutu">
            <a href="/product/?id=${p.id}" style="display:block;">
              <img src="${p.featuredImage || p.image}" alt="${p.name}" class="tovsiyeSekil" decoding="async" loading="lazy">
            </a>
            <button type="button" class="tovsiyeArtirBtn" data-mehsul="${p.id}" aria-label="Add ${p.name} to bag">+</button>
          </div>
          <a href="/product/?id=${p.id}" class="tovsiyeKartAd">${p.name}</a>
          <div class="tovsiyeQiymet reqemEyni" data-qiymet="${p.price}" data-mehsul="${p.id}">${qiymetFormat(p.price, p.id)}</div>
        </div>
      `).join('');

      tovsiyeQefes.querySelectorAll('.tovsiyeArtirBtn').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-mehsul');
          const p = mehsullar.find(x => x.id === id);
          if (p) {
            sebeteAt({
              id: p.id,
              title: p.name,
              basePrice: p.price,
              image: p.featuredImage || p.image,
              size: varsayilanOlcuAl(p),
              color: (p.variants && p.variants[0] && p.variants[0].color) || 'Black'
            });
          }
        });
      });

      const solOx = document.getElementById('tovsiyeSol');
      const sagOx = document.getElementById('tovsiyeSag');
      if (solOx) solOx.addEventListener('click', () => tovsiyeQefes.scrollBy({ left: -280, behavior: 'smooth' }));
      if (sagOx) sagOx.addEventListener('click', () => tovsiyeQefes.scrollBy({ left: 280, behavior: 'smooth' }));
    }
  }

  function uaTehilEt(uaRaw) {
    const ua = uaRaw || navigator.userAgent || '';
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

  function adminMehsulBirlesdir(esas) {
    const deyis = yaddasJsonAl('peaky_admin_deyisiklik', null);
    if (!deyis) return esas;
    const silinen = new Set(Array.isArray(deyis.silinen) ? deyis.silinen : []);
    const duzelis = (deyis.duzelis && typeof deyis.duzelis === 'object') ? deyis.duzelis : {};
    const elave = Array.isArray(deyis.elave) ? deyis.elave : [];
    const birlesmis = [];
    const gorulenId = new Set();

    elave.forEach(p => {
      if (!p || !p.id || silinen.has(p.id) || gorulenId.has(p.id)) return;
      gorulenId.add(p.id);
      birlesmis.push(duzelis[p.id] ? { ...p, ...duzelis[p.id] } : p);
    });
    esas.forEach(p => {
      if (!p || !p.id || silinen.has(p.id) || gorulenId.has(p.id)) return;
      gorulenId.add(p.id);
      birlesmis.push(duzelis[p.id] ? { ...p, ...duzelis[p.id] } : p);
    });
    return birlesmis;
  }

  function yerliZiyaretYaz(hadise, tamYol, ekran, muddet, ipDeyer) {
    const { brauzer, cihaz } = uaTehilEt(navigator.userAgent);
    const vaxt = new Date().toISOString().replace('T', ' ').slice(0, 19);
    const siyahi = yaddasJsonAl('peaky_ziyaretler', []);
    const qeyd = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      ziyaretciId: cihazId,
      hadise,
      sehife: tamYol,
      ip: ipDeyer || 'Yerli',
      brauzer,
      cihaz,
      ekran,
      referans: document.referrer || '',
      muddet: muddet || 0,
      vaxt
    };
    siyahi.unshift(qeyd);
    if (siyahi.length > 300) siyahi.length = 300;
    yaddasJsonYaz('peaky_ziyaretler', siyahi);
  }

  function yerliZiyaretIpYenile(realIp) {
    if (!realIp) return;
    const siyahi = yaddasJsonAl('peaky_ziyaretler', []);
    let deyisdi = false;
    siyahi.forEach(z => {
      if (z && z.ziyaretciId === cihazId && (!z.ip || z.ip === 'Yerli')) {
        z.ip = realIp;
        deyisdi = true;
      }
    });
    if (deyisdi) yaddasJsonYaz('peaky_ziyaretler', siyahi);
  }

  function metrikaTagYukle(ymId) {
    const idSay = Number(ymId) || 0;
    if (!idSay || window.ym) return;
    window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = 1 * new Date();
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://mc.yandex.ru/metrika/tag.js';
    document.head.appendChild(s);
    window.ym(idSay, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: true });
  }

  function ziyaretIzleQur() {
    const yol = window.location.pathname || '/';
    if (yol === '/a' || yol.endsWith('/a') || yol.endsWith('/a/')) return;
    const baslangicVaxti = Date.now();
    let sessiyaGiris = false;
    let cachedIp = '';
    try {
      if (!sessionStorage.getItem('peaky_sessiya')) {
        sessionStorage.setItem('peaky_sessiya', '1');
        sessiyaGiris = true;
      }
      cachedIp = sessionStorage.getItem('peaky_real_ip') || '';
    } catch (e) { }

    const ekran = `${window.innerWidth}x${window.innerHeight}`;
    const tamYol = yol + (window.location.search || '');
    const melumatGonder = (hadise, muddet) => {
      let aktivIp = cachedIp;
      try { aktivIp = aktivIp || sessionStorage.getItem('peaky_real_ip') || ''; } catch (e) { }
      yerliZiyaretYaz(hadise, tamYol, ekran, muddet, aktivIp);
      if (statikRejimdedirmi()) return;

      const govde = JSON.stringify({
        ziyaretciId: cihazId,
        hadise,
        sehife: tamYol,
        ip: aktivIp,
        ekran,
        referans: document.referrer || '',
        muddet: muddet || 0
      });
      if (hadise === 'cixis' && navigator.sendBeacon) {
        try {
          const blob = new Blob([govde], { type: 'application/json' });
          navigator.sendBeacon('/api/izle', blob);
          return;
        } catch (e) { }
      }
      fetch('/api/izle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: govde,
        keepalive: true
      }).then(res => {
        if (!res.ok) statikRejimiIsarele();
      }).catch(() => { });
    };

    melumatGonder(sessiyaGiris ? 'giris' : 'sehife', 0);

    if (!cachedIp) {
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const vaxtBitme = ctrl ? setTimeout(() => ctrl.abort(), 2500) : null;
      fetch('https://api.ipify.org?format=json', ctrl ? { signal: ctrl.signal } : {})
        .then(r => r.ok ? r.json() : null)
        .then(d => {
          if (vaxtBitme) clearTimeout(vaxtBitme);
          if (d && d.ip) {
            cachedIp = String(d.ip).trim();
            try { sessionStorage.setItem('peaky_real_ip', cachedIp); } catch (e) { }
            yerliZiyaretIpYenile(cachedIp);
          }
        })
        .catch(() => {
          if (vaxtBitme) clearTimeout(vaxtBitme);
        });
    }

    let cixisGonderildi = false;
    window.addEventListener('pagehide', () => {
      if (cixisGonderildi) return;
      cixisGonderildi = true;
      const muddet = Math.max(1, Math.round((Date.now() - baslangicVaxti) / 1000));
      melumatGonder('cixis', muddet);
    });

    if (statikRejimdedirmi()) {
      metrikaTagYukle(yaddasAl('peaky_metrika_id', ''));
      return;
    }

    fetch('/api/metrika', { cache: 'no-store' })
      .then(r => {
        if (!r.ok) {
          statikRejimiIsarele();
          return null;
        }
        return r.json();
      })
      .then(d => {
        if (d) metrikaTagYukle(d.id);
        else metrikaTagYukle(yaddasAl('peaky_metrika_id', ''));
      })
      .catch(() => {
        metrikaTagYukle(yaddasAl('peaky_metrika_id', ''));
      });
  }

  let esasMehsullar = [];
  let baslangicQuruldu = false;

  function proqramiBaslat() {
    if (!baslangicQuruldu) {
      esasMehsullar = mehsullar.slice();
      mehsullar = adminMehsulBirlesdir(esasMehsullar);
      baslangicQuruldu = true;
    }
    if (hamisiKecidiYoxla()) return;
    basSehifeVitrin(mehsullar);
    basSehifeSlayder(mehsullar);
    bolmeSehifesiQur();
    mehsulDetaliQur();
    axtarisSehifesiniQur();
    bagSehifesiQur();
    sebetiYenile();
    qiymetleriYenile();
    ziyaretIzleQur();
  }

  if (mehsullar && mehsullar.length > 0) {
    proqramiBaslat();
  } else {
    fetch('/products.json')
      .then(cavab => cavab.json())
      .then(data => {
        if (data && Array.isArray(data.products) && data.products.length > 0) {
          mehsullar = data.products;
          proqramiBaslat();
        }
      })
      .catch(() => { });
  }
});
}
// emilhs9
