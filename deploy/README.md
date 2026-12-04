# Quraşdırma və yerləşdirmə (deploy)

## Lokal işə salma

```bash
node server.js
# və ya
npm start
```

Sonra:

- Mağaza: <http://localhost:8080/>
- Admin panel: <http://localhost:8080/a/>
- İstifadəçi adı: `a`
- Şifrə: `a`

Yoxlama:

```bash
curl http://localhost:8080/api/health
# {"ok":true,"vaxt":"..."}
```

## Serverdə (Ubuntu/Debian + nginx) — bir əmr

Layihəni serverə köçürün (məsələn `/var/www/peakyblinders`), sonra:

```bash
cd /var/www/peakyblinders
bash deploy/deploy.sh
```

Skript:

1. Node.js-in olduğunu yoxlayır.
2. `peakyblinders` adlı **systemd** xidməti yaradır.
3. Xidməti `enable` edir və işə salır (server reboot olsa da avtomatik qalxır).
4. `/api/health` ilə tətbiqin cavab verdiyini yoxlayır.
5. nginx konfiqurasiyasını yoxlayır və reload edir.

Fərqli port və ya giriş məlumatları üçün:

```bash
PORT=8080 ADMIN_USER=a ADMIN_PASS=gizli_sifre bash deploy/deploy.sh
```

> `ADMIN_USER` / `ADMIN_PASS` verilməsə, standart olaraq `a` / `a` istifadə olunur.

## cPanel / Plesk / Passenger (503-ün ən çox rast gəlinən səbəbi)

Bu hostinq panelləri Node.js tətbiqini **Passenger** ilə işə salır. Tətbiq start olmadıqda nginx məhz ekrandakı kimi **503 Service Temporarily Unavailable** qaytarır.

Panelin **Setup Node.js App** bölməsində:

| Sahə | Düzgün dəyər |
|---|---|
| Application root | Layihənin qovluğu (məs. `peakyblinders`) |
| Application startup file | `server.js` (və ya `app.js` / `index.js` — üçü də işləyir) |
| Application URL | `/a` və ya domain kökü |
| Node.js version | 18+ (20 tövsiyə olunur) |

Sonra **Restart** edin. Tətbiq `process.env.PORT`-u dinləyir; Passenger istər rəqəm, istərsə də Unix socket yolu versin, işləyir.

> `app.js` əvvəllər yalnız brauzer kodu idi və panelin default startup faylı `app.js` olanda tətbiq çökürdü. İndi `app.js` Node mühitində avtomatik `server.js`-i işə salır, brauzerdə isə əvvəlki kimi mağaza kodunu icra edir.

Tətbiq `/a` altında mount olunubsa, admin panel API sorğuları avtomatik `/a/api/...` yolundan gedir və server bunu `/api/...` kimi qəbul edir.

## Docker

```bash
docker build -t peakyblinders .
docker run -d --name peakyblinders \
  -p 8080:8080 \
  -v "$PWD/products.json:/app/products.json" \
  -v "$PWD/products-data.js:/app/products-data.js" \
  -v "$PWD/store_data.json:/app/store_data.json" \
  peakyblinders
```

> Admin paneldən edilən məhsul dəyişiklikləri konteynerin içindəki fayllara yazılır. Ona görə `products.json` və `products-data.js` fayllarını volume kimi bağlamaq vacibdir.

## nginx

Əgər nginx hələ tətbiqə yönləndirilməyibsə:

```bash
sudo cp deploy/nginx-peakyblinders.conf /etc/nginx/sites-available/peakyblinders
sudo ln -sf /etc/nginx/sites-available/peakyblinders /etc/nginx/sites-enabled/peakyblinders
sudo nginx -t
sudo systemctl reload nginx
```

Əsas sətir:

```nginx
proxy_pass http://127.0.0.1:8080;
```

## 503 Service Temporarily Unavailable

Bu xəta **nginx-in arxasındakı Node.js tətbiqinə çata bilmədiyini** göstərir. Yəni saytın kodu deyil, server prosesi dayanıb.

Yoxlama:

```bash
# 1) Node prosesi varmı?
ss -ltnp | grep 8080

# 2) Xidmətin vəziyyəti
sudo systemctl status peakyblinders

# 3) Loglar
sudo journalctl -u peakyblinders -n 80 --no-pager

# 4) Birbaşa tətbiq cavab verirmi?
curl -i http://127.0.0.1:8080/api/health

# 5) nginx konfiqurasiyası
sudo nginx -t
grep -r "proxy_pass" /etc/nginx/
```

Ən çox rast gəlinən səbəblər:

| Səbəb | Həll |
|---|---|
| Node prosesi işləmir | `sudo systemctl restart peakyblinders` |
| Server rebootdan sonra avtomatik başlamır | `sudo systemctl enable peakyblinders` |
| nginx yanlış porta yönləndirir | `proxy_pass http://127.0.0.1:8080;` |
| Port 8080 başqa proses tərəfindən tutulub | `ss -ltnp \| grep 8080` və prosesi dayandırın |
| `products.json` zədələnib | `node -e "JSON.parse(require('fs').readFileSync('products.json'))"` |

## Fayllar

| Fayl | Təyinat |
|---|---|
| `server.js` | Node.js HTTP server və admin API |
| `a/index.html` | Admin panelin HTML-i |
| `a/panel.js` | Admin panelin JavaScript-i (login, məhsullar, statistika) |
| `products.json` | Məhsul bazası (admin paneldən dəyişir) |
| `products-data.js` | Mağaza üçün eyni məhsulların JS variantı |
| `store_data.json` | Sessiyalar, səbətlər, ziyarət statistikası (runtime, git-ə düşmür) |
| `app.js` | Mağaza skripti; Node/Passenger mühitində `server.js`-i işə salır |
| `index.js` | `index.js` gözləyən platformalar üçün giriş nöqtəsi |
| `Procfile` | Heroku/Railway tipli platformalar üçün |
| `Dockerfile` | Docker/Kubernetes və konteyner platformaları üçün |
| `Passengerfile.json` | Passenger üçün startup faylı |
| `deploy/deploy.sh` | Serverdə bir əmrlə quraşdırma |
| `deploy/nginx-peakyblinders.conf` | nginx nümunəsi |
