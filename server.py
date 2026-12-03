import gzip
import json
import os
import sqlite3
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'store_data.db')
GZIP_EXTS = {'.html', '.css', '.js', '.json', '.svg'}
STATIC_CACHE_EXTS = {'.png', '.jpg', '.jpeg', '.webp', '.svg', '.ico'}
_GZIP_CACHE = {}


def db_qur():
    conn = sqlite3.connect(DB_PATH)
    conn.execute(
        '''
        CREATE TABLE IF NOT EXISTS browser_accounts (
            device_id TEXT PRIMARY KEY,
            cart_json TEXT NOT NULL DEFAULT '[]',
            favorites_json TEXT NOT NULL DEFAULT '[]',
            currency TEXT NOT NULL DEFAULT 'GBP',
            coupon TEXT NOT NULL DEFAULT '',
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        '''
    )
    conn.commit()
    conn.close()


class MagazaHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        path_only = urlparse(self.path).path.lower()
        if not path_only.startswith('/api/') and 'Cache-Control' not in self._headers_buffer_str():
            ext = os.path.splitext(path_only)[1]
            if ext in STATIC_CACHE_EXTS:
                self.send_header('Cache-Control', 'public, max-age=86400')
            elif ext in {'.css', '.js', '.json', '.html'} or path_only.endswith('/'):
                self.send_header('Cache-Control', 'public, max-age=0, must-revalidate')
        super().end_headers()

    def _headers_buffer_str(self):
        return b''.join(getattr(self, '_headers_buffer', [])).decode('latin-1')

    def send_json(self, status_code, payload):
        body = json.dumps(payload, ensure_ascii=False).encode('utf-8')
        self.send_response(status_code)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(body)

    def _try_send_gzip(self, parsed_path):
        if 'gzip' not in (self.headers.get('Accept-Encoding') or '').lower():
            return False
        fs_path = self.translate_path(parsed_path)
        if os.path.isdir(fs_path):
            if not parsed_path.endswith('/'):
                return False
            for idx in ('index.html', 'index.htm'):
                cand = os.path.join(fs_path, idx)
                if os.path.isfile(cand):
                    fs_path = cand
                    break
        ext = os.path.splitext(fs_path)[1].lower()
        if ext not in GZIP_EXTS or not os.path.isfile(fs_path):
            return False
        st = os.stat(fs_path)
        if st.st_size < 512:
            return False
        cache_key = (fs_path, st.st_mtime_ns)
        compressed = _GZIP_CACHE.get(cache_key)
        if compressed is None:
            with open(fs_path, 'rb') as f:
                compressed = gzip.compress(f.read(), compresslevel=6)
            _GZIP_CACHE[cache_key] = compressed
        self.send_response(200)
        self.send_header('Content-Type', self.guess_type(fs_path))
        self.send_header('Content-Encoding', 'gzip')
        self.send_header('Vary', 'Accept-Encoding')
        self.send_header('Content-Length', str(len(compressed)))
        self.send_header('Last-Modified', self.date_time_string(st.st_mtime))
        self.end_headers()
        self.wfile.write(compressed)
        return True

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == '/api/state':
            params = parse_qs(parsed.query)
            device_id = (params.get('deviceId') or [''])[0].strip()
            if not device_id:
                self.send_json(400, {'error': 'deviceId is required'})
                return
            conn = sqlite3.connect(DB_PATH)
            row = conn.execute(
                'SELECT cart_json, favorites_json, currency, coupon FROM browser_accounts WHERE device_id = ?',
                (device_id,),
            ).fetchone()
            conn.close()
            if not row:
                self.send_json(200, {'exists': False, 'cart': [], 'favorites': [], 'currency': 'GBP', 'coupon': ''})
                return
            self.send_json(
                200,
                {
                    'exists': True,
                    'cart': json.loads(row[0]),
                    'favorites': json.loads(row[1]),
                    'currency': row[2],
                    'coupon': row[3],
                },
            )
            return
        if self._try_send_gzip(parsed.path):
            return
        super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path == '/api/state':
            length = int(self.headers.get('Content-Length', '0') or 0)
            raw = self.rfile.read(length) if length > 0 else b'{}'
            try:
                data = json.loads(raw.decode('utf-8'))
            except Exception:
                self.send_json(400, {'error': 'Invalid JSON'})
                return
            device_id = str(data.get('deviceId') or '').strip()
            if not device_id:
                self.send_json(400, {'error': 'deviceId is required'})
                return
            cart_json = json.dumps(data.get('cart') or [], ensure_ascii=False)
            favorites_json = json.dumps(data.get('favorites') or [], ensure_ascii=False)
            currency = str(data.get('currency') or 'GBP')
            coupon = str(data.get('coupon') or '')
            conn = sqlite3.connect(DB_PATH)
            conn.execute(
                '''
                INSERT INTO browser_accounts (device_id, cart_json, favorites_json, currency, coupon, updated_at)
                VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
                ON CONFLICT(device_id) DO UPDATE SET
                    cart_json = excluded.cart_json,
                    favorites_json = excluded.favorites_json,
                    currency = excluded.currency,
                    coupon = excluded.coupon,
                    updated_at = CURRENT_TIMESTAMP
                ''',
                (device_id, cart_json, favorites_json, currency, coupon),
            )
            conn.commit()
            conn.close()
            self.send_json(200, {'ok': True})
            return
        self.send_json(404, {'error': 'Not found'})


if __name__ == '__main__':
    db_qur()
    port = int(os.environ.get('PORT', '8080'))
    server = ThreadingHTTPServer(('0.0.0.0', port), MagazaHandler)
    print(f'Server running on http://localhost:{port}')
    server.serve_forever()
# emilhs9
