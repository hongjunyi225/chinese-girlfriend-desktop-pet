const { app, BrowserWindow, ipcMain, screen, Tray, Menu, nativeImage, globalShortcut } = require('electron');
const path = require('path');
const fs = require('fs');

let win = null;
let tray = null;
let clickThrough = true;
let locked = false;

const WIN_W = 300;
const WIN_H = 540;

function createWindow() {
  const d = screen.getPrimaryDisplay();
  const wa = d.workArea;
  win = new BrowserWindow({
    width: WIN_W,
    height: WIN_H,
    x: Math.round(wa.x + wa.width * 0.72),
    y: Math.round(wa.y + wa.height - WIN_H - 10),
    transparent: true,
    frame: false,
    resizable: false,
    movable: true,
    minimizable: false,
    maximizable: false,
    fullscreenable: false,
    skipTaskbar: true,
    hasShadow: false,
    alwaysOnTop: true,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      backgroundThrottling: false
    }
  });

  win.setAlwaysOnTop(true, 'screen-saver');
  win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  win.setIgnoreMouseEvents(true, { forward: true });
  win.loadFile(path.join(__dirname, 'index.html'));
  win.once('ready-to-show', () => win.show());
  win.on('closed', () => { win = null; });
}

function buildTray() {
  const iconPath = path.join(__dirname, 'tray.png');
  let icon;
  try { icon = nativeImage.createFromPath(iconPath); } catch (e) { icon = nativeImage.createEmpty(); }
  tray = new Tray(icon);
  tray.setToolTip('小珺桌宠');
  const refresh = () => {
    tray.setContextMenu(Menu.buildFromTemplate([
      { label: '换动作', click: () => win && win.webContents.send('pet:action', 'next') },
      { label: '待机', click: () => win && win.webContents.send('pet:action', 'idle') },
      { label: '走路', click: () => win && win.webContents.send('pet:action', 'walk') },
      { label: '跑路', click: () => win && win.webContents.send('pet:action', 'run') },
      { label: '翻白眼', click: () => win && win.webContents.send('pet:action', 'face') },
      { label: '爬行', click: () => win && win.webContents.send('pet:action', 'crawl') },
      { label: '喂香肠', click: () => win && win.webContents.send('pet:action', 'eat') },
      { type: 'separator' },
      { label: clickThrough ? '鼠标穿透：开（点不中她）' : '鼠标穿透：关（可以拖她）', click: () => {
          clickThrough = !clickThrough;
          if (win) win.setIgnoreMouseEvents(clickThrough, { forward: true });
          refresh();
      }},
      { label: locked ? '位置锁定：开' : '位置锁定：关（走路时乱跑）', click: () => { locked = !locked; refresh(); } },
      { label: '回到屏幕右下角', click: () => {
          if (!win) return;
          const wa = screen.getDisplayMatching(win.getBounds()).workArea;
          win.setBounds({ x: Math.round(wa.x + wa.width - WIN_W - 20), y: Math.round(wa.y + wa.height - WIN_H - 10), width: WIN_W, height: WIN_H });
      }},
      { type: 'separator' },
      { label: '退出', click: () => { app.quit(); } }
    ]));
  };
  refresh();
  tray.on('double-click', () => win && win.show());
}

ipcMain.handle('pet:walk', (e, dx) => {
  if (!win) return { edge: null };
  if (locked) return { edge: null };
  const b = win.getBounds();
  const wa = screen.getDisplayMatching(b).workArea;
  let nx = b.x + dx;
  let edge = null;
  if (nx <= wa.x) { nx = wa.x; edge = 'left'; }
  if (nx + b.width >= wa.x + wa.width) { nx = wa.x + wa.width - b.width; edge = 'right'; }
  win.setBounds({ x: Math.round(nx), y: b.y, width: b.width, height: b.height });
  return { edge };
});

ipcMain.handle('pet:drag', (e, dx, dy) => {
  if (!win) return;
  const b = win.getBounds();
  win.setBounds({ x: Math.round(b.x + dx), y: Math.round(b.y + dy), width: b.width, height: b.height });
});

ipcMain.handle('pet:state', () => ({ clickThrough, locked }));

ipcMain.handle('pet:setClickThrough', (e, v) => {
  clickThrough = !!v;
  if (win) win.setIgnoreMouseEvents(clickThrough, { forward: true });
  return clickThrough;
});

app.whenReady().then(() => {
  createWindow();
  buildTray();
  globalShortcut.register('Control+Alt+J', () => {
    if (!win) return;
    clickThrough = !clickThrough;
    win.setIgnoreMouseEvents(clickThrough, { forward: true });
  });
  globalShortcut.register('Control+Alt+K', () => {
    if (win) win.webContents.send('pet:action', 'eat');
  });
  app.on('activate', () => { if (!win) createWindow(); });
});

app.on('window-all-closed', () => { app.quit(); });
app.on('will-quit', () => { globalShortcut.unregisterAll(); });
