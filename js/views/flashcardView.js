/**
 * FlashMe Japan - Flashcard View Controller
 * Features: Romaji IME, Sample Sentences, Interactive Drawing Pad, Audio-Only Listening Mode,
 * Kanji Memory Mnemonics, and 60-Second Arcade Blitz Time Attack Mode.
 */

import { romajiToHiragana } from '../engine/ime.js';
import { audio } from '../utils/audio.js';

export class FlashcardView {
  constructor(container, deckEngine, srsEngine, gamificationEngine, onUpdateGlobalStats) {
    this.container = container;
    this.deck = deckEngine;
    this.srs = srsEngine;
    this.game = gamificationEngine;
    this.onUpdateGlobalStats = onUpdateGlobalStats;

    this.cardStartTime = Date.now();
    this.isAnswered = false;
    this.lastAnswerResult = null;

    // Drawing Pad State
    this.isDrawingPadVisible = false;
    this.isDrawing = false;
    this.canvasCtx = null;

    // Arcade Blitz State
    this.isArcadeMode = false;
    this.arcadeTimeLeft = 60;
    this.arcadeScore = 0;
    this.arcadeTimerId = null;

    this.render();
    this.attachEventListeners();
    this.initCanvasDrawing();
    this.loadCurrentCard();
  }

  render() {
    this.container.innerHTML = `
      <div class="flashcard-layout">
        <!-- Deck Settings & Toggles Toolbar -->
        <div class="deck-toolbar card-box">
          <div class="toolbar-section">
            <span class="toolbar-label">Character Pools:</span>
            <label class="toggle-chip">
              <input type="checkbox" id="chk-hiragana" checked />
              <span>あ Hiragana</span>
            </label>
            <label class="toggle-chip">
              <input type="checkbox" id="chk-katakana" checked />
              <span>ア Katakana</span>
            </label>
            <label class="toggle-chip">
              <input type="checkbox" id="chk-kanji-n5" checked />
              <span>日 Kanji N5</span>
            </label>
            <label class="toggle-chip">
              <input type="checkbox" id="chk-kanji-n4" checked />
              <span>食 Kanji N4</span>
            </label>
          </div>

          <div class="toolbar-section">
            <span class="toolbar-label">Input Mode:</span>
            <select id="sel-test-mode" class="select-input">
              <option value="mixed">Mixed Practice</option>
              <option value="reading">Reading (Kana/Romaji)</option>
              <option value="meaning">English Meaning</option>
              <option value="listening">🎧 Audio-Only Listening</option>
            </select>

            <button class="btn btn-secondary btn-sm" id="btn-toggle-drawing" title="Practice Stroke Writing">
              ✏️ Drawing Pad
            </button>
            <button class="btn btn-warning btn-sm" id="btn-start-arcade" title="60-Second Speed Run Mode">
              ⚡ 60s Blitz
            </button>
          </div>
        </div>

        <!-- 60s Arcade Blitz Banner (Hidden by default) -->
        <div class="arcade-timer-banner hidden" id="arcade-banner">
          <div>
            <span class="hud-label">TIME REMAINING:</span>
            <span class="arcade-clock" id="val-arcade-clock">60s</span>
          </div>
          <div>
            <span class="hud-label">ARCADE SCORE:</span>
            <span class="arcade-score" id="val-arcade-score">0 pts</span>
          </div>
          <button class="btn btn-danger btn-sm" id="btn-quit-arcade">End Blitz</button>
        </div>

        <!-- Combo & Speed HUD Banner -->
        <div class="hud-banner" id="regular-hud">
          <div class="hud-stat" id="hud-combo">
            <span class="hud-icon">⚡</span>
            <span class="hud-value" id="val-combo">0x Combo</span>
          </div>
          <div class="hud-stat" id="hud-srs-box">
            <span class="hud-label">SRS Stage:</span>
            <span class="badge badge-srs" id="val-srs-box">Box 1 (New)</span>
          </div>
          <div class="hud-stat">
            <span class="hud-label">Session Accuracy:</span>
            <span class="hud-value" id="val-session-acc">0%</span>
          </div>
        </div>

        <!-- Main Interactive Flashcard -->
        <div class="flashcard-container">
          <div class="flashcard card-box" id="main-card">
            <div class="card-header">
              <span class="card-type-tag" id="card-type-tag">Hiragana</span>
              <button class="btn-icon" id="btn-audio-symbol" title="Play Pronunciation (Space)">
                🔊
              </button>
            </div>

            <!-- Big Symbol Display -->
            <div class="symbol-display" id="symbol-display">水</div>

            <!-- Interactive Stroke Drawing Pad Canvas -->
            <div class="drawing-pad-container hidden" id="drawing-pad-container">
              <canvas id="stroke-canvas" width="280" height="180" class="drawing-canvas"></canvas>
              <div class="canvas-controls">
                <button class="btn btn-secondary btn-sm" id="btn-clear-canvas">Clear Canvas</button>
                <span class="toolbar-label">Trace/Write strokes above</span>
              </div>
            </div>

            <!-- Keyboard Input Area -->
            <div class="input-area" id="input-area">
              <div class="input-wrapper">
                <input 
                  type="text" 
                  id="card-user-input" 
                  class="card-input" 
                  placeholder="Type Romaji, Kana, or English meaning..."
                  autocomplete="off"
                  autofocus
                />
                <span class="ime-hint" id="ime-preview"></span>
              </div>
              <button class="btn btn-primary" id="btn-submit">Submit (Enter ↵)</button>
            </div>

            <!-- Validation Feedback & Revealed Details Box -->
            <div class="result-details-box hidden" id="result-details-box">
              <div class="result-status-banner" id="result-status-banner">
                <span class="status-icon" id="status-icon">✓</span>
                <span class="status-text" id="status-text">Correct! (+10 XP)</span>
              </div>

              <!-- Character Details Grid -->
              <div class="details-grid">
                <div class="detail-item">
                  <span class="detail-label">Romaji</span>
                  <span class="detail-val" id="detail-romaji">mizu</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">Meanings</span>
                  <span class="detail-val" id="detail-meanings">water</span>
                </div>
                <div class="detail-item" id="box-onyomi">
                  <span class="detail-label">Onyomi</span>
                  <span class="detail-val" id="detail-onyomi">スイ</span>
                </div>
                <div class="detail-item" id="box-kunyomi">
                  <span class="detail-label">Kunyomi</span>
                  <span class="detail-val" id="detail-kunyomi">みず</span>
                </div>
              </div>

              <!-- Kanji Memory Mnemonic Reveal -->
              <div class="mnemonic-card-box hidden" id="mnemonic-card-box">
                <div class="mnemonic-header">
                  💡 Memory Mnemonic & Components
                </div>
                <div class="mnemonic-text" id="mnemonic-text"></div>
              </div>

              <!-- Sample Japanese Sentence Reveal -->
              <div class="sample-sentence-card hidden" id="sample-sentence-card">
                <div class="sentence-header">
                  <span class="sentence-title">Japanese Context Sentence</span>
                  <button class="btn-icon btn-sm" id="btn-audio-sentence" title="Play Sentence Audio">
                    🔊 Play Audio
                  </button>
                </div>
                <div class="sentence-jp" id="sentence-jp">毎日、冷たい水を飲みます。</div>
                <div class="sentence-reading" id="sentence-reading">Mainichi, tsumetai mizu o nomimasu.</div>
                <div class="sentence-en" id="sentence-en">I drink cold water every day.</div>
              </div>

              <button class="btn btn-secondary btn-full" id="btn-next-card">Next Card (Press Enter ↵)</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  attachEventListeners() {
    const inputEl = document.getElementById('card-user-input');
    const imePreview = document.getElementById('ime-preview');

    // Live Romaji to Kana preview as user types
    inputEl.addEventListener('input', (e) => {
      const converted = romajiToHiragana(e.target.value);
      if (converted !== e.target.value) {
        imePreview.textContent = `→ ${converted}`;
      } else {
        imePreview.textContent = '';
      }
    });

    document.getElementById('btn-submit').addEventListener('click', () => {
      if (!this.isAnswered) {
        this.handleAnswerSubmit();
      } else {
        this.handleNextCard();
      }
    });

    document.getElementById('btn-next-card').addEventListener('click', () => {
      this.handleNextCard();
    });

    // Audio Buttons
    document.getElementById('btn-audio-symbol').addEventListener('click', () => {
      if (this.deck.currentCard) {
        audio.speakJapanese(this.deck.currentCard.symbol);
      }
    });

    document.getElementById('btn-audio-sentence').addEventListener('click', () => {
      if (this.deck.currentCard && this.deck.currentCard.sentence) {
        audio.speakJapanese(this.deck.currentCard.sentence.japanese);
      }
    });

    // Drawing Pad Toggle
    document.getElementById('btn-toggle-drawing').addEventListener('click', () => {
      this.isDrawingPadVisible = !this.isDrawingPadVisible;
      const pad = document.getElementById('drawing-pad-container');
      if (this.isDrawingPadVisible) pad.classList.remove('hidden');
      else pad.classList.add('hidden');
    });

    document.getElementById('btn-clear-canvas').addEventListener('click', () => {
      this.clearCanvas();
    });

    // Arcade Blitz Buttons
    document.getElementById('btn-start-arcade').addEventListener('click', () => {
      this.startArcadeBlitz();
    });

    document.getElementById('btn-quit-arcade').addEventListener('click', () => {
      this.endArcadeBlitz();
    });

    // Pool Toggle Checkboxes
    const chkHira = document.getElementById('chk-hiragana');
    const chkKata = document.getElementById('chk-katakana');
    const chkN5 = document.getElementById('chk-kanji-n5');
    const chkN4 = document.getElementById('chk-kanji-n4');
    const selMode = document.getElementById('sel-test-mode');

    const updatePool = () => {
      this.deck.setPoolOptions({
        includeHiragana: chkHira.checked,
        includeKatakana: chkKata.checked,
        includeKanjiN5: chkN5.checked,
        includeKanjiN4: chkN4.checked,
        testMode: selMode.value
      });
      this.loadCurrentCard();
    };

    chkHira.addEventListener('change', updatePool);
    chkKata.addEventListener('change', updatePool);
    chkN5.addEventListener('change', updatePool);
    chkN4.addEventListener('change', updatePool);
    selMode.addEventListener('change', updatePool);

    // Global Window Hotkeys
    window.addEventListener('keydown', (e) => {
      const flashcardsPanel = document.getElementById('view-flashcards');
      if (flashcardsPanel && flashcardsPanel.classList.contains('hidden')) return;

      if (e.key === 'Enter' || e.code === 'NumpadEnter') {
        e.preventDefault();
        if (!this.isAnswered) {
          this.handleAnswerSubmit();
        } else {
          this.handleNextCard();
        }
      } else if (e.code === 'Space' && document.activeElement !== inputEl) {
        e.preventDefault();
        if (this.deck.currentCard) {
          audio.speakJapanese(this.deck.currentCard.symbol);
        }
      }
    });
  }

  initCanvasDrawing() {
    const canvas = document.getElementById('stroke-canvas');
    if (!canvas) return;
    this.canvasCtx = canvas.getContext('2d');
    this.canvasCtx.lineWidth = 4;
    this.canvasCtx.lineCap = 'round';
    this.canvasCtx.strokeStyle = '#2c3e50';

    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: clientX - rect.left,
        y: clientY - rect.top
      };
    };

    const startDraw = (e) => {
      this.isDrawing = true;
      const pos = getPos(e);
      this.canvasCtx.beginPath();
      this.canvasCtx.moveTo(pos.x, pos.y);
    };

    const draw = (e) => {
      if (!this.isDrawing) return;
      e.preventDefault();
      const pos = getPos(e);
      this.canvasCtx.lineTo(pos.x, pos.y);
      this.canvasCtx.stroke();
    };

    const stopDraw = () => {
      this.isDrawing = false;
    };

    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDraw);
    canvas.addEventListener('mouseleave', stopDraw);

    canvas.addEventListener('touchstart', startDraw);
    canvas.addEventListener('touchmove', draw);
    canvas.addEventListener('touchend', stopDraw);
  }

  clearCanvas() {
    const canvas = document.getElementById('stroke-canvas');
    if (canvas && this.canvasCtx) {
      this.canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  focusInput() {
    const inputEl = document.getElementById('card-user-input');
    if (!inputEl) return;
    inputEl.focus();
    requestAnimationFrame(() => {
      inputEl.focus();
    });
    setTimeout(() => {
      inputEl.focus();
    }, 20);
  }

  loadCurrentCard() {
    const card = this.deck.currentCard;
    if (!card) return;

    this.isAnswered = false;
    this.cardStartTime = Date.now();
    this.clearCanvas();

    // Reset Elements
    const mainCard = document.getElementById('main-card');
    mainCard.className = 'flashcard card-box';

    document.getElementById('card-type-tag').textContent = card.type.toUpperCase() + (card.jlpt ? ` (${card.jlpt})` : '');
    
    // Audio-Only Listening Mode check
    const isListening = this.deck.testMode === 'listening';
    const symbolDisplay = document.getElementById('symbol-display');
    if (isListening) {
      symbolDisplay.textContent = '🎧 ?';
      symbolDisplay.classList.add('symbol-concealed');
    } else {
      symbolDisplay.textContent = card.symbol;
      symbolDisplay.classList.remove('symbol-concealed');
    }

    const inputEl = document.getElementById('card-user-input');
    inputEl.value = '';
    inputEl.disabled = false;
    document.getElementById('ime-preview').textContent = '';

    document.getElementById('input-area').classList.remove('hidden');
    document.getElementById('result-details-box').classList.add('hidden');
    document.getElementById('sample-sentence-card').classList.add('hidden');
    document.getElementById('mnemonic-card-box').classList.add('hidden');

    this.focusInput();

    // Update HUD Stats
    const stats = this.srs.getItemStats(card.id);
    document.getElementById('val-srs-box').textContent = `Box ${stats.box} (${this.srs.getBoxLabel(stats.box)})`;
    document.getElementById('val-combo').textContent = `${this.game.combo}x Combo`;

    const total = this.deck.sessionTotal;
    const acc = total > 0 ? Math.round((this.deck.sessionCorrect / total) * 100) : 0;
    document.getElementById('val-session-acc').textContent = `${acc}%`;

    // Auto-speak symbol ONLY if in Listening Mode (where hearing audio IS the test prompt)
    if (isListening) {
      audio.speakJapanese(card.symbol, 1.0);
    }
  }

  handleAnswerSubmit() {
    const inputEl = document.getElementById('card-user-input');
    const val = inputEl.value;
    if (!val && val !== '0') return;

    const responseTimeMs = Date.now() - this.cardStartTime;
    const card = this.deck.currentCard;
    const res = this.deck.submitAnswer(val, responseTimeMs);

    this.isAnswered = true;
    inputEl.disabled = true;

    // Update Arcade Blitz score if active
    if (this.isArcadeMode && res.isCorrect) {
      this.arcadeScore += 100;
      if (responseTimeMs <= 1200) {
        this.arcadeTimeLeft += 2; // +2s time bonus for fast answers
        this.arcadeScore += 50;
      }
      document.getElementById('val-arcade-score').textContent = `${this.arcadeScore} pts`;
      document.getElementById('val-arcade-clock').textContent = `${this.arcadeTimeLeft}s`;
    }

    // Update SRS & Gamification
    this.srs.recordAnswer(card.id, res.isCorrect, responseTimeMs);
    const gameRes = this.game.recordAnswerResult(res.isCorrect, responseTimeMs, card, this.srs);

    // Audio sound FX
    if (res.isCorrect) {
      audio.playCorrectSound();
      if (gameRes.leveledUp) {
        setTimeout(() => audio.playLevelUpFanfare(), 300);
      }
    } else {
      audio.playMistakeSound();
    }

    // UI Updates
    this.renderResultDetails(card, res, gameRes);
    if (this.onUpdateGlobalStats) this.onUpdateGlobalStats();
  }

  renderResultDetails(card, res, gameRes) {
    const mainCard = document.getElementById('main-card');
    mainCard.classList.add(res.isCorrect ? 'card-correct' : 'card-incorrect');

    // Reveal symbol if it was concealed in listening mode
    document.getElementById('symbol-display').textContent = card.symbol;
    document.getElementById('symbol-display').classList.remove('symbol-concealed');

    document.getElementById('input-area').classList.add('hidden');
    const resultBox = document.getElementById('result-details-box');
    resultBox.classList.remove('hidden');

    const statusBanner = document.getElementById('result-status-banner');
    statusBanner.className = `result-status-banner ${res.isCorrect ? 'banner-correct' : 'banner-incorrect'}`;
    document.getElementById('status-icon').textContent = res.isCorrect ? '✓' : '✕';

    let text = res.isCorrect ? `Correct! (+${gameRes.xpGained} XP)` : `Incorrect. The answer is ${card.romaji || card.meanings.join(', ')}`;
    if (gameRes.leveledUp) {
      text += ` 🎉 LEVEL UP! Reached Level ${gameRes.level}: ${gameRes.levelTitle}`;
    }
    document.getElementById('status-text').textContent = text;

    // Populate Details Grid
    document.getElementById('detail-romaji').textContent = card.romaji || 'N/A';
    document.getElementById('detail-meanings').textContent = (card.meanings || []).join(', ');

    const boxOnyomi = document.getElementById('box-onyomi');
    const boxKunyomi = document.getElementById('box-kunyomi');
    if (card.onyomi && card.onyomi.length > 0) {
      boxOnyomi.classList.remove('hidden');
      document.getElementById('detail-onyomi').textContent = card.onyomi.join(', ');
    } else {
      boxOnyomi.classList.add('hidden');
    }

    if (card.kunyomi && card.kunyomi.length > 0) {
      boxKunyomi.classList.remove('hidden');
      document.getElementById('detail-kunyomi').textContent = card.kunyomi.join(', ');
    } else {
      boxKunyomi.classList.add('hidden');
    }

    // Reveal Kanji Memory Mnemonic if available
    const mnemonicBox = document.getElementById('mnemonic-card-box');
    if (card.mnemonic || (card.components && card.components.length > 0)) {
      mnemonicBox.classList.remove('hidden');
      let mText = '';
      if (card.components) mText += `<strong>Components:</strong> ${card.components.join(' + ')}<br>`;
      if (card.mnemonic) mText += card.mnemonic;
      document.getElementById('mnemonic-text').innerHTML = mText;
    } else {
      mnemonicBox.classList.add('hidden');
    }

    // Play pronunciation audio now that answer is revealed (in normal visual mode)
    if (this.deck.testMode !== 'listening') {
      setTimeout(() => audio.speakJapanese(card.symbol, 1.0), 300);
    }

    // Sample Sentence Reveal for Kanji / Vocabulary
    const sentenceCard = document.getElementById('sample-sentence-card');
    if (card.sentence) {
      sentenceCard.classList.remove('hidden');
      document.getElementById('sentence-jp').textContent = card.sentence.japanese;
      document.getElementById('sentence-reading').textContent = card.sentence.reading;
      document.getElementById('sentence-en').textContent = card.sentence.english;

      if (res.isCorrect) {
        setTimeout(() => audio.speakJapanese(card.sentence.japanese, 0.85), 900);
      }
    } else {
      sentenceCard.classList.add('hidden');
    }
  }

  handleNextCard() {
    this.deck.nextCard();
    this.loadCurrentCard();
  }

  // --- 60s Arcade Blitz Engine ---
  startArcadeBlitz() {
    this.isArcadeMode = true;
    this.arcadeTimeLeft = 60;
    this.arcadeScore = 0;

    document.getElementById('arcade-banner').classList.remove('hidden');
    document.getElementById('regular-hud').classList.add('hidden');
    document.getElementById('val-arcade-clock').textContent = `${this.arcadeTimeLeft}s`;
    document.getElementById('val-arcade-score').textContent = `0 pts`;

    if (this.arcadeTimerId) clearInterval(this.arcadeTimerId);
    this.arcadeTimerId = setInterval(() => {
      this.arcadeTimeLeft -= 1;
      document.getElementById('val-arcade-clock').textContent = `${this.arcadeTimeLeft}s`;
      if (this.arcadeTimeLeft <= 0) {
        this.endArcadeBlitz();
        alert(`⚡ TIME'S UP! Arcade Blitz Complete!\nFinal Score: ${this.arcadeScore} points!`);
      }
    }, 1000);

    this.loadCurrentCard();
  }

  endArcadeBlitz() {
    this.isArcadeMode = false;
    if (this.arcadeTimerId) {
      clearInterval(this.arcadeTimerId);
      this.arcadeTimerId = null;
    }
    document.getElementById('arcade-banner').classList.add('hidden');
    document.getElementById('regular-hud').classList.remove('hidden');
  }
}
