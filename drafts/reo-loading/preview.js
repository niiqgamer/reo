const maps = {
  town: {
    name: "Gadolinium",
    scenes: [
      { file: "town-a.webp", label: "A · มองจากทางเข้าเมือง" },
      { file: "town-b.webp", label: "B · แสงเย็นเหนือจัตุรัส" }
    ]
  },
  field: {
    name: "Gadolinium Field 01",
    scenes: [
      { file: "field-a.webp", label: "A · ทางแยกหน้าลานผลึก" },
      { file: "field-b.webp", label: "B · มองจากสันผาบะซอลต์" }
    ]
  }
};

const copy = {
  th: { loading: "กำลังโหลด...", tip: "ทิป" },
  en: { loading: "Loading...", tip: "Tip" },
  ja: { loading: "読み込み中…", tip: "ヒント" }
};

const mapSelect = document.querySelector("#preview-map");
const landscapeSelect = document.querySelector("#preview-landscape");
const languageSelect = document.querySelector("#preview-language");
const landscape = document.querySelector("#landscape-image");
const destination = document.querySelector("#destination");
const announcement = document.querySelector("#loading-announcement");
const status = document.querySelector("#loading-status");
const text = document.querySelector("#loading-text");
const caret = document.querySelector("#loading-caret");
const tipLabel = document.querySelector("#tip-label");
const tipText = document.querySelector("#tip-text");
const tipBoard = document.querySelector("#tip-board");
const tipList = document.querySelector("#tip-list");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const selectedScenes = { town: 0, field: 0 };
const tipIntervalMs = 7000;
let tipIndex = 0;
let tipTimer;
let typingTimer;

function typeLoading() {
  clearTimeout(typingTimer);
  const language = languageSelect.value;
  const label = copy[language].loading;
  status.dataset.label = label;
  text.classList.remove("is-glitching");
  if (reduceMotion.matches) {
    text.textContent = label;
    caret.style.visibility = "hidden";
    return;
  }

  const glyphs = Intl.Segmenter
    ? Array.from(new Intl.Segmenter(language, { granularity: "grapheme" }).segment(label), entry => entry.segment)
    : Array.from(label);
  let typed = 0;
  function step() {
    text.textContent = glyphs.slice(0, typed).join("");
    caret.style.visibility = "visible";
    text.classList.toggle("is-glitching", typed === Math.ceil(glyphs.length * 0.6));
    if (typed < glyphs.length) {
      typed += 1;
      typingTimer = setTimeout(step, typed === 1 ? 170 : 115);
      return;
    }

    typingTimer = setTimeout(() => {
      caret.style.visibility = "hidden";
      typingTimer = setTimeout(() => {
        caret.style.visibility = "visible";
        typingTimer = setTimeout(() => {
          typed = 0;
          step();
        }, 390);
      }, 320);
    }, 550);
  }
  step();
}

function showTip() {
  const language = languageSelect.value;
  tipLabel.textContent = copy[language].tip;
  tipText.textContent = loadingTips[tipIndex][language];
}

function startTipTimer() {
  clearInterval(tipTimer);
  tipTimer = setInterval(nextTip, tipIntervalMs);
}

function nextTip() {
  tipIndex = (tipIndex + 1) % loadingTips.length;
  showTip();
  startTipTimer();
}

function showLandscape() {
  const map = maps[mapSelect.value];
  const scene = map.scenes[Number(landscapeSelect.value)];
  landscape.src = scene.file;
}

function announceLoading() {
  const language = languageSelect.value;
  announcement.textContent = `${copy[language].loading} ${destination.textContent}`;
}

function showMap() {
  const key = mapSelect.value;
  const map = maps[key];
  destination.textContent = map.name;
  landscapeSelect.replaceChildren(...map.scenes.map((scene, index) => new Option(scene.label, index)));
  landscapeSelect.value = selectedScenes[key];
  showLandscape();
  announceLoading();
  typeLoading();
}

function showTips() {
  const language = languageSelect.value;
  tipList.replaceChildren(...loadingTips.map(tip => {
    const item = document.createElement("li");
    item.textContent = tip[language];
    return item;
  }));
  tipBoard.showModal();
}

mapSelect.addEventListener("change", () => {
  showMap();
  nextTip();
});
landscapeSelect.addEventListener("change", () => {
  selectedScenes[mapSelect.value] = Number(landscapeSelect.value);
  showLandscape();
});
languageSelect.addEventListener("change", () => {
  document.documentElement.lang = languageSelect.value;
  announceLoading();
  typeLoading();
  showTip();
});
document.querySelector("#next-tip").addEventListener("click", nextTip);
document.querySelector("#show-tips").addEventListener("click", showTips);
reduceMotion.addEventListener("change", typeLoading);

showMap();
showTip();
startTipTimer();
