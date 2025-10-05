let isLocked = false;

document.getElementById('lockBtn').addEventListener('click', () => {
  isLocked = !isLocked;
  window.electronAPI.toggleClickthrough(isLocked);
  document.getElementById('lockBtn').textContent = isLocked ? '🔓' : '🔒';
});

document.getElementById('minimizeBtn').addEventListener('click', () => {
  window.close();
});

document.getElementById('settingsBtn').addEventListener('click', () => {
  window.electronAPI.openSettings();
});

// Game state management
let currentGameState = {
  inGame: false,
  summoner: null,
  round: null
};

// Poll for game state
async function checkGameState() {
  try {
    // This will call your Riot API wrapper
    const gameData = await fetchCurrentGame();
    
    if (gameData) {
      updateUI(gameData);
    } else {
      updateUINoGame();
    }
  } catch (error) {
    console.error('Error checking game state:', error);
  }
}

function updateUI(gameData) {
  document.getElementById('gameStatus').textContent = 'In Game';
  document.getElementById('gameStatus').style.background = 'rgba(0, 200, 100, 0.3)';
  
  document.getElementById('summonerName').textContent = gameData.summonerName || '-';
  document.getElementById('roundInfo').textContent = `Stage ${gameData.stage || '?'}`;
  
  // Add your recommendations logic here
  document.getElementById('recsContent').innerHTML = `
    <p>✨ Recommended: ${gameData.recommendedComp || 'Loading...'}</p>
  `;
}

function updateUINoGame() {
  document.getElementById('gameStatus').textContent = 'Waiting for game...';
  document.getElementById('gameStatus').style.background = 'rgba(200, 100, 0, 0.3)';
  document.getElementById('summonerName').textContent = '-';
  document.getElementById('roundInfo').textContent = '-';
  document.getElementById('recsContent').textContent = 'No active game detected';
}

// Placeholder API call (implement in next step)
async function fetchCurrentGame() {
  // Will implement with Riot API
  return null;
}

// Poll every 5 seconds
setInterval(checkGameState, 5000);
checkGameState(); // Initial check