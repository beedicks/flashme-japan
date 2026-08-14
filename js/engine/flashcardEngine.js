/**
 * FlashMe Japan - Flashcard Deck Engine
 * Handles pool filtering, shuffling, card queues, and session statistics.
 */

import { HIRAGANA_DATA } from '../data/hiragana.js';
import { KATAKANA_DATA } from '../data/katakana.js';
import { KANJI_DATA } from '../data/kanji.js';
import { validateAnswer } from './ime.js';

export class FlashcardEngine {
  constructor(options = {}) {
    this.includeHiragana = options.includeHiragana !== false;
    this.includeKatakana = options.includeKatakana !== false;
    this.includeKanjiN5 = options.includeKanjiN5 !== false;
    this.includeKanjiN4 = options.includeKanjiN4 !== false;
    this.testMode = options.testMode || 'mixed'; // 'reading', 'meaning', 'mixed'

    this.fullPool = [];
    this.deck = [];
    this.currentIndex = 0;
    this.currentCard = null;
    this.sessionCorrect = 0;
    this.sessionTotal = 0;

    this.rebuildPool();
  }

  setPoolOptions(options) {
    if (options.includeHiragana !== undefined) this.includeHiragana = options.includeHiragana;
    if (options.includeKatakana !== undefined) this.includeKatakana = options.includeKatakana;
    if (options.includeKanjiN5 !== undefined) this.includeKanjiN5 = options.includeKanjiN5;
    if (options.includeKanjiN4 !== undefined) this.includeKanjiN4 = options.includeKanjiN4;
    if (options.testMode !== undefined) this.testMode = options.testMode;

    this.rebuildPool();
  }

  rebuildPool() {
    this.fullPool = [];

    if (this.includeHiragana) {
      this.fullPool.push(...HIRAGANA_DATA);
    }
    if (this.includeKatakana) {
      this.fullPool.push(...KATAKANA_DATA);
    }
    if (this.includeKanjiN5) {
      this.fullPool.push(...KANJI_DATA.filter(k => k.jlpt === 'N5'));
    }
    if (this.includeKanjiN4) {
      this.fullPool.push(...KANJI_DATA.filter(k => k.jlpt === 'N4'));
    }

    if (this.fullPool.length === 0) {
      // Fallback to Hiragana if everything is untoggled
      this.fullPool.push(...HIRAGANA_DATA);
      this.includeHiragana = true;
    }

    this.shuffleDeck();
  }

  // Fisher-Yates Shuffle algorithm
  shuffleDeck() {
    this.deck = [...this.fullPool];
    for (let i = this.deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.deck[i], this.deck[j]] = [this.deck[j], this.deck[i]];
    }
    this.currentIndex = 0;
    this.currentCard = this.deck[0] || null;
  }

  nextCard() {
    this.currentIndex++;
    if (this.currentIndex >= this.deck.length) {
      this.shuffleDeck();
    } else {
      this.currentCard = this.deck[this.currentIndex];
    }
    return this.currentCard;
  }

  submitAnswer(userInput, responseTimeMs = 2000) {
    if (!this.currentCard) return { isValid: false, isCorrect: false };

    this.sessionTotal++;
    const isCorrect = validateAnswer(userInput, this.currentCard, this.testMode);

    if (isCorrect) {
      this.sessionCorrect++;
    }

    return {
      isValid: true,
      isCorrect,
      item: this.currentCard,
      responseTimeMs
    };
  }

  // Create custom deck of specific problem items
  loadCustomDeck(items) {
    if (!items || items.length === 0) return;
    this.fullPool = [...items];
    this.shuffleDeck();
  }

  getAllItems() {
    return [...HIRAGANA_DATA, ...KATAKANA_DATA, ...KANJI_DATA];
  }
}
