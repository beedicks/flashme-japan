/**
 * FlashMe Japan - 50 Exhaustive Gamification Achievement Definitions
 */

export const ACHIEVEMENTS = [
  // --- Category 1: Cards & Milestones (1-10) ---
  { id: 'first_card', icon: '🌱', title: 'First Step', category: 'Milestones', description: 'Answer your first flashcard correctly.' },
  { id: 'cards_10', icon: '🥉', title: 'Getting Started', category: 'Milestones', description: 'Answer 10 total cards correctly.' },
  { id: 'cards_25', icon: '🥈', title: 'Quarter Century', category: 'Milestones', description: 'Answer 25 total cards correctly.' },
  { id: 'cards_50', icon: '🥇', title: 'Half Century', category: 'Milestones', description: 'Answer 50 total cards correctly.' },
  { id: 'cards_100', icon: '💯', title: 'Century Club', category: 'Milestones', description: 'Answer 100 total cards correctly.' },
  { id: 'cards_250', icon: '🏅', title: 'Quarter Thousand', category: 'Milestones', description: 'Answer 250 total cards correctly.' },
  { id: 'cards_500', icon: '🌟', title: 'Dedicated Scholar', category: 'Milestones', description: 'Answer 500 total cards correctly.' },
  { id: 'cards_1000', icon: '👑', title: 'Grandmaster Scholar', category: 'Milestones', description: 'Answer 1,000 total cards correctly.' },
  { id: 'cards_2500', icon: '🏛️', title: 'Legendary Mind', category: 'Milestones', description: 'Answer 2,500 total cards correctly.' },
  { id: 'cards_5000', icon: '✨', title: 'Omniscient', category: 'Milestones', description: 'Answer 5,000 total cards correctly.' },

  // --- Category 2: Level & XP Ranks (11-17) ---
  { id: 'level_2', icon: '🌱', title: 'Novice Rank', category: 'Level & XP', description: 'Reach Level 2 rank.' },
  { id: 'level_4', icon: '⚔️', title: 'Bushi Warrior', category: 'Level & XP', description: 'Reach Level 4 (Bushi) rank.' },
  { id: 'level_6', icon: '🥋', title: 'Tatsujin Master', category: 'Level & XP', description: 'Reach Level 6 (Tatsujin) rank.' },
  { id: 'level_8', icon: '🧙‍♂️', title: 'Sennin Sage', category: 'Level & XP', description: 'Reach Level 8 (Sennin Sage) rank.' },
  { id: 'level_10', icon: '🐉', title: 'Kanji King', category: 'Level & XP', description: 'Reach Level 10 (Kanji King) rank.' },
  { id: 'xp_1000', icon: '💫', title: 'XP Collector', category: 'Level & XP', description: 'Earn 1,000 total XP.' },
  { id: 'xp_3500', icon: '🌌', title: 'XP Master', category: 'Level & XP', description: 'Earn 3,500 total XP.' },

  // --- Category 3: Combos & Streaks (18-25) ---
  { id: 'streak_3', icon: '🔹', title: 'Spark', category: 'Combos & Streaks', description: 'Reach a 3-card correct combo streak.' },
  { id: 'streak_5', icon: '🔥', title: 'On Fire', category: 'Combos & Streaks', description: 'Reach a 5-card correct combo streak.' },
  { id: 'streak_10', icon: '⚡', title: 'Lightning Streak', category: 'Combos & Streaks', description: 'Reach a 10-card correct combo streak.' },
  { id: 'streak_15', icon: '💥', title: 'Unstoppable', category: 'Combos & Streaks', description: 'Reach a 15-card correct combo streak.' },
  { id: 'streak_20', icon: '🔮', title: 'Combo Master', category: 'Combos & Streaks', description: 'Reach a 20-card correct combo streak.' },
  { id: 'streak_30', icon: '🌀', title: 'Zen Flow', category: 'Combos & Streaks', description: 'Reach a 30-card correct combo streak.' },
  { id: 'streak_50', icon: '☄️', title: 'Untouchable', category: 'Combos & Streaks', description: 'Reach a 50-card correct combo streak.' },
  { id: 'streak_100', icon: '🌠', title: 'Flawless God', category: 'Combos & Streaks', description: 'Reach a 100-card correct combo streak.' },

  // --- Category 4: Daily Dedication & Routine (26-32) ---
  { id: 'daily_3', icon: '📅', title: '3-Day Streak', category: 'Daily Routine', description: 'Maintain a 3-day daily study streak.' },
  { id: 'daily_7', icon: '🗓️', title: 'Week Warrior', category: 'Daily Routine', description: 'Maintain a 7-day daily study streak.' },
  { id: 'daily_14', icon: '⌛', title: 'Fortnight Focus', category: 'Daily Routine', description: 'Maintain a 14-day daily study streak.' },
  { id: 'daily_30', icon: '🏆', title: 'Monthly Devotion', category: 'Daily Routine', description: 'Maintain a 30-day daily study streak.' },
  { id: 'daily_goal_1', icon: '🎯', title: 'Goal Getter', category: 'Daily Routine', description: 'Complete your daily card goal once.' },
  { id: 'daily_goal_5', icon: '🎯', title: 'Goal Machine', category: 'Daily Routine', description: 'Complete your daily card goal 5 times.' },
  { id: 'daily_goal_10', icon: '🧱', title: 'Unshakeable Routine', category: 'Daily Routine', description: 'Complete your daily card goal 10 times.' },

  // --- Category 5: Speed & Reflexes (33-38) ---
  { id: 'speed_demon', icon: '⏱️', title: 'Speed Demon', category: 'Speed & Reflexes', description: 'Answer a card in under 1.5 seconds.' },
  { id: 'speed_sub1', icon: '⚡', title: 'Sub-Second Reflex', category: 'Speed & Reflexes', description: 'Answer a card in under 1.0 second.' },
  { id: 'lightning_fast', icon: '🚀', title: 'Lightning Reflex', category: 'Speed & Reflexes', description: 'Answer 5 consecutive cards under 1.5 seconds each.' },
  { id: 'sonic_brain', icon: '🧠', title: 'Sonic Brain', category: 'Speed & Reflexes', description: 'Answer 10 consecutive cards under 1.2 seconds each.' },
  { id: 'muscle_memory', icon: '🦾', title: 'Muscle Memory', category: 'Speed & Reflexes', description: 'Answer 5 cards under 0.8 seconds each.' },
  { id: 'perfectionist', icon: '🎯', title: 'Flawless Session', category: 'Speed & Reflexes', description: 'Complete 20 cards in a row with 100% accuracy.' },

  // --- Category 6: Hiragana & Katakana Mastery (39-44) ---
  { id: 'hiragana_novice', icon: '🌸', title: 'Hiragana Beginner', category: 'Kana Mastery', description: 'Answer 10 different Hiragana cards.' },
  { id: 'hiragana_hero', icon: '🌸', title: 'Hiragana Hero', category: 'Kana Mastery', description: 'Answer 40 different Hiragana cards.' },
  { id: 'hiragana_master', icon: '🌸', title: 'Hiragana Sensei', category: 'Kana Mastery', description: 'Promote 30 Hiragana characters to SRS Box 3+.' },
  { id: 'katakana_novice', icon: '🏯', title: 'Katakana Beginner', category: 'Kana Mastery', description: 'Answer 10 different Katakana cards.' },
  { id: 'katakana_king', icon: '🏯', title: 'Katakana King', category: 'Kana Mastery', description: 'Answer 40 different Katakana cards.' },
  { id: 'katakana_master', icon: '🏯', title: 'Katakana Sensei', category: 'Kana Mastery', description: 'Promote 30 Katakana characters to SRS Box 3+.' },

  // --- Category 7: Kanji & Context Sentences (45-48) ---
  { id: 'kanji_explorer', icon: '⛩️', title: 'Kanji Explorer', category: 'Kanji Mastery', description: 'Answer 10 different Kanji cards.' },
  { id: 'kanji_scholar', icon: '⛩️', title: 'Kanji Scholar', category: 'Kanji Mastery', description: 'Answer 25 different Kanji cards.' },
  { id: 'kanji_n5_master', icon: '⛩️', title: 'JLPT N5 Master', category: 'Kanji Mastery', description: 'Promote 20 N5 Kanji to SRS Box 3+.' },
  { id: 'sentence_listener', icon: '🎧', title: 'Context Listener', category: 'Kanji Mastery', description: 'Listen to 15 Japanese context sentences.' },

  // --- Category 8: SRS & Codex Exploration (49-50) ---
  { id: 'box5_first', icon: '⭐', title: 'First Mastered', category: 'SRS Mastery', description: 'Promote your first character to SRS Box 5 (Mastered).' },
  { id: 'box5_10', icon: '🌟', title: 'Ten Masterpieces', category: 'SRS Mastery', description: 'Promote 10 characters to SRS Box 5 (Mastered).' }
];
