const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const PORT = parseInt(process.env.PANEL_PORT || '3000', 10);
const BOT_DIR = path.join(__dirname, '..');
const DASHBOARD_PATH = path.join(__dirname, '..', 'public', 'dashboard.html');
const REPORTS_FILE = path.join(BOT_DIR, 'data', 'reports.json');

let child = null;
let logs = [];
let reports = [];

function appendLog(text) {
  const lines = text.toString().split('\n').filter((l) => l.trim().length > 0);
  for (const l of lines) logs.push(l);
  if (logs.length > 300) logs = logs.slice(-300);
}

function readBody(req, callback) {
  let body = '';
  req.on('data', (c) => (body += c));
  req.on('end', () => callback(body));
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const pathname = url.pathname;

  if (req.method === 'GET' && (pathname === '/' || pathname === '/dashboard')) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return fs.createReadStream(DASHBOARD_PATH).pipe(res);
  }

  if (req.method === 'GET' && pathname === '/api/status') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ running: !!child, pid: child ? child.pid : null }));
  }

  if (req.method === 'GET' && pathname === '/api/logs') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ logs }));
  }

  if (req.method === 'GET' && pathname === '/api/reports') {
    try {
      const data = fs.existsSync(REPORTS_FILE) ? JSON.parse(fs.readFileSync(REPORTS_FILE, 'utf8')) : [];
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ reports: data }));
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: String(e) }));
    }
  }

  if (req.method === 'POST' && pathname === '/api/start') {
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', () => {
      try {
        const data = JSON.parse(body || '{}');
        const env = { ...process.env };

        if (data.videoId) env.VIDEOS = data.videoId;
        if (data.totalViews) env.TOTAL_VIEWS = String(data.totalViews);
        if (data.liveDuration) env.LIVE_DURATION = String(data.liveDuration);
        if (data.concurrentViews) env.CONCURRENT_VIEWS = String(data.concurrentViews);
        if (data.likes !== undefined) env.LIKES = String(data.likes);
        if (data.comments !== undefined) env.COMMENTS = String(data.comments);
        if (data.report !== undefined) env.REPORT = String(data.report);
        if (data.headless !== undefined) env.HEADLESS = String(data.headless);

        if (child) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ ok: false, error: 'Já existe um bot rodando.' }));
        }

        child = spawn('node', ['src/index.js'], { cwd: BOT_DIR, env });
        child.stdout.on('data', (d) => appendLog(d.toString()));
        child.stderr.on('data', (d) => appendLog(d.toString()));
        child.on('exit', (code) => {
          if (child && child.pid === child.pid) child = null;
          appendLog(`\n[Bot encerrado com código ${code}]`);
        });

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true }));
      } catch (e) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: String(e) }));
      }
    });
    return;
  }

  if (req.method === 'POST' && pathname === '/api/stop') {
    if (child) {
      child.kill();
      child = null;
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true }));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(PORT, () => {
  console.log(`Painel do YouTube Views Bot rodando em http://localhost:${PORT}`);
});
