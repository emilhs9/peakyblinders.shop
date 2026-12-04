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
| `deploy/deploy.sh` | Serverdə bir əmrlə quraşdırma |
| `deploy/nginx-peakyblinders.conf` | nginx nümunəsi |
