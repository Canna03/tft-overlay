let currentConfig = {};

// Load existing config
async function loadSettings() {
  currentConfig = await window.electronAPI.getConfig();
  
  document.getElementById('apiKey').value = currentConfig.riot?.apiKey || '';
  document.getElementById('region').value = currentConfig.riot?.region || 'na1';
  document.getElementById('summonerName').value = currentConfig.app?.summonerName || '';
  document.getElementById('autoStart').checked = currentConfig.app?.autoStart || false;
  document.getElementById('theme').value = currentConfig.app?.theme || 'dark';
}

// Save settings
document.getElementById('saveBtn').addEventListener('click', async () => {
  const newConfig = {
    riot: {
      apiKey: document.getElementById('apiKey').value.trim(),
      region: document.getElementById('region').value
    },
    app: {
      summonerName: document.getElementById('summonerName').value.trim(),
      autoStart: document.getElementById('autoStart').checked,
      overlayPosition: currentConfig.app?.overlayPosition || { x: 0, y: 0 },
      theme: document.getElementById('theme').value
    }
  };

  // Validate
  if (!newConfig.riot.apiKey) {
    showStatus('Please enter an API key', 'error');
    return;
  }

  if (!newConfig.app.summonerName) {
    showStatus('Please enter your Riot ID', 'error');
    return;
  }

  // Validate Riot ID format
  if (!newConfig.app.summonerName.includes('#')) {
    showStatus('Riot ID must be in format: GameName#TagLine', 'error');
    return;
  }

  const success = await window.electronAPI.saveConfig(newConfig);
  
  if (success) {
    showStatus('Settings saved successfully!', 'success');
    setTimeout(() => {
      window.electronAPI.settingsSaved();
    }, 1000);
  } else {
    showStatus('Error saving settings', 'error');
  }
});

// Test API connection
document.getElementById('testBtn').addEventListener('click', async () => {
  const apiKey = document.getElementById('apiKey').value.trim();
  const region = document.getElementById('region').value;
  const summonerName = document.getElementById('summonerName').value.trim();

  if (!apiKey || !summonerName) {
    showStatus('Please enter API key and Riot ID', 'error');
    return;
  }

  if (!summonerName.includes('#')) {
    showStatus('Riot ID must be in format: GameName#TagLine', 'error');
    return;
  }

  showStatus('Testing connection...', 'info');

  try {
    const result = await window.electronAPI.testApiConnection({
      apiKey,
      region,
      summonerName
    });

    if (result.success) {
      showStatus(`✓ Connected! Found: ${result.summoner.name}`, 'success');
    } else {
      showStatus(`✗ ${result.error}`, 'error');
    }
  } catch (error) {
    showStatus('Connection failed: ' + error.message, 'error');
  }
});

// Open Riot Developer site
document.getElementById('riotDevLink').addEventListener('click', (e) => {
  e.preventDefault();
  require('electron').shell.openExternal('https://developer.riotgames.com/');
});

function showStatus(message, type) {
  const statusEl = document.getElementById('status');
  statusEl.textContent = message;
  statusEl.className = `status ${type}`;
  statusEl.classList.remove('hidden');

  if (type === 'success' || type === 'error') {
    setTimeout(() => {
      statusEl.classList.add('hidden');
    }, 3000);
  }
}

// Load settings on startup
loadSettings();