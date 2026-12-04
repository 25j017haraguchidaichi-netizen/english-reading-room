const library = document.querySelector("#library");
const list = document.querySelector("#works");
const reader = document.querySelector("#reader");
const workTitle = document.querySelector("#work-title");
const workText = document.querySelector("#work-text");
const modePicker = document.querySelector("#translation-mode");

const genreFilter = document.querySelector("#genre-filter");
const levelFilter = document.querySelector("#level-filter");
const filterCount = document.querySelector("#result-count");

for (const [select, labels] of [[genreFilter, genres], [levelFilter, levels]]) {
  for (const label of labels) select.add(new Option(label, label));
  select.addEventListener("change", renderCatalog);
}

function renderCatalog() {
  const visible = works.filter(work =>
    (!genreFilter.value || work.genre === genreFilter.value) &&
    (!levelFilter.value || work.level === levelFilter.value)
  ).sort((a, b) => a.wordCount - b.wordCount);
  list.replaceChildren(...visible.map(createWorkCard));
  filterCount.textContent = visible.length ? `${visible.length}作品` : "条件に合う作品がありません";
}

renderCatalog();

function createWorkCard(work) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.className = "card";
  link.href = `#${work.id}`;

  const title = document.createElement("h2");
  title.lang = "en";
  title.textContent = work.title;

  const description = document.createElement("p");
  description.textContent = work.description;

  const action = document.createElement("span");
  action.className = "card-action";
  action.setAttribute("aria-hidden", "true");
  action.textContent = "読む →";

  const meta = document.createElement('p');
  meta.className = 'work-meta';
  meta.textContent = [work.genre, work.level, '約' + work.wordCount + '語'].join(' · ');
  link.append(title, meta, description, action);
  item.append(link);
  return item;
}

function translationKey(workId, paragraphId, sentenceId) {
  return JSON.stringify([workId, paragraphId, sentenceId]);
}

const entriesBySentence = new Map();
for (const { workId, paragraphId, sentenceId, terms } of translations) {
  const key = translationKey(workId, paragraphId, sentenceId);
  const entries = entriesBySentence.get(key) ?? [];
  for (const [start, end, english, japanese] of terms) {
    entries.push({ start, end, english, japanese });
  }
  entriesBySentence.set(key, entries);
}

function resolveTranslations(text, entries, location) {
  const words = [...text.matchAll(/[A-Za-z]+(?:['’][A-Za-z]+)*/g)];
  const wordStarts = new Set(words.map(word => word.index));
  const wordEnds = new Set(words.map(word => word.index + word[0].length));
  const valid = [];
  for (const entry of entries) {
    const { start, end, english, japanese } = entry;
    if (wordStarts.has(start) && wordEnds.has(end) && end > start &&
        text.slice(start, end) === english &&
        /^[A-Za-z]+(?:['’][A-Za-z]+)*(?:[ \t]+[A-Za-z]+(?:['’][A-Za-z]+)*)*$/.test(english) &&
        typeof japanese === "string" && japanese.trim()) {
      valid.push(entry);
    } else {
      console.warn("翻訳データの範囲または内容が無効です", location, entry);
    }
  }

  // Multi-word entries take precedence. Within each group, prefer longer ranges.
  valid.sort((a, b) =>
    Number(/\s/.test(b.english)) - Number(/\s/.test(a.english)) ||
    b.english.length - a.english.length || a.start - b.start
  );
  const accepted = [];
  for (const entry of valid) {
    if (accepted.every(({ start, end }) => entry.end <= start || entry.start >= end)) {
      accepted.push(entry);
    }
  }
  accepted.sort((a, b) => a.start - b.start);

  const uncovered = words.filter(word => !accepted.some(({ start, end }) =>
    start <= word.index && end >= word.index + word[0].length
  ));
  if (uncovered.length) {
    console.warn("翻訳対象に含まれない英単語があります", location,
      uncovered.map(word => ({ english: word[0], start: word.index })));
  }
  return accepted;
}

const translationsBySentence = new Map();
for (const work of works) {
  for (const paragraph of work.paragraphs) {
    for (const sentence of paragraph.sentences) {
      const key = translationKey(work.id, paragraph.id, sentence.id);
      translationsBySentence.set(key, resolveTranslations(
        sentence.text,
        entriesBySentence.get(key) ?? [],
        { workId: work.id, paragraphId: paragraph.id, sentenceId: sentence.id }
      ));
    }
  }
}

const translationPopup = document.querySelector("#translation-popup");
const popupEnglish = document.querySelector("#popup-english");
const popupJapanese = document.querySelector("#popup-japanese");
const translationAnnouncement = document.querySelector("#translation-announcement");
let activeTranslation = null;
let preferPopupAbove = false;
let popupInput = "";
const debugPopupPosition = new URLSearchParams(location.search).get("popupDebug") === "1";

function closeTranslation() {
  if (!activeTranslation) return;
  activeTranslation.setAttribute("aria-expanded", "false");
  activeTranslation = null;
  translationPopup.hidden = true;
  translationAnnouncement.textContent = "";
}

function positionTranslation() {
  if (!activeTranslation) return;

  const viewport = window.visualViewport;
  const left = viewport?.offsetLeft ?? 0;
  const top = viewport?.offsetTop ?? 0;
  const right = left + (viewport?.width ?? document.documentElement.clientWidth);
  const bottom = top + (viewport?.height ?? document.documentElement.clientHeight);
  const anchor = activeTranslation.getBoundingClientRect();
  if (anchor.bottom <= top || anchor.top >= bottom || anchor.right <= left || anchor.left >= right) {
    closeTranslation();
    return;
  }

  // Anchor and fixed popup use layout-viewport coordinates. The visual viewport
  // supplies the visible rectangle within that coordinate system during zoom.
  const margin = 8;
  const gap = preferPopupAbove ? 10 : 6;
  translationPopup.style.setProperty("--popup-width", `${Math.max(1, right - left - margin * 2)}px`);

  // Measure at the current width with no height cap from the previous placement.
  translationPopup.style.maxHeight = "none";
  const naturalHeight = translationPopup.getBoundingClientRect().height;
  const below = Math.max(0, bottom - margin - anchor.bottom - gap);
  const above = Math.max(0, anchor.top - gap - top - margin);
  const style = getComputedStyle(translationPopup);
  const chromeHeight = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) +
    parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
  const usableHeight = Math.min(naturalHeight, chromeHeight + 2 * parseFloat(style.lineHeight));
  const placeAbove = preferPopupAbove ? above >= usableHeight : below < naturalHeight && above > below;
  const availableHeight = placeAbove ? above : below;
  const viewportHeight = Math.max(1, bottom - top - margin * 2);
  translationPopup.style.maxHeight = `${Math.min(availableHeight || viewportHeight, viewportHeight)}px`;

  const { width, height } = translationPopup.getBoundingClientRect();
  const x = anchor.left + (anchor.width - width) / 2;
  const y = placeAbove ? anchor.top - gap - height : anchor.bottom + gap;
  translationPopup.style.left = `${Math.max(left + margin, Math.min(x, right - margin - width))}px`;
  translationPopup.style.top = `${Math.max(top + margin, Math.min(y, bottom - margin - height))}px`;

  if (debugPopupPosition) {
    console.info("[翻訳ポップアップ]", {
      input: popupInput, preferPopupAbove, anchor: anchor.toJSON(),
      viewport: { left, top, right, bottom, scale: viewport?.scale ?? 1 },
      above, below, naturalHeight, usableHeight, height,
      direction: placeAbove ? "above" : "below"
    });
  }
}

let lastPointerType = "";
let lastPointerTime = -Infinity;
const pointerTimeout = 2000;
const primaryTouchInput = matchMedia("(hover: none) and (pointer: coarse)");
const noHoverInput = matchMedia("(hover: none)");

function rememberPointer(type) {
  if (!type) return;
  lastPointerType = type;
  lastPointerTime = performance.now();
}

if (window.PointerEvent) {
  document.addEventListener("pointerdown", (event) => {
    rememberPointer(event.pointerType);
  }, { capture: true, passive: true });
} else {
  document.addEventListener("touchstart", () => rememberPointer("touch"),
    { capture: true, passive: true });
  document.addEventListener("mousedown", (event) => {
    const fromTouch = event.sourceCapabilities?.firesTouchEvents;
    const recentTouch = lastPointerType === "touch" &&
      performance.now() - lastPointerTime < pointerTimeout;
    if (fromTouch !== true && (fromTouch === false || !recentTouch)) {
      rememberPointer("mouse");
    }
  }, { capture: true, passive: true });
}

function isTouchClick(event) {
  if (event.pointerType) return event.pointerType === "touch";
  if (event.sourceCapabilities?.firesTouchEvents === true) return true;
  if (event.detail === 0) return false; // Keyboard activation.
  if (performance.now() - lastPointerTime < pointerTimeout) return lastPointerType === "touch";
  if (event.sourceCapabilities?.firesTouchEvents === false) return false;
  return primaryTouchInput.matches || (navigator.maxTouchPoints > 0 && noHoverInput.matches);
}

function toggleTranslation(button, entry, event) {
  const wasOpen = activeTranslation === button;
  closeTranslation();
  if (wasOpen) return;

  activeTranslation = button;
  preferPopupAbove = isTouchClick(event);
  popupInput = preferPopupAbove ? "touch" : event.pointerType || (event.detail === 0 ? "keyboard" : "mouse");
  button.setAttribute("aria-expanded", "true");
  const sentence = entry.english === undefined;
  translationPopup.classList.toggle("sentence-popup", sentence);
  popupEnglish.hidden = sentence;
  popupEnglish.textContent = entry.english ?? "";
  popupJapanese.textContent = entry.japanese;
  translationPopup.hidden = false;
  positionTranslation();
  if (activeTranslation) translationAnnouncement.textContent = entry.japanese;
}

function nearbySentenceTrigger(event) {
  const { target, clientX: x, clientY: y } = event;
  if (event.detail === 0 || !workText.contains(target) ||
      target.closest("button, a, [role='button']") || !window.getSelection()?.isCollapsed) {
    return null;
  }

  const touch = isTouchClick(event);
  const em = parseFloat(getComputedStyle(workText).fontSize);
  const rightReach = em * (touch ? 2.5 : 2);
  const leftReach = em * (touch ? .9 : .65);
  const verticalReach = em * (touch ? .9 : .7);
  const controls = [...workText.querySelectorAll(".translation, .sentence-trigger")]
    .map(element => ({ element, rect: element.getBoundingClientRect() }));
  let closest = null;
  let best = Infinity;

  for (const { element, rect } of controls) {
    if (!element.classList.contains("sentence-trigger")) continue;
    const dx = Math.max(rect.left - x, x - rect.right, 0);
    const dy = Math.max(rect.top - y, y - rect.bottom, 0);
    const reach = x < rect.left ? leftReach : rightReach;
    if (dx > reach || dy > verticalReach) continue;

    // Open space can belong to the punctuation, but never reach across a control.
    const anchorX = Math.max(rect.left, Math.min(x, rect.right));
    const anchorY = Math.max(rect.top, Math.min(y, rect.bottom));
    const blocked = controls.some(other => other.element !== element &&
      other.rect.left < Math.max(x, anchorX) && other.rect.right > Math.min(x, anchorX) &&
      other.rect.top < Math.max(y, anchorY) && other.rect.bottom > Math.min(y, anchorY));
    if (blocked) continue;

    const score = dx ** 2 + dy ** 2;
    if (score < best) {
      closest = element;
      best = score;
    }
  }
  return closest;
}

document.addEventListener("click", (event) => {
  const sentenceTrigger = nearbySentenceTrigger(event);
  if (sentenceTrigger) {
    sentenceTrigger.dispatchEvent(new PointerEvent("click", {
      pointerType: isTouchClick(event) ? "touch" : "mouse"
    }));
    return;
  }
  if (activeTranslation && !activeTranslation.contains(event.target) &&
      !translationPopup.contains(event.target)) {
    closeTranslation();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && activeTranslation) {
    event.preventDefault();
    closeTranslation();
  }
});

window.addEventListener("resize", positionTranslation);
window.addEventListener("scroll", positionTranslation, { passive: true });
window.visualViewport?.addEventListener("resize", positionTranslation);
window.visualViewport?.addEventListener("scroll", positionTranslation);

function configureTranslationButton(button, entry, mode) {
  button.textContent = entry.english;
  if (mode === "popup") {
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", "translation-popup");
    button.addEventListener("click", (event) => toggleTranslation(button, entry, event));
  } else if (mode === "below") {
    const gloss = document.createElement("span");
    gloss.className = "translation-gloss";
    gloss.lang = "ja";
    gloss.textContent = entry.japanese;
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", () => {
      const show = !gloss.parentNode;
      if (show) button.append(gloss);
      else gloss.remove();
      button.setAttribute("aria-expanded", String(show));
    });
  } else {
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      const show = button.getAttribute("aria-pressed") === "false";
      button.textContent = show ? entry.japanese : entry.english;
      button.lang = show ? "ja" : "en";
      button.setAttribute("aria-pressed", String(show));
    });
  }
}

function appendSentence(element, sentence, key, mode, japanese) {
  const text = sentence.text;
  const accepted = translationsBySentence.get(key) ?? [];
  let cursor = 0;
  for (const entry of accepted) {
    element.append(text.slice(cursor, entry.start));
    const button = document.createElement("button");
    button.type = "button";
    button.className = "translation";
    configureTranslationButton(button, entry, mode);

    element.append(button);
    cursor = entry.end;
  }
  const punctuation = japanese && text.match(/[.?!](?=[”’"'»)\]]*$)/);
  if (!punctuation || punctuation.index < cursor) {
    element.append(text.slice(cursor));
    return;
  }

  const trigger = document.createElement("span");
  trigger.className = "sentence-trigger";
  trigger.textContent = punctuation[0];
  trigger.tabIndex = 0;
  trigger.setAttribute("role", "button");
  trigger.setAttribute("aria-label", `一文翻訳: ${text}`);
  trigger.setAttribute("aria-expanded", "false");
  trigger.setAttribute("aria-controls", "translation-popup");
  trigger.addEventListener("click", (event) => toggleTranslation(trigger, { japanese }, event));
  trigger.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    if (!event.repeat) trigger.click();
  });
  element.append(text.slice(cursor, punctuation.index), trigger, text.slice(punctuation.index + 1));
}

const fullTranslation = document.querySelector("#full-translation");
const fullTranslationToggle = document.querySelector("#full-translation-toggle");

function setFullTranslation(open) {
  fullTranslation.hidden = !open;
  fullTranslationToggle.setAttribute("aria-expanded", String(open));
  positionTranslation();
}

fullTranslationToggle.addEventListener("click", () => setFullTranslation(fullTranslation.hidden));

function renderWorkText(work) {
  const japaneseParagraphs = [];
  const paragraphs = work.paragraphs.map((paragraph) => {
    const element = document.createElement("p");
    element.dataset.paragraphId = paragraph.id;
    const japaneseParagraph = document.createElement("p");
    japaneseParagraph.dataset.paragraphId = paragraph.id;
    japaneseParagraphs.push(japaneseParagraph);

    paragraph.sentences.forEach((sentence, index) => {
      if (index > 0) element.append(" ");
      const span = document.createElement("span");
      span.dataset.sentenceId = sentence.id;
      element.append(span);

      const japanese = sentenceTranslations[work.id]?.[paragraph.id]?.[sentence.id];
      if (!japanese) return;
      const japaneseSentence = document.createElement("span");
      japaneseSentence.dataset.sentenceId = sentence.id;
      japaneseSentence.textContent = japanese;
      japaneseParagraph.append(japaneseSentence);
    });
    return element;
  });
  workText.dataset.workId = work.id;
  workText.replaceChildren(...paragraphs);
  document.querySelector("#full-translation-text").replaceChildren(...japaneseParagraphs);
  renderWordButtons(work);
}

function renderWordButtons(work) {
  const mode = modePicker.value;
  workText.dataset.translationMode = mode;
  for (const paragraph of work.paragraphs) {
    const element = workText.querySelector(`[data-paragraph-id="${paragraph.id}"]`);
    for (const sentence of paragraph.sentences) {
      const span = element.querySelector(`[data-sentence-id="${sentence.id}"]`);
      span.replaceChildren();
      const japanese = sentenceTranslations[work.id]?.[paragraph.id]?.[sentence.id];
      appendSentence(span, sentence, translationKey(work.id, paragraph.id, sentence.id), mode, japanese);
    }
  }
}

modePicker.addEventListener("change", () => {
  closeTranslation();
  const work = works.find(({ id }) => id === workText.dataset.workId);
  if (work) renderWordButtons(work);
});


function renderPage(moveFocus = false) {
  closeTranslation();
  setFullTranslation(false);
  const work = works.find(({ id }) => `#${id}` === location.hash);
  library.hidden = Boolean(work);
  reader.hidden = !work;
  document.title = work ? `${work.title} | 英語の読書室` : "英語の読書室";

  let heading = document.querySelector("#library-title");
  if (work) {
    heading = workTitle;
    workTitle.textContent = work.title;
    renderWorkText(work);
  }

  if (moveFocus) {
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

window.addEventListener("hashchange", () => renderPage(true));
renderPage();
