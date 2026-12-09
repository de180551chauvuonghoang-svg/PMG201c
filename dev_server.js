/**
 * PMG201c Real-Time Dev Server (Live Reload + LAN/Internet Ready)
 * Chay: node dev_server.js
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = parseInt(process.env.PORT || '3000', 10);
const ROOT = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon'
};

const sseClients = new Set();

const LIVE_RELOAD_SNIPPET = `
<script>
(function () {
  if (typeof EventSource === 'undefined') return;
  try {
    var es = new EventSource('/__livereload');
    es.onmessage = function (ev) {
      if (ev.data === 'reload') {
        window.location.reload();
      }
    };
  } catch (e) {}
})();
</script>
`;

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);

  if (urlPath === '/__livereload') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      Connection: 'keep-alive',
      'Access-Control-Allow-Origin': '*'
    });
    res.write(': connected\n\n');
    sseClients.add(res);
    req.on('close', () => sseClients.delete(res));
    return;
  }

  let filePath = path.join(ROOT, urlPath === '/' ? 'index.html' : urlPath);
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not found');
    }

    const ext = path.extname(filePath).toLowerCase();
    const mime = MIME_TYPES[ext] || 'application/octet-stream';

    if (ext === '.html') {
      fs.readFile(filePath, 'utf8', (readErr, html) => {
        if (readErr) {
          res.writeHead(500);
          return res.end('Server error');
        }
        const injected = html.replace('</body>', LIVE_RELOAD_SNIPPET + '</body>');
        res.writeHead(200, {
          'Content-Type': mime,
          'Cache-Control': 'no-store'
        });
        res.end(injected);
      });
      return;
    }

    res.writeHead(200, {
      'Content-Type': mime,
      'Cache-Control': 'no-store'
    });
    fs.createReadStream(filePath).pipe(res);
  });
});

let reloadTimer = null;
function triggerReload(filename) {
  clearTimeout(reloadTimer);
  reloadTimer = setTimeout(() => {
    console.log(`[LiveReload] Changed: ${filename} -> reloading ${sseClients.size} client(s)`);
    for (const client of sseClients) {
      client.write('data: reload\n\n');
    }
  }, 150);
}

['index.html', 'css', 'js'].forEach(target => {
  const full = path.join(ROOT, target);
  if (fs.existsSync(full)) {
    fs.watch(full, { recursive: true }, (_event, fname) => {
      triggerReload(fname || target);
    });
  }
});

function getLanIPs() {
  const ips = [];
  const ifaces = os.networkInterfaces();
  for (const list of Object.values(ifaces)) {
    for (const info of list || []) {
      if (info.family === 'IPv4' && !info.internal) {
        ips.push(info.address);
      }
    }
  }
  return ips;
}

server.listen(PORT, '0.0.0.0', () => {
  console.log('======================================================');
  console.log(' PMG201c Real-Time Server dang chay!');
  console.log(` - Tren may nay : http://localhost:${PORT}`);
  getLanIPs().forEach(ip => {
    console.log(` - Dien thoai/Wi-Fi cung mang : http://${ip}:${PORT}`);
  });
  console.log(' - De mo cong Internet (chia se cho ban be ben ngoai):');
  console.log(`   ssh -o StrictHostKeyChecking=no -R 80:localhost:${PORT} nokey@localhost.run`);
  console.log('======================================================');
});
