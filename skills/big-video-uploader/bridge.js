// Big Video Uploader bridge: serves one folder to your own browser on 127.0.0.1:7799
// Usage: UPLOAD_DIR=/path/to/upload-queue node bridge.js
const http = require('http'), fs = require('fs'), path = require('path');
const DIR = path.resolve(process.env.UPLOAD_DIR || path.join(process.cwd(), 'upload-queue'));
const PORT = +(process.env.PORT || 7799);
const TYPES = { '.mp4': 'video/mp4', '.mov': 'video/quicktime', '.webm': 'video/webm', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };
fs.mkdirSync(DIR, { recursive: true });

http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Private-Network', 'true');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', '*');
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
  const u = new URL(req.url, 'http://x');
  if (u.pathname.startsWith('/q/')) {
    const name = path.basename(decodeURIComponent(u.pathname.slice(3)));   // no folders, no ../
    const file = path.join(DIR, name);
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); return res.end('not found'); }
    res.setHeader('Content-Type', TYPES[path.extname(name).toLowerCase()] || 'application/octet-stream');
    res.setHeader('Content-Length', fs.statSync(file).size);
    return fs.createReadStream(file).pipe(res);
  }
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  const files = fs.readdirSync(DIR).filter(f => TYPES[path.extname(f).toLowerCase()]);
  res.end(`Big Video Uploader bridge OK\nServing: ${DIR}\n\n` + files.map(f => '/q/' + f).join('\n'));
}).listen(PORT, '127.0.0.1', () => console.log(`Bridge on http://127.0.0.1:${PORT} serving ${DIR}`));
