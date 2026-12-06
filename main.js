const { app, BrowserWindow, Tray, Menu, screen, ipcMain, nativeImage } = require('electron');
const path = require('path');
const { spawn } = require('child_process');
let watcher;

let win, tray;
const SCALE = require('./lines.json').scale || 0.8;
const W = Math.round(527 * SCALE), H = Math.round(469 * SCALE);

app.whenReady().then(() => {
  const { workArea } = screen.getPrimaryDisplay();
  win = new BrowserWindow({
    width: W, height: H,
    x: workArea.x + workArea.width - W,
    y: workArea.y + workArea.height - H,
    transparent: true, frame: false, resizable: false, hasShadow: false,
    skipTaskbar: true, alwaysOnTop: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js') },
  });
  win.setAlwaysOnTop(true, 'screen-saver');
  win.loadFile('index.html');

  // 透明區域點擊穿透：只有貓與對話框接收滑鼠
  ipcMain.on('set-ignore', (_e, ignore) =>
    win.setIgnoreMouseEvents(ignore, { forward: true }));
  ipcMain.on('quit', () => app.quit());

  // 全螢幕偵測：常駐 PowerShell，狀態改變時輸出 1 / 0
  let lastFs = '0';
  win.webContents.on('did-finish-load', () => win.webContents.send('fullscreen', lastFs === '1'));
  watcher = spawn('powershell.exe', ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass',
    '-File', path.join(__dirname, 'fullscreen-watch.ps1')], { windowsHide: true });
  watcher.stdout.on('data', d => {
    const s = d.toString().trim().split(/\s+/).pop();
    if (s === '0' || s === '1') { lastFs = s; win.webContents.send('fullscreen', s === '1'); }
  });

  const icon = nativeImage.createFromDataURL(
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFUlEQVR42mP8z8Dwn4EIwDiqkL4KAcT9GO0U4BxoAAAAAElFTkSuQmCC');
  tray = new Tray(icon);
  tray.setToolTip('貓咪桌寵');
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: '說句話', click: () => win.webContents.send('speak') },
    { label: '重設位置', click: () => {
        const { workArea } = screen.getPrimaryDisplay();
        win.setPosition(workArea.x + workArea.width - W, workArea.y + workArea.height - H);
    } },
    { type: 'separator' },
    { label: '結束', click: () => app.quit() },
  ]));
});
app.on('will-quit', () => { if (watcher) watcher.kill(); });
app.on('window-all-closed', () => app.quit());
