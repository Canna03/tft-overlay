const axios = require('axios');
const configManager = require('../utils/configManager');

class RiotAPI {
  constructor() {
    this.updateFromConfig();
  }

  updateFromConfig() {
    this.apiKey = configManager.getApiKey();
    this.region = configManager.getRegion();
    this.baseURL = `https://${this.region}.api.riotgames.com`;
    this.accountBaseURL = `https://americas.api.riotgames.com`; // Account API uses americas for all regions
    this.headers = { 'X-Riot-Token': this.apiKey };
  }

  // Parse Riot ID into gameName and tagLine
  parseRiotId(riotId) {
    const parts = riotId.split('#');
    if (parts.length !== 2) {
      throw new Error('Invalid Riot ID format. Expected: GameName#TagLine');
    }
    return {
      gameName: parts[0],
      tagLine: parts[1]
    };
  }

  // Get PUUID from Riot ID using Account API
  async getPuuidFromRiotId(riotId) {
    this.updateFromConfig();
    
    try {
      const { gameName, tagLine } = this.parseRiotId(riotId);
      const response = await axios.get(
        `${this.accountBaseURL}/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`,
        { headers: this.headers }
      );
      return response.data.puuid;
    } catch (error) {
      console.error('Error fetching PUUID from Riot ID:', error.response?.status);
      throw error;
    }
  }

  // Get summoner data using PUUID
  async getSummonerByPuuid(puuid) {
    this.updateFromConfig();
    
    try {
      const response = await axios.get(
        `${this.baseURL}/tft/summoner/v1/summoners/by-puuid/${puuid}`,
        { headers: this.headers }
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching summoner by PUUID:', error.response?.status);
      throw error;
    }
  }

  // Updated method to get summoner by Riot ID (new system)
  async getSummonerByRiotId(riotId) {
    this.updateFromConfig();
    
    try {
      const puuid = await this.getPuuidFromRiotId(riotId);
      const summoner = await this.getSummonerByPuuid(puuid);
      return summoner;
    } catch (error) {
      console.error('Error fetching summoner by Riot ID:', error.response?.status);
      throw error;
    }
  }

  // Legacy method name for backward compatibility
  async getSummonerByName(summonerName) {
    return this.getSummonerByRiotId(summonerName);
  }

  async getCurrentGame(summonerId) {
    this.updateFromConfig();
    
    try {
      const response = await axios.get(
        `${this.baseURL}/tft/spectator/v5/active-games/by-summoner/${summonerId}`,
        { headers: this.headers }
      );
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        return null; // Not in game
      }
      console.error('Error fetching current game:', error.response?.status);
      throw error;
    }
  }

  // Test API connection
  async testConnection(riotId) {
    try {
      const summoner = await this.getSummonerByRiotId(riotId);
      return { success: true, summoner };
    } catch (error) {
      let errorMessage = 'Connection failed';
      
      if (error.response?.status === 403) {
        errorMessage = 'Invalid API Key';
      } else if (error.response?.status === 404) {
        errorMessage = 'Riot ID not found. Please check your GameName#TagLine format';
      } else if (error.message && error.message.includes('Invalid Riot ID format')) {
        errorMessage = error.message;
      }
      
      return { 
        success: false, 
        error: errorMessage
      };
    }
  }
}

module.exports = new RiotAPI();