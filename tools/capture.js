// 產生 README 用的實機畫面：以透明視窗逐格擷取桌寵本身（不含你的桌面內容）
// 用法：npx electron tools/capture.js <輸出資料夾>
const { app, BrowserWindow } = require('electron');
const path = require('path');
const fs = require('fs');
const out = path.resolve(process.argv[2] || 'frames');
const SCALE = require('../lines.json').scale || 0.8;
const W = Math.round(527 * SCALE), H = Math.round(469 * SCALE);
const sleep = ms => new Promise(r => setTimeout(r, ms));

app.whenReady().then(async () => {
  fs.mkdirSync(out, { recursive: true });
  const win = new BrowserWindow({
    width: W, height: H, x: 40, y: 40, transparent: true, frame: false, hasShadow: false,
    webPreferences: { preload: path.join(__dirname, '..', 'preload.js'), backgroundThrottling: false },
  });
  await win.loadFile(path.join(__dirname, '..', 'index.html'));
  await sleep(800);
  const run = js => win.webContents.executeJavaScript(js);
  const t0 = Date.now();
  const script = [
    [1000, 'speak(LINES[1])'],
    [2600, 'blink(); setTimeout(blink,170)'],
    [4200, 'speak(LINES[4])'],
    [6800, 'bubble.classList.remove("show")'],
    [7300, 'setFullscreen(true)'],
    [9500, 'setFullscreen(false)'],
  ];
  let si = 0, n = 0; const times = [];
  while (Date.now() - t0 < 11500) {
    const t = Date.now() - t0;
    while (si < script.length && t >= script[si][0]) { run(script[si][1]); si++; }
    const img = await win.webContents.capturePage();
    fs.writeFileSync(path.join(out, `f${String(n).padStart(4, '0')}.png`), img.toPNG());
    times.push(t); n++;
  }
  fs.writeFileSync(path.join(out, 'times.json'), JSON.stringify(times));
  app.quit();
});
