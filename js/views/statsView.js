/**
 * FlashMe Japan - Gamification Metrics & Stats Dashboard View
 * Displays level XP progress, reaction speed grades, SRS stage distributions, problem character heatmaps, and achievement badges.
 */

import { ACHIEVEMENTS } from '../data/achievements.js';

export class StatsView {
  constructor(container, srsEngine, gamificationEngine, onPracticeWeakest) {
    this.container = container;
    this.srs = srsEngine;
    this.game = gamificationEngine;
    this.onPracticeWeakest = onPracticeWeakest;

    this.render();
  }

  update() {
    this.render();
  }

  render() {
    const levelInfo = this.game.getLevelInfo();
    const nextLevelInfo = this.game.getNextLevelInfo();
    const allItems = this.srs.getProblemSymbols([], 0); // Need all items
    const srsCounts = this.srs.getSRSBreakdown(this.srs.getProblemSymbols([], 0));

    // Calculate Speed Grade
    const totalSeen = this.game.totalCardsReviewed;
    const overallAcc = totalSeen > 0 ? Math.round((this.game.totalCorrect / totalSeen) * 100) : 0;

    // Calculate XP Progress %
    const xpCurrentInLevel = this.game.xp - levelInfo.xpRequired;
    const xpNeededForNext = nextLevelInfo.xpRequired - levelInfo.xpRequired;
    const xpPercent = xpNeededForNext > 0 ? Math.min(100, Math.round((xpCurrentInLevel / xpNeededForNext) * 100)) : 100;

    // Get Top 5 Problem Symbols
    // We pass all items from srs
    const problemItems = this.srs.getProblemSymbols(this.game.allItems || [], 5);

    this.container.innerHTML = `
      <div class="stats-dashboard">
        <div class="stats-header card-box">
          <h2> Learning Metrics & Performance Dashboard</h2>
          <p class="stats-subtitle">Track your speed improvements, daily streaks, level progression, and character mastery.</p>
        </div>

        <!-- Top Metrics Grid -->
        <div class="metrics-grid">
          <!-- Card 1: XP & Rank Level -->
          <div class="metric-card card-box">
            <div class="metric-card-top">
              <span class="metric-icon">👑</span>
              <span class="metric-title">Level ${this.game.level} Rank</span>
            </div>
            <div class="rank-name">${levelInfo.title}</div>
            <div class="xp-progress-bar-container">
              <div class="xp-progress-bar" style="width: ${xpPercent}%;"></div>
            </div>
            <div class="xp-text">${this.game.xp} XP total (${xpCurrentInLevel} / ${xpNeededForNext} XP to next level)</div>
          </div>

          <!-- Card 2: Streak & Daily Goal -->
          <div class="metric-card card-box">
            <div class="metric-card-top">
              <span class="metric-icon">🔥</span>
              <span class="metric-title">Daily Study Streak</span>
            </div>
            <div class="stat-highlight">${this.game.dailyStreak} Days</div>
            <div class="target-progress-row">
              <span>Today's Cards: <strong>${this.game.dailyCardsDone} / ${this.game.dailyCardTarget}</strong></span>
            </div>
            <div class="daily-progress-bar-container">
              <div class="daily-progress-bar" style="width: ${Math.min(100, Math.round((this.game.dailyCardsDone / this.game.dailyCardTarget) * 100))}%;"></div>
            </div>
          </div>

          <!-- Card 3: Overall Accuracy & Speed -->
          <div class="metric-card card-box">
            <div class="metric-card-top">
              <span class="metric-icon">🎯</span>
              <span class="metric-title">Overall Accuracy</span>
            </div>
            <div class="stat-highlight">${overallAcc}%</div>
            <div class="metric-sub-text">Total Correct: ${this.game.totalCorrect} / ${this.game.totalCardsReviewed} cards</div>
            <div class="metric-sub-text">Max Combo Streak: ${this.game.maxCombo}x</div>
          </div>
        </div>

        <!-- SRS Stage Distribution Bar -->
        <div class="srs-distribution-section card-box">
          <h3>Spaced Repetition (SRS) Mastery Breakdown</h3>
          <div class="srs-stage-bars">
            <div class="srs-stage-item">
              <span class="stage-name">New (Box 1)</span>
              <span class="stage-count">${srsCounts.New || 0}</span>
            </div>
            <div class="srs-stage-item">
              <span class="stage-name">Learning (Box 2)</span>
              <span class="stage-count">${srsCounts.Learning || 0}</span>
            </div>
            <div class="srs-stage-item">
              <span class="stage-name">Review (Box 3)</span>
              <span class="stage-count">${srsCounts.Review || 0}</span>
            </div>
            <div class="srs-stage-item">
              <span class="stage-name">Advanced (Box 4)</span>
              <span class="stage-count">${srsCounts.Advanced || 0}</span>
            </div>
            <div class="srs-stage-item">
              <span class="stage-name">Mastered (Box 5)</span>
              <span class="stage-count">${srsCounts.Mastered || 0}</span>
            </div>
          </div>
        </div>

        <!-- Problem Characters Heatmap & Practice Button -->
        <div class="problem-section card-box">
          <div class="section-header-row">
            <div>
              <h3>⚠️ Top Problem Characters (Lowest Accuracy)</h3>
              <p class="section-desc">Symbols you get wrong most often. Practice these to build speed!</p>
            </div>
            ${problemItems.length > 0 ? `
              <button class="btn btn-warning" id="btn-practice-weakest">🎯 Practice Weakest Characters</button>
            ` : ''}
          </div>

          <div class="problem-grid">
            ${problemItems.length === 0 ? `
              <div class="empty-msg">No problem characters detected yet! Keep practicing cards to see insights.</div>
            ` : problemItems.map(p => `
              <div class="problem-card card-box">
                <div class="problem-symbol">${p.item.symbol}</div>
                <div class="problem-reading">${p.item.romaji || p.item.meanings[0]}</div>
                <div class="problem-acc">Accuracy: ${Math.round(p.accuracy * 100)}%</div>
                <div class="problem-wrong">${p.stats.wrongCount} mistakes</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Achievement Badges Gallery -->
        <div class="achievements-section card-box">
          <h3>🏆 Unlockable Achievements (${this.game.unlockedAchievements.length} / ${ACHIEVEMENTS.length})</h3>
          <div class="badges-grid">
            ${ACHIEVEMENTS.map(badge => {
              const isUnlocked = this.game.unlockedAchievements.includes(badge.id);
              return `
                <div class="badge-card card-box ${isUnlocked ? 'unlocked' : 'locked'}">
                  <div class="badge-icon">${badge.icon}</div>
                  <div class="badge-info">
                    <div class="badge-title">${badge.title}</div>
                    <div class="badge-desc">${badge.description}</div>
                    <div class="badge-status">${isUnlocked ? '✓ Unlocked' : '🔒 Locked'}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    const btnPractice = document.getElementById('btn-practice-weakest');
    if (btnPractice) {
      btnPractice.addEventListener('click', () => {
        if (this.onPracticeWeakest) {
          const items = problemItems.map(p => p.item);
          this.onPracticeWeakest(items);
        }
      });
    }
  }
}
