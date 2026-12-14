"use strict";
/* Секция «Как использовать на сайтах». Нужен landing.js (I18N, DEMO_CLIPS, renderDemo…). */
const L = (en, ru, uk, sv) => ({ en, ru, uk, sv });
const SITE_TEXT = {
  "nav.demo": L("Demo & sites", "Демо и сайты", "Демо та сайти", "Demo & sajter"),
  "priv.full": L("Read the full privacy policy", "Читать полную политику конфиденциальности", "Читати повну політику конфіденційності", "Läs hela integritetspolicyn"),
  "hero.sites": L("Works on", "Работает на", "Працює на", "Fungerar på"),
  "sites.title": L("Works on the players you already use", "Работает в плеерах, которыми вы уже пользуетесь", "Працює в плеєрах, якими ви вже користуєтесь", "Fungerar i spelarna du redan använder"),
  "sites.sub": L("Examples, not a full list: YouTube, a Swedish site (SVT Play), an English one (TED) and any other site with a video. Pick one to see how to set it up, then preview UnderSub in a styled player.", "Примеры, а не полный список: YouTube, шведский сайт (SVT Play), английский (TED) и любой другой сайт с видео. Выберите вариант — покажем, как включить UnderSub, и откроем демо в стилизованном плеере.", "Приклади, а не повний список: YouTube, шведський сайт (SVT Play), англійський (TED) і будь-який інший сайт із відео. Оберіть варіант — покажемо, як увімкнути UnderSub, і відкриємо демо в стилізованому плеєрі.", "Exempel, inte en komplett lista: YouTube, en svensk sajt (SVT Play), en engelsk (TED) och vilken annan sajt som helst med video. Välj ett så visar vi hur du slår på UnderSub och öppnar en förhandsvisning i en stiliserad spelare."),
  "sites.how": L("How to use", "Как использовать", "Як користуватися", "Så använder du det"),
  "sites.tipTitle": L("Good to know", "Полезно знать", "Корисно знати", "Bra att veta"),
  "sites.try": L("Preview in demo ↓", "Показать в демо ↓", "Показати в демо ↓", "Visa i demon ↓"),
  "sites.note": L("UnderSub reads subtitles that a player shows as text; subtitles burned into the picture can't be translated. Demo phrases are examples and the players are stylised.", "UnderSub читает субтитры, которые плеер показывает текстом; субтитры, вшитые в картинку, перевести нельзя. Фразы в демо — примеры, плееры стилизованы.", "UnderSub читає субтитри, які плеєр показує текстом; субтитри, вшиті в картинку, перекласти не можна. Фрази в демо — приклади, плеєри стилізовано.", "UnderSub läser undertexter som spelaren visar som text; undertexter som är inbrända i bilden kan inte översättas. Fraserna i demon är exempel och spelarna är stiliserade."),
  // Вкладка «Другие сайты» (не площадка из реестра): объясняет включение через popup
  "site.other.name": L("Other sites", "Другие сайты", "Інші сайти", "Andra sajter"),
  "site.other.1": L("Open a page with a video and click the UnderSub icon in the Chrome toolbar.", "Откройте страницу с видео и нажмите значок UnderSub на панели Chrome.", "Відкрийте сторінку з відео й натисніть значок UnderSub на панелі Chrome.", "Öppna en sida med video och klicka på UnderSub-ikonen i Chromes verktygsfält."),
  "site.other.2": L("In the “Use UnderSub on this site” card press Enable and allow access in Chrome. It is requested for this site only, and the page reloads.", "В карточке «Использовать UnderSub на этом сайте» нажмите «Включить» и разрешите доступ в Chrome. Он запрашивается только для этого сайта, страница перезагрузится.", "У картці «Використовувати UnderSub на цьому сайті» натисніть «Увімкнути» й дозвольте доступ у Chrome. Його запитують лише для цього сайту, сторінка перезавантажиться.", "I kortet ”Använd UnderSub på den här sajten” trycker du på ”Slå på” och tillåter åtkomst i Chrome. Den begärs bara för den här sajten, och sidan laddas om."),
  "site.other.3": L("Turn on subtitles in the player and click words in the line.", "Включите субтитры в плеере и кликайте по словам в строке.", "Увімкніть субтитри в плеєрі та клікайте по словах у рядку.", "Slå på undertexter i spelaren och klicka på orden i raden."),
  "site.other.tip": L("Not every player works: subtitles burned into the picture can’t be translated. You can turn a site off again in the same card or in UnderSub settings.", "Работает не в каждом плеере: субтитры, вшитые в картинку, перевести нельзя. Сайт можно отключить там же, в карточке, или в настройках UnderSub.", "Працює не в кожному плеєрі: субтитри, вшиті в картинку, перекласти не можна. Сайт можна вимкнути там само, у картці, або в налаштуваннях UnderSub.", "Alla spelare fungerar inte: undertexter som är inbrända i bilden går inte att översätta. Du kan stänga av sajten igen i samma kort eller i UnderSubs inställningar."),
  // <sync:landing-text>
  "site.youtube.1": L("Open a video and turn on captions (CC) in the player.", "Откройте видео и включите субтитры (CC) в плеере.", "Відкрийте відео й увімкніть субтитри (CC) у плеєрі.", "Öppna en video och slå på undertexter (CC) i spelaren."),
  "site.youtube.2": L("Choose the language you are learning — UnderSub adds a translation line under it.", "Выберите язык, который учите, — UnderSub добавит строку перевода под оригиналом.", "Оберіть мову, яку вивчаєте, — UnderSub додасть рядок перекладу під оригіналом.", "Välj språket du lär dig — UnderSub lägger till en översättningsrad under originalet."),
  "site.youtube.3": L("Click a word: the video pauses and a card opens with translation and pronunciation.", "Нажмите на слово: видео встанет на паузу и откроется карточка с переводом и озвучкой.", "Натисніть на слово: відео стане на паузу й відкриється картка з перекладом та озвученням.", "Klicka på ett ord: videon pausas och ett kort öppnas med översättning och uttal."),
  "site.youtube.tip": L("No manual captions? Auto-generated ones work too; accuracy depends on the video.", "Нет ручных субтитров? Подойдут и автоматические — точность зависит от видео.", "Немає ручних субтитрів? Підійдуть і автоматичні — точність залежить від відео.", "Inga manuella undertexter? Automatiska fungerar också; träffsäkerheten beror på videon."),
  "site.svt.1": L("Open a programme on svtplay.se and start playback.", "Откройте передачу на svtplay.se и запустите просмотр.", "Відкрийте програму на svtplay.se і запустіть перегляд.", "Öppna ett program på svtplay.se och starta uppspelningen."),
  "site.svt.2": L("Turn on Swedish subtitles in the player settings.", "Включите шведские субтитры в настройках плеера.", "Увімкніть шведські субтитри в налаштуваннях плеєра.", "Slå på svenska undertexter i spelarens inställningar."),
  "site.svt.3": L("Enable UnderSub from the extension menu and click words in the line.", "Активируйте UnderSub в меню расширения и кликайте по словам в строке.", "Активуйте UnderSub у меню розширення й клікайте по словах у рядку.", "Aktivera UnderSub i tilläggsmenyn och klicka på orden i raden."),
  "site.svt.tip": L("Not every programme has subtitles. If the option is missing in the player menu, try another episode.", "Субтитры есть не у каждой передачи. Если пункта нет в меню плеера — попробуйте другой выпуск.", "Субтитри є не в кожної передачі. Якщо пункту немає в меню плеєра — спробуйте інший випуск.", "Alla program har inte undertexter. Saknas alternativet i spelarmenyn, prova ett annat avsnitt."),
  "site.ted.1": L("Open a talk on ted.com and start playback.", "Откройте выступление на ted.com и запустите просмотр.", "Відкрийте виступ на ted.com і запустіть перегляд.", "Öppna ett föredrag på ted.com och starta uppspelningen."),
  "site.ted.2": L("Turn on English subtitles in the player (the CC button).", "Включите английские субтитры в плеере (кнопка CC).", "Увімкніть англійські субтитри в плеєрі (кнопка CC).", "Slå på engelska undertexter i spelaren (CC-knappen)."),
  "site.ted.3": L("Enable UnderSub from the extension menu and click words in the line.", "Активируйте UnderSub в меню расширения и кликайте по словам в строке.", "Активуйте UnderSub у меню розширення й клікайте по словах у рядку.", "Aktivera UnderSub i tilläggsmenyn och klicka på orden i raden."),
  "site.ted.tip": L("Most talks have subtitles in many languages; pick the one you are learning as the original line.", "У большинства выступлений есть субтитры на многих языках: выберите тот, который учите, как исходную строку.", "У більшості виступів є субтитри багатьма мовами: оберіть ту, яку вивчаєте, як вихідний рядок.", "De flesta föredrag har undertexter på många språk; välj det du lär dig som originalrad."),
  // </sync:landing-text>
};
// Все четыре языка интерфейса: en, ru, uk, sv
for (const [k, v] of Object.entries(SITE_TEXT)) { I18N.en[k] = v.en; I18N.ru[k] = v.ru; I18N.uk[k] = v.uk; I18N.sv[k] = v.sv; }

const SITES = [
  // <sync:landing-sites>
  { id: "youtube", name: "YouTube", host: "youtube.com/watch", clip: 1, line: 0, color: "#ff4d4d" },
  { id: "svt", name: "SVT Play", host: "svtplay.se", clip: 0, line: 0, color: "#3ddc97" },
  { id: "ted", name: "TED", host: "ted.com/talks", clip: 1, line: 2, color: "#e62b1e" },
  // </sync:landing-sites>
];
// «Другие сайты»: пример того, что список не исчерпывающий (имя берётся из словаря, чтобы менялось с языком интерфейса)
SITES.push({ id: "other", get name() { return t("site.other.name"); }, host: "video-site.example", clip: 3, line: 0, color: "#8ab4ff" });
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
  hidePopover(false);
  setPlaying(true);
  renderPresets();
  renderDemo();
  seekToLine(site.line);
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
