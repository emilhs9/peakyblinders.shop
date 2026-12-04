#!/usr/bin/env bash
# Peaky Blinders shop — bir əmrlə server quraşdırması (Ubuntu/Debian)
# İstifadə:  cd /tətbiqin/qovluğu && bash deploy/deploy.sh
# İstəyə görə: PORT=8080 ADMIN_USER=a ADMIN_PASS=a bash deploy/deploy.sh
set -euo pipefail

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SERVICE_NAME="${SERVICE_NAME:-peakyblinders}"
PORT="${PORT:-8080}"
NODE_BIN="$(command -v node || true)"

if [ -z "$NODE_BIN" ]; then
  echo "XƏTA: Node.js tapılmadı. Əvvəlcə Node.js 18+ quraşdırın:"
  echo "  curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -"
  echo "  sudo apt-get install -y nodejs"
  exit 1
fi

if [ "$(id -u)" -ne 0 ]; then
  SUDO="sudo"
else
  SUDO=""
fi

RUN_USER="${RUN_USER:-${SUDO_USER:-}}"
if [ -z "$RUN_USER" ] || [ "$RUN_USER" = "root" ]; then
  if id ubuntu >/dev/null 2>&1; then
    RUN_USER="ubuntu"
  else
    RUN_USER="$(id -un)"
  fi
fi

echo "App dir : $APP_DIR"
echo "Node    : $NODE_BIN ($($NODE_BIN -v))"
echo "User    : $RUN_USER"
echo "Port    : $PORT"
echo

# Tətbiq fayllarını yazan istifadəçiyə icazə ver (products.json, store_data.json)
$SUDO chown -R "$RUN_USER":"$RUN_USER" "$APP_DIR" 2>/dev/null || true

UNIT_PATH="/etc/systemd/system/${SERVICE_NAME}.service"
$SUDO tee "$UNIT_PATH" >/dev/null <<EOF
[Unit]
Description=Peaky Blinders shop (Node.js)
After=network.target

[Service]
Type=simple
User=${RUN_USER}
WorkingDirectory=${APP_DIR}
ExecStart=${NODE_BIN} ${APP_DIR}/server.js
Environment=NODE_ENV=production
Environment=PORT=${PORT}
Environment=ADMIN_USER=${ADMIN_USER:-a}
Environment=ADMIN_PASS=${ADMIN_PASS:-a}
Restart=always
RestartSec=3
StandardOutput=journal
StandardError=journal

[Install]
WantedBy=multi-user.target
EOF

$SUDO systemctl daemon-reload
$SUDO systemctl enable "$SERVICE_NAME" >/dev/null
$SUDO systemctl restart "$SERVICE_NAME"

echo "Tətbiq başladılır..."
sleep 2

if $NODE_BIN -e "fetch('http://127.0.0.1:${PORT}/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"; then
  echo "✓ Tətbiq işləyir: http://127.0.0.1:${PORT}"
else
  echo "✗ Tətbiq cavab vermir. Loglara baxın:"
  echo "  sudo journalctl -u ${SERVICE_NAME} -n 60 --no-pager"
  exit 1
fi

if command -v nginx >/dev/null 2>&1; then
  echo
  echo "nginx yoxlanılır..."
  if $SUDO nginx -t >/dev/null 2>&1; then
    $SUDO systemctl reload nginx
    echo "✓ nginx konfiqurasiyası düzgündür və yeniləndi."
  else
    echo "✗ nginx konfiqurasiyasında xəta var:"
    $SUDO nginx -t || true
  fi
  echo "  nginx-in 8080-ə yönəldiyini yoxlayın: grep -r 'proxy_pass' /etc/nginx/"
fi

echo
echo "Hazırdır."
echo "  Admin panel : http://<server-ip>/a/"
echo "  İstifadəçi  : ${ADMIN_USER:-a}"
echo "  Şifrə       : ${ADMIN_PASS:-a}"
