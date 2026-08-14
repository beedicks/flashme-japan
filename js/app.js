/**
 * FlashMe Japan - Main Application Controller
 * Manages view routing, header updates, theme switching, and USB data persistence.
 */

import { SRSEngine } from './engine/srs.js';
import { GamificationEngine } from './engine/gamification.js';
import { FlashcardEngine } from './engine/flashcardEngine.js';
import { FlashcardView } from './views/flashcardView.js';
import { CodexView } from './views/codexView.js';
import { StatsView } from './views/statsView.js';
import { loadStoredData, saveStoredData, exportProgressToJSON, importProgressFromJSON } from './utils/storage.js';

class FlashMeApp {
  constructor() {
    this.savedData = loadStoredData() || {};

    this.srs = new SRSEngine(this.savedData.srs || {});
    this.game = new GamificationEngine(this.savedData.gamification || {});
    this.deck = new FlashcardEngine();

    // Attach all items to game for stats calculations
    this.game.allItems = this.deck.getAllItems();

    this.currentView = 'flashcards'; // 'flashcards', 'codex', 'stats'

    this.initUI();
    this.initViews();
    this.updateHeaderStats();
    this.applyTheme(this.savedData.theme || 'washi');
  }

  initUI() {
    // Navigation Buttons
    const navFlashcards = document.getElementById('nav-flashcards');
    const navCodex = document.getElementById('nav-codex');
    const navStats = document.getElementById('nav-stats');

    navFlashcards.addEventListener('click', () => this.switchView('flashcards'));
    navCodex.addEventListener('click', () => this.switchView('codex'));
    navStats.addEventListener('click', () => this.switchView('stats'));

    // USB Backup / Restore Buttons
    document.getElementById('btn-export-usb').addEventListener('click', () => {
      exportProgressToJSON(this.srs.exportData(), this.game.exportData());
    });

    const fileInput = document.getElementById('file-import-usb');
    document.getElementById('btn-import-usb').addEventListener('click', () => {
      fileInput.click();
    });

    fileInput.addEventListener('change', async (e) => {
      if (e.target.files && e.target.files[0]) {
        try {
          const data = await importProgressFromJSON(e.target.files[0]);
          alert('Progress successfully restored from USB backup file!');
          window.location.reload();
        } catch (err) {
          alert(`Import Error: ${err.message}`);
        }
      }
    });

    // Theme Selector
    const themeSelect = document.getElementById('theme-select');
    themeSelect.value = this.savedData.theme || 'washi';
    themeSelect.addEventListener('change', (e) => {
      this.applyTheme(e.target.value);
    });
  }

  initViews() {
    const flashcardContainer = document.getElementById('view-flashcards');
    const codexContainer = document.getElementById('view-codex');
    const statsContainer = document.getElementById('view-stats');

    this.flashcardView = new FlashcardView(
      flashcardContainer, 
      this.deck, 
      this.srs, 
      this.game, 
      () => this.onStatsUpdated()
    );

    this.codexView = new CodexView(
      codexContainer, 
      this.srs
    );

    this.statsView = new StatsView(
      statsContainer, 
      this.srs, 
      this.game,
      (problemItems) => {
        this.deck.loadCustomDeck(problemItems);
        this.switchView('flashcards');
      }
    );
  }

  onStatsUpdated() {
    this.updateHeaderStats();
    saveStoredData({
      srs: this.srs.exportData(),
      gamification: this.game.exportData(),
      theme: document.documentElement.dataset.theme || 'washi'
    });
  }

  updateHeaderStats() {
    const levelInfo = this.game.getLevelInfo();
    const nextLevelInfo = this.game.getNextLevelInfo();

    document.getElementById('header-rank-title').textContent = levelInfo.title;
    document.getElementById('header-streak-val').textContent = `${this.game.dailyStreak} d`;

    const xpCurrent = this.game.xp - levelInfo.xpRequired;
    const xpNeeded = nextLevelInfo.xpRequired - levelInfo.xpRequired;
    const pct = xpNeeded > 0 ? Math.min(100, Math.round((xpCurrent / xpNeeded) * 100)) : 100;

    document.getElementById('header-xp-fill').style.width = `${pct}%`;
  }

  switchView(viewName) {
    this.currentView = viewName;

    // Toggle Nav Buttons
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`nav-${viewName}`).classList.add('active');

    // Toggle View Containers
    document.querySelectorAll('.view-panel').forEach(panel => panel.classList.add('hidden'));
    document.getElementById(`view-${viewName}`).classList.remove('hidden');

    if (viewName === 'stats') {
      this.statsView.update();
    } else if (viewName === 'codex') {
      this.codexView.filterAndRenderGrid();
    }
  }

  applyTheme(themeName) {
    document.documentElement.dataset.theme = themeName;
    saveStoredData({
      srs: this.srs.exportData(),
      gamification: this.game.exportData(),
      theme: themeName
    });
  }
}

// Initialize application on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new FlashMeApp();
});
