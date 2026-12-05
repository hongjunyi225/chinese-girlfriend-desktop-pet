const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('petApi', {
  walk: (dx) => ipcRenderer.invoke('pet:walk', dx),
  drag: (dx, dy) => ipcRenderer.invoke('pet:drag', dx, dy),
  state: () => ipcRenderer.invoke('pet:state'),
  setClickThrough: (v) => ipcRenderer.invoke('pet:setClickThrough', v),
  onAction: (cb) => ipcRenderer.on('pet:action', (_e, name) => cb(name))
});
