const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // Overlay controls
  toggleClickthrough: (enabled) => {
    ipcRenderer.send('toggle-clickthrough', enabled);
  },
  
  // Config management
  getConfig: () => ipcRenderer.invoke('get-config'),
  saveConfig: (config) => ipcRenderer.invoke('save-config', config),
  getConfigValue: (key) => ipcRenderer.invoke('get-config-value', key),
  setConfigValue: (key, value) => ipcRenderer.invoke('set-config-value', key, value),
  
  // Windows
  openSettings: () => ipcRenderer.send('open-settings'),
  settingsSaved: () => ipcRenderer.send('settings-saved'),
  testApiConnection: (data) => ipcRenderer.invoke('test-api-connection', data)
});