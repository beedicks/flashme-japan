/**
 * FlashMe Japan - Japanese Symbol Codex Reference View
 * Provides complete interactive searchable catalog for Hiragana, Katakana, and Beginner N5/N4 Kanji,
 * printable cheat sheet engine, custom CSV/JSON deck importer, and etymological mnemonic inspector.
 */

import { HIRAGANA_DATA } from '../data/hiragana.js';
import { KATAKANA_DATA } from '../data/katakana.js';
import { KANJI_DATA } from '../data/kanji.js';
import { audio } from '../utils/audio.js';

export class CodexView {
  constructor(container, srsEngine, onImportCustomItems) {
    this.container = container;
    this.srs = srsEngine;
    this.onImportCustomItems = onImportCustomItems;

    this.allSymbols = [...HIRAGANA_DATA, ...KATAKANA_DATA, ...KANJI_DATA];
    this.activeCategory = 'all';
    this.searchQuery = '';
    this.selectedSymbol = null;

    this.render();
    this.attachEventListeners();
    this.filterAndRenderGrid();
  }

  render() {
    this.container.innerHTML = `
      <div class="codex-layout">
        <!-- Codex Header & Search Controls -->
        <div class="codex-header card-box">
          <div class="codex-title-area" style="display: flex; align-items: center; justify-content: space-between;">
            <div>
              <h2>Japanese Symbol Codex</h2>
              <p class="codex-subtitle">Comprehensive reference catalog for Hiragana, Katakana, and JLPT N5/N4 Kanji.</p>
            </div>
            <div style="display: flex; gap: 8px;">
              <button class="btn btn-secondary" id="btn-print-codex" title="Print Paper Cheat Sheet or Export PDF">
                🖨️ Print Cheat Sheet
              </button>
              <button class="btn btn-primary" id="btn-import-custom-deck" title="Import Custom CSV or JSON Deck">
                📥 Import Custom Deck
              </button>
              <input type="file" id="file-import-custom" class="hidden" accept=".csv, .json" />
            </div>
          </div>

          <!-- Category Tabs -->
          <div class="codex-tabs">
            <button class="tab-btn active" data-cat="all">All Symbols (${this.allSymbols.length})</button>
            <button class="tab-btn" data-cat="hiragana">あ Hiragana (${HIRAGANA_DATA.length})</button>
            <button class="tab-btn" data-cat="katakana">ア Katakana (${KATAKANA_DATA.length})</button>
            <button class="tab-btn" data-cat="kanji-n5">日 Kanji N5 (${KANJI_DATA.filter(k=>k.jlpt==='N5').length})</button>
            <button class="tab-btn" data-cat="kanji-n4">食 Kanji N4 (${KANJI_DATA.filter(k=>k.jlpt==='N4').length})</button>
          </div>

          <!-- Search Bar -->
          <div class="codex-search-row">
            <input 
              type="text" 
              id="codex-search-input" 
              class="search-input" 
              placeholder="Search by Symbol, Romaji (e.g. 'mizu'), English Meaning ('water'), or Onyomi/Kunyomi..."
            />
            <span class="search-count" id="codex-count-badge">Showing 0 symbols</span>
          </div>
        </div>

        <!-- Symbol Grid Container -->
        <div class="codex-grid" id="codex-symbol-grid"></div>

        <!-- Detailed Character Modal Inspector -->
        <div class="modal-overlay hidden" id="codex-modal-overlay">
          <div class="codex-modal card-box">
            <button class="modal-close-btn" id="btn-modal-close">✕</button>
            <div class="modal-content" id="codex-modal-content"></div>
          </div>
        </div>
      </div>
    `;
  }

  attachEventListeners() {
    // Search input
    const searchInput = document.getElementById('codex-search-input');
    searchInput.addEventListener('input', (e) => {
      this.searchQuery = e.target.value.trim().toLowerCase();
      this.filterAndRenderGrid();
    });

    // Tab buttons
    const tabBtns = this.container.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeCategory = btn.dataset.cat;
        this.filterAndRenderGrid();
      });
    });

    // Print Button
    document.getElementById('btn-print-codex').addEventListener('click', () => {
      window.print();
    });

    // Custom Deck Import Button
    const customFileInput = document.getElementById('file-import-custom');
    document.getElementById('btn-import-custom-deck').addEventListener('click', () => {
      customFileInput.click();
    });

    customFileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        this.handleCustomFileImport(e.target.files[0]);
      }
    });

    // Modal Close
    document.getElementById('btn-modal-close').addEventListener('click', () => {
      this.closeModal();
    });

    document.getElementById('codex-modal-overlay').addEventListener('click', (e) => {
      if (e.target.id === 'codex-modal-overlay') {
        this.closeModal();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.closeModal();
    });
  }

  handleCustomFileImport(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target.result;
        let items = [];
        if (file.name.endsWith('.json')) {
          const parsed = JSON.parse(text);
          items = Array.isArray(parsed) ? parsed : (parsed.items || []);
        } else {
          // CSV Parser (symbol, romaji, meaning, type)
          const lines = text.split('\n');
          lines.forEach((line, idx) => {
            const parts = line.split(',').map(p => p.trim());
            if (parts.length >= 3 && parts[0] && parts[0] !== 'symbol') {
              items.push({
                id: `custom_${idx}_${Date.now()}`,
                symbol: parts[0],
                type: parts[3] || 'custom',
                romaji: parts[1],
                meanings: [parts[2]]
              });
            }
          });
        }

        if (items.length === 0) {
          alert('No valid entries were found in the imported file.');
          return;
        }

        this.allSymbols.push(...items);
        this.filterAndRenderGrid();
        alert(`Successfully imported ${items.length} custom vocabulary cards!`);

        if (this.onImportCustomItems) {
          this.onImportCustomItems(items);
        }
      } catch (err) {
        alert(`Import Error: ${err.message}`);
      }
    };
    reader.readAsText(file);
  }

  filterAndRenderGrid() {
    let filtered = this.allSymbols;

    if (this.activeCategory === 'hiragana') {
      filtered = filtered.filter(s => s.type === 'hiragana');
    } else if (this.activeCategory === 'katakana') {
      filtered = filtered.filter(s => s.type === 'katakana');
    } else if (this.activeCategory === 'kanji-n5') {
      filtered = filtered.filter(s => s.type === 'kanji' && s.jlpt === 'N5');
    } else if (this.activeCategory === 'kanji-n4') {
      filtered = filtered.filter(s => s.type === 'kanji' && s.jlpt === 'N4');
    }

    if (this.searchQuery) {
      filtered = filtered.filter(item => {
        const symbolMatch = item.symbol.includes(this.searchQuery);
        const romajiMatch = item.romaji && item.romaji.toLowerCase().includes(this.searchQuery);
        const meaningMatch = item.meanings && item.meanings.some(m => m.toLowerCase().includes(this.searchQuery));
        const onyomiMatch = item.onyomi && item.onyomi.some(o => o.toLowerCase().includes(this.searchQuery));
        const kunyomiMatch = item.kunyomi && item.kunyomi.some(k => k.toLowerCase().includes(this.searchQuery));
        return symbolMatch || romajiMatch || meaningMatch || onyomiMatch || kunyomiMatch;
      });
    }

    document.getElementById('codex-count-badge').textContent = `Showing ${filtered.length} symbols`;

    const gridEl = document.getElementById('codex-symbol-grid');
    if (filtered.length === 0) {
      gridEl.innerHTML = `<div class="empty-grid-msg">No symbols matching "${this.searchQuery}" were found.</div>`;
      return;
    }

    gridEl.innerHTML = filtered.map(item => {
      const stats = this.srs.getItemStats(item.id);
      const mainReading = item.romaji || (item.kunyomi ? item.kunyomi[0] : (item.onyomi ? item.onyomi[0] : ''));
      const mainMeaning = item.meanings ? item.meanings[0] : '';

      return `
        <div class="codex-card card-box" data-id="${item.id}">
          <div class="codex-card-top">
            <span class="codex-type-badge">${item.type.toUpperCase()}${item.jlpt ? ' ' + item.jlpt : ''}</span>
            <span class="codex-srs-dot box-${stats.box}" title="SRS Stage: ${this.srs.getBoxLabel(stats.box)}"></span>
          </div>
          <div class="codex-symbol">${item.symbol}</div>
          <div class="codex-reading">${mainReading}</div>
          <div class="codex-meaning">${mainMeaning}</div>
        </div>
      `;
    }).join('');

    gridEl.querySelectorAll('.codex-card').forEach(cardEl => {
      cardEl.addEventListener('click', () => {
        const id = cardEl.dataset.id;
        const item = this.allSymbols.find(s => s.id === id);
        if (item) this.openDetailModal(item);
      });
    });
  }

  openDetailModal(item) {
    this.selectedSymbol = item;
    const stats = this.srs.getItemStats(item.id);
    const overlay = document.getElementById('codex-modal-overlay');
    const content = document.getElementById('codex-modal-content');

    const accuracy = stats.totalSeen > 0 ? Math.round((stats.correctCount / stats.totalSeen) * 100) : 0;

    content.innerHTML = `
      <div class="modal-header">
        <span class="badge badge-primary">${item.type.toUpperCase()}${item.jlpt ? ' ' + item.jlpt : ''}</span>
        <button class="btn-icon" id="btn-modal-audio" title="Play Audio">🔊 Play Speech</button>
      </div>

      <div class="modal-symbol-large">${item.symbol}</div>

      <div class="modal-details-grid">
        <div class="modal-detail-box">
          <span class="modal-label">Romaji / Reading</span>
          <span class="modal-value">${item.romaji || 'N/A'}</span>
        </div>
        <div class="modal-detail-box">
          <span class="modal-label">English Meanings</span>
          <span class="modal-value">${(item.meanings || []).join(', ')}</span>
        </div>
        ${item.onyomi ? `
          <div class="modal-detail-box">
            <span class="modal-label">Onyomi (Chinese)</span>
            <span class="modal-value">${item.onyomi.join(', ')}</span>
          </div>
        ` : ''}
        ${item.kunyomi ? `
          <div class="modal-detail-box">
            <span class="modal-label">Kunyomi (Japanese)</span>
            <span class="modal-value">${item.kunyomi.join(', ')}</span>
          </div>
        ` : ''}
        ${item.strokes ? `
          <div class="modal-detail-box">
            <span class="modal-label">Stroke Count</span>
            <span class="modal-value">${item.strokes} strokes</span>
          </div>
        ` : ''}
        ${item.radical ? `
          <div class="modal-detail-box">
            <span class="modal-label">Radical</span>
            <span class="modal-value">${item.radical}</span>
          </div>
        ` : ''}
      </div>

      <!-- Memory Mnemonic Reveal -->
      ${(item.mnemonic || item.components) ? `
        <div class="modal-sentence-box">
          <div class="modal-sentence-header">
            <span>💡 Memory Mnemonic & Components</span>
          </div>
          ${item.components ? `<div style="font-size:0.85rem; margin-bottom:4px;"><strong>Components:</strong> ${item.components.join(' + ')}</div>` : ''}
          <div style="font-size:0.9rem; color:var(--text-main);">${item.mnemonic || ''}</div>
        </div>
      ` : ''}

      <!-- Sample Context Sentence -->
      ${item.sentence ? `
        <div class="modal-sentence-box">
          <div class="modal-sentence-header">
            <span>Context Sentence</span>
            <button class="btn-icon btn-sm" id="btn-modal-sentence-audio">🔊 Play Sentence</button>
          </div>
          <div class="modal-sentence-jp">${item.sentence.japanese}</div>
          <div class="modal-sentence-reading">${item.sentence.reading}</div>
          <div class="modal-sentence-en">${item.sentence.english}</div>
        </div>
      ` : ''}

      <!-- Mastery & SRS Stats -->
      <div class="modal-mastery-box">
        <span class="mastery-title">Personal Retention Stats:</span>
        <div class="mastery-stats-row">
          <span>SRS Stage: <strong>Box ${stats.box} (${this.srs.getBoxLabel(stats.box)})</strong></span>
          <span>Accuracy: <strong>${accuracy}%</strong> (${stats.correctCount}/${stats.totalSeen})</span>
          <span>Avg Speed: <strong>${stats.avgResponseTimeMs ? (stats.avgResponseTimeMs/1000).toFixed(1) + 's' : 'N/A'}</strong></span>
        </div>
      </div>
    `;

    overlay.classList.remove('hidden');

    document.getElementById('btn-modal-audio').addEventListener('click', () => {
      audio.speakJapanese(item.symbol);
    });

    const btnSentAudio = document.getElementById('btn-modal-sentence-audio');
    if (btnSentAudio && item.sentence) {
      btnSentAudio.addEventListener('click', () => {
        audio.speakJapanese(item.sentence.japanese);
      });
    }

    audio.speakJapanese(item.symbol);
  }

  closeModal() {
    document.getElementById('codex-modal-overlay').classList.add('hidden');
  }
}
