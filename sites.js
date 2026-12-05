"use strict";
/* Секция «Как использовать на сайтах». Нужен landing.js (I18N, DEMO_CLIPS, renderDemo…). */
const L = (en, ru) => ({ en, ru });
const SITE_TEXT = {
  "nav.demo": L("Demo & sites", "Демо и сайты"),
  "priv.full": L("Read the full privacy policy", "Читать полную политику конфиденциальности"),
  "hero.sites": L("Works on", "Работает на"),
  "sites.title": L("Works on the players you already use", "Работает в плеерах, которыми вы уже пользуетесь"),
  "sites.sub": L("Pick a site to see how to set it up, then preview PolySub in a styled player.", "Выберите сайт — покажем, как включить PolySub, и откроем демо в стилизованном плеере."),
  "sites.how": L("How to use", "Как использовать"),
  "sites.tipTitle": L("Good to know", "Полезно знать"),
  "sites.try": L("Preview in demo ↓", "Показать в демо ↓"),
  "sites.note": L("PolySub reads subtitles that a player shows as text; subtitles burned into the picture can't be translated. Demo phrases are examples and the players are stylised.", "PolySub читает субтитры, которые плеер показывает текстом; субтитры, вшитые в картинку, перевести нельзя. Фразы в демо — примеры, плееры стилизованы."),
  "site.youtube.1": L("Open a video and turn on captions (CC) in the player.", "Откройте видео и включите субтитры (CC) в плеере."),
  "site.youtube.2": L("Choose the language you are learning — PolySub adds a translation line under it.", "Выберите язык, который учите, — PolySub добавит строку перевода под оригиналом."),
  "site.youtube.3": L("Click a word: the video pauses and a card opens with translation and pronunciation.", "Нажмите на слово: видео встанет на паузу и откроется карточка с переводом и озвучкой."),
  "site.youtube.tip": L("No manual captions? Auto-generated ones work too; accuracy depends on the video.", "Нет ручных субтитров? Подойдут и автоматические — точность зависит от видео."),
  "site.svt.1": L("Open a programme on svtplay.se and start playback.", "Откройте передачу на svtplay.se и запустите просмотр."),
  "site.svt.2": L("Turn on Swedish subtitles in the player settings.", "Включите шведские субтитры в настройках плеера."),
  "site.svt.3": L("Enable PolySub from the extension menu and click words in the line.", "Активируйте PolySub в меню расширения и кликайте по словам в строке."),
  "site.svt.tip": L("Not every programme has subtitles. If the option is missing in the player menu, try another episode.", "Субтитры есть не у каждой передачи. Если пункта нет в меню плеера — попробуйте другой выпуск."),
  "site.ur.1": L("Open a programme on urplay.se and start the video.", "Откройте программу на urplay.se и запустите видео."),
  "site.ur.2": L("Turn on Swedish subtitles in the player menu.", "Включите субтитры на шведском в меню плеера."),
  "site.ur.3": L("Click unfamiliar words, save the ones you need and review them later in the dashboard.", "Кликайте по незнакомым словам, сохраняйте нужные и повторяйте их позже в дашборде."),
  "site.ur.tip": L("Clear speech and short episodes make a comfortable start. Try Listening mode with the blurred translation.", "Чёткая речь и короткие выпуски — удобный старт. Попробуйте режим аудирования с размытым переводом."),
  "site.rezka.1": L("Open a film or series and pick the original audio track if there is one.", "Откройте фильм или сериал и выберите оригинальную дорожку звука, если она есть."),
  "site.rezka.2": L("Turn on subtitles in the original language in the player menu.", "Включите субтитры на языке оригинала в меню плеера."),
  "site.rezka.3": L("Enable PolySub and click words — each is saved with the scene's timestamp.", "Включите PolySub и кликайте по словам — слово сохранится с таймкодом сцены."),
  "site.rezka.tip": L("Subtitle availability and quality depend on the title and who uploaded it. Check the track list in the player menu.", "Наличие и качество субтитров зависят от фильма и от того, кто его загрузил. Список дорожек смотрите в меню плеера."),
};
// uk и sv пока берутся из английских строк (t() делает fallback на en)
for (const [k, v] of Object.entries(SITE_TEXT)) { I18N.en[k] = v.en; I18N.ru[k] = v.ru; }

const SITES = [
  { id: "youtube", name: "YouTube", host: "youtube.com/watch", clip: 1, line: 0, color: "#ff4d4d" },
  { id: "svt", name: "SVT Play", host: "svtplay.se", clip: 0, line: 0, color: "#3ddc97" },
  { id: "ur", name: "UR Play", host: "urplay.se", clip: 0, line: 1, color: "#5aa9ff" },
  { id: "rezka", name: "HDrezka", host: "hdrezka", clip: 3, line: 0, color: "#ff9f43" },
];
let siteId = "svt";

function renderSites() {
  const site = SITES.find((s) => s.id === siteId);
  const tabs = $("siteTabs");
  tabs.textContent = "";
  SITES.forEach((s) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "site-tab" + (s.id === siteId ? " active" : "");
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", s.id === siteId);
    b.style.setProperty("--site", s.color);
    b.textContent = s.name;
    b.addEventListener("click", () => { siteId = s.id; renderSites(); });
    tabs.appendChild(b);
  });

  const line = DEMO_CLIPS[site.clip].lines[site.line];
  const panel = $("sitePanel");
  panel.style.setProperty("--site", site.color);
  panel.textContent = "";

  const mock = document.createElement("div");
  mock.className = "site-mock";
  const bar = document.createElement("div");
  bar.className = "mock-bar";
  bar.innerHTML = "<i></i><i></i><i></i>";
  const url = document.createElement("span");
  url.textContent = site.host;
  bar.appendChild(url);
  const subs = document.createElement("div");
  subs.className = "mock-subs";
  const o = document.createElement("div");
  o.className = "mock-orig";
  o.textContent = line.words.map((w) => w.w).join(" ");
  const tr = document.createElement("div");
  tr.className = "mock-trans";
  tr.textContent = line.trans[uiLang] || line.trans.en;
  subs.append(o, tr);
  const go = document.createElement("button");
  go.type = "button";
  go.className = "btn btn-secondary btn-sm";
  go.textContent = t("sites.try");
  go.addEventListener("click", () => showInDemo(site));
  mock.append(bar, subs, go);

  const guide = document.createElement("div");
  guide.className = "site-guide";
  const h = document.createElement("h3");
  h.textContent = t("sites.how") + " · " + site.name;
  const ol = document.createElement("ol");
  [1, 2, 3].forEach((n) => {
    const li = document.createElement("li");
    li.textContent = t(`site.${site.id}.${n}`);
    ol.appendChild(li);
  });
  const tip = document.createElement("p");
  tip.className = "site-tip";
  const strong = document.createElement("strong");
  strong.textContent = t("sites.tipTitle") + ": ";
  tip.append(strong, t(`site.${site.id}.tip`));
  guide.append(h, ol, tip);
  panel.append(mock, guide);
}

function showInDemo(site) {
  clipIndex = site.clip;
  lineIndex = site.line;
  activeWordObj = null;
  $("wordPopover").hidden = true;
  setPlaying(true);
  renderPresets();
  renderDemo();
  const shell = $("playerShell");
  shell.dataset.siteName = site.name;
  shell.style.setProperty("--site", site.color);
  $("demo").scrollIntoView({ behavior: "smooth", block: "start" });
}

// Перерисовывать секцию при смене языка интерфейса
const _applyI18n = applyI18n;
applyI18n = function () { _applyI18n(); renderSites(); };

// Чипы «Работает на» в hero выбирают сайт
document.querySelectorAll(".works-on a").forEach((a) =>
  a.addEventListener("click", () => { siteId = a.dataset.site; renderSites(); })
);
applyI18n();
