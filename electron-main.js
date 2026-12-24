const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

function openExternal(url) {
  if (/^(https?|mailto|tel):/i.test(url)) {
    shell.openExternal(url).catch(error => {
      console.error('Failed to open external URL:', error);
    });
  }
}

function createWindow() {
  const iconPath = path.join(
    __dirname,
    'assets',
    'photos',
    process.platform === 'win32' ? 'app_icon.ico' : 'app_icon.png'
  );

  const window = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 360,
    minHeight: 640,
    autoHideMenuBar: true,
    backgroundColor: '#1a1a1a',
    icon: iconPath,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true
    }
  });

  window.loadFile(path.join(__dirname, 'app', 'www', 'index.html'));

  window.webContents.setWindowOpenHandler(({ url }) => {
    openExternal(url);
    return { action: 'deny' };
  });

  window.webContents.on('will-navigate', (event, url) => {
    const appUrl = `file://${path.join(__dirname, 'app', 'www', 'index.html').replace(/\\/g, '/')}`;

    if (url.startsWith(appUrl)) {
      return;
    }

    event.prevent();
    openExternal(url);
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
