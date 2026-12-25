const byId = id => document.getElementById(id);
const editor = byId("editor");
const exclude = byId("exclude");
const limited = byId("limited");
const limit = byId("limit");
const more = byId("more");
const theme = byId("theme");
const graphemes = new Intl.Segmenter(undefined, { granularity: "grapheme" });
const sentences = new Intl.Segmenter(undefined, { granularity: "sentence" });
let expanded = false;
let summaryTimer;

function setStatus(id, message) {
  const region = byId(id);
  if (region.textContent !== message) region.textContent = message;
}

function showTheme(light) {
  document.documentElement.dataset.theme = light ? "light" : "dark";
  byId("logo").src = "assets/images/logo-" + (light ? "light" : "dark") + "-theme.svg";
  theme.firstElementChild.src = "assets/images/icon-" + (light ? "moon" : "sun") + ".svg";
  theme.setAttribute("aria-label", "Switch to " + (light ? "dark" : "light") + " theme");
}

let preferredLight = matchMedia("(prefers-color-scheme: light)").matches;
try {
  const saved = localStorage.getItem("character-counter-theme");
  if (saved) preferredLight = saved === "light";
} catch { /* Storage can be unavailable for local files. */ }
showTheme(preferredLight);
theme.onclick = () => {
  showTheme(document.documentElement.dataset.theme !== "light");
  try { localStorage.setItem("character-counter-theme", document.documentElement.dataset.theme); } catch {}
};

function renderDensity(text) {
  const letters = text.normalize().toLocaleUpperCase().match(/\p{L}/gu) || [];
  const counts = new Map();
  for (const letter of letters) counts.set(letter, (counts.get(letter) || 0) + 1);
  const sorted = [...counts].sort((a, b) => b[1] - a[1]);
  if (sorted.length <= 5) expanded = false;
  const rows = (expanded ? sorted : sorted.slice(0, 5)).map(([letter, count]) => {
    const row = document.createElement("li");
    const label = document.createElement("span");
    const track = document.createElement("span");
    const fill = document.createElement("span");
    const value = document.createElement("span");
    const percent = (100 * count / letters.length).toFixed(2);
    label.textContent = letter;
    value.textContent = count + " (" + percent + "%)";
    row.className = "letter-density__row";
    value.className = "letter-density__value";
    track.className = "letter-density__track";
    fill.className = "letter-density__fill";
    fill.style.width = percent + "%";
    track.append(fill);
    row.append(label, track, value);
    return row;
  });
  byId("density").replaceChildren(...rows);
  byId("empty").hidden = letters.length > 0;
  more.hidden = sorted.length <= 5;
  more.textContent = expanded ? "See fewer letters" : "See more letters";
  more.setAttribute("aria-expanded", String(expanded));
}

function update(event) {
  const text = editor.value;
  const countedText = exclude.checked ? text.replace(/\s/gu, "") : text;
  const characters = [...graphemes.segment(countedText)].length;
  const words = (text.match(/\S+/gu) || []).length;
  const sentenceCount = [...sentences.segment(text)].filter(item => /[\p{L}\p{N}]/u.test(item.segment)).length;
  for (const [id, count] of [["characters", characters], ["words", words], ["sentences", sentenceCount]]) {
    byId(id).textContent = String(count).padStart(2, "0");
  }
  const minutes = Math.ceil(words / 200);
  byId("time").textContent = words > 0 && words < 200 ? "<1 minute" : minutes + (minutes <= 1 ? " minute" : " minutes");
  byId("qualifier").hidden = !exclude.checked;
  limit.hidden = !limited.checked;
  limit.disabled = !limited.checked;
  limit.required = limited.checked;
  const invalidLimit = limited.checked && !limit.validity.valid;
  limit.setAttribute("aria-invalid", String(invalidLimit));
  setStatus("limit-error", invalidLimit ? "Enter a whole number of 1 or more." : "");
  const exceeded = limited.checked && limit.validity.valid && characters > limit.valueAsNumber;
  editor.setAttribute("aria-invalid", String(exceeded));
  setStatus("warning", exceeded ? "Limit reached! Your text exceeds " + limit.value + " characters." : "");
  if (event && (event.target === editor || event.target === exclude)) {
    clearTimeout(summaryTimer);
    summaryTimer = setTimeout(() => {
      setStatus("stats-summary", `Characters: ${characters}. Words: ${words}. Sentences: ${sentenceCount}.`);
    }, 800);
  }
  renderDensity(text);
}

for (const input of [editor, exclude, limited, limit]) input.addEventListener("input", update);
more.onclick = () => {
  expanded = !expanded;
  renderDensity(editor.value);
};
update();
