const genres = ["日常・人間ドラマ", "ミステリー", "ファンタジー", "SF", "冒険", "ホラー・サスペンス"];
const levels = ["初級", "中級", "上級"];
const originalMetadata = {
  "blue-umbrella": [0, 0],
  "quiet-morning": [0, 0],
  "library-note": [1, 0]
};

for (const work of works) {
  const [genre, level] = originalMetadata[work.id];
  work.genre = genres[genre];
  work.level = levels[level];
}

function registerWork({ id, title, description, genre, level, paragraphs }) {
  const sentenceGlosses = {};
  const body = paragraphs.map((paragraph, p) => {
    const paragraphId = `p${p + 1}`;
    sentenceGlosses[paragraphId] = {};
    const sentences = paragraph.map(([text, japanese, terms], s) => {
      const sentenceId = `s${s + 1}`;
      sentenceGlosses[paragraphId][sentenceId] = japanese;
      translations.push({ workId: id, paragraphId, sentenceId, terms });
      return { id: sentenceId, text };
    });
    return { id: paragraphId, sentences };
  });
  works.push({ id, title, description, genre, level, paragraphs: body });
  sentenceTranslations[id] = sentenceGlosses;
}

for (const work of additionalWorks) registerWork(work);

for (const work of works) {
  work.wordCount = work.paragraphs.reduce((total, paragraph) =>
    total + paragraph.sentences.reduce((count, { text }) =>
      count + [...text.matchAll(/[A-Za-z]+(?:['’][A-Za-z]+)*/g)].length, 0), 0);
  work.length = work.wordCount >= 800 ? "長め" : work.wordCount >= 300 ? "中編" : "短編";
}
