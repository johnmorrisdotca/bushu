// The demo's "Put it in your page": kazoku-ui's embed panel, filled with the parts to start from and the code.
// The panel starts from the parts chosen on the page and follows them, named in <html data-chosen>.
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import { radicalForm } from "./dist/index.js";
import { embedAddress, shapesOf, snippet, USUAL } from "./snippets.js";

const WORDS = {
  en: {
    title: "Put it in your page",
    text: "Choose the parts to start with, then take the code for your page.",
    size: "Size",
    none: "No part chosen",
    credit: "Bushu is open source under the MIT licence. Its radical data is CC BY-SA 4.0.",
  },
  ja: {
    title: "自分のページに入れる",
    text: "最初に選んでおく部品を決めると、ページ用のコードをコピーできます。",
    size: "サイズ",
    none: "部品なし",
    credit: "Bushu は MIT ライセンスのオープンソースです。部首のデータは CC BY-SA 4.0 です。",
  },
};
/** Parts to start from, as RADKFILE keys. */
const STARTS = [[], ["日", "月"], ["汁"], ["化"], ["木"], ["女", "子"]];

const panel = document.getElementById("embed-panel");
const lang = () => (document.documentElement.lang === "ja" ? "ja" : "en");
let parts = USUAL.parts;
let followed = null;
let size = USUAL.size;
const sizes = document.getElementById("embed-size");

const now = () => ({ parts, size, lang: lang() });
const idOf = (keys) => (keys.length === 0 ? "none" : keys.join(" "));

/** The picture the code makes: the picker itself, ready to use. */
function preview() {
  const at = now();
  const picker = document.createElement("bushu-picker");
  if (at.parts.length > 0) picker.setAttribute("parts", shapesOf(at.parts));
  picker.setAttribute("lang", at.lang);
  picker.style.cssText = `display: block; width: 100%; max-width: ${at.size}px`;
  return picker;
}

function refresh() {
  const at = now();
  const words = WORDS[at.lang];
  document.getElementById("put-title").textContent = words.title;
  document.getElementById("put-text").textContent = words.text;
  document.getElementById("embed-size-label").textContent = words.size;
  for (const button of sizes.querySelectorAll("button"))
    button.setAttribute("aria-pressed", String(Number(button.dataset.value) === size));
  panel.setAttribute("lang", at.lang);
  panel.setAttribute("size", String(size));
  const starts = STARTS.some((one) => idOf(one) === idOf(parts)) ? STARTS : [...STARTS, parts];
  panel.items = starts.map((keys) => ({
    id: idOf(keys),
    label: keys.length === 0 ? words.none : keys.map(radicalForm).join(" "),
  }));
  panel.value = idOf(parts);
  panel.openHref = embedAddress(at, "");
  panel.update();
}

/** The page's parts, taken up when they change. */
function follow() {
  const said = document.documentElement.dataset.chosen;
  if (said === undefined || said === followed) return;
  followed = said;
  parts = said === "" ? [] : said.split(" ");
}

panel.addEventListener("kazoku-embedchange", ({ detail }) => {
  if (detail.reason !== "pick") return;
  parts = detail.value === "none" ? [] : detail.value.split(" ");
  refresh();
});
for (const button of sizes.querySelectorAll("button"))
  button.addEventListener("click", () => {
    size = Number(button.dataset.value);
    refresh();
  });
panel.generate = ({ kind, size, preview: picture }) => snippet(kind, { ...now(), size }, picture ? "" : undefined);
panel.preview = ({ kind }) => (kind === "iframe" ? undefined : preview());
panel.credits = () => WORDS[lang()].credit;
new MutationObserver(() => {
  follow();
  refresh();
}).observe(document.documentElement, { attributeFilter: ["lang", "data-chosen"] });
follow();
refresh();
