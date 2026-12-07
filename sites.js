"use strict";
/* Секция «Как использовать на сайтах». Нужен landing.js (I18N, DEMO_CLIPS, renderDemo…). */
const L = (en, ru, uk, sv) => ({ en, ru, uk, sv });
const SITE_TEXT = {
  "nav.demo": L("Demo & sites", "Демо и сайты", "Демо та сайти", "Demo & sajter"),
  "priv.full": L("Read the full privacy policy", "Читать полную политику конфиденциальности", "Читати повну політику конфіденційності", "Läs hela integritetspolicyn"),
  "hero.sites": L("Works on", "Работает на", "Працює на", "Fungerar på"),
  "sites.title": L("Works on the players you already use", "Работает в плеерах, которыми вы уже пользуетесь", "Працює в плеєрах, якими ви вже користуєтесь", "Fungerar i spelarna du redan använder"),
  "sites.sub": L("Pick a site to see how to set it up, then preview PolySub in a styled player.", "Выберите сайт — покажем, как включить PolySub, и откроем демо в стилизованном плеере.", "Оберіть сайт — покажемо, як увімкнути PolySub, і відкриємо демо в стилізованому плеєрі.", "Välj en sajt så visar vi hur du slår på PolySub, och öppnar en förhandsvisning i en stiliserad spelare."),
  "sites.how": L("How to use", "Как использовать", "Як користуватися", "Så använder du det"),
  "sites.tipTitle": L("Good to know", "Полезно знать", "Корисно знати", "Bra att veta"),
  "sites.try": L("Preview in demo ↓", "Показать в демо ↓", "Показати в демо ↓", "Visa i demon ↓"),
  "sites.note": L("PolySub reads subtitles that a player shows as text; subtitles burned into the picture can't be translated. Demo phrases are examples and the players are stylised.", "PolySub читает субтитры, которые плеер показывает текстом; субтитры, вшитые в картинку, перевести нельзя. Фразы в демо — примеры, плееры стилизованы.", "PolySub читає субтитри, які плеєр показує текстом; субтитри, вшиті в картинку, перекласти не можна. Фрази в демо — приклади, плеєри стилізовано.", "PolySub läser undertexter som spelaren visar som text; undertexter som är inbrända i bilden kan inte översättas. Fraserna i demon är exempel och spelarna är stiliserade."),
  // <sync:landing-text>
  "site.youtube.1": L("Open a video and turn on captions (CC) in the player.", "Откройте видео и включите субтитры (CC) в плеере.", "Відкрийте відео й увімкніть субтитри (CC) у плеєрі.", "Öppna en video och slå på undertexter (CC) i spelaren."),
  "site.youtube.2": L("Choose the language you are learning — PolySub adds a translation line under it.", "Выберите язык, который учите, — PolySub добавит строку перевода под оригиналом.", "Оберіть мову, яку вивчаєте, — PolySub додасть рядок перекладу під оригіналом.", "Välj språket du lär dig — PolySub lägger till en översättningsrad under originalet."),
  "site.youtube.3": L("Click a word: the video pauses and a card opens with translation and pronunciation.", "Нажмите на слово: видео встанет на паузу и откроется карточка с переводом и озвучкой.", "Натисніть на слово: відео стане на паузу й відкриється картка з перекладом та озвученням.", "Klicka på ett ord: videon pausas och ett kort öppnas med översättning och uttal."),
  "site.youtube.tip": L("No manual captions? Auto-generated ones work too; accuracy depends on the video.", "Нет ручных субтитров? Подойдут и автоматические — точность зависит от видео.", "Немає ручних субтитрів? Підійдуть і автоматичні — точність залежить від відео.", "Inga manuella undertexter? Automatiska fungerar också; träffsäkerheten beror på videon."),
  "site.svt.1": L("Open a programme on svtplay.se and start playback.", "Откройте передачу на svtplay.se и запустите просмотр.", "Відкрийте програму на svtplay.se і запустіть перегляд.", "Öppna ett program på svtplay.se och starta uppspelningen."),
  "site.svt.2": L("Turn on Swedish subtitles in the player settings.", "Включите шведские субтитры в настройках плеера.", "Увімкніть шведські субтитри в налаштуваннях плеєра.", "Slå på svenska undertexter i spelarens inställningar."),
  "site.svt.3": L("Enable PolySub from the extension menu and click words in the line.", "Активируйте PolySub в меню расширения и кликайте по словам в строке.", "Активуйте PolySub у меню розширення й клікайте по словах у рядку.", "Aktivera PolySub i tilläggsmenyn och klicka på orden i raden."),
  "site.svt.tip": L("Not every programme has subtitles. If the option is missing in the player menu, try another episode.", "Субтитры есть не у каждой передачи. Если пункта нет в меню плеера — попробуйте другой выпуск.", "Субтитри є не в кожної передачі. Якщо пункту немає в меню плеєра — спробуйте інший випуск.", "Alla program har inte undertexter. Saknas alternativet i spelarmenyn, prova ett annat avsnitt."),
  "site.svtbarn.1": L("Open a programme on svtbarn.se and start playback.", "Откройте передачу на svtbarn.se и запустите просмотр.", "Відкрийте програму на svtbarn.se і запустіть перегляд.", "Öppna ett program på svtbarn.se och starta uppspelningen."),
  "site.svtbarn.2": L("Turn on Swedish subtitles in the player settings, if the programme has them.", "Включите шведские субтитры в настройках плеера, если они есть у передачи.", "Увімкніть шведські субтитри в налаштуваннях плеєра, якщо вони є в програми.", "Slå på svenska undertexter i spelarens inställningar om programmet har dem."),
  "site.svtbarn.3": L("Enable PolySub from the extension menu and click words in the line.", "Активируйте PolySub в меню расширения и кликайте по словам в строке.", "Активуйте PolySub у меню розширення й клікайте по словах у рядку.", "Aktivera PolySub i tilläggsmenyn och klicka på orden i raden."),
  "site.svtbarn.tip": L("A gentle start for beginners: children's programmes use short sentences and everyday words. Not every programme has subtitles, so if the option is missing in the player menu, try another episode.", "Мягкий старт для новичков: в детских передачах короткие фразы и повседневные слова. Субтитры есть не у каждой передачи — если пункта нет в меню плеера, попробуйте другой выпуск.", "М’який старт для початківців: у дитячих програмах короткі фрази й повсякденні слова. Субтитри є не в кожної програми — якщо пункту немає в меню плеєра, спробуйте інший випуск.", "En mjuk start för nybörjare: barnprogram har korta meningar och vardagliga ord. Alla program har inte undertexter, så saknas alternativet i spelarmenyn, prova ett annat avsnitt."),
  "site.ur.1": L("Open a programme on urplay.se and start the video.", "Откройте программу на urplay.se и запустите видео.", "Відкрийте програму на urplay.se і запустіть відео.", "Öppna ett program på urplay.se och starta videon."),
  "site.ur.2": L("Turn on Swedish subtitles in the player menu.", "Включите субтитры на шведском в меню плеера.", "Увімкніть шведські субтитри в меню плеєра.", "Slå på svenska undertexter i spelarmenyn."),
  "site.ur.3": L("Click unfamiliar words, save the ones you need and review them later in the dashboard.", "Кликайте по незнакомым словам, сохраняйте нужные и повторяйте их позже в дашборде.", "Клікайте по незнайомих словах, зберігайте потрібні й повторюйте їх пізніше в дашборді.", "Klicka på okända ord, spara dem du behöver och repetera dem senare i studieöversikten."),
  "site.ur.tip": L("Clear speech and short episodes make a comfortable start. Try Listening mode with the blurred translation.", "Чёткая речь и короткие выпуски — удобный старт. Попробуйте режим аудирования с размытым переводом.", "Чітке мовлення й короткі випуски — зручний старт. Спробуйте режим аудіювання з розмитим перекладом.", "Tydligt tal och korta avsnitt är en bra start. Prova hörförståelseläget med suddig översättning."),
  "site.rezka.1": L("Open a film or series and pick the original audio track if there is one.", "Откройте фильм или сериал и выберите оригинальную дорожку звука, если она есть.", "Відкрийте фільм або серіал і оберіть оригінальну звукову доріжку, якщо вона є.", "Öppna en film eller serie och välj originalljudspåret om det finns."),
  "site.rezka.2": L("Turn on subtitles in the original language in the player menu.", "Включите субтитры на языке оригинала в меню плеера.", "Увімкніть субтитри мовою оригіналу в меню плеєра.", "Slå på undertexter på originalspråket i spelarmenyn."),
  "site.rezka.3": L("Enable PolySub and click words — each is saved with the scene's timestamp.", "Включите PolySub и кликайте по словам — слово сохранится с таймкодом сцены.", "Увімкніть PolySub і клікайте по словах — слово збережеться з таймкодом сцени.", "Slå på PolySub och klicka på orden — varje ord sparas med scenens tidskod."),
  "site.rezka.tip": L("Subtitle availability and quality depend on the title and who uploaded it. Check the track list in the player menu.", "Наличие и качество субтитров зависят от фильма и от того, кто его загрузил. Список дорожек смотрите в меню плеера.", "Наявність і якість субтитрів залежать від фільму та від того, хто його завантажив. Список доріжок дивіться в меню плеєра.", "Tillgång och kvalitet på undertexter beror på titeln och vem som laddat upp den. Se spårlistan i spelarmenyn."),
  // </sync:landing-text>
};
// Все четыре языка интерфейса: en, ru, uk, sv
for (const [k, v] of Object.entries(SITE_TEXT)) { I18N.en[k] = v.en; I18N.ru[k] = v.ru; I18N.uk[k] = v.uk; I18N.sv[k] = v.sv; }

const SITES = [
  // <sync:landing-sites>
  { id: "youtube", name: "YouTube", host: "youtube.com/watch", clip: 1, line: 0, color: "#ff4d4d" },
  { id: "svt", name: "SVT Play", host: "svtplay.se", clip: 0, line: 0, color: "#3ddc97" },
  { id: "svtbarn", name: "SVT Barn", host: "svtbarn.se", clip: 0, line: 0, color: "#ffd23f" },
  { id: "ur", name: "UR Play", host: "urplay.se", clip: 0, line: 1, color: "#5aa9ff" },
  { id: "rezka", name: "HDrezka", host: "hdrezka", clip: 3, line: 0, color: "#ff9f43" },
  // </sync:landing-sites>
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
