/**
 * FlashMe Japan - Complete Katakana Dataset
 * Includes Gojūon (Basic 46), Dakuon & Handakuon (25), Yōon (36), and Extended Katakana (12)
 */

export const KATAKANA_DATA = [
  // --- Basic Gojūon (46) ---
  { id: 'k_a', symbol: 'ア', type: 'katakana', group: 'basic', romaji: 'a', meanings: ['a'], sampleWord: 'アイス (aisu - ice cream)' },
  { id: 'k_i', symbol: 'イ', type: 'katakana', group: 'basic', romaji: 'i', meanings: ['i'], sampleWord: 'インク (inku - ink)' },
  { id: 'k_u', symbol: 'ウ', type: 'katakana', group: 'basic', romaji: 'u', meanings: ['u'], sampleWord: 'ウェブ (webu - web)' },
  { id: 'k_e', symbol: 'エ', type: 'katakana', group: 'basic', romaji: 'e', meanings: ['e'], sampleWord: 'エアコン (eakon - air conditioner)' },
  { id: 'k_o', symbol: 'オ', type: 'katakana', group: 'basic', romaji: 'o', meanings: ['o'], sampleWord: 'オレンジ (orenji - orange)' },

  { id: 'k_ka', symbol: 'カ', type: 'katakana', group: 'basic', romaji: 'ka', meanings: ['ka'], sampleWord: 'カメラ (kamera - camera)' },
  { id: 'k_ki', symbol: 'キ', type: 'katakana', group: 'basic', romaji: 'ki', meanings: ['ki'], sampleWord: 'キャンプ (kyampu - camp)' },
  { id: 'k_ku', symbol: 'ク', type: 'katakana', group: 'basic', romaji: 'ku', meanings: ['ku'], sampleWord: 'クラス (kurasu - class)' },
  { id: 'k_ke', symbol: 'ケ', type: 'katakana', group: 'basic', romaji: 'ke', meanings: ['ke'], sampleWord: 'ケーキ (keeki - cake)' },
  { id: 'k_ko', symbol: 'コ', type: 'katakana', group: 'basic', romaji: 'ko', meanings: ['ko'], sampleWord: 'コーヒー (koohii - coffee)' },

  { id: 'k_sa', symbol: 'サ', type: 'katakana', group: 'basic', romaji: 'sa', meanings: ['sa'], sampleWord: 'サラダ (sarada - salad)' },
  { id: 'k_shi', symbol: 'シ', type: 'katakana', group: 'basic', romaji: 'shi', meanings: ['shi', 'si'], sampleWord: 'シャツ (shatsu - shirt)' },
  { id: 'k_su', symbol: 'ス', type: 'katakana', group: 'basic', romaji: 'su', meanings: ['su'], sampleWord: 'スポーツ (supootsu - sports)' },
  { id: 'k_se', symbol: 'セ', type: 'katakana', group: 'basic', romaji: 'se', meanings: ['se'], sampleWord: 'セーター (seetaa - sweater)' },
  { id: 'k_so', symbol: 'ソ', type: 'katakana', group: 'basic', romaji: 'so', meanings: ['so'], sampleWord: 'ソファ (sofa - sofa)' },

  { id: 'k_ta', symbol: 'タ', type: 'katakana', group: 'basic', romaji: 'ta', meanings: ['ta'], sampleWord: 'タクシー (takushii - taxi)' },
  { id: 'k_chi', symbol: 'チ', type: 'katakana', group: 'basic', romaji: 'chi', meanings: ['chi', 'ti'], sampleWord: 'チケット (chiketto - ticket)' },
  { id: 'k_tsu', symbol: 'ツ', type: 'katakana', group: 'basic', romaji: 'tsu', meanings: ['tsu', 'tu'], sampleWord: 'ツアー (tsuaa - tour)' },
  { id: 'k_te', symbol: 'テ', type: 'katakana', group: 'basic', romaji: 'te', meanings: ['te'], sampleWord: 'テスト (tesuto - test)' },
  { id: 'k_to', symbol: 'ト', type: 'katakana', group: 'basic', romaji: 'to', meanings: ['to'], sampleWord: 'トマト (tomato - tomato)' },

  { id: 'k_na', symbol: 'ナ', type: 'katakana', group: 'basic', romaji: 'na', meanings: ['na'], sampleWord: 'ナイフ (naifu - knife)' },
  { id: 'k_ni', symbol: 'ニ', type: 'katakana', group: 'basic', romaji: 'ni', meanings: ['ni'], sampleWord: 'ニュース (nyuusu - news)' },
  { id: 'k_nu', symbol: 'ヌ', type: 'katakana', group: 'basic', romaji: 'nu', meanings: ['nu'], sampleWord: 'ヌードル (nuudoru - noodle)' },
  { id: 'k_ne', symbol: 'ネ', type: 'katakana', group: 'basic', romaji: 'ne', meanings: ['ne'], sampleWord: 'ネクタイ (nekutai - tie)' },
  { id: 'k_no', symbol: 'ノ', type: 'katakana', group: 'basic', romaji: 'no', meanings: ['no'], sampleWord: 'ノート (nooto - notebook)' },

  { id: 'k_ha', symbol: 'ハ', type: 'katakana', group: 'basic', romaji: 'ha', meanings: ['ha'], sampleWord: 'ハンバーガー (hanbaagaa)' },
  { id: 'k_hi', symbol: 'ヒ', type: 'katakana', group: 'basic', romaji: 'hi', meanings: ['hi'], sampleWord: 'ヒーロー (hiiroo - hero)' },
  { id: 'k_fu', symbol: 'フ', type: 'katakana', group: 'basic', romaji: 'fu', meanings: ['fu', 'hu'], sampleWord: 'フォーク (fooku - fork)' },
  { id: 'k_he', symbol: 'ヘ', type: 'katakana', group: 'basic', romaji: 'he', meanings: ['he'], sampleWord: 'ヘリコプター (herikoputaa)' },
  { id: 'k_ho', symbol: 'ホ', type: 'katakana', group: 'basic', romaji: 'ho', meanings: ['ho'], sampleWord: 'ホテル (hoteru - hotel)' },

  { id: 'k_ma', symbol: 'マ', type: 'katakana', group: 'basic', romaji: 'ma', meanings: ['ma'], sampleWord: 'マイク (maiku - microphone)' },
  { id: 'k_mi', symbol: 'ミ', type: 'katakana', group: 'basic', romaji: 'mi', meanings: ['mi'], sampleWord: 'ミルク (miruku - milk)' },
  { id: 'k_mu', symbol: 'ム', type: 'katakana', group: 'basic', romaji: 'mu', meanings: ['mu'], sampleWord: 'ムービー (muubii - movie)' },
  { id: 'k_me', symbol: 'メ', type: 'katakana', group: 'basic', romaji: 'me', meanings: ['me'], sampleWord: 'メニュー (menyuu - menu)' },
  { id: 'k_mo', symbol: 'モ', type: 'katakana', group: 'basic', romaji: 'mo', meanings: ['mo'], sampleWord: 'モデル (moderu - model)' },

  { id: 'k_ya', symbol: 'ヤ', type: 'katakana', group: 'basic', romaji: 'ya', meanings: ['ya'], sampleWord: '野球 (yakyuu - baseball)' },
  { id: 'k_yu', symbol: 'ユ', type: 'katakana', group: 'basic', romaji: 'yu', meanings: ['yu'], sampleWord: 'ユニフォーム (yunifoomu)' },
  { id: 'k_yo', symbol: 'ヨ', type: 'katakana', group: 'basic', romaji: 'yo', meanings: ['yo'], sampleWord: 'ヨーグルト (yooguruto)' },

  { id: 'k_ra', symbol: 'ラ', type: 'katakana', group: 'basic', romaji: 'ra', meanings: ['ra'], sampleWord: 'ラジオ (rajio - radio)' },
  { id: 'k_ri', symbol: 'リ', type: 'katakana', group: 'basic', romaji: 'ri', meanings: ['ri'], sampleWord: 'リンゴ (ringo - apple)' },
  { id: 'k_ru', symbol: 'ル', type: 'katakana', group: 'basic', romaji: 'ru', meanings: ['ru'], sampleWord: 'ルール (ruuru - rule)' },
  { id: 'k_re', symbol: 'レ', type: 'katakana', group: 'basic', romaji: 're', meanings: ['re'], sampleWord: 'レストラン (resutoran)' },
  { id: 'k_ro', symbol: 'ロ', type: 'katakana', group: 'basic', romaji: 'ro', meanings: ['ro'], sampleWord: 'ロボット (robotto - robot)' },

  { id: 'k_wa', symbol: 'ワ', type: 'katakana', group: 'basic', romaji: 'wa', meanings: ['wa'], sampleWord: 'ワイン (wain - wine)' },
  { id: 'k_wo', symbol: 'ヲ', type: 'katakana', group: 'basic', romaji: 'wo', meanings: ['wo', 'o'], sampleWord: 'ヲ (rarely used katakana wo)' },
  { id: 'k_n',  symbol: 'ン', type: 'katakana', group: 'basic', romaji: 'n',  meanings: ['n', 'nn'], sampleWord: 'コイン (koin - coin)' },

  // --- Dakuon & Handakuon (25) ---
  { id: 'k_ga', symbol: 'ガ', type: 'katakana', group: 'dakuon', romaji: 'ga', meanings: ['ga'], sampleWord: 'ガラス (garasu - glass)' },
  { id: 'k_gi', symbol: 'ギ', type: 'katakana', group: 'dakuon', romaji: 'gi', meanings: ['gi'], sampleWord: 'ギター (gitaa - guitar)' },
  { id: 'k_gu', symbol: 'グ', type: 'katakana', group: 'dakuon', romaji: 'gu', meanings: ['gu'], sampleWord: 'グループ (guruupu - group)' },
  { id: 'k_ge', symbol: 'ゲ', type: 'katakana', group: 'dakuon', romaji: 'ge', meanings: ['ge'], sampleWord: 'ゲーム (geemu - game)' },
  { id: 'k_go', symbol: 'ゴ', type: 'katakana', group: 'dakuon', romaji: 'go', meanings: ['go'], sampleWord: 'ゴルフ (gorufu - golf)' },

  { id: 'k_za', symbol: 'ザ', type: 'katakana', group: 'dakuon', romaji: 'za', meanings: ['za'], sampleWord: 'デザイン (dezain - design)' },
  { id: 'k_ji', symbol: 'ジ', type: 'katakana', group: 'dakuon', romaji: 'ji', meanings: ['ji', 'zi'], sampleWord: 'ジュース (juusu - juice)' },
  { id: 'k_zu', symbol: 'ズ', type: 'katakana', group: 'dakuon', romaji: 'zu', meanings: ['zu'], sampleWord: 'サイズ (saizu - size)' },
  { id: 'k_ze', symbol: 'ゼ', type: 'katakana', group: 'dakuon', romaji: 'ze', meanings: ['ze'], sampleWord: 'ゼロ (zero - zero)' },
  { id: 'k_zo', symbol: 'ゾ', type: 'katakana', group: 'dakuon', romaji: 'zo', meanings: ['zo'], sampleWord: 'ゾーン (zoon - zone)' },

  { id: 'k_da', symbol: 'ダ', type: 'katakana', group: 'dakuon', romaji: 'da', meanings: ['da'], sampleWord: 'ダンス (dansu - dance)' },
  { id: 'k_dji', symbol: 'ヂ', type: 'katakana', group: 'dakuon', romaji: 'ji', meanings: ['ji', 'dji'], sampleWord: 'ヂ (rarely used katakana)' },
  { id: 'k_dzu', symbol: 'ヅ', type: 'katakana', group: 'dakuon', romaji: 'zu', meanings: ['zu', 'dzu'], sampleWord: 'ヅ (rarely used katakana)' },
  { id: 'k_de', symbol: 'デ', type: 'katakana', group: 'dakuon', romaji: 'de', meanings: ['de'], sampleWord: 'デパート (depaato - department store)' },
  { id: 'k_do', symbol: 'ド', type: 'katakana', group: 'dakuon', romaji: 'do', meanings: ['do'], sampleWord: 'ドア (doa - door)' },

  { id: 'k_ba', symbol: 'バ', type: 'katakana', group: 'dakuon', romaji: 'ba', meanings: ['ba'], sampleWord: 'バス (basu - bus)' },
  { id: 'k_bi', symbol: 'ビ', type: 'katakana', group: 'dakuon', romaji: 'bi', meanings: ['bi'], sampleWord: 'ビル (biru - building)' },
  { id: 'k_bu', symbol: 'ブ', type: 'katakana', group: 'dakuon', romaji: 'bu', meanings: ['bu'], sampleWord: 'ブーツ (buutsu - boots)' },
  { id: 'k_be', symbol: 'ベ', type: 'katakana', group: 'dakuon', romaji: 'be', meanings: ['be'], sampleWord: 'ベッド (beddo - bed)' },
  { id: 'k_bo', symbol: 'ボ', type: 'katakana', group: 'dakuon', romaji: 'bo', meanings: ['bo'], sampleWord: 'ボール (booru - ball)' },

  { id: 'k_pa', symbol: 'パ', type: 'katakana', group: 'dakuon', romaji: 'pa', meanings: ['pa'], sampleWord: 'パスポート (pasupooto - passport)' },
  { id: 'k_pi', symbol: 'ピ', type: 'katakana', group: 'dakuon', romaji: 'pi', meanings: ['pi'], sampleWord: 'ピアノ (piano - piano)' },
  { id: 'k_pu', symbol: 'プ', type: 'katakana', group: 'dakuon', romaji: 'pu', meanings: ['pu'], sampleWord: 'プレゼント (purezento)' },
  { id: 'k_pe', symbol: 'ペ', type: 'katakana', group: 'dakuon', romaji: 'pe', meanings: ['pe'], sampleWord: 'ページ (peeji - page)' },
  { id: 'k_po', symbol: 'ポ', type: 'katakana', group: 'dakuon', romaji: 'po', meanings: ['po'], sampleWord: 'ポスト (posuto - post box)' },

  // --- Yōon Digraphs (36) ---
  { id: 'k_kya', symbol: 'キャ', type: 'katakana', group: 'yoon', romaji: 'kya', meanings: ['kya'], sampleWord: 'キャンプ (kyampu - camp)' },
  { id: 'k_kyu', symbol: 'キュ', type: 'katakana', group: 'yoon', romaji: 'kyu', meanings: ['kyu'], sampleWord: 'キューブ (kyuubu - cube)' },
  { id: 'k_kyo', symbol: 'キョ', type: 'katakana', group: 'yoon', romaji: 'kyo', meanings: ['kyo'], sampleWord: 'キロ (kiro - kilo)' },

  { id: 'k_sha', symbol: 'シャ', type: 'katakana', group: 'yoon', romaji: 'sha', meanings: ['sha'], sampleWord: 'シャワー (shawaa - shower)' },
  { id: 'k_shu', symbol: 'シュ', type: 'katakana', group: 'yoon', romaji: 'shu', meanings: ['shu'], sampleWord: 'シュガー (shugaa - sugar)' },
  { id: 'k_sho', symbol: 'ショ', type: 'katakana', group: 'yoon', romaji: 'sho', meanings: ['sho'], sampleWord: 'ショップ (shoppu - shop)' },

  { id: 'k_cha', symbol: 'チャ', type: 'katakana', group: 'yoon', romaji: 'cha', meanings: ['cha'], sampleWord: 'チャット (chatto - chat)' },
  { id: 'k_chu', symbol: 'チュ', type: 'katakana', group: 'yoon', romaji: 'chu', meanings: ['chu'], sampleWord: 'チューリップ (tulp)' },
  { id: 'k_cho', symbol: 'チョ', type: 'katakana', group: 'yoon', romaji: 'cho', meanings: ['cho'], sampleWord: 'チョコ (choko - chocolate)' },

  { id: 'k_nya', symbol: 'ニャ', type: 'katakana', group: 'yoon', romaji: 'nya', meanings: ['nya'], sampleWord: 'ニャー (nyaa - meow)' },
  { id: 'k_nyu', symbol: 'ニュ', type: 'katakana', group: 'yoon', romaji: 'nyu', meanings: ['nyu'], sampleWord: 'ニュース (nyuusu - news)' },
  { id: 'k_nyo', symbol: 'ニョ', type: 'katakana', group: 'yoon', romaji: 'nyo', meanings: ['nyo'], sampleWord: 'ニョッキ (gnocchi)' },

  { id: 'k_hya', symbol: 'ヒャ', type: 'katakana', group: 'yoon', romaji: 'hya', meanings: ['hya'], sampleWord: 'ヒャッハー (hyahhaa)' },
  { id: 'k_hyu', symbol: 'ヒュ', type: 'katakana', group: 'yoon', romaji: 'hyu', meanings: ['hyu'], sampleWord: 'ヒューズ (hyuuzu - fuse)' },
  { id: 'k_hyo', symbol: 'ヒョ', type: 'katakana', group: 'yoon', romaji: 'hyo', meanings: ['hyo'], sampleWord: 'ヒョウ (hyou - leopard)' },

  { id: 'k_mya', symbol: 'ミャ', type: 'katakana', group: 'yoon', romaji: 'mya', meanings: ['mya'], sampleWord: 'ミャンマー (Myanmar)' },
  { id: 'k_myu', symbol: 'ミュ', type: 'katakana', group: 'yoon', romaji: 'myu', meanings: ['myu'], sampleWord: 'ミュージック (myuujikku)' },
  { id: 'k_myo', symbol: 'ミョ', type: 'katakana', group: 'yoon', romaji: 'myo', meanings: ['myo'], sampleWord: 'ミョウガ (myouga)' },

  { id: 'k_rya', symbol: 'リャ', type: 'katakana', group: 'yoon', romaji: 'rya', meanings: ['rya'], sampleWord: 'リャマ (llama)' },
  { id: 'k_ryu', symbol: 'リュ', type: 'katakana', group: 'yoon', romaji: 'ryu', meanings: ['ryu'], sampleWord: 'リュック (ryukku - backpack)' },
  { id: 'k_ryo', symbol: 'リョ', type: 'katakana', group: 'yoon', romaji: 'ryo', meanings: ['ryo'], sampleWord: 'リョーシカ (matryoshka)' },

  { id: 'k_gya', symbol: 'ギャ', type: 'katakana', group: 'yoon', romaji: 'gya', meanings: ['gya'], sampleWord: 'ギャラリー (gyararii - gallery)' },
  { id: 'k_gyu', symbol: 'ギュ', type: 'katakana', group: 'yoon', romaji: 'gyu', meanings: ['gyu'], sampleWord: 'ギュッと (gyutto - tightly)' },
  { id: 'k_gyo', symbol: 'ギョ', type: 'katakana', group: 'yoon', romaji: 'gyo', meanings: ['gyo'], sampleWord: 'ギョーザ (gyoza - dumpling)' },

  { id: 'k_ja',  symbol: 'ジャ', type: 'katakana', group: 'yoon', romaji: 'ja',  meanings: ['ja', 'zya'], sampleWord: 'ジャケット (jaketto - jacket)' },
  { id: 'k_ju',  symbol: 'ジュ', type: 'katakana', group: 'yoon', romaji: 'ju',  meanings: ['ju', 'zyu'], sampleWord: 'ジュース (juusu - juice)' },
  { id: 'k_jo',  symbol: 'ジョ', type: 'katakana', group: 'yoon', romaji: 'jo',  meanings: ['jo', 'zyo'], sampleWord: 'ジョギング (jogging)' },

  { id: 'k_bya', symbol: 'ビャ', type: 'katakana', group: 'yoon', romaji: 'bya', meanings: ['bya'], sampleWord: 'ビャクダン (sandalwood)' },
  { id: 'k_byu', symbol: 'ビュ', type: 'katakana', group: 'yoon', romaji: 'byu', meanings: ['byu'], sampleWord: 'ビュッフェ (byuffe - buffet)' },
  { id: 'k_byo', symbol: 'ビョ', type: 'katakana', group: 'yoon', romaji: 'byo', meanings: ['byo'], sampleWord: 'ビョウ (tack/pin)' },

  { id: 'k_pya', symbol: 'ピャ', type: 'katakana', group: 'yoon', romaji: 'pya', meanings: ['pya'], sampleWord: 'ピャー (pyaa)' },
  { id: 'k_pyu', symbol: 'ピュ', type: 'katakana', group: 'yoon', romaji: 'pyu', meanings: ['pyu'], sampleWord: 'ピューマ (pyuuma - puma)' },
  { id: 'k_pyo', symbol: 'ピョ', type: 'katakana', group: 'yoon', romaji: 'pyo', meanings: ['pyo'], sampleWord: 'ピョンヤン (Pyongyang)' },

  // --- Extended Katakana Loanwords (12) ---
  { id: 'k_ti',  symbol: 'ティ', type: 'katakana', group: 'extended', romaji: 'ti',  meanings: ['ti'],  sampleWord: 'パーティー (paatii - party)' },
  { id: 'k_di',  symbol: 'ディ', type: 'katakana', group: 'extended', romaji: 'di',  meanings: ['di'],  sampleWord: 'ディナー (dinaa - dinner)' },
  { id: 'k_fa',  symbol: 'ファ', type: 'katakana', group: 'extended', romaji: 'fa',  meanings: ['fa'],  sampleWord: 'ファックス (fakkusu - fax)' },
  { id: 'k_fi',  symbol: 'フィ', type: 'katakana', group: 'extended', romaji: 'fi',  meanings: ['fi'],  sampleWord: 'フィルム (firumu - film)' },
  { id: 'k_fe',  symbol: 'フェ', type: 'katakana', group: 'extended', romaji: 'fe',  meanings: ['fe'],  sampleWord: 'カフェ (kafe - cafe)' },
  { id: 'k_fo',  symbol: 'フォ', type: 'katakana', group: 'extended', romaji: 'fo',  meanings: ['fo'],  sampleWord: 'フォーク (fooku - fork)' },
  { id: 'k_wi',  symbol: 'ウィ', type: 'katakana', group: 'extended', romaji: 'wi',  meanings: ['wi'],  sampleWord: 'ウィンドウ (window)' },
  { id: 'k_we',  symbol: 'ウェ', type: 'katakana', group: 'extended', romaji: 'we',  meanings: ['we'],  sampleWord: 'ウェイトレス (waitress)' },
  { id: 'k_wo_e',symbol: 'ウォ', type: 'katakana', group: 'extended', romaji: 'wo',  meanings: ['wo'],  sampleWord: 'ウォーター (water)' },
  { id: 'k_va',  symbol: 'ヴァ', type: 'katakana', group: 'extended', romaji: 'va',  meanings: ['va'],  sampleWord: 'ヴァイオリン (violin)' },
  { id: 'k_vi',  symbol: 'ヴィ', type: 'katakana', group: 'extended', romaji: 'vi',  meanings: ['vi'],  sampleWord: 'ヴィレッジ (village)' },
  { id: 'k_ve',  symbol: 'ヴェ', type: 'katakana', group: 'extended', romaji: 've',  meanings: ['ve'],  sampleWord: 'ヴェネツィア (Venezia)' }
];
