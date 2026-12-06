const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('pet', {
  setIgnore: (v) => ipcRenderer.send('set-ignore', v),
  moveBy: (dx, dy) => ipcRenderer.send('move-by', dx, dy),
  quit: () => ipcRenderer.send('quit'),
  onFullscreen: (cb) => ipcRenderer.on('fullscreen', (_e, v) => cb(v)),
  onSpeak: (cb) => ipcRenderer.on('speak', cb),
});
