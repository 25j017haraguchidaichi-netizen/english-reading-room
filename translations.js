// 各文の範囲は UTF-16 の文字位置で指定する。開始位置を含み、終了位置は含まない。
const translations = [
  {
    workId: "blue-umbrella", paragraphId: "p1", sentenceId: "s1",
    terms: [
      [0, 4, "Rain", "雨"],
      [5, 10, "began", "〜し始めた"],
      [11, 13, "to", "不定詞の印"],
      [14, 18, "fall", "降る"],
      [19, 26, "just as", "ちょうど〜したとき"],
      [27, 31, "Mina", "ミナ"],
      [32, 39, "reached", "着いた"],
      [40, 43, "the", "特定の〜（定冠詞）"],
      [44, 52, "bus stop", "バス停"]
    ]
  },
  {
    workId: "blue-umbrella", paragraphId: "p1", sentenceId: "s2",
    terms: [
      [0, 3, "She", "彼女は"],
      [4, 12, "had left", "置いてきていた"],
      [13, 16, "her", "彼女の"],
      [17, 25, "umbrella", "傘"],
      [26, 33, "at home", "家に"],
      [35, 37, "so", "だから"],
      [38, 41, "she", "彼女は"],
      [42, 47, "stood", "立っていた"],
      [48, 53, "under", "〜の下に"],
      [54, 57, "the", "特定の〜（定冠詞）"],
      [58, 64, "narrow", "狭い"],
      [65, 69, "roof", "屋根"]
    ]
  },
  {
    workId: "blue-umbrella", paragraphId: "p1", sentenceId: "s3",
    terms: [
      [0, 2, "On", "〜の上に"],
      [3, 6, "the", "特定の〜（定冠詞）"],
      [7, 12, "bench", "ベンチ"],
      [13, 19, "beside", "〜のそばに"],
      [20, 23, "her", "彼女"],
      [24, 27, "lay", "横たわっていた"],
      [28, 29, "a", "ある〜（不定冠詞）"],
      [30, 34, "blue", "青い"],
      [35, 43, "umbrella", "傘"],
      [44, 48, "with", "〜が付いている"],
      [49, 50, "a", "ある〜（不定冠詞）"],
      [51, 56, "small", "小さな"],
      [57, 62, "paper", "紙の"],
      [63, 66, "tag", "札"]
    ]
  },
  {
    workId: "blue-umbrella", paragraphId: "p2", sentenceId: "s1",
    terms: [
      [0, 3, "The", "その"],
      [4, 7, "tag", "札"],
      [8, 12, "said", "言った"],
      [15, 19, "Take", "持っていって"],
      [20, 22, "me", "私を"],
      [23, 25, "if", "もし〜なら"],
      [26, 29, "you", "あなたが"],
      [30, 34, "need", "必要とする"],
      [35, 37, "me", "私を"]
    ]
  },
  {
    workId: "blue-umbrella", paragraphId: "p2", sentenceId: "s2",
    terms: [
      [0, 4, "Mina", "ミナ"],
      [5, 11, "opened", "開いた"],
      [12, 15, "the", "その"],
      [16, 24, "umbrella", "傘"],
      [25, 28, "and", "そして"],
      [29, 32, "saw", "目にした"],
      [33, 34, "a", "ある〜（不定冠詞）"],
      [35, 39, "tiny", "小さな"],
      [40, 46, "yellow", "黄色い"],
      [47, 51, "star", "星"],
      [52, 59, "painted", "描かれた"],
      [60, 62, "on", "〜に"],
      [63, 66, "the", "その"],
      [67, 73, "handle", "持ち手"]
    ]
  },
  {
    workId: "blue-umbrella", paragraphId: "p2", sentenceId: "s3",
    terms: [
      [0, 4, "When", "〜したとき"],
      [5, 8, "the", "その"],
      [9, 12, "bus", "バス"],
      [13, 20, "arrived", "到着した"],
      [22, 25, "she", "彼女は"],
      [26, 33, "noticed", "気づいた"],
      [34, 36, "an", "ある〜（不定冠詞）"],
      [37, 42, "older", "年配の"],
      [43, 46, "man", "男性"],
      [47, 58, "getting off", "降りるところ"],
      [59, 66, "without", "〜なしで"],
      [67, 68, "a", "不定冠詞"],
      [69, 73, "coat", "コート"]
    ]
  },
  {
    workId: "blue-umbrella", paragraphId: "p3", sentenceId: "s1",
    terms: [
      [0, 4, "Mina", "ミナ"],
      [5, 9, "held", "持っていた"],
      [10, 13, "the", "その"],
      [14, 22, "umbrella", "傘"],
      [23, 27, "over", "〜の上に"],
      [28, 31, "him", "彼を"],
      [32, 37, "while", "〜する間"],
      [38, 40, "he", "彼が"],
      [41, 48, "crossed", "渡った"],
      [49, 52, "the", "その"],
      [53, 59, "street", "通り"]
    ]
  },
  {
    workId: "blue-umbrella", paragraphId: "p3", sentenceId: "s2",
    terms: [
      [0, 4, "Then", "それから"],
      [5, 8, "she", "彼女は"],
      [9, 18, "went back", "戻った"],
      [19, 21, "to", "〜へ"],
      [22, 25, "the", "その"],
      [26, 31, "bench", "ベンチ"],
      [32, 35, "and", "そして"],
      [36, 40, "left", "置いた"],
      [41, 43, "it", "それを"],
      [44, 49, "where", "〜した場所に"],
      [50, 53, "she", "彼女が"],
      [54, 63, "had found", "見つけていた"],
      [64, 66, "it", "それを"]
    ]
  },
  {
    workId: "blue-umbrella", paragraphId: "p3", sentenceId: "s3",
    terms: [
      [0, 3, "She", "彼女は"],
      [4, 16, "made it onto", "何とか〜に乗れた"],
      [17, 20, "the", "その"],
      [21, 24, "bus", "バス"],
      [25, 36, "just before", "〜する直前に"],
      [37, 40, "the", "その"],
      [41, 46, "doors", "ドア"],
      [47, 53, "closed", "閉まった"]
    ]
  },
  {
    workId: "quiet-morning", paragraphId: "p1", sentenceId: "s1",
    terms: [
      [0, 3, "Leo", "レオ"],
      [4, 11, "woke up", "目が覚めた"],
      [12, 18, "before", "〜より前に"],
      [19, 22, "his", "彼の"],
      [23, 28, "alarm", "目覚まし"],
      [29, 32, "and", "そして"],
      [33, 40, "decided", "決めた"],
      [41, 43, "to", "〜することを（不定詞）"],
      [44, 57, "go for a walk", "散歩に行く"]
    ]
  },
  {
    workId: "quiet-morning", paragraphId: "p1", sentenceId: "s2",
    terms: [
      [0, 3, "The", "その"],
      [4, 10, "street", "通り"],
      [11, 14, "was", "〜だった"],
      [15, 17, "so", "とても"],
      [18, 23, "quiet", "静か"],
      [24, 28, "that", "その結果〜（so と呼応）"],
      [29, 31, "he", "彼は"],
      [32, 37, "could", "〜できた"],
      [38, 42, "hear", "聞く"],
      [43, 46, "his", "彼の"],
      [47, 50, "own", "自分自身の"],
      [51, 60, "footsteps", "足音"]
    ]
  },
  {
    workId: "quiet-morning", paragraphId: "p1", sentenceId: "s3",
    terms: [
      [0, 2, "In", "〜に"],
      [3, 6, "the", "その"],
      [7, 13, "window", "窓"],
      [14, 16, "of", "〜の"],
      [17, 20, "the", "特定の〜（定冠詞）"],
      [21, 27, "bakery", "パン屋"],
      [29, 30, "a", "ひとつの（不定冠詞）"],
      [31, 36, "light", "明かり"],
      [37, 40, "was", "〜だった"],
      [41, 48, "already", "すでに"],
      [49, 51, "on", "ついている"]
    ]
  },
  {
    workId: "quiet-morning", paragraphId: "p2", sentenceId: "s1",
    terms: [
      [0, 3, "The", "その"],
      [4, 9, "baker", "パン職人"],
      [10, 15, "waved", "手を振った"],
      [16, 19, "and", "そして"],
      [20, 27, "invited", "招いた"],
      [28, 31, "Leo", "レオ"],
      [32, 38, "inside", "中へ"]
    ]
  },
  {
    workId: "quiet-morning", paragraphId: "p2", sentenceId: "s2",
    terms: [
      [0, 3, "She", "彼女は"],
      [4, 14, "was taking", "取っていた"],
      [15, 18, "the", "特定の〜（定冠詞）"],
      [19, 24, "first", "最初の"],
      [25, 30, "rolls", "丸パン"],
      [31, 37, "out of", "〜の中から"],
      [38, 41, "the", "その"],
      [42, 46, "oven", "オーブン"],
      [48, 51, "and", "そして"],
      [52, 55, "the", "その"],
      [56, 61, "whole", "〜全体"],
      [62, 66, "room", "部屋"],
      [67, 77, "smelled of", "〜の香りがした"],
      [78, 82, "warm", "温かい"],
      [83, 88, "bread", "パン"]
    ]
  },
  {
    workId: "quiet-morning", paragraphId: "p2", sentenceId: "s3",
    terms: [
      [0, 3, "Leo", "レオ"],
      [4, 10, "bought", "買った"],
      [11, 14, "two", "二つの"],
      [15, 20, "rolls", "丸パン"],
      [21, 24, "and", "そして"],
      [25, 28, "put", "入れた"],
      [29, 33, "them", "それらを"],
      [34, 36, "in", "〜の中に"],
      [37, 40, "the", "特定の〜（定冠詞）"],
      [41, 48, "pockets", "ポケット"],
      [49, 51, "of", "〜の"],
      [52, 55, "his", "彼の"],
      [56, 60, "coat", "コート"]
    ]
  },
  {
    workId: "quiet-morning", paragraphId: "p3", sentenceId: "s1",
    terms: [
      [0, 7, "At home", "家で"],
      [9, 11, "he", "彼は"],
      [12, 16, "left", "置いておいた"],
      [17, 20, "one", "一つの"],
      [21, 25, "roll", "丸パン"],
      [26, 28, "on", "〜の上に"],
      [29, 30, "a", "ある〜（不定冠詞）"],
      [31, 36, "plate", "皿"],
      [37, 40, "for", "〜のために"],
      [41, 44, "his", "彼の"],
      [45, 51, "sister", "姉か妹"]
    ]
  },
  {
    workId: "quiet-morning", paragraphId: "p3", sentenceId: "s2",
    terms: [
      [0, 3, "She", "彼女は"],
      [4, 8, "came", "来た"],
      [9, 13, "into", "〜の中へ"],
      [14, 17, "the", "その"],
      [18, 25, "kitchen", "台所"],
      [26, 33, "just as", "ちょうど〜したとき"],
      [34, 36, "he", "彼が"],
      [37, 48, "was pouring", "注いでいた"],
      [49, 52, "the", "その"],
      [53, 56, "tea", "お茶"]
    ]
  },
  {
    workId: "quiet-morning", paragraphId: "p3", sentenceId: "s3",
    terms: [
      [1, 9, "How long", "どのくらいの間"],
      [10, 14, "have", "現在完了の助動詞"],
      [15, 18, "you", "あなたは"],
      [19, 23, "been", "be の過去分詞"],
      [24, 29, "awake", "起きている"],
      [32, 35, "she", "彼女は"],
      [36, 41, "asked", "尋ねた"]
    ]
  },
  {
    workId: "library-note", paragraphId: "p1", sentenceId: "s1",
    terms: [
      [0, 4, "Nora", "ノラ"],
      [5, 13, "borrowed", "借りた"],
      [14, 15, "a", "ある〜（不定冠詞）"],
      [16, 20, "book", "本"],
      [21, 26, "about", "〜についての"],
      [27, 30, "the", "特定の〜（定冠詞）"],
      [31, 34, "sea", "海"],
      [35, 39, "from", "〜から"],
      [40, 43, "the", "特定の〜（定冠詞）"],
      [44, 58, "school library", "学校の図書館"]
    ]
  },
  {
    workId: "library-note", paragraphId: "p1", sentenceId: "s2",
    terms: [
      [0, 4, "When", "〜したとき"],
      [5, 8, "she", "彼女が"],
      [9, 15, "opened", "開いた"],
      [16, 18, "it", "それを"],
      [19, 26, "at home", "家で"],
      [28, 29, "a", "ある〜（不定冠詞）"],
      [30, 36, "folded", "折りたたんだ"],
      [37, 41, "note", "メモ"],
      [42, 46, "fell", "落ちた"],
      [47, 51, "onto", "〜の上に"],
      [52, 55, "her", "彼女の"],
      [56, 60, "desk", "机"]
    ]
  },
  {
    workId: "library-note", paragraphId: "p1", sentenceId: "s3",
    terms: [
      [0, 2, "It", "それは"],
      [3, 6, "had", "〜があった"],
      [7, 11, "only", "たった"],
      [12, 15, "one", "一つの"],
      [16, 20, "line", "行"],
      [23, 25, "If", "もし〜なら"],
      [26, 29, "you", "あなたが"],
      [30, 35, "liked", "気に入った"],
      [36, 40, "this", "この"],
      [41, 45, "book", "本"],
      [47, 55, "look for", "探す"],
      [56, 59, "the", "特定の〜（定冠詞）"],
      [60, 63, "one", "一つ（代名詞）"],
      [64, 69, "about", "〜についての"],
      [70, 75, "tides", "潮の満ち引き"]
    ]
  },
  {
    workId: "library-note", paragraphId: "p2", sentenceId: "s1",
    terms: [
      [0, 12, "The next day", "翌日"],
      [14, 18, "Nora", "ノラ"],
      [19, 24, "asked", "頼んだ"],
      [25, 28, "the", "特定の〜（定冠詞）"],
      [29, 38, "librarian", "司書"],
      [39, 41, "to", "〜するように（不定詞）"],
      [42, 46, "help", "手伝う"],
      [47, 50, "her", "彼女を"],
      [51, 55, "find", "見つける"],
      [56, 58, "it", "それを"]
    ]
  },
  {
    workId: "library-note", paragraphId: "p2", sentenceId: "s2",
    terms: [
      [0, 4, "They", "彼らは"],
      [5, 10, "found", "見つけた"],
      [11, 16, "three", "三つの"],
      [17, 22, "books", "本"],
      [23, 28, "about", "〜についての"],
      [29, 34, "tides", "潮の満ち引き"],
      [36, 39, "but", "しかし"],
      [40, 44, "only", "〜だけ"],
      [45, 48, "one", "一つ（代名詞）"],
      [49, 52, "had", "〜があった"],
      [53, 54, "a", "ある〜（不定冠詞）"],
      [55, 62, "picture", "写真"],
      [63, 65, "of", "〜の"],
      [66, 69, "the", "特定の〜（定冠詞）"],
      [70, 75, "beach", "浜辺"],
      [76, 80, "near", "〜の近くの"],
      [81, 84, "her", "彼女の"],
      [85, 89, "town", "町"]
    ]
  },
  {
    workId: "library-note", paragraphId: "p2", sentenceId: "s3",
    terms: [
      [0, 3, "She", "彼女は"],
      [4, 8, "took", "持っていった"],
      [9, 13, "that", "その"],
      [14, 17, "one", "一つ（代名詞）"],
      [18, 22, "home", "家へ"],
      [23, 26, "and", "そして"],
      [27, 31, "read", "読んだ"],
      [32, 34, "it", "それを"],
      [35, 37, "by", "〜のそばで"],
      [38, 41, "the", "その"],
      [42, 48, "window", "窓"]
    ]
  },
  {
    workId: "library-note", paragraphId: "p3", sentenceId: "s1",
    terms: [
      [0, 1, "A", "一つの（不定冠詞）"],
      [2, 6, "week", "週"],
      [7, 12, "later", "〜後に"],
      [14, 18, "Nora", "ノラ"],
      [19, 28, "came back", "戻ってきた"],
      [29, 31, "to", "〜するために"],
      [32, 38, "return", "返す"],
      [39, 43, "both", "両方の"],
      [44, 49, "books", "本"]
    ]
  },
  {
    workId: "library-note", paragraphId: "p3", sentenceId: "s2",
    terms: [
      [0, 6, "Before", "〜する前に"],
      [7, 14, "putting", "置く"],
      [15, 18, "the", "特定の〜（定冠詞）"],
      [19, 24, "first", "最初の"],
      [25, 29, "book", "本"],
      [30, 32, "on", "〜の上に"],
      [33, 36, "the", "その"],
      [37, 42, "shelf", "本棚"],
      [44, 47, "she", "彼女は"],
      [48, 55, "slipped", "そっと入れた"],
      [56, 59, "the", "その"],
      [60, 64, "note", "メモ"],
      [65, 71, "inside", "中に"],
      [72, 77, "again", "もう一度"]
    ]
  },
  {
    workId: "library-note", paragraphId: "p3", sentenceId: "s3",
    terms: [
      [0, 9, "This time", "今度は"],
      [11, 14, "she", "彼女は"],
      [15, 20, "added", "書き加えた"],
      [21, 24, "the", "その"],
      [25, 30, "title", "題名"],
      [31, 33, "of", "〜の"],
      [34, 37, "the", "その"],
      [38, 42, "book", "本"],
      [43, 48, "about", "〜についての"],
      [49, 54, "tides", "潮の満ち引き"]
    ]
  }
];
