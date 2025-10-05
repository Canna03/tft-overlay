const fs = require('fs');
const path = require('path');

class ConfigManager {
  constructor() {
    this.configPath = path.join(__dirname, '../../config.json');
    this.config = this.load();
  }

  load() {
    try {
      if (!fs.existsSync(this.configPath)) {
        // Create default config if it doesn't exist
        const defaultConfig = {
          riot: {
            apiKey: '',
            region: 'na1'
          },
          app: {
            summonerName: '',
            autoStart: false,
            overlayPosition: { x: 0, y: 0 },
            theme: 'dark'
          }
        };
        this.save(defaultConfig);
        return defaultConfig;
      }

      const data = fs.readFileSync(this.configPath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error loading config:', error);
      return null;
    }
  }

  save(config = this.config) {
    try {
      fs.writeFileSync(
        this.configPath,
        JSON.stringify(config, null, 2),
        'utf8'
      );
      this.config = config;
      return true;
    } catch (error) {
      console.error('Error saving config:', error);
      return false;
    }
  }

  get(key) {
    const keys = key.split('.');
    let value = this.config;
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    return value;
  }

  set(key, value) {
    const keys = key.split('.');
    let obj = this.config;
    
    for (let i = 0; i < keys.length - 1; i++) {
      if (!obj[keys[i]]) {
        obj[keys[i]] = {};
      }
      obj = obj[keys[i]];
    }
    
    obj[keys[keys.length - 1]] = value;
    this.save();
  }

  getApiKey() {
    return this.get('riot.apiKey');
  }

  getRegion() {
    return this.get('riot.region') || 'na1';
  }

  getSummonerName() {
    return this.get('app.summonerName');
  }

  isConfigValid() {
    const apiKey = this.getApiKey();
    return apiKey && apiKey !== '' && apiKey !== 'YOUR_RIOT_API_KEY_HERE';
  }
}

module.exports = new ConfigManager();