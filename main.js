const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const db = require('./database');

let loginWindow;
let homeWindow;

/* ---------- CREAR VENTANAS ---------- */

function createLoginWindow() {
  loginWindow = new BrowserWindow({
    width: 400,
    height: 300,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  loginWindow.loadFile('index.html');

  loginWindow.on('closed', () => {
    loginWindow = null;
  });
}

function createHomeWindow() {
  homeWindow = new BrowserWindow({
    width: 600,
    height: 400,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  homeWindow.loadFile('home.html');

  homeWindow.on('closed', () => {
    homeWindow = null;
  });
}

/* ---------- LOGIN ---------- */

ipcMain.handle('login', (event, data) => {
  const { username, password } = data;

  return new Promise((resolve) => {
    db.get(
      'SELECT * FROM users WHERE username = ? AND password = ?',
      [username, password],
      (err, row) => {
        if (row) {
          createHomeWindow();
          loginWindow.close();
          resolve(true);
        } else {
          resolve(false);
        }
      }
    );
  });
});

/* ---------- LOGOUT ---------- */

ipcMain.handle('logout', () => {
  if (homeWindow) {
    homeWindow.close();
  }

  createLoginWindow();
});

/* ---------- APP ---------- */

app.whenReady().then(createLoginWindow);
