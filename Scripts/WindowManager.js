const {app, BrowserWindow, nativeImage} = require('electron');
const helper = require('./HelperFunctions.js');
const path = require('path');

class WindowManager {
  constructor() {
    //Iconpaht different in Build
    // Use absolute path and higher-res icon for better compatibility
    let imgFile = helper.isDev() ? 'Icon@2x.png' : 'Icon.png';
    let imgPath = helper.isDev() 
      ? path.join(__dirname, '../Assets', imgFile)
      : path.join(process.resourcesPath, imgFile);
    this.icon = nativeImage.createFromPath(imgPath);
    // Optionally, set a fallback if icon is empty
    if (this.icon.isEmpty()) {
      this.icon = nativeImage.createFromPath(path.join(__dirname, '../Assets', 'Icon.png'));
    }
  }

  //Creates only the main window, no tray
  createUI() {
    this.createMainWindow();
  }

  createMainWindow() {
    this.win = new BrowserWindow({
      width: 800,
      height: 600,
      show: true,
      webPreferences: {
        nodeIntegration: true,
        plugins: true
      }
    });
    // Show loading screen first
    this.win.loadFile('loading.html');
    //When closing Windows
    this.win.on('closed', () => {
      this.win = null;
    });
  }


  loadMainAppUrl() {
    if (this.win) {
      this.win.loadURL('http://127.0.0.1:9234/');
    }
  }
}

// Tray and window toggling logic removed for regular app mode

module.exports = WindowManager;