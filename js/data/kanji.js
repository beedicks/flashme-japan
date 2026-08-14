/**
 * FlashMe Japan - Comprehensive Beginner Kanji Dataset (JLPT N5 & N4)
 * Contains Kanji symbols, meanings, onyomi, kunyomi, strokes, radicals,
 * components breakdown, memory mnemonics, AND authentic sample sentences.
 */

export const KANJI_DATA = [
  // --- JLPT N5 Fundamental Kanji ---
  {
    id: 'kj_n5_01',
    symbol: '日',
    type: 'kanji',
    jlpt: 'N5',
    meanings: ['sun', 'day', 'japan'],
    onyomi: ['ニチ', 'ジツ'],
    kunyomi: ['ひ', 'か'],
    strokes: 4,
    radical: '日 (sun)',
    components: ['日 (sun)'],
    mnemonic: 'A pictogram of the sun with a central beam shining through the middle.',
    sentence: {
      japanese: 'きょうは日曜日です。',
      reading: 'Kyou wa nichiyoubi desu.',
      english: 'Today is Sunday.'
    }
  },
  {
    id: 'kj_n5_02',
    symbol: '月',
    type: 'kanji',
    jlpt: 'N5',
    meanings: ['moon', 'month'],
    onyomi: ['ゲツ', 'ガツ'],
    kunyomi: ['つき'],
    strokes: 4,
    radical: '月 (moon)',
    components: ['月 (moon)'],
    mnemonic: 'A crescent moon glowing with two wispy clouds drifting across it.',
    sentence: {
      japanese: '今月はとても忙しいです。',
      reading: 'Kongetsu wa totemo isogashii desu.',
      english: 'This month is very busy.'
    }
  },
  {
    id: 'kj_n5_03',
    symbol: '水',
    type: 'kanji',
    jlpt: 'N5',
    meanings: ['water'],
    onyomi: ['スイ'],
    kunyomi: ['みず'],
    strokes: 4,
    radical: '水 (water)',
    components: ['水 (river stream)'],
    mnemonic: 'A splashing river current with water droplets popping off both sides.',
    sentence: {
      japanese: '毎日、冷たい水を飲みます。',
      reading: 'Mainichi, tsumetai mizu o nomimasu.',
      english: 'I drink cold water every day.'
    }
  },
  {
    id: 'kj_n5_04',
    symbol: '火',
    type: 'kanji',
    jlpt: 'N5',
    meanings: ['fire'],
    onyomi: ['カ'],
    kunyomi: ['ひ'],
    strokes: 4,
    radical: '火 (fire)',
    components: ['火 (flame)'],
    mnemonic: 'A roaring campfire popping hot sparks into the night sky.',
    sentence: {
      japanese: '火曜日にテストがあります。',
      reading: 'Kayoubi ni tesuto ga arimasu.',
      english: 'There is a test on Tuesday.'
    }
  },
  {
    id: 'kj_n5_05',
    symbol: '木',
    type: 'kanji',
    jlpt: 'N5',
    meanings: ['tree', 'wood'],
    onyomi: ['モク', 'ボク'],
    kunyomi: ['き'],
    strokes: 4,
    radical: '木 (tree)',
    components: ['木 (wood)'],
    mnemonic: 'A sturdy trunk with deep roots below and wide branches reaching upward.',
    sentence: {
      japanese: '公園には大きな木があります。',
      reading: 'Kouen ni wa ookina ki ga arimasu.',
      english: 'There is a big tree in the park.'
    }
  },
  {
    id: 'kj_n5_06',
    symbol: '金',
    type: 'kanji',
    jlpt: 'N5',
    meanings: ['gold', 'money', 'metal'],
    onyomi: ['キン', 'コン'],
    kunyomi: ['かね'],
    strokes: 8,
    radical: '金 (gold)',
    components: ['人 (roof)', '王 (king)'],
    mnemonic: 'A wealthy king storing shiny gold metal nuggets beneath his vault roof.',
    sentence: {
      japanese: 'お金を財布に入れます。',
      reading: 'O-kane o saifu ni iremasu.',
      english: 'I put money in my wallet.'
    }
  },
  {
    id: 'kj_n5_07',
    symbol: '土',
    type: 'kanji',
    jlpt: 'N5',
    meanings: ['soil', 'earth', 'ground'],
    onyomi: ['ド', 'ト'],
    kunyomi: ['つち'],
    strokes: 3,
    radical: '土 (earth)',
    components: ['十 (cross)', '一 (ground)'],
    mnemonic: 'A green plant shoot sprouting out of fertile soil ground.',
    sentence: {
      japanese: '土曜日に友達と映画を見ます。',
      reading: 'Doyoubi ni tomodachi to eiga o mimasu.',
      english: 'I watch a movie with friends on Saturday.'
    }
  },
  {
    id: 'kj_n5_08',
    symbol: '人',
    type: 'kanji',
    jlpt: 'N5',
    meanings: ['person', 'people'],
    onyomi: ['ジン', 'ニン'],
    kunyomi: ['ひと'],
    strokes: 2,
    radical: '人 (person)',
    components: ['人 (person)'],
    mnemonic: 'A side profile of a human person taking a step forward.',
    sentence: {
      japanese: 'あの人は日本語の先生です。',
      reading: 'Ano hito wa Nihongo no sensei desu.',
      english: 'That person is a Japanese teacher.'
    }
  },
  {
    id: 'kj_n5_09',
    symbol: '一',
    type: 'kanji',
    jlpt: 'N5',
    meanings: ['one'],
    onyomi: ['イチ', 'イツ'],
    kunyomi: ['ひとつ', 'ひと'],
    strokes: 1,
    radical: '一 (one)',
    components: ['一 (one)'],
    mnemonic: 'A single horizontal stroke representing the number one.',
    sentence: {
      japanese: 'リンゴをひとつください。',
      reading: 'Ringo o hitotsu kudasai.',
      english: 'Please give me one apple.'
    }
  },
  {
    id: 'kj_n5_10',
    symbol: '二',
    type: 'kanji',
    jlpt: 'N5',
    meanings: ['two'],
    onyomi: ['ニ'],
    kunyomi: ['ふたつ', 'ふた'],
    strokes: 2,
    radical: '二 (two)',
    components: ['二 (two)'],
    mnemonic: 'Two parallel lines representing the number two.',
    sentence: {
      japanese: '猫が二匹います。',
      reading: 'Neko ga nihiki imasu.',
      english: 'There are two cats.'
    }
  },
  {
    id: 'kj_n5_11',
    symbol: '三',
    type: 'kanji',
    jlpt: 'N5',
    meanings: ['three'],
    onyomi: ['サン'],
    kunyomi: ['みっつ', 'み'],
    strokes: 3,
    radical: '一 (one)',
    components: ['三 (three)'],
    mnemonic: 'Three horizontal lines representing the number three.',
    sentence: {
      japanese: '三分待ちました。',
      reading: 'Sanfun machimashita.',
      english: 'I waited for three minutes.'
    }
  },
  {
    id: 'kj_n5_12',
    symbol: '四',
    type: 'kanji',
    jlpt: 'N5',
    meanings: ['four'],
    onyomi: ['シ'],
    kunyomi: ['よっつ', 'よん', 'よ'],
    strokes: 5,
    radical: '囗 (enclosure)',
    components: ['囗 (box)', '八 (divide)'],
    mnemonic: 'A square window frame divided into four panes.',
    sentence: {
      japanese: '四月に新しい学校が始まります。',
      reading: 'Shigatsu ni atarashii gakkou ga hajimarimasu.',
      english: 'New school starts in April.'
    }
  },
  {
    id: 'kj_n5_13',
    symbol: '五',
    type: 'kanji',
    jlpt: 'N5',
    meanings: ['five'],
    onyomi: ['ゴ'],
    kunyomi: ['いつつ', 'いつ'],
    strokes: 4,
    radical: '二 (two)',
    components: ['二 (two boundary)'],
    mnemonic: 'Five fingers forming an interconnected tally mark.',
    sentence: {
      japanese: '五時に仕事を終わります。',
      reading: 'Goji ni shigoto o owarimasu.',
      english: 'I finish work at five o\'clock.'
    }
  },
  {
    id: 'kj_n5_14',
    symbol: '六',
    type: 'kanji',
    jlpt: 'N5',
    meanings: ['six'],
    onyomi: ['ロク'],
    kunyomi: ['むっつ', 'むい'],
    strokes: 4,
    radical: '八 (eight)',
    components: ['亠 (top)', '八 (legs)'],
    mnemonic: 'A hat sitting above two legs counting to six.',
    sentence: {
      japanese: '六つの部屋があります。',
      reading: 'Muttsu no heya ga arimasu.',
      english: 'There are six rooms.'
    }
  },
  {
    id: 'kj_n5_15',
    symbol: '七',
    type: 'kanji',
    jlpt: 'N5',
    meanings: ['seven'],
    onyomi: ['シチ'],
    kunyomi: ['ななつ', 'なな'],
    strokes: 2,
    radical: '一 (one)',
    components: ['七 (seven)'],
    mnemonic: 'An upside-down number 7 sliced through by a sword.',
    sentence: {
      japanese: '朝七時に起きます。',
      reading: 'Asa shichiji ni okimasu.',
      english: 'I wake up at seven in the morning.'
    }
  },
  {
    id: 'kj_n5_16',
    symbol: '八',
    type: 'kanji',
    jlpt: 'N5',
    meanings: ['eight'],
    onyomi: ['ハチ'], kunyomi: ['やっつ', 'よう'], strokes: 2, radical: '八 (eight)',
    components: ['八 (open legs)'],
    mnemonic: 'An opening gate splitting outwards into eight directions.',
    sentence: {
      japanese: '八百屋で野菜を買いました。', reading: 'Yaoya de yasai o kaimashita.', english: 'I bought vegetables at the greengrocer.'
    }
  },
  {
    id: 'kj_n5_17',
    symbol: '九',
    type: 'kanji', jlpt: 'N5', meanings: ['nine'],
    onyomi: ['キュウ', 'ク'], kunyomi: ['ここのつ'], strokes: 2, radical: '乙 (second)',
    components: ['九 (hook)'],
    mnemonic: 'A gymnast twisting their body past 90 degrees to reach 9.',
    sentence: {
      japanese: '九月は涼しいです。', reading: 'Kugatsu wa suzushii desu.', english: 'September is cool.'
    }
  },
  {
    id: 'kj_n5_18',
    symbol: '十',
    type: 'kanji', jlpt: 'N5', meanings: ['ten'],
    onyomi: ['ジュウ', 'ジッ'], kunyomi: ['とお', 'と'], strokes: 2, radical: '十 (ten)',
    components: ['十 (cross)'],
    mnemonic: 'A complete cross matching 10 fingers held together.',
    sentence: {
      japanese: '十歳の男の子です。', reading: 'Jussai no otoko no ko desu.', english: 'He is a ten-year-old boy.'
    }
  },
  {
    id: 'kj_n5_19',
    symbol: '百',
    type: 'kanji', jlpt: 'N5', meanings: ['hundred'],
    onyomi: ['ヒャク'], kunyomi: ['もも'], strokes: 6, radical: '白 (white)',
    components: ['一 (one)', '白 (white)'],
    mnemonic: 'One white light splitting into 100 colorful rays.',
    sentence: {
      japanese: 'この本は百円です。', reading: 'Kono hon wa hyakuen desu.', english: 'This book is 100 yen.'
    }
  },
  {
    id: 'kj_n5_20',
    symbol: '千',
    type: 'kanji', jlpt: 'N5', meanings: ['thousand'],
    onyomi: ['セン'], kunyomi: ['ち'], strokes: 3, radical: '十 (ten)',
    components: ['ノ (slash)', '十 (ten)'],
    mnemonic: 'A cross representing 10 multiplied by a slant of 100 = 1,000.',
    sentence: {
      japanese: '千円札を持っています。', reading: 'Sen-en satsu o motte imasu.', english: 'I have a 1,000 yen bill.'
    }
  },
  {
    id: 'kj_n5_21',
    symbol: '万',
    type: 'kanji', jlpt: 'N5', meanings: ['ten thousand'],
    onyomi: ['マン', 'バン'], kunyomi: ['よろず'], strokes: 3, radical: '一 (one)',
    components: ['一 (top)', '勹 (wrap)'],
    mnemonic: 'A huge banner wrapping around ten thousand coins.',
    sentence: {
      japanese: '一万円の靴を買いました。', reading: 'Ichiman-en no kutsu o kaimashita.', english: 'I bought 10,000 yen shoes.'
    }
  },
  {
    id: 'kj_n5_22',
    symbol: '本',
    type: 'kanji', jlpt: 'N5', meanings: ['book', 'origin', 'main'],
    onyomi: ['ホン'], kunyomi: ['もと'], strokes: 5, radical: '木 (tree)',
    components: ['木 (tree)', '一 (base mark)'],
    mnemonic: 'A mark placed at the root base of a tree to show its origin/paper source.',
    sentence: {
      japanese: '図書館で面白い本を読みました。', reading: 'Toshokan de omoshiroi hon o yomimashita.', english: 'I read an interesting book at the library.'
    }
  },
  {
    id: 'kj_n5_23',
    symbol: '大',
    type: 'kanji', jlpt: 'N5', meanings: ['big', 'large'],
    onyomi: ['ダイ', 'タイ'], kunyomi: ['おおきい', 'おお'], strokes: 3, radical: '大 (big)',
    components: ['人 (person)', '一 (arms out)'],
    mnemonic: 'A person standing with arms outstretched wide to show something BIG.',
    sentence: {
      japanese: '大学で経済を勉強しています。', reading: 'Daigaku de keizai o benkyou shite imasu.', english: 'I am studying economics at university.'
    }
  },
  {
    id: 'kj_n5_24',
    symbol: '小',
    type: 'kanji', jlpt: 'N5', meanings: ['small', 'little'],
    onyomi: ['ショウ'], kunyomi: ['ちいさい', 'こ', 'お'], strokes: 3, radical: '小 (small)',
    components: ['丨 (center)', '八 (drops)'],
    mnemonic: 'Small water drops splashing away from a central line.',
    sentence: {
      japanese: '小さな鳥が歌っています。', reading: 'Chiisana tori ga utatte imasu.', english: 'A small bird is singing.'
    }
  },
  {
    id: 'kj_n5_25',
    symbol: '中',
    type: 'kanji', jlpt: 'N5', meanings: ['middle', 'inside', 'center'],
    onyomi: ['チュウ'], kunyomi: ['なか'], strokes: 4, radical: '丨 (line)',
    components: ['口 (box)', '丨 (line through)'],
    mnemonic: 'An arrow piercing straight through the middle center of a target box.',
    sentence: {
      japanese: '箱の中に写真があります。', reading: 'Hako no naka ni shashin ga arimasu.', english: 'There is a photo inside the box.'
    }
  },
  {
    id: 'kj_n5_26',
    symbol: '山',
    type: 'kanji', jlpt: 'N5', meanings: ['mountain'],
    onyomi: ['サン'], kunyomi: ['やま'], strokes: 3, radical: '山 (mountain)',
    components: ['山 (peaks)'],
    mnemonic: 'Three sharp mountain peaks rising into the sky.',
    sentence: {
      japanese: '富士山はとても綺麗です。', reading: 'Fujisan wa totemo kirei desu.', english: 'Mount Fuji is very beautiful.'
    }
  },
  {
    id: 'kj_n5_27',
    symbol: '川',
    type: 'kanji', jlpt: 'N5', meanings: ['river'],
    onyomi: ['セン'], kunyomi: ['かわ'], strokes: 3, radical: '川 (river)',
    components: ['川 (river streams)'],
    mnemonic: 'Three parallel streams of water flowing down a riverbed.',
    sentence: {
      japanese: '川で魚を捕まえました。', reading: 'Kawa de sakana o tsukamaemashita.', english: 'I caught fish in the river.'
    }
  },
  {
    id: 'kj_n5_28',
    symbol: '天',
    type: 'kanji', jlpt: 'N5', meanings: ['heaven', 'sky'],
    onyomi: ['テン'], kunyomi: ['あまつ', 'あめ'], strokes: 4, radical: '大 (big)',
    components: ['一 (sky level)', '大 (big person)'],
    mnemonic: 'The vast sky overhead stretching above even the tallest person.',
    sentence: {
      japanese: '今日の天気は晴れです。', reading: 'Kyou no tenki wa hare desu.', english: 'Today\'s weather is sunny.'
    }
  },
  {
    id: 'kj_n5_29',
    symbol: '気',
    type: 'kanji', jlpt: 'N5', meanings: ['spirit', 'energy', 'air'],
    onyomi: ['キ', 'ケ'], kunyomi: ['いき'], strokes: 6, radical: '气 (steam)',
    components: ['气 (steam)', '乂 (energy spark)'],
    mnemonic: 'Steam energy swirling upwards from boiling water.',
    sentence: {
      japanese: '元気ですか？はい、元気です！', reading: 'Genki desu ka? Hai, genki desu!', english: 'How are you? Yes, I am fine!'
    }
  },
  {
    id: 'kj_n5_30',
    symbol: '上',
    type: 'kanji', jlpt: 'N5', meanings: ['up', 'above', 'on top'],
    onyomi: ['ジョウ'], kunyomi: ['うえ', 'あげる', 'のぼる'], strokes: 3, radical: '一 (one)',
    components: ['一 (baseline)', '丨 (vertical branch up)'],
    mnemonic: 'A line pointing upward above the horizontal ground level.',
    sentence: {
      japanese: '机の上にカギがあります。', reading: 'Tsukue no ue ni kagi ga arimasu.', english: 'There is a key on the desk.'
    }
  },
  {
    id: 'kj_n5_31',
    symbol: '下',
    type: 'kanji', jlpt: 'N5', meanings: ['down', 'below', 'under'],
    onyomi: ['カ', 'ゲ'], kunyomi: ['した', 'さがる', 'ください'], strokes: 3, radical: '一 (one)',
    components: ['一 (baseline)', '丨 (vertical branch down)'],
    mnemonic: 'A stroke pointing downward below the baseline.',
    sentence: {
      japanese: '木のしたで休みましょう。', reading: 'Ki no shita de yasumimashou.', english: 'Let\'s rest under the tree.'
    }
  },
  {
    id: 'kj_n5_32',
    symbol: '左',
    type: 'kanji', jlpt: 'N5', meanings: ['left'],
    onyomi: ['サ'], kunyomi: ['ひだり'], strokes: 5, radical: '工 (work)',
    components: ['ナ (left arm)', '工 (engineering rule)'],
    mnemonic: 'Holding an engineering tool in your left hand.',
    sentence: {
      japanese: '左に曲がってください。', reading: 'Hidari ni magatte kudasai.', english: 'Please turn to the left.'
    }
  },
  {
    id: 'kj_n5_33',
    symbol: '右',
    type: 'kanji', jlpt: 'N5', meanings: ['right'],
    onyomi: ['ウ', 'ユウ'], kunyomi: ['みぎ'], strokes: 5, radical: '口 (mouth)',
    components: ['ナ (right arm)', '口 (mouth)'],
    mnemonic: 'Using your right hand to lift food up to your mouth.',
    sentence: {
      japanese: '右手でペンを持ちます。', reading: 'Migi te de pen o mochimasu.', english: 'I hold a pen with my right hand.'
    }
  },
  {
    id: 'kj_n5_34',
    symbol: '女',
    type: 'kanji', jlpt: 'N5', meanings: ['woman', 'female'],
    onyomi: ['ジョ', 'ニョ'], kunyomi: ['おんな', 'め'], strokes: 3, radical: '女 (woman)',
    components: ['女 (woman posture)'],
    mnemonic: 'A dancer curtsying gracefully with crossed arms.',
    sentence: {
      japanese: '彼女は親切な人です。', reading: 'Kanojo wa shinsetsu na hito desu.', english: 'She is a kind person.'
    }
  },
  {
    id: 'kj_n5_35',
    symbol: '男',
    type: 'kanji', jlpt: 'N5', meanings: ['man', 'male'],
    onyomi: ['ダン', 'ナン'], kunyomi: ['おとこ'], strokes: 7, radical: '田 (rice field)',
    components: ['田 (rice field)', '力 (strength/plow)'],
    mnemonic: 'Applying physical muscle strength to work in the rice field.',
    sentence: {
      japanese: '男の人がサッカーをしています。', reading: 'Otoko no hito ga sakkaa o shite imasu.', english: 'A man is playing soccer.'
    }
  },
  {
    id: 'kj_n5_36',
    symbol: '子',
    type: 'kanji', jlpt: 'N5', meanings: ['child'],
    onyomi: ['シ', 'ス'], kunyomi: ['こ'], strokes: 3, radical: '子 (child)',
    components: ['子 (swaddled baby)'],
    mnemonic: 'A tiny swaddled baby waving its arms around happily.',
    sentence: {
      japanese: '子供たちが楽しそうに遊んでいます。', reading: 'Kodomo-tachi ga tanoshisou ni asonde imasu.', english: 'The children are playing happily.'
    }
  },
  {
    id: 'kj_n5_37',
    symbol: '学',
    type: 'kanji', jlpt: 'N5', meanings: ['study', 'learn', 'science'],
    onyomi: ['ガク'], kunyomi: ['まなぶ'], strokes: 8, radical: '子 (child)',
    components: ['⺌ (school roof sparks)', '冖 (cover)', '子 (child)'],
    mnemonic: 'A young child studying beneath the roof of a schoolhouse.',
    sentence: {
      japanese: '学校で日本語を学んでいます。', reading: 'Gakkou de Nihongo o manande imasu.', english: 'I am learning Japanese at school.'
    }
  },
  {
    id: 'kj_n5_38',
    symbol: '生',
    type: 'kanji', jlpt: 'N5', meanings: ['life', 'birth', 'student'],
    onyomi: ['セイ', 'ショウ'], kunyomi: ['いきる', 'うまる', 'なま'], strokes: 5, radical: '生 (life)',
    components: ['土 (earth)', '丿 (fresh sprout)'],
    mnemonic: 'A fresh green shoot coming to life out of the earth.',
    sentence: {
      japanese: '私は学生です。', reading: 'Watashi wa gakusei desu.', english: 'I am a student.'
    }
  },
  {
    id: 'kj_n5_39',
    symbol: '先',
    type: 'kanji', jlpt: 'N5', meanings: ['before', 'previous', 'ahead'],
    onyomi: ['セン'], kunyomi: ['さき'], strokes: 6, radical: '儿 (legs)',
    components: ['牛 (leader horn)', '儿 (walking legs)'],
    mnemonic: 'A senior guide walking ahead to lead the way.',
    sentence: {
      japanese: '先週の金曜日に京都へ行きました。', reading: 'Senshuu no kinyoubi ni Kyouto e ikimashita.', english: 'I went to Kyoto last Friday.'
    }
  },
  {
    id: 'kj_n5_40',
    symbol: '年',
    type: 'kanji', jlpt: 'N5', meanings: ['year', 'age'],
    onyomi: ['ネン'], kunyomi: ['とし'], strokes: 6, radical: '干 (dry)',
    components: ['禾 (grain harvest)', '干 (stalk)'],
    mnemonic: 'Harvesting grain stalks once every annual year.',
    sentence: {
      japanese: '来年、日本に旅行したいです。', reading: 'Rainen, Nihon ni ryokou shitai desu.', english: 'I want to travel to Japan next year.'
    }
  },

  // --- JLPT N4 Practical Kanji ---
  {
    id: 'kj_n4_01',
    symbol: '食',
    type: 'kanji', jlpt: 'N4', meanings: ['eat', 'food'],
    onyomi: ['ショク', 'ジキ'], kunyomi: ['たべる', 'くう'], strokes: 9, radical: '食 (food)',
    components: ['人 (person)', '良 (good)'],
    mnemonic: 'A hungry person gathering at the table to enjoy good food.',
    sentence: {
      japanese: '一緒に昼ご飯を食べましょう。', reading: 'Issho ni hirugohan o tabemashou.', english: 'Let\'s eat lunch together.'
    }
  },
  {
    id: 'kj_n4_02',
    symbol: '飲',
    type: 'kanji', jlpt: 'N4', meanings: ['drink'],
    onyomi: ['イン'], kunyomi: ['のむ'], strokes: 12, radical: '食 (food)',
    components: ['食 (food)', '欠 (yawn/open mouth)'],
    mnemonic: 'Opening your mouth wide after eating to drink cool green tea.',
    sentence: {
      japanese: '温かいお茶を飲みます。', reading: 'Atatakai ocha o nomimasu.', english: 'I drink warm green tea.'
    }
  },
  {
    id: 'kj_n4_03',
    symbol: '見',
    type: 'kanji', jlpt: 'N4', meanings: ['see', 'look', 'watch'],
    onyomi: ['ケン'], kunyomi: ['みる', 'みえる'], strokes: 7, radical: '見 (see)',
    components: ['目 (eye)', '儿 (legs)'],
    mnemonic: 'A giant eye sitting on walking legs to see everything around.',
    sentence: {
      japanese: '昨日、面白い映画を見ました。', reading: 'Kinou, omoshiroi eiga o mimashita.', english: 'Yesterday I watched an interesting movie.'
    }
  },
  {
    id: 'kj_n4_04',
    symbol: '聞',
    type: 'kanji', jlpt: 'N4', meanings: ['hear', 'listen', 'ask'],
    onyomi: ['ブン', 'モン'], kunyomi: ['きく', 'きこえる'], strokes: 14, radical: '耳 (ear)',
    components: ['門 (gate)', '耳 (ear)'],
    mnemonic: 'Pressing your ear against a wooden gate to listen carefully.',
    sentence: {
      japanese: '毎朝、音楽を聞きます。', reading: 'Maiasa, ongaku o kikimasu.', english: 'I listen to music every morning.'
    }
  },
  {
    id: 'kj_n4_05',
    symbol: '行',
    type: 'kanji', jlpt: 'N4', meanings: ['go', 'conduct', 'line'],
    onyomi: ['コウ', 'ギョウ'], kunyomi: ['いく', 'おこなう'], strokes: 6, radical: '行 (go)',
    components: ['彳 (left step)', '亍 (right step)'],
    mnemonic: 'Left foot, right foot pacing forward along a walking path.',
    sentence: {
      japanese: 'バスで図書室へ行きます。', reading: 'Basu de Toshoshitsu e ikimasu.', english: 'I go to the library by bus.'
    }
  },
  {
    id: 'kj_n4_06',
    symbol: '来',
    type: 'kanji', jlpt: 'N4', meanings: ['come', 'next'],
    onyomi: ['ライ'], kunyomi: ['くる', 'きたる'], strokes: 7, radical: '木 (tree)',
    components: ['木 (tree)', '米 (grains)'],
    mnemonic: 'Bountiful harvest grain arriving as autumn comes around.',
    sentence: {
      japanese: '明日、友達が家に来ます。', reading: 'Ashita, tomodachi ga ie ni kimasu.', english: 'Tomorrow, a friend is coming to my house.'
    }
  },
  {
    id: 'kj_n4_07',
    symbol: '出',
    type: 'kanji', jlpt: 'N4', meanings: ['exit', 'leave', 'put out'],
    onyomi: ['シュツ', 'スイ'], kunyomi: ['でる', 'だす'], strokes: 5, radical: '凵 (container)',
    components: ['山 (mountain 1)', '山 (mountain 2)'],
    mnemonic: 'Two mountain peaks growing up and exiting out of the ground.',
    sentence: {
      japanese: '八時に家を出ます。', reading: 'Hachiji ni ie o demasu.', english: 'I leave home at eight o\'clock.'
    }
  },
  {
    id: 'kj_n4_08',
    symbol: '入',
    type: 'kanji', jlpt: 'N4', meanings: ['enter', 'insert'],
    onyomi: ['ニュウ'], kunyomi: ['はいる', 'いれる'], strokes: 2, radical: '入 (enter)',
    components: ['入 (tent entrance)'],
    mnemonic: 'Stepping inside through an open tent entrance.',
    sentence: {
      japanese: 'お風呂に入ってリラックスします。', reading: 'Ofuro ni hairte rirakkusu shimasu.', english: 'I take a bath and relax.'
    }
  },
  {
    id: 'kj_n4_09',
    symbol: '買',
    type: 'kanji', jlpt: 'N4', meanings: ['buy'],
    onyomi: ['バイ'], kunyomi: ['かう'], strokes: 12, radical: '貝 (shell)',
    components: ['四 (net)', '貝 (cowrie money shell)'],
    mnemonic: 'Catching valuable money shells in a net to buy goods.',
    sentence: {
      japanese: 'スーパーで野菜を買いました。', reading: 'Suupaa de yasai o kaimashita.', english: 'I bought vegetables at the supermarket.'
    }
  },
  {
    id: 'kj_n4_10',
    symbol: '書',
    type: 'kanji', jlpt: 'N4', meanings: ['write', 'book'],
    onyomi: ['ショ'], kunyomi: ['かく'], strokes: 10, radical: '日 (sun)',
    components: ['聿 (writing brush hand)', '日 (sun/day)'],
    mnemonic: 'Holding a brush hand to write words down all day.',
    sentence: {
      japanese: '日本語で手紙を書きます。', reading: 'Nihongo de tegami o kakimasu.', english: 'I write a letter in Japanese.'
    }
  },
  {
    id: 'kj_n4_11',
    symbol: '読',
    type: 'kanji', jlpt: 'N4', meanings: ['read'],
    onyomi: ['ドク', 'トク'], kunyomi: ['よむ'], strokes: 14, radical: '言 (speech)',
    components: ['言 (words/speech)', '売 (sell/exchange)'],
    mnemonic: 'Speaking words out loud while exchanging stories from a book.',
    sentence: {
      japanese: '毎晩、新聞を読みます。', reading: 'Maiban, shinbun o yomimasu.', english: 'I read the newspaper every evening.'
    }
  },
  {
    id: 'kj_n4_12',
    symbol: '話',
    type: 'kanji', jlpt: 'N4', meanings: ['talk', 'speak', 'story'],
    onyomi: ['ワ'], kunyomi: ['はなす', 'はなし'], strokes: 13, radical: '言 (speech)',
    components: ['言 (speech)', '舌 (tongue)'],
    mnemonic: 'Moving your speech tongue inside your mouth to talk.',
    sentence: {
      japanese: '電話で先生と話しました。', reading: 'Denwa de sensei to hanashimashita.', english: 'I spoke with the teacher on the phone.'
    }
  },
  {
    id: 'kj_n4_13',
    symbol: '新',
    type: 'kanji', jlpt: 'N4', meanings: ['new', 'fresh'],
    onyomi: ['シン'], kunyomi: ['あたらしい', 'あらた'], strokes: 13, radical: '斤 (axe)',
    components: ['立 (standing tree)', '木 (wood)', '斤 (axe)'],
    mnemonic: 'Cutting a standing tree with a sharp axe to get fresh new wood.',
    sentence: {
      japanese: '新しい車を買いたいです。', reading: 'Atarashii kuruma o kaitai desu.', english: 'I want to buy a new car.'
    }
  },
  {
    id: 'kj_n4_14',
    symbol: '古',
    type: 'kanji', jlpt: 'N4', meanings: ['old'],
    onyomi: ['コ'], kunyomi: ['ふるい'], strokes: 5, radical: '口 (mouth)',
    components: ['十 (ten)', '口 (mouth)'],
    mnemonic: 'A ancient story told through ten generations by word of mouth.',
    sentence: {
      japanese: 'このお寺はとても古いですか？', reading: 'Kono o-tera wa totemo furui desu ka?', english: 'Is this temple very old?'
    }
  },
  {
    id: 'kj_n4_15',
    symbol: '高',
    type: 'kanji', jlpt: 'N4', meanings: ['high', 'expensive', 'tall'],
    onyomi: ['コウ'], kunyomi: ['たかい', 'たかまる'], strokes: 10, radical: '高 (tall)',
    components: ['高 (tall pagoda tower)'],
    mnemonic: 'A tall wooden pagoda tower soaring high up into the clouds.',
    sentence: {
      japanese: '高い山に登りました。', reading: 'Takai yama ni noborimashita.', english: 'I climbed a tall mountain.'
    }
  },
  {
    id: 'kj_n4_16',
    symbol: '安',
    type: 'kanji', jlpt: 'N4', meanings: ['cheap', 'peaceful', 'safe'],
    onyomi: ['アン'], kunyomi: ['やすい'], strokes: 6, radical: '宀 (roof)',
    components: ['宀 (roof)', '女 (woman)'],
    mnemonic: 'Feeling peaceful and safe resting under a solid house roof.',
    sentence: {
      japanese: 'この辞書は安いです。', reading: 'Kono jisho wa yasui desu.', english: 'This dictionary is cheap.'
    }
  },
  {
    id: 'kj_n4_17',
    symbol: '多',
    type: 'kanji', jlpt: 'N4', meanings: ['many', 'much'],
    onyomi: ['タ'], kunyomi: ['おい'], strokes: 6, radical: '夕 (evening)',
    components: ['夕 (evening moon 1)', '夕 (evening moon 2)'],
    mnemonic: 'Many evening moons passing across night after night.',
    sentence: {
      japanese: '公園に人がたくさんいます。', reading: 'Kouen ni hito ga takusan imasu.', english: 'There are many people in the park.'
    }
  },
  {
    id: 'kj_n4_18',
    symbol: '少',
    type: 'kanji', jlpt: 'N4', meanings: ['few', 'little'],
    onyomi: ['ショウ'], kunyomi: ['すくない', 'すこし'], strokes: 4, radical: '小 (small)',
    components: ['小 (small)', 'ノ (slash)'],
    mnemonic: 'Slashing a small piece to leave only a tiny little amount.',
    sentence: {
      japanese: '日本語が少し話せます。', reading: 'Nihongo ga sukoshi hanasemasu.', english: 'I can speak a little Japanese.'
    }
  },
  {
    id: 'kj_n4_19',
    symbol: '長',
    type: 'kanji', jlpt: 'N4', meanings: ['long', 'leader'],
    onyomi: ['チョウ'], kunyomi: ['ながい'], strokes: 8, radical: '長 (long)',
    components: ['長 (leader hair)'],
    mnemonic: 'A tribal leader with flowing long hair walking tall.',
    sentence: {
      japanese: '川の長さはどれくらいですか？', reading: 'Kawa no nagasa wa dore kurai desu ka?', english: 'How long is the river?'
    }
  },
  {
    id: 'kj_n4_20',
    symbol: '友',
    type: 'kanji', jlpt: 'N4', meanings: ['friend'],
    onyomi: ['ユウ'], kunyomi: ['とも'], strokes: 4, radical: '又 (again)',
    components: ['十 (cross hands)', '又 (right hand)'],
    mnemonic: 'Two friends extending right hands to clasp in a warm handshake.',
    sentence: {
      japanese: '親友と一緒にカフェへ行きました。', reading: 'Shin\'yuu to issho ni kafe e ikimashita.', english: 'I went to a cafe with my best friend.'
    }
  }
];
