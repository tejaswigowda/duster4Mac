
const { app } = require('electron')
const { spawn } = require('child_process');
let pythonProcess = null;

const WindowManager = require('./Scripts/WindowManager.js');

//Main Object responsible for managing the electron windows is created
 windowManager = new WindowManager();

//Called when Electron is ready
//This creates the browser windows and tray in the menu bar

app.on('ready', () => {

  // cd to the directory containing the Python executable
  const path = require('path');
  // Use process.resourcesPath for packaged, app.getAppPath() for dev
  let isDev = !app.isPackaged;
  let dust3rPath = isDev
    ? path.join(app.getAppPath(), 'dust3r')
    : path.join(process.resourcesPath, 'dust3r');
  let demoExe = isDev
    ? path.join(dust3rPath, 'dist', 'demo', 'demo')
    : path.join(dust3rPath, 'dist', 'demo', 'demo');
  let weightsPath = path.join(dust3rPath, 'checkpoints', 'DUSt3R_ViTLarge_BaseDecoder_512_dpt.pth');
  pythonProcess = spawn(demoExe, [
    '--weights', weightsPath,
    '--device', 'mps',
    '--server_port', '9234'
  ], {
    env: { ...process.env, PYTORCH_ENABLE_MPS_FALLBACK: '1' },
    stdio: 'inherit'
  });
  windowManager.createUI();
  // Wait for the server to be up, then load the main app URL
  waitForServerAndLoadApp();
});

function waitForServerAndLoadApp() {
  const http = require('http');
  const url = 'http://127.0.0.1:9234/';
  const tryLoad = () => {
    http.get(url, res => {
      if (res.statusCode === 200) {
        windowManager.loadMainAppUrl();
      } else {
        setTimeout(tryLoad, 1000);
      }
    }).on('error', () => {
      setTimeout(tryLoad, 1000);
    });
  };
  tryLoad();
}

//When all windows are closed

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  if (pythonProcess) {
    pythonProcess.kill();
  }
});





