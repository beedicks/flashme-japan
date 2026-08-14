/**
 * FlashMe Japan - Complete Standalone Application Bundle
 * Built for zero-install USB offline execution via file:/// protocol.
 */

(function() {
  'use strict';

  // --- DATASETS ---
  /**
 * FlashMe Japan - Complete Hiragana Dataset
 * Includes Gojūon (Basic 46), Dakuon & Handakuon (25), and Yōon (36)
 */

const HIRAGANA_DATA = [
  // --- Basic Gojūon (46) ---
  { id: 'h_a', symbol: 'あ', type: 'hiragana', group: 'basic', romaji: 'a', meanings: ['a'], sampleWord: 'あさ (asa - morning)' },
  { id: 'h_i', symbol: 'い', type: 'hiragana', group: 'basic', romaji: 'i', meanings: ['i'], sampleWord: 'いぬ (inu - dog)' },
  { id: 'h_u', symbol: 'う', type: 'hiragana', group: 'basic', romaji: 'u', meanings: ['u'], sampleWord: '海 (umi - sea)' },
  { id: 'h_e', symbol: 'え', type: 'hiragana', group: 'basic', romaji: 'e', meanings: ['e'], sampleWord: '駅 (eki - station)' },
  { id: 'h_o', symbol: 'お', type: 'hiragana', group: 'basic', romaji: 'o', meanings: ['o'], sampleWord: 'お茶 (ocha - tea)' },

  { id: 'h_ka', symbol: 'か', type: 'hiragana', group: 'basic', romaji: 'ka', meanings: ['ka'], sampleWord: '川 (kawa - river)' },
  { id: 'h_ki', symbol: 'き', type: 'hiragana', group: 'basic', romaji: 'ki', meanings: ['ki'], sampleWord: '木 (ki - tree)' },
  { id: 'h_ku', symbol: 'く', type: 'hiragana', group: 'basic', romaji: 'ku', meanings: ['ku'], sampleWord: '車 (kuruma - car)' },
  { id: 'h_ke', symbol: 'け', type: 'hiragana', group: 'basic', romaji: 'ke', meanings: ['ke'], sampleWord: '池 (ike - pond)' },
  { id: 'h_ko', symbol: 'こ', type: 'hiragana', group: 'basic', romaji: 'ko', meanings: ['ko'], sampleWord: '子供 (kodomo - child)' },

  { id: 'h_sa', symbol: 'さ', type: 'hiragana', group: 'basic', romaji: 'sa', meanings: ['sa'], sampleWord: '魚 (sakana - fish)' },
  { id: 'h_shi', symbol: 'し', type: 'hiragana', group: 'basic', romaji: 'shi', meanings: ['shi', 'si'], sampleWord: '白 (shiro - white)' },
  { id: 'h_su', symbol: 'す', type: 'hiragana', group: 'basic', romaji: 'su', meanings: ['su'], sampleWord: '寿司 (sushi - sushi)' },
  { id: 'h_se', symbol: 'せ', type: 'hiragana', group: 'basic', romaji: 'se', meanings: ['se'], sampleWord: '世界 (sekai - world)' },
  { id: 'h_so', symbol: 'そ', type: 'hiragana', group: 'basic', romaji: 'so', meanings: ['so'], sampleWord: '空 (sora - sky)' },

  { id: 'h_ta', symbol: 'た', type: 'hiragana', group: 'basic', romaji: 'ta', meanings: ['ta'], sampleWord: '卵 (tamago - egg)' },
  { id: 'h_chi', symbol: 'ち', type: 'hiragana', group: 'basic', romaji: 'chi', meanings: ['chi', 'ti'], sampleWord: '地下鉄 (chikatetsu - subway)' },
  { id: 'h_tsu', symbol: 'つ', type: 'hiragana', group: 'basic', romaji: 'tsu', meanings: ['tsu', 'tu'], sampleWord: '机 (tsukue - desk)' },
  { id: 'h_te', symbol: 'て', type: 'hiragana', group: 'basic', romaji: 'te', meanings: ['te'], sampleWord: '手 (te - hand)' },
  { id: 'h_to', symbol: 'と', type: 'hiragana', group: 'basic', romaji: 'to', meanings: ['to'], sampleWord: '友達 (tomodachi - friend)' },

  { id: 'h_na', symbol: 'な', type: 'hiragana', group: 'basic', romaji: 'na', meanings: ['na'], sampleWord: '夏 (natsu - summer)' },
  { id: 'h_ni', symbol: 'に', type: 'hiragana', group: 'basic', romaji: 'ni', meanings: ['ni'], sampleWord: '日本 (nihon - Japan)' },
  { id: 'h_nu', symbol: 'ぬ', type: 'hiragana', group: 'basic', romaji: 'nu', meanings: ['nu'], sampleWord: '犬 (inu - dog)' },
  { id: 'h_ne', symbol: 'ね', type: 'hiragana', group: 'basic', romaji: 'ne', meanings: ['ne'], sampleWord: '猫 (neko - cat)' },
  { id: 'h_no', symbol: 'の', type: 'hiragana', group: 'basic', romaji: 'no', meanings: ['no'], sampleWord: '飲み物 (nomimono - drink)' },

  { id: 'h_ha', symbol: 'は', type: 'hiragana', group: 'basic', romaji: 'ha', meanings: ['ha', 'wa'], sampleWord: '花 (hana - flower)' },
  { id: 'h_hi', symbol: 'ひ', type: 'hiragana', group: 'basic', romaji: 'hi', meanings: ['hi'], sampleWord: '光 (hikari - light)' },
  { id: 'h_fu', symbol: 'ふ', type: 'hiragana', group: 'basic', romaji: 'fu', meanings: ['fu', 'hu'], sampleWord: '冬 (fuyu - winter)' },
  { id: 'h_he', symbol: 'へ', type: 'hiragana', group: 'basic', romaji: 'he', meanings: ['he', 'e'], sampleWord: '部屋 (heya - room)' },
  { id: 'h_ho', symbol: 'ほ', type: 'hiragana', group: 'basic', romaji: 'ho', meanings: ['ho'], sampleWord: '星 (hoshi - star)' },

  { id: 'h_ma', symbol: 'ま', type: 'hiragana', group: 'basic', romaji: 'ma', meanings: ['ma'], sampleWord: '町 (machi - town)' },
  { id: 'h_mi', symbol: 'み', type: 'hiragana', group: 'basic', romaji: 'mi', meanings: ['mi'], sampleWord: '水 (mizu - water)' },
  { id: 'h_mu', symbol: 'む', type: 'hiragana', group: 'basic', romaji: 'mu', meanings: ['mu'], sampleWord: '虫 (mushi - insect)' },
  { id: 'h_me', symbol: 'め', type: 'hiragana', group: 'basic', romaji: 'me', meanings: ['me'], sampleWord: '目 (me - eye)' },
  { id: 'h_mo', symbol: 'も', type: 'hiragana', group: 'basic', romaji: 'mo', meanings: ['mo'], sampleWord: '森 (mori - forest)' },

  { id: 'h_ya', symbol: 'や', type: 'hiragana', group: 'basic', romaji: 'ya', meanings: ['ya'], sampleWord: '山 (yama - mountain)' },
  { id: 'h_yu', symbol: 'ゆ', type: 'hiragana', group: 'basic', romaji: 'yu', meanings: ['yu'], sampleWord: '雪 (yuki - snow)' },
  { id: 'h_yo', symbol: 'よ', type: 'hiragana', group: 'basic', romaji: 'yo', meanings: ['yo'], sampleWord: '夜 (yoru - night)' },

  { id: 'h_ra', symbol: 'ら', type: 'hiragana', group: 'basic', romaji: 'ra', meanings: ['ra'], sampleWord: '桜 (sakura - cherry blossom)' },
  { id: 'h_ri', symbol: 'り', type: 'hiragana', group: 'basic', romaji: 'ri', meanings: ['ri'], sampleWord: 'リンゴ (ringo - apple)' },
  { id: 'h_ru', symbol: 'る', type: 'hiragana', group: 'basic', romaji: 'ru', meanings: ['ru'], sampleWord: '部屋に居る (iru - to be)' },
  { id: 'h_re', symbol: 'れ', type: 'hiragana', group: 'basic', romaji: 're', meanings: ['re'], sampleWord: '歴史 (rekishi - history)' },
  { id: 'h_ro', symbol: 'ろ', type: 'hiragana', group: 'basic', romaji: 'ro', meanings: ['ro'], sampleWord: '白 (shiro - white)' },

  { id: 'h_wa', symbol: 'わ', type: 'hiragana', group: 'basic', romaji: 'wa', meanings: ['wa'], sampleWord: '私 (watashi - I, me)' },
  { id: 'h_wo', symbol: 'を', type: 'hiragana', group: 'basic', romaji: 'wo', meanings: ['wo', 'o'], sampleWord: '本を読む (o - particle)' },
  { id: 'h_n',  symbol: 'ん', type: 'hiragana', group: 'basic', romaji: 'n',  meanings: ['n', 'nn'], sampleWord: '本 (hon - book)' },

  // --- Dakuon & Handakuon (25) ---
  { id: 'h_ga', symbol: 'が', type: 'hiragana', group: 'dakuon', romaji: 'ga', meanings: ['ga'], sampleWord: '学校 (gakkou - school)' },
  { id: 'h_gi', symbol: 'ぎ', type: 'hiragana', group: 'dakuon', romaji: 'gi', meanings: ['gi'], sampleWord: '銀行 (ginkou - bank)' },
  { id: 'h_gu', symbol: 'ぐ', type: 'hiragana', group: 'dakuon', romaji: 'gu', meanings: ['gu'], sampleWord: '家具 (kagu - furniture)' },
  { id: 'h_ge', symbol: 'げ', type: 'hiragana', group: 'dakuon', romaji: 'ge', meanings: ['ge'], sampleWord: '月曜日 (getsuyoubi - Monday)' },
  { id: 'h_go', symbol: 'ご', type: 'hiragana', group: 'dakuon', romaji: 'go', meanings: ['go'], sampleWord: 'ご飯 (gohan - rice/meal)' },

  { id: 'h_za', symbol: 'ざ', type: 'hiragana', group: 'dakuon', romaji: 'za', meanings: ['za'], sampleWord: '雑誌 (zasshi - magazine)' },
  { id: 'h_ji', symbol: 'じ', type: 'hiragana', group: 'dakuon', romaji: 'ji', meanings: ['ji', 'zi'], sampleWord: '時間 (jikan - time)' },
  { id: 'h_zu', symbol: 'ず', type: 'hiragana', group: 'dakuon', romaji: 'zu', meanings: ['zu'], sampleWord: '地図 (chizu - map)' },
  { id: 'h_ze', symbol: 'ぜ', type: 'hiragana', group: 'dakuon', romaji: 'ze', meanings: ['ze'], sampleWord: '全部 (zenbu - all)' },
  { id: 'h_zo', symbol: 'ぞ', type: 'hiragana', group: 'dakuon', romaji: 'zo', meanings: ['zo'], sampleWord: '象 (zou - elephant)' },

  { id: 'h_da', symbol: 'だ', type: 'hiragana', group: 'dakuon', romaji: 'da', meanings: ['da'], sampleWord: '大学 (daigaku - university)' },
  { id: 'h_dji', symbol: 'ぢ', type: 'hiragana', group: 'dakuon', romaji: 'ji', meanings: ['ji', 'dji'], sampleWord: '鼻血 (hanaji - nosebleed)' },
  { id: 'h_dzu', symbol: 'づ', type: 'hiragana', group: 'dakuon', romaji: 'zu', meanings: ['zu', 'dzu'], sampleWord: 'つづく (tsuzuku - to continue)' },
  { id: 'h_de', symbol: 'で', type: 'hiragana', group: 'dakuon', romaji: 'de', meanings: ['de'], sampleWord: '電車 (densha - train)' },
  { id: 'h_do', symbol: 'ど', type: 'hiragana', group: 'dakuon', romaji: 'do', meanings: ['do'], sampleWord: '動物 (doubutsu - animal)' },

  { id: 'h_ba', symbol: 'ば', type: 'hiragana', group: 'dakuon', romaji: 'ba', meanings: ['ba'], sampleWord: '場所 (basho - place)' },
  { id: 'h_bi', symbol: 'び', type: 'hiragana', group: 'dakuon', romaji: 'bi', meanings: ['bi'], sampleWord: '美術館 (bijutsukan - museum)' },
  { id: 'h_bu', symbol: 'ぶ', type: 'hiragana', group: 'dakuon', romaji: 'bu', meanings: ['bu'], sampleWord: '豚肉 (butaniku - pork)' },
  { id: 'h_be', symbol: 'べ', type: 'hiragana', group: 'dakuon', romaji: 'be', meanings: ['be'], sampleWord: '勉強 (benkyou - study)' },
  { id: 'h_bo', symbol: 'ぼ', type: 'hiragana', group: 'dakuon', romaji: 'bo', meanings: ['bo'], sampleWord: '帽子 (boushi - hat)' },

  { id: 'h_pa', symbol: 'ぱ', type: 'hiragana', group: 'dakuon', romaji: 'pa', meanings: ['pa'], sampleWord: 'パン (pan - bread)' },
  { id: 'h_pi', symbol: 'ぴ', type: 'hiragana', group: 'dakuon', romaji: 'pi', meanings: ['pi'], sampleWord: 'ピカピカ (pikapika - shiny)' },
  { id: 'h_pu', symbol: 'ぷ', type: 'hiragana', group: 'dakuon', romaji: 'pu', meanings: ['pu'], sampleWord: 'プール (puuru - pool)' },
  { id: 'h_pe', symbol: 'ぺ', type: 'hiragana', group: 'dakuon', romaji: 'pe', meanings: ['pe'], sampleWord: 'ペン (pen - pen)' },
  { id: 'h_po', symbol: 'ぽ', type: 'hiragana', group: 'dakuon', romaji: 'po', meanings: ['po'], sampleWord: 'ポケット (poketto - pocket)' },

  // --- Yōon Digraphs (36) ---
  { id: 'h_kya', symbol: 'きゃ', type: 'hiragana', group: 'yoon', romaji: 'kya', meanings: ['kya'], sampleWord: 'キャベツ (kyabetsu - cabbage)' },
  { id: 'h_kyu', symbol: 'きゅ', type: 'hiragana', group: 'yoon', romaji: 'kyu', meanings: ['kyu'], sampleWord: '野球 (yakyuu - baseball)' },
  { id: 'h_kyo', symbol: 'きょ', type: 'hiragana', group: 'yoon', romaji: 'kyo', meanings: ['kyo'], sampleWord: '今日 (kyou - today)' },

  { id: 'h_sha', symbol: 'しゃ', type: 'hiragana', group: 'yoon', romaji: 'sha', meanings: ['sha'], sampleWord: '写真 (shashin - photo)' },
  { id: 'h_shu', symbol: 'しゅ', type: 'hiragana', group: 'yoon', romaji: 'shu', meanings: ['shu'], sampleWord: '宿題 (shukudai - homework)' },
  { id: 'h_sho', symbol: 'しょ', type: 'hiragana', group: 'yoon', romaji: 'sho', meanings: ['sho'], sampleWord: '食堂 (shokudou - cafeteria)' },

  { id: 'h_cha', symbol: 'ちゃ', type: 'hiragana', group: 'yoon', romaji: 'cha', meanings: ['cha'], sampleWord: 'お茶 (ocha - tea)' },
  { id: 'h_chu', symbol: 'ちゅ', type: 'hiragana', group: 'yoon', romaji: 'chu', meanings: ['chu'], sampleWord: '中国 (chuugoku - China)' },
  { id: 'h_cho', symbol: 'ちょ', type: 'hiragana', group: 'yoon', romaji: 'cho', meanings: ['cho'], sampleWord: '駐車場 (chuusha-jou - parking)' },

  { id: 'h_nya', symbol: 'にゃ', type: 'hiragana', group: 'yoon', romaji: 'nya', meanings: ['nya'], sampleWord: 'こんにゃく (konnyaku)' },
  { id: 'h_nyu', symbol: 'にゅ', type: 'hiragana', group: 'yoon', romaji: 'nyu', meanings: ['nyu'], sampleWord: '牛乳 (gyuunyuu - milk)' },
  { id: 'h_nyo', symbol: 'にょ', type: 'hiragana', group: 'yoon', romaji: 'nyo', meanings: ['nyo'], sampleWord: '女房 (nyoubou - wife)' },

  { id: 'h_hya', symbol: 'ひゃ', type: 'hiragana', group: 'yoon', romaji: 'hya', meanings: ['hya'], sampleWord: '百 (hyaku - 100)' },
  { id: 'h_hyu', symbol: 'ひゅ', type: 'hiragana', group: 'yoon', romaji: 'hyu', meanings: ['hyu'], sampleWord: '日休 (hyuu)' },
  { id: 'h_hyo', symbol: 'ひょ', type: 'hiragana', group: 'yoon', romaji: 'hyo', meanings: ['hyo'], sampleWord: '表 (hyou - chart/table)' },

  { id: 'h_mya', symbol: 'みゃ', type: 'hiragana', group: 'yoon', romaji: 'mya', meanings: ['mya'], sampleWord: '脈 (myaku - pulse)' },
  { id: 'h_myu', symbol: 'みゅ', type: 'hiragana', group: 'yoon', romaji: 'myu', meanings: ['myu'], sampleWord: 'ミュート (myuuto - mute)' },
  { id: 'h_myo', symbol: 'みょ', type: 'hiragana', group: 'yoon', romaji: 'myo', meanings: ['myo'], sampleWord: '苗字 (myouji - surname)' },

  { id: 'h_rya', symbol: 'りゃ', type: 'hiragana', group: 'yoon', romaji: 'rya', meanings: ['rya'], sampleWord: '略す (ryakusu - abbreviate)' },
  { id: 'h_ryu', symbol: 'りゅ', type: 'hiragana', group: 'yoon', romaji: 'ryu', meanings: ['ryu'], sampleWord: '留学 (ryuugaku - study abroad)' },
  { id: 'h_ryo', symbol: 'りょ', type: 'hiragana', group: 'yoon', romaji: 'ryo', meanings: ['ryo'], sampleWord: '旅行 (ryokou - travel)' },

  { id: 'h_gya', symbol: 'ぎゃ', type: 'hiragana', group: 'yoon', romaji: 'gya', meanings: ['gya'], sampleWord: '逆 (gyaku - reverse)' },
  { id: 'h_gyu', symbol: 'ぎゅ', type: 'hiragana', group: 'yoon', romaji: 'gyu', meanings: ['gyu'], sampleWord: '牛肉 (gyuuniku - beef)' },
  { id: 'h_gyo', symbol: 'ぎょ', type: 'hiragana', group: 'yoon', romaji: 'gyo', meanings: ['gyo'], sampleWord: '金魚 (kingyo - goldfish)' },

  { id: 'h_ja',  symbol: 'じゃ', type: 'hiragana', group: 'yoon', romaji: 'ja',  meanings: ['ja', 'zya'], sampleWord: 'じゃあ (jaa - well then)' },
  { id: 'h_ju',  symbol: 'じゅ', type: 'hiragana', group: 'yoon', romaji: 'ju',  meanings: ['ju', 'zyu'], sampleWord: '授業 (jugyou - class)' },
  { id: 'h_jo',  symbol: 'じょ', type: 'hiragana', group: 'yoon', romaji: 'jo',  meanings: ['jo', 'zyo'], sampleWord: '女性 (josei - woman)' },

  { id: 'h_bya', symbol: 'びゃ', type: 'hiragana', group: 'yoon', romaji: 'bya', meanings: ['bya'], sampleWord: '三百 (sanbyaku - 300)' },
  { id: 'h_byu', symbol: 'びゅ', type: 'hiragana', group: 'yoon', romaji: 'byu', meanings: ['byu'], sampleWord: 'インタビュー (interview)' },
  { id: 'h_byo', symbol: 'びょ', type: 'hiragana', group: 'yoon', romaji: 'byo', meanings: ['byo'], sampleWord: '病院 (byouin - hospital)' },

  { id: 'h_pya', symbol: 'ぴゃ', type: 'hiragana', group: 'yoon', romaji: 'pya', meanings: ['pya'], sampleWord: '六百 (roppyaku - 600)' },
  { id: 'h_pyu', symbol: 'ぴゅ', type: 'hiragana', group: 'yoon', romaji: 'pyu', meanings: ['pyu'], sampleWord: 'ピューマ (puma)' },
  { id: 'h_pyo', symbol: 'ぴょ', type: 'hiragana', group: 'yoon', romaji: 'pyo', meanings: ['pyo'], sampleWord: 'ぴょんぴょん (hopping)' }
];


  /**
 * FlashMe Japan - Complete Katakana Dataset
 * Includes Gojūon (Basic 46), Dakuon & Handakuon (25), Yōon (36), and Extended Katakana (12)
 */

const KATAKANA_DATA = [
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


  /**
 * FlashMe Japan - Comprehensive Beginner Kanji Dataset (JLPT N5 & N4)
 * Contains Kanji symbols, meanings, onyomi, kunyomi, strokes, radicals,
 * components breakdown, memory mnemonics, AND authentic sample sentences.
 */

const KANJI_DATA = [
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


  /**
 * FlashMe Japan - 50 Exhaustive Gamification Achievement Definitions
 */

const ACHIEVEMENTS = [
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


  // --- UTILS & ENGINES ---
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
function romajiToHiragana(text) {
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
function normalizeInput(input) {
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
function validateAnswer(userInput, item, testMode = 'reading') {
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


  /**
 * FlashMe Japan - Spaced Repetition System (Leitner SRS Engine)
 * Manages card boxes (1-5), review scheduling, and item mastery stats.
 */

class SRSEngine {
  constructor(savedProgress = {}) {
    // Progress map: { item_id: { box: 1..5, totalSeen: 0, correctCount: 0, wrongCount: 0, lastReviewed: timestamp, avgResponseTimeMs: 0 } }
    this.progress = savedProgress;
  }

  getItemStats(itemId) {
    if (!this.progress[itemId]) {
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


  /**
 * FlashMe Japan - Gamification Engine
 * Handles XP calculations, Level progression, Streak tracking, Combo multipliers & 50 Badge unlocks.
 */



const LEVEL_TITLES = [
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

class GamificationEngine {
  constructor(savedData = {}) {
    this.xp = savedData.xp || 0;
    this.level = savedData.level || 1;
    this.combo = savedData.combo || 0;
    this.maxCombo = savedData.maxCombo || 0;
    this.dailyStreak = savedData.dailyStreak || 1;
    this.lastStudyDate = savedData.lastStudyDate || null;
    this.dailyCardTarget = savedData.dailyCardTarget || 30;
    this.dailyCardsDone = savedData.dailyCardsDone || 0;
    this.dailyGoalsCompletedCount = savedData.dailyGoalsCompletedCount || 0;
    this.unlockedAchievements = savedData.unlockedAchievements || [];
    this.totalCorrect = savedData.totalCorrect || 0;
    this.totalCardsReviewed = savedData.totalCardsReviewed || 0;
    this.fastStreak = savedData.fastStreak || 0;

    // Track reviewed items by category for achievement unlocks
    this.reviewedHiraganaIds = new Set(savedData.reviewedHiraganaIds || []);
    this.reviewedKatakanaIds = new Set(savedData.reviewedKatakanaIds || []);
    this.reviewedKanjiIds = new Set(savedData.reviewedKanjiIds || []);
    this.sentencesHeardCount = savedData.sentencesHeardCount || 0;

    this.checkDailyStreak();
  }

  checkDailyStreak() {
    const today = new Date().toISOString().slice(0, 10);
    if (!this.lastStudyDate) {
      this.lastStudyDate = today;
      return;
    }

    const last = new Date(this.lastStudyDate);
    const curr = new Date(today);
    const diffDays = Math.floor((curr - last) / (1000 * 60 * 60 * 24));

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
    const today = new Date().toISOString().slice(0, 10);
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


  /**
 * FlashMe Japan - Flashcard Deck Engine
 * Handles pool filtering, shuffling, card queues, and session statistics.
 */






class FlashcardEngine {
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


  /**
 * FlashMe Japan - Native Web Speech & Web Audio Sound Effects Engine
 * Enables Japanese pronunciation and synthesized sound FX without external audio assets.
 */

class AudioEngine {
  constructor() {
    this.speechSynth = window.speechSynthesis || null;
    this.audioCtx = null;
    this.speechEnabled = true;
    this.soundEffectsEnabled = true;
    this.japaneseVoice = null;

    this.initVoices();
  }

  initVoices() {
    if (!this.speechSynth) return;
    const findVoice = () => {
      const voices = this.speechSynth.getVoices();
      this.japaneseVoice = voices.find(v => v.lang.includes('ja') || v.lang.includes('JA')) || null;
    };
    findVoice();
    if (this.speechSynth.onvoiceschanged !== undefined) {
      this.speechSynth.onvoiceschanged = findVoice;
    }
  }

  getAudioContext() {
    if (!this.audioCtx) {
      const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
      if (AudioCtxClass) {
        this.audioCtx = new AudioCtxClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  speakJapanese(text, rate = 0.9) {
    if (!this.speechEnabled || !this.speechSynth) return;
    this.speechSynth.cancel(); // Stop current speech

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    utterance.rate = rate;
    if (this.japaneseVoice) {
      utterance.voice = this.japaneseVoice;
    }

    this.speechSynth.speak(utterance);
  }

  // Synthesized Sound Effects using Web Audio API
  playCorrectSound() {
    if (!this.soundEffectsEnabled) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, now); // C5
    osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.1); // E5
    osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.2); // G5

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.35);
  }

  playMistakeSound() {
    if (!this.soundEffectsEnabled) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now); // A3
    osc.frequency.linearRampToValueAtTime(150, now + 0.25); // Lower tone

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.3);
  }

  playLevelUpFanfare() {
    if (!this.soundEffectsEnabled) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      const now = ctx.currentTime + (idx * 0.1);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.3);
    });
  }
}

const audio = new AudioEngine();


  /**
 * FlashMe Japan - Storage & USB Data Export/Import Manager
 * Handles local storage persistence and JSON file save/load for USB portability.
 */

const STORAGE_KEY = 'flashme_japan_app_data_v1';

function loadStoredData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to parse stored local data:', err);
    return null;
  }
}

function saveStoredData(data) {
  try {
    const fullData = {
      ...data,
      lastSaved: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fullData));
    return true;
  } catch (err) {
    console.error('Failed to save data to localStorage:', err);
    return false;
  }
}

/**
 * Downloads full app progress as a JSON file directly onto the USB drive
 */
function exportProgressToJSON(srsData, gamificationData) {
  const exportPayload = {
    appName: 'FlashMe Japan',
    version: '1.0.0',
    exportedAt: new Date().toISOString(),
    srs: srsData,
    gamification: gamificationData
  };

  const blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `flashme_japan_backup_${new Date().toISOString().slice(0,10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Reads an imported JSON file and restores app state
 */
function importProgressFromJSON(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.appName !== 'FlashMe Japan' || !data.srs || !data.gamification) {
          reject(new Error('Invalid FlashMe Japan backup file format.'));
          return;
        }
        saveStoredData(data);
        resolve(data);
      } catch (err) {
        reject(new Error('Failed to parse backup JSON file.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file.'));
    reader.readAsText(file);
  });
}


  // --- VIEWS ---
  /**
 * FlashMe Japan - Flashcard View Controller
 * Features: Romaji IME, Sample Sentences, Interactive Drawing Pad, Audio-Only Listening Mode,
 * Kanji Memory Mnemonics, and 60-Second Arcade Blitz Time Attack Mode.
 */




class FlashcardView {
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


  /**
 * FlashMe Japan - Japanese Symbol Codex Reference View
 * Provides complete interactive searchable catalog for Hiragana, Katakana, and Beginner N5/N4 Kanji,
 * printable cheat sheet engine, custom CSV/JSON deck importer, and etymological mnemonic inspector.
 */






class CodexView {
  constructor(container, srsEngine, onImportCustomItems) {
    this.container = container;
    this.srs = srsEngine;
    this.onImportCustomItems = onImportCustomItems;

    this.allSymbols = [...HIRAGANA_DATA, ...KATAKANA_DATA, ...KANJI_DATA];
    this.activeCategory = 'all';
    this.searchQuery = '';
    this.selectedSymbol = null;

    this.render();
    this.attachEventListeners();
    this.filterAndRenderGrid();
  }

  render() {
    this.container.innerHTML = `
      <div class="codex-layout">
        <!-- Codex Header & Search Controls -->
        <div class="codex-header card-box">
          <div class="codex-title-area" style="display: flex; align-items: center; justify-content: space-between;">
            <div>
              <h2>Japanese Symbol Codex</h2>
              <p class="codex-subtitle">Comprehensive reference catalog for Hiragana, Katakana, and JLPT N5/N4 Kanji.</p>
            </div>
            <div style="display: flex; gap: 8px;">
              <button class="btn btn-secondary" id="btn-print-codex" title="Print Paper Cheat Sheet or Export PDF">
                🖨️ Print Cheat Sheet
              </button>
              <button class="btn btn-primary" id="btn-import-custom-deck" title="Import Custom CSV or JSON Deck">
                📥 Import Custom Deck
              </button>
              <input type="file" id="file-import-custom" class="hidden" accept=".csv, .json" />
            </div>
          </div>

          <!-- Category Tabs -->
          <div class="codex-tabs">
            <button class="tab-btn active" data-cat="all">All Symbols (${this.allSymbols.length})</button>
            <button class="tab-btn" data-cat="hiragana">あ Hiragana (${HIRAGANA_DATA.length})</button>
            <button class="tab-btn" data-cat="katakana">ア Katakana (${KATAKANA_DATA.length})</button>
            <button class="tab-btn" data-cat="kanji-n5">日 Kanji N5 (${KANJI_DATA.filter(k=>k.jlpt==='N5').length})</button>
            <button class="tab-btn" data-cat="kanji-n4">食 Kanji N4 (${KANJI_DATA.filter(k=>k.jlpt==='N4').length})</button>
          </div>

          <!-- Search Bar -->
          <div class="codex-search-row">
            <input 
              type="text" 
              id="codex-search-input" 
              class="search-input" 
              placeholder="Search by Symbol, Romaji (e.g. 'mizu'), English Meaning ('water'), or Onyomi/Kunyomi..."
            />
            <span class="search-count" id="codex-count-badge">Showing 0 symbols</span>
          </div>
        </div>

        <!-- Symbol Grid Container -->
        <div class="codex-grid" id="codex-symbol-grid"></div>

        <!-- Detailed Character Modal Inspector -->
        <div class="modal-overlay hidden" id="codex-modal-overlay">
          <div class="codex-modal card-box">
            <button class="modal-close-btn" id="btn-modal-close">✕</button>
            <div class="modal-content" id="codex-modal-content"></div>
          </div>
        </div>
      </div>
    `;
  }

  attachEventListeners() {
    // Search input
    const searchInput = document.getElementById('codex-search-input');
    searchInput.addEventListener('input', (e) => {
      this.searchQuery = e.target.value.trim().toLowerCase();
      this.filterAndRenderGrid();
    });

    // Tab buttons
    const tabBtns = this.container.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeCategory = btn.dataset.cat;
        this.filterAndRenderGrid();
      });
    });

    // Print Button
    document.getElementById('btn-print-codex').addEventListener('click', () => {
      window.print();
    });

    // Custom Deck Import Button
    const customFileInput = document.getElementById('file-import-custom');
    document.getElementById('btn-import-custom-deck').addEventListener('click', () => {
      customFileInput.click();
    });

    customFileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        this.handleCustomFileImport(e.target.files[0]);
      }
    });

    // Modal Close
    document.getElementById('btn-modal-close').addEventListener('click', () => {
      this.closeModal();
    });

    document.getElementById('codex-modal-overlay').addEventListener('click', (e) => {
      if (e.target.id === 'codex-modal-overlay') {
        this.closeModal();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.closeModal();
    });
  }

  handleCustomFileImport(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target.result;
        let items = [];
        if (file.name.endsWith('.json')) {
          const parsed = JSON.parse(text);
          items = Array.isArray(parsed) ? parsed : (parsed.items || []);
        } else {
          // CSV Parser (symbol, romaji, meaning, type)
          const lines = text.split('\n');
          lines.forEach((line, idx) => {
            const parts = line.split(',').map(p => p.trim());
            if (parts.length >= 3 && parts[0] && parts[0] !== 'symbol') {
              items.push({
                id: `custom_${idx}_${Date.now()}`,
                symbol: parts[0],
                type: parts[3] || 'custom',
                romaji: parts[1],
                meanings: [parts[2]]
              });
            }
          });
        }

        if (items.length === 0) {
          alert('No valid entries were found in the imported file.');
          return;
        }

        this.allSymbols.push(...items);
        this.filterAndRenderGrid();
        alert(`Successfully imported ${items.length} custom vocabulary cards!`);

        if (this.onImportCustomItems) {
          this.onImportCustomItems(items);
        }
      } catch (err) {
        alert(`Import Error: ${err.message}`);
      }
    };
    reader.readAsText(file);
  }

  filterAndRenderGrid() {
    let filtered = this.allSymbols;

    if (this.activeCategory === 'hiragana') {
      filtered = filtered.filter(s => s.type === 'hiragana');
    } else if (this.activeCategory === 'katakana') {
      filtered = filtered.filter(s => s.type === 'katakana');
    } else if (this.activeCategory === 'kanji-n5') {
      filtered = filtered.filter(s => s.type === 'kanji' && s.jlpt === 'N5');
    } else if (this.activeCategory === 'kanji-n4') {
      filtered = filtered.filter(s => s.type === 'kanji' && s.jlpt === 'N4');
    }

    if (this.searchQuery) {
      filtered = filtered.filter(item => {
        const symbolMatch = item.symbol.includes(this.searchQuery);
        const romajiMatch = item.romaji && item.romaji.toLowerCase().includes(this.searchQuery);
        const meaningMatch = item.meanings && item.meanings.some(m => m.toLowerCase().includes(this.searchQuery));
        const onyomiMatch = item.onyomi && item.onyomi.some(o => o.toLowerCase().includes(this.searchQuery));
        const kunyomiMatch = item.kunyomi && item.kunyomi.some(k => k.toLowerCase().includes(this.searchQuery));
        return symbolMatch || romajiMatch || meaningMatch || onyomiMatch || kunyomiMatch;
      });
    }

    document.getElementById('codex-count-badge').textContent = `Showing ${filtered.length} symbols`;

    const gridEl = document.getElementById('codex-symbol-grid');
    if (filtered.length === 0) {
      gridEl.innerHTML = `<div class="empty-grid-msg">No symbols matching "${this.searchQuery}" were found.</div>`;
      return;
    }

    gridEl.innerHTML = filtered.map(item => {
      const stats = this.srs.getItemStats(item.id);
      const mainReading = item.romaji || (item.kunyomi ? item.kunyomi[0] : (item.onyomi ? item.onyomi[0] : ''));
      const mainMeaning = item.meanings ? item.meanings[0] : '';

      return `
        <div class="codex-card card-box" data-id="${item.id}">
          <div class="codex-card-top">
            <span class="codex-type-badge">${item.type.toUpperCase()}${item.jlpt ? ' ' + item.jlpt : ''}</span>
            <span class="codex-srs-dot box-${stats.box}" title="SRS Stage: ${this.srs.getBoxLabel(stats.box)}"></span>
          </div>
          <div class="codex-symbol">${item.symbol}</div>
          <div class="codex-reading">${mainReading}</div>
          <div class="codex-meaning">${mainMeaning}</div>
        </div>
      `;
    }).join('');

    gridEl.querySelectorAll('.codex-card').forEach(cardEl => {
      cardEl.addEventListener('click', () => {
        const id = cardEl.dataset.id;
        const item = this.allSymbols.find(s => s.id === id);
        if (item) this.openDetailModal(item);
      });
    });
  }

  openDetailModal(item) {
    this.selectedSymbol = item;
    const stats = this.srs.getItemStats(item.id);
    const overlay = document.getElementById('codex-modal-overlay');
    const content = document.getElementById('codex-modal-content');

    const accuracy = stats.totalSeen > 0 ? Math.round((stats.correctCount / stats.totalSeen) * 100) : 0;

    content.innerHTML = `
      <div class="modal-header">
        <span class="badge badge-primary">${item.type.toUpperCase()}${item.jlpt ? ' ' + item.jlpt : ''}</span>
        <button class="btn-icon" id="btn-modal-audio" title="Play Audio">🔊 Play Speech</button>
      </div>

      <div class="modal-symbol-large">${item.symbol}</div>

      <div class="modal-details-grid">
        <div class="modal-detail-box">
          <span class="modal-label">Romaji / Reading</span>
          <span class="modal-value">${item.romaji || 'N/A'}</span>
        </div>
        <div class="modal-detail-box">
          <span class="modal-label">English Meanings</span>
          <span class="modal-value">${(item.meanings || []).join(', ')}</span>
        </div>
        ${item.onyomi ? `
          <div class="modal-detail-box">
            <span class="modal-label">Onyomi (Chinese)</span>
            <span class="modal-value">${item.onyomi.join(', ')}</span>
          </div>
        ` : ''}
        ${item.kunyomi ? `
          <div class="modal-detail-box">
            <span class="modal-label">Kunyomi (Japanese)</span>
            <span class="modal-value">${item.kunyomi.join(', ')}</span>
          </div>
        ` : ''}
        ${item.strokes ? `
          <div class="modal-detail-box">
            <span class="modal-label">Stroke Count</span>
            <span class="modal-value">${item.strokes} strokes</span>
          </div>
        ` : ''}
        ${item.radical ? `
          <div class="modal-detail-box">
            <span class="modal-label">Radical</span>
            <span class="modal-value">${item.radical}</span>
          </div>
        ` : ''}
      </div>

      <!-- Memory Mnemonic Reveal -->
      ${(item.mnemonic || item.components) ? `
        <div class="modal-sentence-box">
          <div class="modal-sentence-header">
            <span>💡 Memory Mnemonic & Components</span>
          </div>
          ${item.components ? `<div style="font-size:0.85rem; margin-bottom:4px;"><strong>Components:</strong> ${item.components.join(' + ')}</div>` : ''}
          <div style="font-size:0.9rem; color:var(--text-main);">${item.mnemonic || ''}</div>
        </div>
      ` : ''}

      <!-- Sample Context Sentence -->
      ${item.sentence ? `
        <div class="modal-sentence-box">
          <div class="modal-sentence-header">
            <span>Context Sentence</span>
            <button class="btn-icon btn-sm" id="btn-modal-sentence-audio">🔊 Play Sentence</button>
          </div>
          <div class="modal-sentence-jp">${item.sentence.japanese}</div>
          <div class="modal-sentence-reading">${item.sentence.reading}</div>
          <div class="modal-sentence-en">${item.sentence.english}</div>
        </div>
      ` : ''}

      <!-- Mastery & SRS Stats -->
      <div class="modal-mastery-box">
        <span class="mastery-title">Personal Retention Stats:</span>
        <div class="mastery-stats-row">
          <span>SRS Stage: <strong>Box ${stats.box} (${this.srs.getBoxLabel(stats.box)})</strong></span>
          <span>Accuracy: <strong>${accuracy}%</strong> (${stats.correctCount}/${stats.totalSeen})</span>
          <span>Avg Speed: <strong>${stats.avgResponseTimeMs ? (stats.avgResponseTimeMs/1000).toFixed(1) + 's' : 'N/A'}</strong></span>
        </div>
      </div>
    `;

    overlay.classList.remove('hidden');

    document.getElementById('btn-modal-audio').addEventListener('click', () => {
      audio.speakJapanese(item.symbol);
    });

    const btnSentAudio = document.getElementById('btn-modal-sentence-audio');
    if (btnSentAudio && item.sentence) {
      btnSentAudio.addEventListener('click', () => {
        audio.speakJapanese(item.sentence.japanese);
      });
    }

    audio.speakJapanese(item.symbol);
  }

  closeModal() {
    document.getElementById('codex-modal-overlay').classList.add('hidden');
  }
}


  /**
 * FlashMe Japan - Gamification Metrics & Stats Dashboard View
 * Displays level XP progress, reaction speed grades, SRS stage distributions, problem character heatmaps, and achievement badges.
 */



class StatsView {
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


  // --- MAIN APP ENTRY ---
  /**
 * FlashMe Japan - Main Application Controller
 * Manages view routing, header updates, theme switching, and USB data persistence.
 */









class FlashMeApp {
  constructor() {
    this.savedData = loadStoredData() || {};

    this.srs = new SRSEngine(this.savedData.srs || {});
    this.game = new GamificationEngine(this.savedData.gamification || {});
    this.deck = new FlashcardEngine();

    // Attach all items to game for stats calculations
    this.game.allItems = this.deck.getAllItems();

    this.currentView = 'flashcards'; // 'flashcards', 'codex', 'stats'

    this.initUI();
    this.initViews();
    this.updateHeaderStats();
    this.applyTheme(this.savedData.theme || 'washi');
  }

  initUI() {
    // Navigation Buttons
    const navFlashcards = document.getElementById('nav-flashcards');
    const navCodex = document.getElementById('nav-codex');
    const navStats = document.getElementById('nav-stats');

    navFlashcards.addEventListener('click', () => this.switchView('flashcards'));
    navCodex.addEventListener('click', () => this.switchView('codex'));
    navStats.addEventListener('click', () => this.switchView('stats'));

    // USB Backup / Restore Buttons
    document.getElementById('btn-export-usb').addEventListener('click', () => {
      exportProgressToJSON(this.srs.exportData(), this.game.exportData());
    });

    const fileInput = document.getElementById('file-import-usb');
    document.getElementById('btn-import-usb').addEventListener('click', () => {
      fileInput.click();
    });

    fileInput.addEventListener('change', async (e) => {
      if (e.target.files && e.target.files[0]) {
        try {
          const data = await importProgressFromJSON(e.target.files[0]);
          alert('Progress successfully restored from USB backup file!');
          window.location.reload();
        } catch (err) {
          alert(`Import Error: ${err.message}`);
        }
      }
    });

    // Theme Selector
    const themeSelect = document.getElementById('theme-select');
    themeSelect.value = this.savedData.theme || 'washi';
    themeSelect.addEventListener('change', (e) => {
      this.applyTheme(e.target.value);
    });
  }

  initViews() {
    const flashcardContainer = document.getElementById('view-flashcards');
    const codexContainer = document.getElementById('view-codex');
    const statsContainer = document.getElementById('view-stats');

    this.flashcardView = new FlashcardView(
      flashcardContainer, 
      this.deck, 
      this.srs, 
      this.game, 
      () => this.onStatsUpdated()
    );

    this.codexView = new CodexView(
      codexContainer, 
      this.srs
    );

    this.statsView = new StatsView(
      statsContainer, 
      this.srs, 
      this.game,
      (problemItems) => {
        this.deck.loadCustomDeck(problemItems);
        this.switchView('flashcards');
      }
    );
  }

  onStatsUpdated() {
    this.updateHeaderStats();
    saveStoredData({
      srs: this.srs.exportData(),
      gamification: this.game.exportData(),
      theme: document.documentElement.dataset.theme || 'washi'
    });
  }

  updateHeaderStats() {
    const levelInfo = this.game.getLevelInfo();
    const nextLevelInfo = this.game.getNextLevelInfo();

    document.getElementById('header-rank-title').textContent = levelInfo.title;
    document.getElementById('header-streak-val').textContent = `${this.game.dailyStreak} d`;

    const xpCurrent = this.game.xp - levelInfo.xpRequired;
    const xpNeeded = nextLevelInfo.xpRequired - levelInfo.xpRequired;
    const pct = xpNeeded > 0 ? Math.min(100, Math.round((xpCurrent / xpNeeded) * 100)) : 100;

    document.getElementById('header-xp-fill').style.width = `${pct}%`;
  }

  switchView(viewName) {
    this.currentView = viewName;

    // Toggle Nav Buttons
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`nav-${viewName}`).classList.add('active');

    // Toggle View Containers
    document.querySelectorAll('.view-panel').forEach(panel => panel.classList.add('hidden'));
    document.getElementById(`view-${viewName}`).classList.remove('hidden');

    if (viewName === 'stats') {
      this.statsView.update();
    } else if (viewName === 'codex') {
      this.codexView.filterAndRenderGrid();
    }
  }

  applyTheme(themeName) {
    document.documentElement.dataset.theme = themeName;
    saveStoredData({
      srs: this.srs.exportData(),
      gamification: this.game.exportData(),
      theme: themeName
    });
  }
}

// Initialize application on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new FlashMeApp();
});

})();
