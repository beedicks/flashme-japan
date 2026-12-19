/**
 * FlashMe Japan - Spaced Repetition System (Leitner SRS Engine)
 * Manages card boxes (1-5), review scheduling, and item mastery stats.
 */

export class SRSEngine {
  constructor(savedProgress = {}) {
    // Progress map: { item_id: { box: 1..5, totalSeen: 0, correctCount: 0, wrongCount: 0, lastReviewed: timestamp, avgResponseTimeMs: 0 } }
    this.progress = savedProgress;
  }

  getItemStats(itemId) {
    const existing = this.progress[itemId];
    if (!existing || typeof existing !== 'object' || !(existing.box >= 1 && existing.box <= 5)) {
      this.progress[itemId] = {
        box: 1, // 1: New, 2: Learning, 3: Review, 4: Advanced, 5: Mastered
        totalSeen: 0,
        correctCount: 0,
        wrongCount: 0,
        lastReviewed: null,
        avgResponseTimeMs: 0
      };
    }
    return this.progress[itemId];
  }

  recordAnswer(itemId, isCorrect, responseTimeMs = 2000) {
    const stats = this.getItemStats(itemId);
    stats.totalSeen += 1;
    stats.lastReviewed = Date.now();

    // Update rolling average response time
    if (stats.avgResponseTimeMs === 0) {
      stats.avgResponseTimeMs = responseTimeMs;
    } else {
      stats.avgResponseTimeMs = Math.round((stats.avgResponseTimeMs * 0.7) + (responseTimeMs * 0.3));
    }

    if (isCorrect) {
      stats.correctCount += 1;
      // Advance to next Leitner box up to box 5
      if (stats.box < 5) {
        stats.box += 1;
      }
    } else {
      stats.wrongCount += 1;
      // Demote back to box 1 or 2 on error
      stats.box = Math.max(1, stats.box - 2);
    }

    return stats;
  }

  // Self-grading confidence handler (Again: 1, Hard: 2, Good: 3, Easy: 4)
  gradeConfidence(itemId, grade) {
    const stats = this.getItemStats(itemId);
    stats.totalSeen += 1;
    stats.lastReviewed = Date.now();

    if (grade === 1) { // Again
      stats.wrongCount += 1;
      stats.box = 1;
    } else if (grade === 2) { // Hard
      stats.correctCount += 1;
      stats.box = Math.max(1, stats.box);
    } else if (grade === 3) { // Good
      stats.correctCount += 1;
      stats.box = Math.min(5, stats.box + 1);
    } else if (grade === 4) { // Easy
      stats.correctCount += 1;
      stats.box = Math.min(5, stats.box + 2);
    }

    return stats;
  }

  // Returns SRS stage label
  getBoxLabel(boxNumber) {
    switch (boxNumber) {
      case 1: return 'New';
      case 2: return 'Learning';
      case 3: return 'Review';
      case 4: return 'Advanced';
      case 5: return 'Mastered';
      default: return 'New';
    }
  }

  // Gets SRS box counts breakdown
  getSRSBreakdown(allItems) {
    const counts = { New: 0, Learning: 0, Review: 0, Advanced: 0, Mastered: 0 };
    allItems.forEach(item => {
      const stats = this.getItemStats(item.id);
      const label = this.getBoxLabel(stats.box);
      counts[label] = (counts[label] || 0) + 1;
    });
    return counts;
  }

  // Gets top N most missed items
  getProblemSymbols(allItems, limit = 5) {
    const scored = allItems.map(item => {
      const stats = this.getItemStats(item.id);
      const acc = stats.totalSeen > 0 ? (stats.correctCount / stats.totalSeen) : 1;
      return { item, stats, accuracy: acc };
    });

    return scored
      .filter(x => x.stats.totalSeen > 0 && x.accuracy < 1.0)
      .sort((a, b) => a.accuracy - b.accuracy || b.stats.wrongCount - a.stats.wrongCount)
      .slice(0, limit);
  }

  exportData() {
    return this.progress;
  }
}
