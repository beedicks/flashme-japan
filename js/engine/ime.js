/**
 * FlashMe Japan - Live Romaji-to-Kana IME & Fuzzy Input Matcher
 * Handles instant typing conversion and answer verification across Romaji, Hiragana, Katakana & English meanings.
 */

// Full Romaji to Hiragana conversion lookup table
const ROMAJI_TO_HIRAGANA = {
  'kya':'きゃ','kyu':'きゅ','kyo':'きょ','sha':'しゃ','shu':'しゅ','sho':'しょ',
  'cha':'ちゃ','chu':'ちゅ','cho':'ちょ','nya':'にゃ','nyu':'にゅ','nyo':'にょ',
  'hya':'ひゃ','hyu':'ひゅ','hyo':'ひょ','mya':'みゃ','myu':'みゅ','myo':'みょ',
  'rya':'りゃ','ryu':'りゅ','ryo':'りょ','gya':'ぎゃ','gyu':'ぎゅ','gyo':'ぎょ',
  'ja':'じゃ','ju':'じゅ','jo':'じょ','bya':'びゃ','byu':'びゅ','byo':'びょ',
  'pya':'ぴゃ','pyu':'ぴゅ','pyo':'ぴょ',
  'ka':'か','ki':'き','ku':'く','ke':'け','ko':'こ',
  'sa':'さ','shi':'し','si':'し','su':'す','se':'せ','so':'そ',
  'ta':'た','chi':'ち','ti':'ち','tsu':'つ','tu':'つ','te':'て','to':'と',
  'na':'な','ni':'に','nu':'ぬ','ne':'ね','no':'の',
  'ha':'は','hi':'ひ','fu':'ふ','hu':'ふ','he':'へ','ho':'ほ',
  'ma':'ま','mi':'み','mu':'む','me':'め','mo':'も',
  'ya':'や','yu':'ゆ','yo':'よ',
  'ra':'ら','ri':'り','ru':'る','re':'れ','ro':'ろ',
  'wa':'わ','wo':'を','nn':'ん',"n'":'ん',
  'ga':'が','gi':'ぎ','gu':'ぐ','ge':'げ','go':'ご',
  'za':'ざ','ji':'じ','zi':'じ','zu':'ず','ze':'ぜ','zo':'ぞ',
  'da':'だ','di':'ぢ','du':'づ','de':'で','do':'ど',
  'ba':'ば','bi':'び','bu':'ぶ','be':'べ','bo':'ぼ',
  'pa':'ぱ','pi':'ぴ','pu':'ぷ','pe':'ぺ','po':'ぽ',
  'a':'あ','i':'い','u':'う','e':'え','o':'お','n':'ん'
};

/**
 * Converts romaji input text into Hiragana dynamically
 */
export function romajiToHiragana(text) {
  let str = text.toLowerCase();
  let result = '';
  let i = 0;
  
  while (i < str.length) {
    let matched = false;

    // Check double consonants (sokuton - small tsu)
    if (i < str.length - 1 && str[i] === str[i+1] && /[bcdfghjklmnpqrstvwxyz]/.test(str[i]) && str[i] !== 'n') {
      result += 'っ';
      i++;
      continue;
    }

    // Try matching 3 chars, then 2 chars, then 1 char
    for (let len = 3; len >= 1; len--) {
      if (i + len <= str.length) {
        let chunk = str.substring(i, i + len);
        if (ROMAJI_TO_HIRAGANA[chunk]) {
          result += ROMAJI_TO_HIRAGANA[chunk];
          i += len;
          matched = true;
          break;
        }
      }
    }

    if (!matched) {
      result += str[i];
      i++;
    }
  }

  return result;
}

/**
 * Normalizes input string (lowercasing, trimming, removing extra spaces)
 */
export function normalizeInput(input) {
  if (!input) return '';
  return input
    .trim()
    .toLowerCase()
    .replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, '')
    .replace(/\s+/g, ' ');
}

/**
 * Verifies if user input matches a flashcard target item
 */
export function validateAnswer(userInput, item, testMode = 'reading') {
  const normUser = normalizeInput(userInput);
  if (!normUser) return false;

  // 1. Direct Romaji Match
  if (item.romaji && normUser === item.romaji.toLowerCase()) {
    return true;
  }

  // 2. Direct Meanings Match
  if (item.meanings && item.meanings.some(m => normUser === m.toLowerCase())) {
    return true;
  }

  // 3. Direct Symbol Match
  if (normUser === item.symbol) {
    return true;
  }

  // 4. Onyomi / Kunyomi Match for Kanji
  if (item.onyomi && item.onyomi.some(o => normUser === o.toLowerCase() || romajiToHiragana(normUser) === romajiToHiragana(o))) {
    return true;
  }
  if (item.kunyomi && item.kunyomi.some(k => normUser === k.toLowerCase() || romajiToHiragana(normUser) === k)) {
    return true;
  }

  // 5. Romaji -> Kana matches symbol or item readings
  const convertedUserKana = romajiToHiragana(normUser);
  if (convertedUserKana === item.symbol) {
    return true;
  }
  if (item.kunyomi && item.kunyomi.includes(convertedUserKana)) {
    return true;
  }

  return false;
}
