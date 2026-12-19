/**
 * FlashMe Japan - Gamification Engine
 * Handles XP calculations, Level progression, Streak tracking, Combo multipliers & 50 Badge unlocks.
 */

import { ACHIEVEMENTS } from '../data/achievements.js';

export const LEVEL_TITLES = [
  { level: 1, title: '見習い (Apprentice)', xpRequired: 0 },
  { level: 2, title: '初級者 (Novice)', xpRequired: 100 },
  { level: 3, title: '修行者 (Student)', xpRequired: 250 },
  { level: 4, title: '武士 (Bushi / Warrior)', xpRequired: 500 },
  { level: 5, title: '剣豪 (Kengou / Swordsman)', xpRequired: 850 },
  { level: 6, title: '達人 (Tatsujin / Master)', xpRequired: 1300 },
  { level: 7, title: '師範 (Shihan / Teacher)', xpRequired: 1900 },
  { level: 8, title: '仙人 (Sennin / Sage)', xpRequired: 2600 },
  { level: 9, title: '名人 (Meijin / Luminary)', xpRequired: 3500 },
  { level: 10, title: '漢字王 (Kanji King)', xpRequired: 5000 }
];

// Local calendar date (YYYY-MM-DD). toISOString() is UTC, which rolls the
// streak over at the wrong time for anyone not on UTC.
function localDateKey(d = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const asArray = (v) => (Array.isArray(v) ? v : []);
const asNumber = (v, fallback) => (Number.isFinite(v) ? v : fallback);

export class GamificationEngine {
  constructor(savedData = {}) {
    this.xp = asNumber(savedData.xp, 0);
    this.level = asNumber(savedData.level, 1);
    this.combo = asNumber(savedData.combo, 0);
    this.maxCombo = asNumber(savedData.maxCombo, 0);
    this.dailyStreak = asNumber(savedData.dailyStreak, 1);
    this.lastStudyDate = /^\d{4}-\d{2}-\d{2}$/.test(savedData.lastStudyDate) ? savedData.lastStudyDate : null;
    this.dailyCardTarget = asNumber(savedData.dailyCardTarget, 30);
    this.dailyCardsDone = asNumber(savedData.dailyCardsDone, 0);
    this.dailyGoalsCompletedCount = asNumber(savedData.dailyGoalsCompletedCount, 0);
    this.unlockedAchievements = asArray(savedData.unlockedAchievements);
    this.totalCorrect = asNumber(savedData.totalCorrect, 0);
    this.totalCardsReviewed = asNumber(savedData.totalCardsReviewed, 0);
    this.fastStreak = asNumber(savedData.fastStreak, 0);

    // Track reviewed items by category for achievement unlocks
    this.reviewedHiraganaIds = new Set(asArray(savedData.reviewedHiraganaIds));
    this.reviewedKatakanaIds = new Set(asArray(savedData.reviewedKatakanaIds));
    this.reviewedKanjiIds = new Set(asArray(savedData.reviewedKanjiIds));
    this.sentencesHeardCount = asNumber(savedData.sentencesHeardCount, 0);

    this.checkDailyStreak();
  }

  checkDailyStreak() {
    const today = localDateKey();
    if (!this.lastStudyDate) {
      this.lastStudyDate = today;
      return;
    }

    const last = new Date(this.lastStudyDate + 'T00:00:00');
    const curr = new Date(today + 'T00:00:00');
    const diffDays = Math.round((curr - last) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      // Studied yesterday, continue streak
    } else if (diffDays > 1) {
      // Missed days, reset streak
      this.dailyStreak = 1;
    }

    if (diffDays > 0) {
      this.dailyCardsDone = 0;
    }
  }

  recordAnswerResult(isCorrect, responseTimeMs = 2000, item = null, srsEngine = null) {
    const today = localDateKey();
    if (this.lastStudyDate !== today) {
      const last = new Date(this.lastStudyDate || today);
      const curr = new Date(today);
      const diffDays = Math.floor((curr - last) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        this.dailyStreak += 1;
      }
      this.lastStudyDate = today;
      this.dailyCardsDone = 0;
    }

    this.totalCardsReviewed += 1;
    this.dailyCardsDone += 1;

    // Check if daily goal achieved just now
    if (this.dailyCardsDone === this.dailyCardTarget) {
      this.dailyGoalsCompletedCount += 1;
    }

    let xpGained = 0;
    let leveledUp = false;
    let newlyUnlockedBadges = [];

    if (isCorrect) {
      this.totalCorrect += 1;
      this.combo += 1;
      if (this.combo > this.maxCombo) {
        this.maxCombo = this.combo;
      }

      if (responseTimeMs <= 1500) {
        this.fastStreak += 1;
      } else {
        this.fastStreak = 0;
      }

      // Track item categories
      if (item) {
        if (item.type === 'hiragana') this.reviewedHiraganaIds.add(item.id);
        if (item.type === 'katakana') this.reviewedKatakanaIds.add(item.id);
        if (item.type === 'kanji') this.reviewedKanjiIds.add(item.id);
      }

      // Base XP
      xpGained = 10;

      // Speed bonus (< 1.5s)
      if (responseTimeMs <= 1500) {
        xpGained += 5;
      }

      // Combo multiplier
      if (this.combo >= 20) {
        xpGained = Math.round(xpGained * 2.0);
      } else if (this.combo >= 10) {
        xpGained = Math.round(xpGained * 1.5);
      } else if (this.combo >= 5) {
        xpGained = Math.round(xpGained * 1.2);
      }

      this.xp += xpGained;

      // Level check
      leveledUp = this.evaluateLevel();

      // Achievement checks across all 50 definitions
      newlyUnlockedBadges = this.checkAchievements(responseTimeMs, item, srsEngine);
    } else {
      this.combo = 0;
      this.fastStreak = 0;
    }

    return {
      isCorrect,
      xpGained,
      combo: this.combo,
      leveledUp,
      level: this.level,
      levelTitle: this.getLevelInfo().title,
      newlyUnlockedBadges
    };
  }

  getLevelInfo() {
    let current = LEVEL_TITLES[0];
    for (let i = LEVEL_TITLES.length - 1; i >= 0; i--) {
      if (this.xp >= LEVEL_TITLES[i].xpRequired) {
        current = LEVEL_TITLES[i];
        break;
      }
    }
    return current;
  }

  getNextLevelInfo() {
    const current = this.getLevelInfo();
    const currIndex = LEVEL_TITLES.findIndex(l => l.level === current.level);
    if (currIndex < LEVEL_TITLES.length - 1) {
      return LEVEL_TITLES[currIndex + 1];
    }
    return current;
  }

  evaluateLevel() {
    const currentInfo = this.getLevelInfo();
    if (currentInfo.level > this.level) {
      this.level = currentInfo.level;
      return true;
    }
    return false;
  }

  checkAchievements(responseTimeMs, item, srsEngine) {
    const newlyUnlocked = [];

    const checkAndUnlock = (achId) => {
      if (!this.unlockedAchievements.includes(achId)) {
        this.unlockedAchievements.push(achId);
        const badge = ACHIEVEMENTS.find(a => a.id === achId);
        if (badge) newlyUnlocked.push(badge);
      }
    };

    // Category 1: Cards & Milestones
    if (this.totalCorrect >= 1) checkAndUnlock('first_card');
    if (this.totalCorrect >= 10) checkAndUnlock('cards_10');
    if (this.totalCorrect >= 25) checkAndUnlock('cards_25');
    if (this.totalCorrect >= 50) checkAndUnlock('cards_50');
    if (this.totalCorrect >= 100) checkAndUnlock('cards_100');
    if (this.totalCorrect >= 250) checkAndUnlock('cards_250');
    if (this.totalCorrect >= 500) checkAndUnlock('cards_500');
    if (this.totalCorrect >= 1000) checkAndUnlock('cards_1000');
    if (this.totalCorrect >= 2500) checkAndUnlock('cards_2500');
    if (this.totalCorrect >= 5000) checkAndUnlock('cards_5000');

    // Category 2: Level & XP Ranks
    if (this.level >= 2) checkAndUnlock('level_2');
    if (this.level >= 4) checkAndUnlock('level_4');
    if (this.level >= 6) checkAndUnlock('level_6');
    if (this.level >= 8) checkAndUnlock('level_8');
    if (this.level >= 10) checkAndUnlock('level_10');
    if (this.xp >= 1000) checkAndUnlock('xp_1000');
    if (this.xp >= 3500) checkAndUnlock('xp_3500');

    // Category 3: Combos & Streaks
    if (this.combo >= 3) checkAndUnlock('streak_3');
    if (this.combo >= 5) checkAndUnlock('streak_5');
    if (this.combo >= 10) checkAndUnlock('streak_10');
    if (this.combo >= 15) checkAndUnlock('streak_15');
    if (this.combo >= 20) checkAndUnlock('streak_20');
    if (this.combo >= 30) checkAndUnlock('streak_30');
    if (this.combo >= 50) checkAndUnlock('streak_50');
    if (this.combo >= 100) checkAndUnlock('streak_100');

    // Category 4: Daily Dedication & Routine
    if (this.dailyStreak >= 3) checkAndUnlock('daily_3');
    if (this.dailyStreak >= 7) checkAndUnlock('daily_7');
    if (this.dailyStreak >= 14) checkAndUnlock('daily_14');
    if (this.dailyStreak >= 30) checkAndUnlock('daily_30');
    if (this.dailyCardsDone >= this.dailyCardTarget) checkAndUnlock('daily_goal_1');
    if (this.dailyGoalsCompletedCount >= 5) checkAndUnlock('daily_goal_5');
    if (this.dailyGoalsCompletedCount >= 10) checkAndUnlock('daily_goal_10');

    // Category 5: Speed & Reflexes
    if (responseTimeMs <= 1500) checkAndUnlock('speed_demon');
    if (responseTimeMs <= 1000) checkAndUnlock('speed_sub1');
    if (this.fastStreak >= 5) checkAndUnlock('lightning_fast');
    if (this.fastStreak >= 10 && responseTimeMs <= 1200) checkAndUnlock('sonic_brain');
    if (this.fastStreak >= 5 && responseTimeMs <= 800) checkAndUnlock('muscle_memory');
    if (this.combo >= 20) checkAndUnlock('perfectionist');

    // Category 6: Hiragana & Katakana Mastery
    if (this.reviewedHiraganaIds.size >= 10) checkAndUnlock('hiragana_novice');
    if (this.reviewedHiraganaIds.size >= 40) checkAndUnlock('hiragana_hero');
    if (this.reviewedKatakanaIds.size >= 10) checkAndUnlock('katakana_novice');
    if (this.reviewedKatakanaIds.size >= 40) checkAndUnlock('katakana_king');

    // Category 7: Kanji & Context Sentences
    if (this.reviewedKanjiIds.size >= 10) checkAndUnlock('kanji_explorer');
    if (this.reviewedKanjiIds.size >= 25) checkAndUnlock('kanji_scholar');

    // Category 8: SRS Mastery
    if (srsEngine && this.game) {
      const srsBreakdown = srsEngine.getSRSBreakdown(this.allItems || []);
      if (srsBreakdown.Mastered >= 1) checkAndUnlock('box5_first');
      if (srsBreakdown.Mastered >= 10) checkAndUnlock('box5_10');
    }

    return newlyUnlocked;
  }

  exportData() {
    return {
      xp: this.xp,
      level: this.level,
      combo: this.combo,
      maxCombo: this.maxCombo,
      dailyStreak: this.dailyStreak,
      lastStudyDate: this.lastStudyDate,
      dailyCardTarget: this.dailyCardTarget,
      dailyCardsDone: this.dailyCardsDone,
      dailyGoalsCompletedCount: this.dailyGoalsCompletedCount,
      unlockedAchievements: this.unlockedAchievements,
      totalCorrect: this.totalCorrect,
      totalCardsReviewed: this.totalCardsReviewed,
      reviewedHiraganaIds: Array.from(this.reviewedHiraganaIds),
      reviewedKatakanaIds: Array.from(this.reviewedKatakanaIds),
      reviewedKanjiIds: Array.from(this.reviewedKanjiIds),
      sentencesHeardCount: this.sentencesHeardCount
    };
  }
}
