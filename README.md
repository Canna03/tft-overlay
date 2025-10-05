# TFT Overlay

<div align="center">

![TFT Overlay](https://via.placeholder.com/800x400/1a1a2e/ffd700?text=TFT+Overlay)

**A customizable overlay application for Teamfight Tactics built with Electron**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Electron](https://img.shields.io/badge/Electron-27.0-blue.svg)](https://www.electronjs.org/)
[![Node](https://img.shields.io/badge/Node-16%2B-green.svg)](https://nodejs.org/)

</div>

## 📋 Table of Contents

- [Features](#-features)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Getting Your Riot API Key](#-getting-your-riot-api-key)
- [Configuration](#-configuration)
- [Usage](#-usage)
- [Development](#-development)
- [Building for Distribution](#-building-for-distribution)
- [Project Structure](#-project-structure)
- [Troubleshooting](#-troubleshooting)
- [FAQ](#-faq)
- [Contributing](#-contributing)
- [License](#-license)
- [Acknowledgments](#-acknowledgments)

---

## ✨ Features

- 🎮 **Real-time Game Detection** - Automatically detects when you're in a TFT game
- 📊 **Live Game Stats** - Displays current round, stage, and game information
- 🎯 **Team Comp Recommendations** - Shows optimal compositions based on current meta
- 🔒 **Lockable Overlay** - Toggle between interactive and click-through modes
- ⚙️ **Easy Configuration** - User-friendly settings panel for API key and preferences
- 🎨 **Customizable UI** - Dark theme with transparent overlay design
- 💾 **Position Memory** - Remembers overlay position between sessions
- 🔄 **Auto-updates** - (Coming soon) Automatic update notifications

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
  - Download from [nodejs.org](https://nodejs.org/)
  - Verify installation: `node --version`

- **npm** (comes with Node.js)
  - Verify installation: `npm --version`

- **Git** (optional, for cloning)
  - Download from [git-scm.com](https://git-scm.com/)

- **Riot Games API Key**
  - Required for accessing TFT data
  - See [Getting Your Riot API Key](#-getting-your-riot-api-key)

---

## 🚀 Installation

### Option 1: Clone from GitHub

```bash
# Clone the repository
git clone https://github.com/canna03/tft-overlay.git

# Navigate to project directory
cd tft-overlay

# Install dependencies
npm install