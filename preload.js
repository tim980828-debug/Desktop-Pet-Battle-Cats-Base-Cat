const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('pet', {
  setIgnore: (v) => ipcRenderer.send('set-ignore', v),
  showMenu: () => ipcRenderer.send('show-menu'),
  onSettings: (cb) => ipcRenderer.on('settings', (_e, s) => cb(s)),
  quit: () => ipcRenderer.send('quit'),
  onFullscreen: (cb) => ipcRenderer.on('fullscreen', (_e, v) => cb(v)),
  onSpeak: (cb) => ipcRenderer.on('speak', cb),
});
