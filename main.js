const { app, BrowserWindow, screen, ipcMain } = require('electron');
const path = require('path');
const configManager = require('./src/utils/configManager');
const RiotAPI = require('./src/api/riotAPI');

let overlayWindow;
let settingsWindow;

function createOverlay() {
  // Check if API key is configured
  if (!configManager.isConfigValid()) {
    createSettingsWindow();
    return;
  }

  const { width, height } = screen.getPrimaryDisplay().workAreaSize;
  const savedPosition = configManager.get('app.overlayPosition');

  overlayWindow = new BrowserWindow({
    width: 400,
    height: 600,
    x: savedPosition.x || width - 420,
    y: savedPosition.y || 20,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: true,
    resizable: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  overlayWindow.loadFile('src/overlay.html');

  // Save position on move
  overlayWindow.on('moved', () => {
    const [x, y] = overlayWindow.getPosition();
    configManager.set('app.overlayPosition', { x, y });
  });
}

function createSettingsWindow() {
  settingsWindow = new BrowserWindow({
    width: 500,
    height: 600,
    resizable: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  settingsWindow.loadFile('src/settings.html');
  settingsWindow.setMenu(null);

  settingsWindow.on('closed', () => {
    settingsWindow = null;
  });
}

// IPC Handlers for config
ipcMain.handle('get-config', () => {
  return configManager.config;
});

ipcMain.handle('save-config', (event, newConfig) => {
  return configManager.save(newConfig);
});

ipcMain.handle('get-config-value', (event, key) => {
  return configManager.get(key);
});

ipcMain.handle('set-config-value', (event, key, value) => {
  configManager.set(key, value);
  return true;
});

ipcMain.handle('test-api-connection', async (event, { apiKey, region, summonerName }) => {
  try {
    // Temporarily update config for testing
    const tempConfig = configManager.config;
    tempConfig.riot.apiKey = apiKey;
    tempConfig.riot.region = region;
    
    const result = await RiotAPI.testConnection(summonerName);
    return result;
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.on('open-settings', () => {
  if (!settingsWindow) {
    createSettingsWindow();
  } else {
    settingsWindow.focus();
  }
});

ipcMain.on('settings-saved', () => {
  if (settingsWindow) {
    settingsWindow.close();
  }
  
  // Restart overlay with new settings
  if (overlayWindow) {
    overlayWindow.close();
  }
  createOverlay();
});

app.whenReady().then(() => {
  createOverlay();
});