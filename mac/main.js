// «Тишина» для macOS: та же игра, что в APK, в окне Electron.
// Файлы игры лежат в ./game и отдаются по app://tishina/… (как appassets в Android), чтобы работали fetch, localStorage и звук.
const { app, BrowserWindow, protocol, net, Menu, shell } = require('electron');
const path = require('path');
const { pathToFileURL } = require('url');
const fs = require('fs');
const { Readable } = require('stream');
const MIME = { mp3: 'audio/mpeg', ogg: 'audio/ogg', wav: 'audio/wav', m4a: 'audio/mp4', mp4: 'video/mp4', webm: 'video/webm' };
const ROOT = path.join(__dirname, 'game');

protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true } }]);
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
app.commandLine.appendSwitch('ignore-gpu-blocklist');

function win() {
  const w = new BrowserWindow({ width: 1440, height: 900, minWidth: 800, minHeight: 500, backgroundColor: '#000000', title: 'Тишина', autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, backgroundThrottling: false } });
  w.loadURL('app://tishina/index.html');
  w.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  w.webContents.on('before-input-event', (e, i) => {
    if (i.type !== 'keyDown') return;
    if (i.key === 'F11' || (i.meta && i.control && i.key.toLowerCase() === 'f')) { w.setFullScreen(!w.isFullScreen()); e.preventDefault(); }
  });
}

app.whenReady().then(() => {
  protocol.handle('app', (req) => {
    const u = new URL(req.url);
    let p = path.normalize(path.join(ROOT, decodeURIComponent(u.pathname)));
    if (!p.startsWith(ROOT)) return new Response('no', { status: 403 });
    // звук и видео — с поддержкой Range, чтобы работала перемотка (песня в концовке стартует с припева)
    const ext = path.extname(p).slice(1).toLowerCase(), rg = req.headers.get('range');
    if (MIME[ext] && fs.existsSync(p)) {
      const size = fs.statSync(p).size; let a = 0, b = size - 1, st = 200;
      const m = rg && /bytes=(\d*)-(\d*)/.exec(rg);
      if (m) { if (m[1]) a = +m[1]; if (m[2]) b = Math.min(size - 1, +m[2]); if (!m[1] && m[2]) { a = size - +m[2]; b = size - 1; } st = 206; }
      const h = { 'Content-Type': MIME[ext], 'Accept-Ranges': 'bytes', 'Content-Length': String(b - a + 1) };
      if (st === 206) h['Content-Range'] = 'bytes ' + a + '-' + b + '/' + size;
      return new Response(Readable.toWeb(fs.createReadStream(p, { start: a, end: b })), { status: st, headers: h });
    }
    return net.fetch(pathToFileURL(p).toString());
  });
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { label: 'Тишина', submenu: [{ role: 'about', label: 'О программе' }, { type: 'separator' }, { role: 'hide', label: 'Скрыть' }, { role: 'quit', label: 'Выйти' }] },
    { label: 'Вид', submenu: [{ role: 'togglefullscreen', label: 'Во весь экран' }, { role: 'reload', label: 'Перезагрузить' }, { role: 'resetZoom' }, { role: 'zoomIn' }, { role: 'zoomOut' }] },
    { label: 'Окно', submenu: [{ role: 'minimize', label: 'Свернуть' }, { role: 'close', label: 'Закрыть' }] },
  ]));
  win();
});
app.on('window-all-closed', () => app.quit());
