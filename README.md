# FlashMe Japan

[![Build check](https://github.com/beedicks/flashme-japan/actions/workflows/check.yml/badge.svg)](https://github.com/beedicks/flashme-japan/actions/workflows/check.yml) ![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)

An offline flashcard trainer for reading Japanese. It covers all 104 hiragana, 116 katakana and 60 beginner kanji (40 JLPT N5, 20 N4), with spaced repetition, typed answers, spoken audio and a searchable reference codex.

It's a plain HTML/JS app with no server and no account. Open `index.html` and it runs, even from a USB stick.

## Features

- **Typed answers with live kana conversion:** type romaji (`ka`, `shi`, `mizu`) and it converts to kana as you go. Answers are checked against romaji, kana readings and English meanings.
- **Spaced repetition:** a five-box Leitner system moves each character up as you get it right and back down when you miss it.
- **Kanji context:** kanji cards show a sample sentence with reading and translation once you answer.
- **Spoken audio:** uses your browser's built-in Japanese voice if one is installed, so there are no audio files.
- **Drawing pad and 60-second blitz** for practicing stroke shapes and speed.
- **Codex:** browse and search every character, with readings, meanings, stroke counts and your own stats for each one.
- **Progress and badges:** XP levels, a daily streak, a most-missed list with a one-click review deck, and 50 achievements.
- **Portable progress:** saves in your browser automatically, and **Save USB / Load USB** exports or restores a JSON backup so you can move between computers.
- **Four themes**, and a layout that works on phones.

## Run it

Download or clone the repo, then open `index.html` in any modern browser (Chrome, Edge, Firefox or Safari). Nothing to install.

Fonts load from Google Fonts when you're online. Offline, the app falls back to your system's Japanese fonts.

### Keyboard

| Key | Action |
| --- | --- |
| `Enter` | Submit the answer, or go to the next card |
| `Space` | Replay the audio (when the answer box isn't focused) |
| `Esc` | Close the character details in the codex |

## Development

The source lives in `js/` as ES modules. Browsers block modules on `file://`, so `index.html` loads a single generated file, `js/app.bundle.js`. After editing anything in `js/`, rebuild it:

```bash
npm install
npm run build
```

```
js/
  app.js          app controller: routing, header, themes, backup
  engine/         spaced repetition, flashcard deck, kana input, gamification
  views/          flashcards, codex, stats screens
  data/           hiragana, katakana, kanji and achievement lists
  utils/          storage and audio
css/              one stylesheet per screen
```

`CODEX.txt` describes how the app is put together, and `JAPANESE_CODEX.md` is a printable reference of every character in the app.

## Privacy

Study progress stays in your browser under `flashme_japan_app_data_v1`. When you're online, the page requests fonts from Google Fonts. Use **Save USB** before clearing site data so you can restore your progress.

## License

MIT. See [LICENSE](LICENSE).
