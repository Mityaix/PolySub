"use strict";
// UnderSub — страница политики конфиденциальности (весь текст в словаре I18N; DOM строится из textContent).

// Заполните перед публикацией: контакт для запросов по приватности (оставьте пустым — покажется общий текст)
const CONTACT_EMAIL = "zhamkad@gmail.com";
const GITHUB_ISSUES_URL = "https://github.com/Mityaix/PolySub/issues";

const I18N = {
    en: {
        "pp.title": "Privacy Policy",
        "pp.updated": "Last updated: 14 December 2026",
        "pp.lead": "UnderSub is built to work on your device. This page explains in plain language what the extension and this website store, what leaves your device, and the choices you have.",
        "pp.back": "← Back to UnderSub",
        "credit.made": "Made by",
        "pp.toc": "Contents",
        "pp.contactLine": "Contact",
        "pp.contactGeneric": "Use the Feedback section in the extension's settings, or the support link on the Chrome Web Store listing.",
        "pp.s1.t": "In short",
        "pp.s1.l1": "UnderSub has no accounts, no servers of its own and no cloud sync. Your words, settings and history stay in your browser.",
        "pp.s1.l2": "There are no ads, no analytics and no tracking in the extension or on this website.",
        "pp.s1.l3": "To translate, the text you look at (a word or a subtitle line, with its sentence for context) is sent to the translation service you use — by default Google Translate.",
        "pp.s1.l4": "Nothing you save or type is sold, shared for advertising, or used to profile you.",
        "pp.s1.l5": "You can export or delete your data at any time, and uninstalling the extension removes it.",
        "pp.s2.t": "Who is responsible",
        "pp.s2.p1": "UnderSub is an independent project made by an individual developer (“we”, “us”). The developer runs no server that receives your data: the extension is a tool that works inside your browser. The exception is feedback you choose to send.",
        "pp.s3.t": "Where UnderSub works",
        "pp.s3.p1": "UnderSub runs only on the websites listed below and on sites you enable yourself: one at a time in the popup, or all sites at once with “Enable on all sites”. Otherwise it does not run on other sites.",
        // <sync:pp-s3 en>
        "pp.s3.l1.n": "YouTube",
        "pp.s3.l1.d": "youtube.com: reads the caption tracks of the video you watch and shows original and translated lines.",
        "pp.s3.l2.n": "SVT Play",
        "pp.s3.l2.d": "svtplay.se: finds the subtitle track the player uses.",
        "pp.s3.l3.n": "SVT Barn",
        "pp.s3.l3.d": "svtbarn.se: finds the subtitle track the player uses.",
        "pp.s3.l4.n": "UR Play",
        "pp.s3.l4.d": "urplay.se: finds the subtitle track the player uses.",
        "pp.s3.l5.n": "HDrezka",
        "pp.s3.l5.d": "rezka.ag, hdrezka.ag, rezka.cc, hdrezka.cc: finds the subtitle file the player loads, including when you switch the subtitle language in the player.",
        "pp.s3.l6.n": "TED",
        "pp.s3.l6.d": "ted.com: finds the subtitle track the player uses and, if there is none, reads the caption text the player shows on screen.",
        "pp.s3.l7.n": "Kinogo",
        "pp.s3.l7.d": "kinogo.ec: finds the subtitle file the player loads.",
        "pp.s3.l8.n": "Cinemar",
        "pp.s3.l8.d": "cinemar.cc: finds the subtitle file the player loads.",
        "pp.s3.p2": "On SVT Play, SVT Barn, UR Play, HDrezka, TED, Kinogo and Cinemar, and on sites you enable yourself, the extension observes the page's own network requests (fetch/XHR) only to recognise subtitle files and links to them. Everything else in those responses is ignored, and is neither stored nor sent anywhere. UnderSub does not read forms, passwords, messages, cookies or any other part of these sites, and does not collect your browsing history.",
        // </sync:pp-s3>
        "pp.s4.t": "What is stored on your device",
        "pp.s4.p1": "Everything below is kept in chrome.storage.local inside your browser profile.",
        "pp.s4.l1.n": "Settings",
        "pp.s4.l1.d": "language pair, theme, subtitle appearance, hotkeys and other preferences. Also a counter of how often built-in glossary entries appear (no subtitle texts or video links).",
        "pp.s4.l2.n": "Saved words and phrases",
        "pp.s4.l2.d": "the word or phrase, its translation, the sentence it came from, the language and — optionally — the video ID, title, link and timestamp so you can jump back to it.",
        "pp.s4.l3.n": "Study progress",
        "pp.s4.l3.d": "flashcard schedule, your ratings and the daily streak.",
        "pp.s4.l4.n": "Watch history",
        "pp.s4.l4.d": "video ID, title, link and date — only while “Remember watched videos” is on. You can turn it off in Settings.",
        "pp.s4.l5.n": "API key",
        "pp.s4.l5.d": "only if you add your own DeepL, Gemini or OpenAI key.",
        "pp.s4.l6.n": "Temporary cache",
        "pp.s4.l6.d": "translations and rate-limit status in chrome.storage.session, cleared when the browser session ends.",
        "pp.s4.p2": "Chrome extension storage is not an encrypted vault. Protect your browser profile, and remove your API key before sharing a device.",
        "pp.s5.t": "What leaves your device",
        "pp.s5.p1": "UnderSub contacts third-party services only to translate or look up text you are viewing. A request contains the text needed for the answer and language codes; like any web request it also exposes your IP address and browser details to the service. The exception is feedback you choose to send.",
        "pp.s5.l1.n": "Google Translate",
        "pp.s5.l1.d": "translate.googleapis.com. The default engine. Receives the word or subtitle line you translate and the surrounding sentence (or the start of it) and, when you look up a word, the previous and next subtitle lines, so the translation fits the context. Governed by Google's privacy policy.",
        "pp.s5.l2.n": "MyMemory",
        "pp.s5.l2.d": "api.mymemory.translated.net. Automatic fallback when Google Translate is unavailable; receives the word or subtitle line being translated.",
        "pp.s5.l3.n": "Wiktionary",
        "pp.s5.l3.d": "en.wiktionary.org. Receives the looked-up word to find its base form and part of speech.",
        "pp.s5.l4.n": "DeepL, Google Gemini, OpenAI",
        "pp.s5.l4.d": "only if you choose the provider and enter your own key. Requests go straight from your browser to that provider under its own terms. Gemini and OpenAI also receive the previous and next subtitle lines for context.",
        "pp.s5.l5.n": "Chrome on-device Translator",
        "pp.s5.l5.d": "if you use Chrome's built-in translator, text is processed on your device without network requests (Chrome may download the language model).",
        "pp.s5.l6.n": "Speech",
        "pp.s5.l6.d": "pronunciation uses your browser's text-to-speech. Depending on the voice selected in your browser or operating system, the text may be processed by that voice's provider.",
        "pp.s5.l7.n": "The video site itself",
        "pp.s5.l7.d": "to read subtitles, the extension downloads subtitle files from the same site you are watching (for example the .vtt file the player uses), just as the player does.",
        "pp.s5.l8.n": "Feedback form",
        "pp.s5.l8.d": "only when you press Send in Settings: your message, the video link and your email if you fill them in, and technical diagnostics if the box is ticked. It reaches the developer by email, through the Web3Forms service or your own email app.",
        "pp.s5.p2": "Do not translate confidential or sensitive text if you are not comfortable sharing it with the selected provider. The developer does not receive these requests or their results.",
        "pp.s6.t": "Permissions explained",
        "pp.s6.l1.n": "storage",
        "pp.s6.l1.d": "saves settings and vocabulary locally.",
        "pp.s6.l2.n": "Sites where UnderSub runs",
        // <sync:pp-s6 en>
        "pp.s6.l2.d": "YouTube, SVT Play, SVT Barn, UR Play, HDrezka, TED, Kinogo and Cinemar domains (see above): needed to show subtitles over the video.",
        // </sync:pp-s6>
        "pp.s6.l3.n": "Translation services",
        "pp.s6.l3.d": "translate.googleapis.com, api.mymemory.translated.net, en.wiktionary.org: needed for translation and dictionary lookups.",
        "pp.s6.l4.n": "Optional provider access",
        "pp.s6.l4.d": "api.deepl.com, api-free.deepl.com, generativelanguage.googleapis.com and api.openai.com: requested only when you save a key for that provider; removing the key in Settings revokes it, and it can also be revoked in Chrome.",
        "pp.s6.l5.n": "Keyboard shortcut",
        "pp.s6.l5.d": "Alt+Shift+P toggles UnderSub; you can change it at chrome://extensions/shortcuts.",
        "pp.s6.l6.n": "Sites you enable yourself",
        "pp.s6.l6.d": "scripting, activeTab and optional access to https sites: used only when you press Enable on a site that is not in the built-in list. Access is requested for that site only, stays on your device and can be removed in UnderSub settings or in Chrome. “Enable on all sites” is a separate choice: Chrome then asks once for access to all https sites, UnderSub still reads only the page's own subtitle requests there, and “Turn off on all sites” in Settings removes that access (in the popup you can exclude a single site). When you open the popup while UnderSub is turned on, it also checks the current page locally for embedded players from other domains (the addresses of its iframes) so it can offer to enable UnderSub there; this list is not stored or sent anywhere.",
        "pp.s7.t": "What we never do",
        "pp.s7.l1": "Sell or rent your data.",
        "pp.s7.l2": "Show ads, or let advertisers use the extension.",
        "pp.s7.l3": "Run analytics, crash reporting or tracking pixels.",
        "pp.s7.l4": "Build profiles of you, or use your data for credit or lending decisions.",
        "pp.s7.l5": "Load or run code from remote servers — all code ships inside the extension package.",
        "pp.s7.l6": "Read pages outside the built-in sites and the sites you enable.",
        "pp.s8.t": "API keys",
        "pp.s8.p1": "A key you add is stored locally and used only by the extension's background service worker to contact the provider you selected. It is not included in exports or diagnostic reports, is not synced, and is never sent to the developer. You can remove it with the “Remove key” button in Settings at any time; this also revokes the extension’s access to the provider’s domain. Where the provider allows it, create a key with a spending limit.",
        "pp.s9.t": "Your choices and rights",
        "pp.s9.p1": "Because your data lives on your device, you control it directly:",
        "pp.s9.l1": "Export — save your vocabulary as CSV (Anki-friendly) or a full JSON backup.",
        "pp.s9.l2": "Delete — remove single words, all vocabulary, history or your API key in the extension; uninstalling the extension deletes all of its local data.",
        "pp.s9.l3": "Turn off — disable watch history, optional providers or the extension itself at any time.",
        "pp.s9.l4": "Withdraw permissions — revoke optional site access in Chrome's extension settings.",
        "pp.s9.p2": "Depending on where you live (for example the EU/UK under the GDPR, or California under the CCPA), you may have the right to access, correct, delete or port your personal data and to object to its processing. The developer does not hold your data, so these rights are exercised with the tools above; for data held by Google or another provider you chose, contact that provider. You may also complain to your local data-protection authority. The exception is feedback you choose to send.",
        "pp.s10.t": "Children",
        "pp.s10.p1": "UnderSub is a general-audience language-learning tool and is not directed at children under 13 (or the age set by local law). It does not knowingly collect personal information from anyone, children included. The video sites it supports have their own age rules; a parent or guardian should supervise younger users.",
        "pp.s11.t": "Security and international transfers",
        "pp.s11.p1": "Requests to translation providers use HTTPS. Keeping data local means there is no central database that could be breached. The extension's code is bundled in its package and does not run remote scripts.",
        "pp.s11.p2": "Translation providers may process requests in countries other than yours. By using a provider you accept its processing under its own policy.",
        "pp.s12.t": "This website",
        "pp.s12.p1": "The UnderSub website is a static page. It sets no cookies, contains no analytics, advertising or third-party scripts and fonts, and loads nothing from other sites. Your chosen language and colour theme are remembered only in your browser's localStorage. The interactive demo runs entirely in your browser; words you “save” in it live in memory and disappear when you close the page. Like any web host, the hosting provider may keep standard server logs (such as IP address and time of request) for security and operation.",
        "pp.s13.t": "Chrome Web Store user data policy",
        "pp.s13.p1": "UnderSub's use of information complies with the Chrome Web Store User Data Policy, including the Limited Use requirements: data is used only to provide the translation, dictionary and learning features described here; it is not transferred to third parties except as described in this policy, not used for unrelated purposes, and not read by humans.",
        "pp.s14.t": "Changes and contact",
        "pp.s14.p1": "If UnderSub's features or data practices change, we will update this page and the “Last updated” date, and mention significant changes in the extension's release notes.",
        "pp.s14.p2": "Questions or privacy requests:",
    },
    ru: {
        "pp.title": "Политика конфиденциальности",
        "pp.updated": "Последнее обновление: 14 декабря 2026",
        "pp.lead": "UnderSub работает на вашем устройстве. На этой странице простыми словами описано, что расширение и этот сайт хранят, что покидает ваше устройство и какие у вас есть возможности выбора.",
        "pp.back": "← Назад к UnderSub",
        "credit.made": "Сделал",
        "pp.toc": "Содержание",
        "pp.contactLine": "Контакты",
        "pp.contactGeneric": "Воспользуйтесь разделом «Обратная связь» в настройках расширения или ссылкой поддержки на странице в Chrome Web Store.",
        "pp.s1.t": "Коротко",
        "pp.s1.l1": "У UnderSub нет аккаунтов, собственных серверов и облачной синхронизации. Ваши слова, настройки и история остаются в браузере.",
        "pp.s1.l2": "В расширении и на этом сайте нет рекламы, аналитики и слежки.",
        "pp.s1.l3": "Для перевода текст, который вы смотрите (слово или строка субтитров вместе с предложением для контекста), отправляется в используемый вами сервис перевода — по умолчанию Google Translate.",
        "pp.s1.l4": "Ничто из сохранённого или введённого вами не продаётся, не передаётся для рекламы и не используется для составления вашего профиля.",
        "pp.s1.l5": "Данные можно в любой момент экспортировать или удалить; при удалении расширения они удаляются тоже.",
        "pp.s2.t": "Кто отвечает за данные",
        "pp.s2.p1": "UnderSub — независимый проект отдельного разработчика («мы»). У разработчика нет сервера, который получает ваши данные: расширение — это инструмент, работающий внутри вашего браузера. Исключение — отзыв, который вы решили отправить.",
        "pp.s3.t": "Где работает UnderSub",
        "pp.s3.p1": "UnderSub запускается только на сайтах из списка ниже и на сайтах, которые вы сами включили: по одному в popup или сразу все кнопкой «Включить на всех сайтах». Иначе на остальных сайтах он не работает.",
        // <sync:pp-s3 ru>
        "pp.s3.l1.n": "YouTube",
        "pp.s3.l1.d": "youtube.com: читает дорожки субтитров просматриваемого видео и показывает оригинал и перевод.",
        "pp.s3.l2.n": "SVT Play",
        "pp.s3.l2.d": "svtplay.se: находит дорожку субтитров, которую использует плеер.",
        "pp.s3.l3.n": "SVT Barn",
        "pp.s3.l3.d": "svtbarn.se: находит дорожку субтитров, которую использует плеер.",
        "pp.s3.l4.n": "UR Play",
        "pp.s3.l4.d": "urplay.se: находит дорожку субтитров, которую использует плеер.",
        "pp.s3.l5.n": "HDrezka",
        "pp.s3.l5.d": "rezka.ag, hdrezka.ag, rezka.cc, hdrezka.cc: находит файл субтитров, который загружает плеер, в том числе при смене языка субтитров в плеере.",
        "pp.s3.l6.n": "TED",
        "pp.s3.l6.d": "ted.com: находит дорожку субтитров, которую использует плеер, а если её нет — читает текст субтитров, который плеер показывает на экране.",
        "pp.s3.l7.n": "Kinogo",
        "pp.s3.l7.d": "kinogo.ec: находит файл субтитров, который загружает плеер.",
        "pp.s3.l8.n": "Cinemar",
        "pp.s3.l8.d": "cinemar.cc: находит файл субтитров, который загружает плеер.",
        "pp.s3.p2": "На SVT Play, SVT Barn, UR Play, HDrezka, TED, Kinogo и Cinemar, а также на включённых вами сайтах расширение наблюдает за сетевыми запросами самой страницы (fetch/XHR) только для того, чтобы распознать файлы субтитров и ссылки на них. Всё остальное в этих ответах игнорируется, не сохраняется и никуда не отправляется. UnderSub не читает формы, пароли, сообщения, cookie и другие части этих сайтов и не собирает историю вашего просмотра сайтов.",
        // </sync:pp-s3>
        "pp.s4.t": "Что хранится на вашем устройстве",
        "pp.s4.p1": "Всё перечисленное ниже хранится в chrome.storage.local внутри вашего профиля браузера.",
        "pp.s4.l1.n": "Настройки",
        "pp.s4.l1.d": "пара языков, тема, оформление субтитров, горячие клавиши и другие параметры. Также счётчик срабатываний записей встроенного глоссария (без текстов субтитров и ссылок на видео).",
        "pp.s4.l2.n": "Сохранённые слова и фразы",
        "pp.s4.l2.d": "слово или фраза, перевод, предложение-источник, язык и (необязательно) ID видео, название, ссылка и время, чтобы можно было вернуться к моменту.",
        "pp.s4.l3.n": "Прогресс обучения",
        "pp.s4.l3.d": "расписание карточек, ваши оценки и серия занятий по дням.",
        "pp.s4.l4.n": "История просмотров",
        "pp.s4.l4.d": "ID видео, название, ссылка и дата — только пока включено «Запоминать просмотренные видео». Это можно отключить в настройках.",
        "pp.s4.l5.n": "API-ключ",
        "pp.s4.l5.d": "только если вы добавили собственный ключ DeepL, Gemini или OpenAI.",
        "pp.s4.l6.n": "Временный кэш",
        "pp.s4.l6.d": "переводы и состояние лимитов в chrome.storage.session; очищается по окончании сеанса браузера.",
        "pp.s4.p2": "Хранилище расширений Chrome — не зашифрованное хранилище. Защищайте профиль браузера и удаляйте API-ключ, прежде чем передавать устройство другому человеку.",
        "pp.s5.t": "Что покидает ваше устройство",
        "pp.s5.p1": "UnderSub обращается к сторонним сервисам только для перевода или поиска текста, который вы смотрите. Запрос содержит текст, необходимый для ответа, и коды языков; как и любой веб-запрос, он также передаёт сервису ваш IP-адрес и данные браузера. Исключение — отзыв, который вы решили отправить.",
        "pp.s5.l1.n": "Google Translate",
        "pp.s5.l1.d": "translate.googleapis.com. Основной движок по умолчанию. Получает слово или строку субтитров и окружающее предложение (или его начало), а при поиске слова — ещё предыдущую и следующую строки субтитров, чтобы перевод соответствовал контексту. Действует политика конфиденциальности Google.",
        "pp.s5.l2.n": "MyMemory",
        "pp.s5.l2.d": "api.mymemory.translated.net. Автоматический запасной вариант, когда Google Translate недоступен; получает переводимое слово или строку субтитров.",
        "pp.s5.l3.n": "Wiktionary",
        "pp.s5.l3.d": "en.wiktionary.org. Получает искомое слово, чтобы определить начальную форму и часть речи.",
        "pp.s5.l4.n": "DeepL, Google Gemini, OpenAI",
        "pp.s5.l4.d": "только если вы выбрали этого провайдера и ввели собственный ключ. Запросы идут напрямую из браузера к провайдеру на его условиях. Gemini и OpenAI дополнительно получают предыдущую и следующую строки субтитров для контекста.",
        "pp.s5.l5.n": "Встроенный переводчик Chrome",
        "pp.s5.l5.d": "если вы используете встроенный переводчик Chrome, текст обрабатывается на вашем устройстве без сетевых запросов (Chrome может скачать языковую модель).",
        "pp.s5.l6.n": "Озвучивание",
        "pp.s5.l6.d": "произношение использует синтез речи вашего браузера. В зависимости от голоса, выбранного в браузере или системе, текст может обрабатываться поставщиком этого голоса.",
        "pp.s5.l7.n": "Сам сайт с видео",
        "pp.s5.l7.d": "чтобы прочитать субтитры, расширение скачивает файлы субтитров с того же сайта, который вы смотрите (например, .vtt-файл плеера), так же как это делает плеер.",
        "pp.s5.l8.n": "Форма обратной связи",
        "pp.s5.l8.d": "только когда вы нажимаете «Отправить» в настройках: ваше сообщение, ссылка на видео и ваш email, если вы их указали, и техническая диагностика, если отмечена галочка. Разработчик получает это по почте через сервис Web3Forms или вашу почтовую программу.",
        "pp.s5.p2": "Не переводите конфиденциальный или чувствительный текст, если не готовы делиться им с выбранным провайдером. Разработчик не получает эти запросы и их результаты.",
        "pp.s6.t": "Зачем нужны разрешения",
        "pp.s6.l1.n": "storage",
        "pp.s6.l1.d": "локальное сохранение настроек и словаря.",
        "pp.s6.l2.n": "Сайты, на которых работает UnderSub",
        // <sync:pp-s6 ru>
        "pp.s6.l2.d": "домены YouTube, SVT Play, SVT Barn, UR Play, HDrezka, TED, Kinogo и Cinemar (см. выше): нужны для показа субтитров поверх видео.",
        // </sync:pp-s6>
        "pp.s6.l3.n": "Сервисы перевода",
        "pp.s6.l3.d": "translate.googleapis.com, api.mymemory.translated.net, en.wiktionary.org: нужны для перевода и словарных запросов.",
        "pp.s6.l4.n": "Дополнительный доступ к провайдерам",
        "pp.s6.l4.d": "api.deepl.com, api-free.deepl.com, generativelanguage.googleapis.com и api.openai.com: запрашивается только при сохранении ключа этого провайдера; удаление ключа в настройках отзывает его, а ещё его можно отозвать в настройках Chrome.",
        "pp.s6.l5.n": "Сочетание клавиш",
        "pp.s6.l5.d": "Alt+Shift+P включает и выключает UnderSub; изменить его можно на chrome://extensions/shortcuts.",
        "pp.s6.l6.n": "Сайты, которые включаете вы",
        "pp.s6.l6.d": "scripting, activeTab и необязательный доступ к https-сайтам: используются только когда вы нажимаете «Включить» на сайте, которого нет во встроенном списке. Доступ запрашивается только к этому сайту, остаётся на вашем устройстве и снимается в настройках UnderSub или в Chrome. «Включить на всех сайтах» — отдельный выбор: Chrome один раз запрашивает доступ ко всем https-сайтам, UnderSub и там читает только запросы субтитров самой страницы; «Выключить на всех сайтах» в настройках снимает этот доступ, а в popup можно исключить отдельный сайт. При открытии popup, пока UnderSub включён, расширение также локально проверяет текущую страницу на встроенные плееры с других доменов (адреса её iframe), чтобы предложить включить UnderSub и там; этот список нигде не сохраняется и никуда не отправляется.",
        "pp.s7.t": "Чего мы никогда не делаем",
        "pp.s7.l1": "Не продаём и не сдаём в аренду ваши данные.",
        "pp.s7.l2": "Не показываем рекламу и не позволяем рекламодателям использовать расширение.",
        "pp.s7.l3": "Не используем аналитику, отчёты об ошибках и трекинговые пиксели.",
        "pp.s7.l4": "Не составляем ваш профиль и не используем данные для решений о кредитовании.",
        "pp.s7.l5": "Не загружаем и не запускаем код с удалённых серверов — весь код входит в пакет расширения.",
        "pp.s7.l6": "Не читаем страницы вне встроенных сайтов и тех, что включили вы.",
        "pp.s8.t": "API-ключи",
        "pp.s8.p1": "Добавленный вами ключ хранится локально и используется только фоновым сервис-воркером расширения для обращения к выбранному провайдеру. Он не попадает в экспорт и диагностические отчёты, не синхронизируется и никогда не отправляется разработчику. Его можно в любой момент удалить кнопкой «Удалить ключ» в настройках; при этом также отзывается доступ расширения к домену провайдера. Если провайдер позволяет, создавайте ключ с лимитом расходов.",
        "pp.s9.t": "Ваш выбор и права",
        "pp.s9.p1": "Поскольку данные находятся на вашем устройстве, вы управляете ими напрямую:",
        "pp.s9.l1": "Экспорт — сохраните словарь в CSV (удобно для Anki) или полную резервную копию в JSON.",
        "pp.s9.l2": "Удаление — удаляйте отдельные слова, весь словарь, историю или API-ключ в расширении; при удалении расширения все его локальные данные стираются.",
        "pp.s9.l3": "Отключение — в любой момент выключите историю просмотров, дополнительных провайдеров или само расширение.",
        "pp.s9.l4": "Отзыв разрешений — отзовите дополнительный доступ к сайтам в настройках расширений Chrome.",
        "pp.s9.p2": "В зависимости от места проживания (например, ЕС и Великобритания по GDPR или Калифорния по CCPA) у вас могут быть права на доступ к персональным данным, их исправление, удаление, перенос и возражение против обработки. Разработчик не хранит ваши данные, поэтому эти права реализуются описанными выше средствами; по данным, которые находятся у Google или другого выбранного вами провайдера, обращайтесь к нему. Вы также вправе обратиться в местный орган по защите данных. Исключение — отзыв, который вы решили отправить.",
        "pp.s10.t": "Дети",
        "pp.s10.p1": "UnderSub — инструмент изучения языков для широкой аудитории и не предназначен для детей младше 13 лет (или возраста, установленного местным законом). Он сознательно не собирает персональные данные ни у кого, включая детей. У поддерживаемых видеосайтов есть собственные возрастные правила; младшим пользователям лучше пользоваться под присмотром родителей или опекунов.",
        "pp.s11.t": "Безопасность и передача данных за границу",
        "pp.s11.p1": "Запросы к провайдерам перевода используют HTTPS. Локальное хранение означает, что нет центральной базы данных, которую можно взломать. Код расширения входит в его пакет и не запускает удалённые скрипты.",
        "pp.s11.p2": "Провайдеры перевода могут обрабатывать запросы в других странах. Используя провайдера, вы принимаете его обработку данных согласно его политике.",
        "pp.s12.t": "Этот сайт",
        "pp.s12.p1": "Сайт UnderSub — статическая страница. Он не устанавливает cookie, не содержит аналитики, рекламы, сторонних скриптов и шрифтов и ничего не загружает с других сайтов. Выбранные вами язык и тема оформления запоминаются только в localStorage вашего браузера. Интерактивное демо работает целиком в браузере; «сохранённые» в нём слова живут в памяти и исчезают при закрытии страницы. Как и любой веб-хостинг, хостинг-провайдер может вести стандартные серверные журналы (например, IP-адрес и время запроса) для безопасности и работы сервиса.",
        "pp.s13.t": "Политика Chrome Web Store в отношении пользовательских данных",
        "pp.s13.p1": "Использование информации в UnderSub соответствует Политике Chrome Web Store в отношении пользовательских данных, включая требования «Ограниченного использования»: данные используются только для работы описанных здесь функций перевода, словаря и обучения; не передаются третьим лицам, кроме случаев, описанных в этой политике, не используются для посторонних целей и не просматриваются людьми.",
        "pp.s14.t": "Изменения и контакты",
        "pp.s14.p1": "Если функции UnderSub или порядок работы с данными изменятся, мы обновим эту страницу и дату «Последнее обновление», а о существенных изменениях сообщим в примечаниях к выпуску расширения.",
        "pp.s14.p2": "Вопросы и запросы по конфиденциальности:",
    },
    uk: {
        "pp.title": "Політика конфіденційності",
        "pp.updated": "Останнє оновлення: 14 грудня 2026",
        "pp.lead": "UnderSub працює на вашому пристрої. На цій сторінці простими словами описано, що розширення та цей сайт зберігають, що залишає ваш пристрій і які у вас є варіанти вибору.",
        "pp.back": "← Назад до UnderSub",
        "credit.made": "Створив",
        "pp.toc": "Зміст",
        "pp.contactLine": "Контакти",
        "pp.contactGeneric": "Скористайтеся розділом «Зворотний зв’язок» у налаштуваннях розширення або посиланням підтримки на сторінці в Chrome Web Store.",
        "pp.s1.t": "Коротко",
        "pp.s1.l1": "У UnderSub немає акаунтів, власних серверів і хмарної синхронізації. Ваші слова, налаштування та історія залишаються у браузері.",
        "pp.s1.l2": "У розширенні та на цьому сайті немає реклами, аналітики й стеження.",
        "pp.s1.l3": "Для перекладу текст, який ви дивитеся (слово або рядок субтитрів разом із реченням для контексту), надсилається до сервісу перекладу, яким ви користуєтеся, — за замовчуванням Google Translate.",
        "pp.s1.l4": "Ніщо з того, що ви зберігаєте чи вводите, не продається, не передається для реклами і не використовується для складання вашого профілю.",
        "pp.s1.l5": "Дані можна будь-коли експортувати або видалити; під час видалення розширення вони також видаляються.",
        "pp.s2.t": "Хто відповідає за дані",
        "pp.s2.p1": "UnderSub — незалежний проєкт окремого розробника («ми»). У розробника немає сервера, який отримує ваші дані: розширення — це інструмент, що працює всередині вашого браузера. Виняток — відгук, який ви вирішили надіслати.",
        "pp.s3.t": "Де працює UnderSub",
        "pp.s3.p1": "UnderSub запускається лише на сайтах зі списку нижче та на сайтах, які ви самі ввімкнули: по одному в popup або одразу всі кнопкою «Увімкнути на всіх сайтах». Інакше на інших сайтах він не працює.",
        // <sync:pp-s3 uk>
        "pp.s3.l1.n": "YouTube",
        "pp.s3.l1.d": "youtube.com: читає доріжки субтитрів відео, яке ви дивитеся, і показує оригінал та переклад.",
        "pp.s3.l2.n": "SVT Play",
        "pp.s3.l2.d": "svtplay.se: знаходить доріжку субтитрів, яку використовує плеєр.",
        "pp.s3.l3.n": "SVT Barn",
        "pp.s3.l3.d": "svtbarn.se: знаходить доріжку субтитрів, яку використовує плеєр.",
        "pp.s3.l4.n": "UR Play",
        "pp.s3.l4.d": "urplay.se: знаходить доріжку субтитрів, яку використовує плеєр.",
        "pp.s3.l5.n": "HDrezka",
        "pp.s3.l5.d": "rezka.ag, hdrezka.ag, rezka.cc, hdrezka.cc: знаходить файл субтитрів, який завантажує плеєр, зокрема під час зміни мови субтитрів у плеєрі.",
        "pp.s3.l6.n": "TED",
        "pp.s3.l6.d": "ted.com: знаходить доріжку субтитрів, яку використовує плеєр, а якщо її немає — читає текст субтитрів, який плеєр показує на екрані.",
        "pp.s3.l7.n": "Kinogo",
        "pp.s3.l7.d": "kinogo.ec: знаходить файл субтитрів, який завантажує плеєр.",
        "pp.s3.l8.n": "Cinemar",
        "pp.s3.l8.d": "cinemar.cc: знаходить файл субтитрів, який завантажує плеєр.",
        "pp.s3.p2": "На SVT Play, SVT Barn, UR Play, HDrezka, TED, Kinogo і Cinemar, а також на ввімкнених вами сайтах розширення спостерігає за мережевими запитами самої сторінки (fetch/XHR) лише для того, щоб розпізнати файли субтитрів і посилання на них. Усе інше в цих відповідях ігнорується, не зберігається і нікуди не надсилається. UnderSub не читає форми, паролі, повідомлення, cookie та інші частини цих сайтів і не збирає історію ваших переглядів.",
        // </sync:pp-s3>
        "pp.s4.t": "Що зберігається на вашому пристрої",
        "pp.s4.p1": "Усе перелічене нижче зберігається в chrome.storage.local усередині вашого профілю браузера.",
        "pp.s4.l1.n": "Налаштування",
        "pp.s4.l1.d": "пара мов, тема, вигляд субтитрів, гарячі клавіші та інші параметри. Також лічильник спрацювань записів вбудованого глосарія (без текстів субтитрів і посилань на відео).",
        "pp.s4.l2.n": "Збережені слова та фрази",
        "pp.s4.l2.d": "слово або фраза, переклад, речення-джерело, мова та (необов’язково) ID відео, назва, посилання й час, щоб можна було повернутися до моменту.",
        "pp.s4.l3.n": "Прогрес навчання",
        "pp.s4.l3.d": "розклад карток, ваші оцінки та серія занять по днях.",
        "pp.s4.l4.n": "Історія переглядів",
        "pp.s4.l4.d": "ID відео, назва, посилання й дата — лише поки ввімкнено «Запам’ятовувати переглянуті відео». Це можна вимкнути в налаштуваннях.",
        "pp.s4.l5.n": "API-ключ",
        "pp.s4.l5.d": "лише якщо ви додали власний ключ DeepL, Gemini або OpenAI.",
        "pp.s4.l6.n": "Тимчасовий кеш",
        "pp.s4.l6.d": "переклади та стан лімітів у chrome.storage.session; очищується після завершення сеансу браузера.",
        "pp.s4.p2": "Сховище розширень Chrome — не зашифроване сховище. Захищайте профіль браузера та видаляйте API-ключ, перш ніж передавати пристрій іншій людині.",
        "pp.s5.t": "Що залишає ваш пристрій",
        "pp.s5.p1": "UnderSub звертається до сторонніх сервісів лише для перекладу або пошуку тексту, який ви дивитеся. Запит містить текст, потрібний для відповіді, та коди мов; як і будь-який вебзапит, він також передає сервісу вашу IP-адресу та дані браузера. Виняток — відгук, який ви вирішили надіслати.",
        "pp.s5.l1.n": "Google Translate",
        "pp.s5.l1.d": "translate.googleapis.com. Основний рушій за замовчуванням. Отримує слово або рядок субтитрів і навколишнє речення (або його початок), а під час пошуку слова — ще попередній і наступний рядки субтитрів, щоб переклад відповідав контексту. Діє політика конфіденційності Google.",
        "pp.s5.l2.n": "MyMemory",
        "pp.s5.l2.d": "api.mymemory.translated.net. Автоматичний запасний варіант, коли Google Translate недоступний; отримує слово або рядок субтитрів, що перекладається.",
        "pp.s5.l3.n": "Wiktionary",
        "pp.s5.l3.d": "en.wiktionary.org. Отримує шукане слово, щоб визначити початкову форму та частину мови.",
        "pp.s5.l4.n": "DeepL, Google Gemini, OpenAI",
        "pp.s5.l4.d": "лише якщо ви обрали цього провайдера й ввели власний ключ. Запити йдуть безпосередньо з браузера до провайдера на його умовах. Gemini та OpenAI додатково отримують попередній і наступний рядки субтитрів для контексту.",
        "pp.s5.l5.n": "Вбудований перекладач Chrome",
        "pp.s5.l5.d": "якщо ви використовуєте вбудований перекладач Chrome, текст обробляється на вашому пристрої без мережевих запитів (Chrome може завантажити мовну модель).",
        "pp.s5.l6.n": "Озвучення",
        "pp.s5.l6.d": "вимова використовує синтез мовлення вашого браузера. Залежно від голосу, обраного в браузері чи системі, текст може обробляти постачальник цього голосу.",
        "pp.s5.l7.n": "Сам сайт із відео",
        "pp.s5.l7.d": "щоб прочитати субтитри, розширення завантажує файли субтитрів із того самого сайту, який ви дивитеся (наприклад, .vtt-файл плеєра), так само як це робить плеєр.",
        "pp.s5.l8.n": "Форма зворотного зв’язку",
        "pp.s5.l8.d": "лише коли ви натискаєте «Надіслати» в налаштуваннях: ваше повідомлення, посилання на відео та ваш email, якщо ви їх указали, і технічна діагностика, якщо позначено прапорець. Розробник отримує це поштою через сервіс Web3Forms або вашу поштову програму.",
        "pp.s5.p2": "Не перекладайте конфіденційний чи чутливий текст, якщо не готові ділитися ним з обраним провайдером. Розробник не отримує ці запити та їхні результати.",
        "pp.s6.t": "Навіщо потрібні дозволи",
        "pp.s6.l1.n": "storage",
        "pp.s6.l1.d": "локальне збереження налаштувань і словника.",
        "pp.s6.l2.n": "Сайти, на яких працює UnderSub",
        // <sync:pp-s6 uk>
        "pp.s6.l2.d": "домени YouTube, SVT Play, SVT Barn, UR Play, HDrezka, TED, Kinogo і Cinemar (див. вище): потрібні для показу субтитрів поверх відео.",
        // </sync:pp-s6>
        "pp.s6.l3.n": "Сервіси перекладу",
        "pp.s6.l3.d": "translate.googleapis.com, api.mymemory.translated.net, en.wiktionary.org: потрібні для перекладу та словникових запитів.",
        "pp.s6.l4.n": "Додатковий доступ до провайдерів",
        "pp.s6.l4.d": "api.deepl.com, api-free.deepl.com, generativelanguage.googleapis.com та api.openai.com: запитується лише під час збереження ключа цього провайдера; видалення ключа в налаштуваннях скасовує його, а ще його можна скасувати в налаштуваннях Chrome.",
        "pp.s6.l5.n": "Комбінація клавіш",
        "pp.s6.l5.d": "Alt+Shift+P вмикає й вимикає UnderSub; змінити її можна на chrome://extensions/shortcuts.",
        "pp.s6.l6.n": "Сайти, які вмикаєте ви",
        "pp.s6.l6.d": "scripting, activeTab і необов’язковий доступ до https-сайтів: використовуються лише коли ви натискаєте «Увімкнути» на сайті, якого немає у вбудованому списку. Доступ запитується лише до цього сайту, залишається на вашому пристрої й скасовується в налаштуваннях UnderSub або в Chrome. «Увімкнути на всіх сайтах» — окремий вибір: Chrome один раз запитує доступ до всіх https-сайтів, UnderSub і там читає лише запити субтитрів самої сторінки; «Вимкнути на всіх сайтах» у налаштуваннях скасовує цей доступ, а в popup можна виключити окремий сайт. Під час відкриття popup, поки UnderSub увімкнено, розширення також локально перевіряє поточну сторінку на вбудовані плеєри з інших доменів (адреси її iframe), щоб запропонувати ввімкнути UnderSub і там; цей список ніде не зберігається й нікуди не надсилається.",
        "pp.s7.t": "Чого ми ніколи не робимо",
        "pp.s7.l1": "Не продаємо й не здаємо в оренду ваші дані.",
        "pp.s7.l2": "Не показуємо рекламу й не дозволяємо рекламодавцям використовувати розширення.",
        "pp.s7.l3": "Не використовуємо аналітику, звіти про помилки та трекінгові пікселі.",
        "pp.s7.l4": "Не складаємо ваш профіль і не використовуємо дані для рішень про кредитування.",
        "pp.s7.l5": "Не завантажуємо й не запускаємо код зі віддалених серверів — увесь код входить до пакета розширення.",
        "pp.s7.l6": "Не читаємо сторінки поза вбудованими сайтами й тими, що ввімкнули ви.",
        "pp.s8.t": "API-ключі",
        "pp.s8.p1": "Доданий вами ключ зберігається локально й використовується лише фоновим сервіс-воркером розширення для звернення до обраного провайдера. Він не потрапляє в експорт і діагностичні звіти, не синхронізується й ніколи не надсилається розробнику. Його можна будь-коли видалити кнопкою «Видалити ключ» у налаштуваннях; при цьому також скасовується доступ розширення до домену провайдера. Якщо провайдер дозволяє, створюйте ключ із лімітом витрат.",
        "pp.s9.t": "Ваш вибір і права",
        "pp.s9.p1": "Оскільки дані перебувають на вашому пристрої, ви керуєте ними безпосередньо:",
        "pp.s9.l1": "Експорт — збережіть словник у CSV (зручно для Anki) або повну резервну копію в JSON.",
        "pp.s9.l2": "Видалення — видаляйте окремі слова, весь словник, історію чи API-ключ у розширенні; під час видалення розширення всі його локальні дані стираються.",
        "pp.s9.l3": "Вимкнення — будь-коли вимкніть історію переглядів, додаткових провайдерів або саме розширення.",
        "pp.s9.l4": "Відкликання дозволів — скасуйте додатковий доступ до сайтів у налаштуваннях розширень Chrome.",
        "pp.s9.p2": "Залежно від місця проживання (наприклад, ЄС і Велика Британія за GDPR або Каліфорнія за CCPA) ви можете мати право на доступ до персональних даних, їх виправлення, видалення, перенесення та заперечення проти обробки. Розробник не зберігає ваші дані, тож ці права реалізуються описаними вище засобами; щодо даних, які має Google або інший обраний вами провайдер, звертайтеся до нього. Ви також можете звернутися до місцевого органу із захисту даних. Виняток — відгук, який ви вирішили надіслати.",
        "pp.s10.t": "Діти",
        "pp.s10.p1": "UnderSub — інструмент вивчення мов для широкої аудиторії й не призначений для дітей віком до 13 років (або віку, встановленого місцевим законом). Він свідомо не збирає персональні дані ні в кого, зокрема й у дітей. Підтримувані відеосайти мають власні вікові правила; молодшим користувачам краще користуватися під наглядом батьків чи опікунів.",
        "pp.s11.t": "Безпека та передавання даних за кордон",
        "pp.s11.p1": "Запити до провайдерів перекладу використовують HTTPS. Локальне зберігання означає, що немає центральної бази даних, яку можна зламати. Код розширення входить до його пакета й не запускає віддалені скрипти.",
        "pp.s11.p2": "Провайдери перекладу можуть обробляти запити в інших країнах. Користуючись провайдером, ви погоджуєтеся з його обробкою даних згідно з його політикою.",
        "pp.s12.t": "Цей сайт",
        "pp.s12.p1": "Сайт UnderSub — статична сторінка. Він не встановлює cookie, не містить аналітики, реклами, сторонніх скриптів і шрифтів та нічого не завантажує з інших сайтів. Обрані вами мова й тема оформлення запам’ятовуються лише в localStorage вашого браузера. Інтерактивне демо працює повністю в браузері; «збережені» в ньому слова живуть у пам’яті й зникають під час закриття сторінки. Як і будь-який вебхостинг, хостинг-провайдер може вести стандартні серверні журнали (наприклад, IP-адреса й час запиту) для безпеки та роботи сервісу.",
        "pp.s13.t": "Політика Chrome Web Store щодо даних користувачів",
        "pp.s13.p1": "Використання інформації в UnderSub відповідає Політиці Chrome Web Store щодо даних користувачів, зокрема вимогам «Обмеженого використання»: дані використовуються лише для роботи описаних тут функцій перекладу, словника й навчання; не передаються третім особам, окрім випадків, описаних у цій політиці, не використовуються для сторонніх цілей і не переглядаються людьми.",
        "pp.s14.t": "Зміни та контакти",
        "pp.s14.p1": "Якщо функції UnderSub або порядок роботи з даними зміняться, ми оновимо цю сторінку й дату «Останнє оновлення», а про суттєві зміни повідомимо в нотатках до випуску розширення.",
        "pp.s14.p2": "Запитання та запити щодо конфіденційності:",
    },
    sv: {
        "pp.title": "Integritetspolicy",
        "pp.updated": "Senast uppdaterad: 14 december 2026",
        "pp.lead": "UnderSub är byggt för att fungera på din enhet. Den här sidan förklarar på ett enkelt sätt vad tillägget och webbplatsen lagrar, vad som lämnar din enhet och vilka val du har.",
        "pp.back": "← Tillbaka till UnderSub",
        "credit.made": "Skapad av",
        "pp.toc": "Innehåll",
        "pp.contactLine": "Kontakt",
        "pp.contactGeneric": "Använd avsnittet Feedback i tilläggets inställningar eller supportlänken i Chrome Web Store.",
        "pp.s1.t": "Kort sagt",
        "pp.s1.l1": "UnderSub har inga konton, inga egna servrar och ingen molnsynkronisering. Dina ord, inställningar och din historik stannar i webbläsaren.",
        "pp.s1.l2": "Det finns ingen reklam, ingen analys och ingen spårning i tillägget eller på den här webbplatsen.",
        "pp.s1.l3": "För att översätta skickas texten du tittar på (ett ord eller en undertextrad, tillsammans med meningen för sammanhang) till den översättningstjänst du använder – som standard Google Translate.",
        "pp.s1.l4": "Inget du sparar eller skriver säljs, delas för reklam eller används för att profilera dig.",
        "pp.s1.l5": "Du kan när som helst exportera eller radera dina data, och när du avinstallerar tillägget tas de bort.",
        "pp.s2.t": "Vem som ansvarar",
        "pp.s2.p1": "UnderSub är ett oberoende projekt av en enskild utvecklare (”vi”). Utvecklaren driver ingen server som tar emot dina data: tillägget är ett verktyg som körs i din webbläsare. Undantaget är återkoppling som du själv väljer att skicka.",
        "pp.s3.t": "Var UnderSub fungerar",
        "pp.s3.p1": "UnderSub körs bara på webbplatserna nedan och på webbplatser som du själv slår på: en i taget i popup-fönstret eller alla på en gång med ”Slå på på alla sajter”. Annars körs det inte på andra webbplatser.",
        // <sync:pp-s3 sv>
        "pp.s3.l1.n": "YouTube",
        "pp.s3.l1.d": "youtube.com: läser undertextspåren för videon du tittar på och visar original och översättning.",
        "pp.s3.l2.n": "SVT Play",
        "pp.s3.l2.d": "svtplay.se: hittar undertextspåret som spelaren använder.",
        "pp.s3.l3.n": "SVT Barn",
        "pp.s3.l3.d": "svtbarn.se: hittar undertextspåret som spelaren använder.",
        "pp.s3.l4.n": "UR Play",
        "pp.s3.l4.d": "urplay.se: hittar undertextspåret som spelaren använder.",
        "pp.s3.l5.n": "HDrezka",
        "pp.s3.l5.d": "rezka.ag, hdrezka.ag, rezka.cc, hdrezka.cc: hittar undertextfilen som spelaren laddar, även när du byter undertextspråk i spelaren.",
        "pp.s3.l6.n": "TED",
        "pp.s3.l6.d": "ted.com: hittar undertextspåret som spelaren använder och läser, om inget finns, undertexten som spelaren visar på skärmen.",
        "pp.s3.l7.n": "Kinogo",
        "pp.s3.l7.d": "kinogo.ec: hittar undertextfilen som spelaren laddar.",
        "pp.s3.l8.n": "Cinemar",
        "pp.s3.l8.d": "cinemar.cc: hittar undertextfilen som spelaren laddar.",
        "pp.s3.p2": "På SVT Play, SVT Barn, UR Play, HDrezka, TED, Kinogo och Cinemar, samt på webbplatser du själv slår på, tittar tillägget på sidans egna nätverksanrop (fetch/XHR) bara för att känna igen undertextfiler och länkar till dem. Allt annat i svaren ignoreras och varken sparas eller skickas någonstans. UnderSub läser inte formulär, lösenord, meddelanden, cookies eller andra delar av webbplatserna och samlar inte in din surfhistorik.",
        // </sync:pp-s3>
        "pp.s4.t": "Vad som lagras på din enhet",
        "pp.s4.p1": "Allt nedan sparas i chrome.storage.local i din webbläsarprofil.",
        "pp.s4.l1.n": "Inställningar",
        "pp.s4.l1.d": "språkpar, tema, undertextens utseende, kortkommandon och andra preferenser. Dessutom en räknare för hur ofta poster i den inbyggda ordlistan förekommer (inga undertexter eller videolänkar).",
        "pp.s4.l2.n": "Sparade ord och fraser",
        "pp.s4.l2.d": "ordet eller frasen, översättningen, meningen den kom från, språket och – valfritt – video-ID, titel, länk och tidpunkt så att du kan hoppa tillbaka.",
        "pp.s4.l3.n": "Inlärningsframsteg",
        "pp.s4.l3.d": "kortens schema, dina betyg och daglig serie.",
        "pp.s4.l4.n": "Visningshistorik",
        "pp.s4.l4.d": "video-ID, titel, länk och datum – bara när ”Kom ihåg sedda videor” är på. Du kan stänga av det i inställningarna.",
        "pp.s4.l5.n": "API-nyckel",
        "pp.s4.l5.d": "bara om du lägger till din egen nyckel för DeepL, Gemini eller OpenAI.",
        "pp.s4.l6.n": "Tillfällig cache",
        "pp.s4.l6.d": "översättningar och status för begränsningar i chrome.storage.session, rensas när webbläsarsessionen tar slut.",
        "pp.s4.p2": "Chromes tilläggslagring är inte ett krypterat valv. Skydda din webbläsarprofil och ta bort din API-nyckel innan du delar en enhet.",
        "pp.s5.t": "Vad som lämnar din enhet",
        "pp.s5.p1": "UnderSub kontaktar tredjepartstjänster bara för att översätta eller slå upp text du tittar på. En förfrågan innehåller texten som behövs för svaret och språkkoder; som alla webbförfrågningar avslöjar den också din IP-adress och webbläsaruppgifter för tjänsten. Undantaget är återkoppling som du själv väljer att skicka.",
        "pp.s5.l1.n": "Google Translate",
        "pp.s5.l1.d": "translate.googleapis.com. Standardmotorn. Tar emot ordet eller undertextraden du översätter samt omgivande mening (eller dess början) och, när du slår upp ett ord, föregående och nästa undertextrad, så att översättningen passar sammanhanget. Googles integritetspolicy gäller.",
        "pp.s5.l2.n": "MyMemory",
        "pp.s5.l2.d": "api.mymemory.translated.net. Automatisk reserv när Google Översätt inte är tillgängligt; tar emot ordet eller undertextraden som översätts.",
        "pp.s5.l3.n": "Wiktionary",
        "pp.s5.l3.d": "en.wiktionary.org. Tar emot ordet du slår upp för att hitta grundform och ordklass.",
        "pp.s5.l4.n": "DeepL, Google Gemini, OpenAI",
        "pp.s5.l4.d": "bara om du väljer leverantören och anger din egen nyckel. Förfrågningar går direkt från din webbläsare till leverantören enligt dess villkor. Gemini och OpenAI får dessutom föregående och nästa undertextrad som sammanhang.",
        "pp.s5.l5.n": "Chromes inbyggda översättare",
        "pp.s5.l5.d": "om du använder Chromes inbyggda översättare behandlas texten på din enhet utan nätverksanrop (Chrome kan ladda ner språkmodellen).",
        "pp.s5.l6.n": "Uppläsning",
        "pp.s5.l6.d": "uttalet använder webbläsarens talsyntes. Beroende på vilken röst du valt i webbläsaren eller operativsystemet kan texten behandlas av rösttjänstens leverantör.",
        "pp.s5.l7.n": "Videowebbplatsen själv",
        "pp.s5.l7.d": "för att läsa undertexter hämtar tillägget undertextfiler från samma webbplats som du tittar på (till exempel .vtt-filen som spelaren använder), precis som spelaren gör.",
        "pp.s5.l8.n": "Återkopplingsformulär",
        "pp.s5.l8.d": "bara när du trycker på Skicka i inställningarna: ditt meddelande, videolänken och din e-post om du fyller i dem, samt teknisk diagnostik om rutan är ikryssad. Utvecklaren får det via e-post, genom tjänsten Web3Forms eller din egen e-postapp.",
        "pp.s5.p2": "Översätt inte konfidentiell eller känslig text om du inte vill dela den med den valda leverantören. Utvecklaren tar inte emot dessa förfrågningar eller deras resultat.",
        "pp.s6.t": "Behörigheter förklarade",
        "pp.s6.l1.n": "storage",
        "pp.s6.l1.d": "sparar inställningar och ordförråd lokalt.",
        "pp.s6.l2.n": "Webbplatser där UnderSub körs",
        // <sync:pp-s6 sv>
        "pp.s6.l2.d": "domäner för YouTube, SVT Play, SVT Barn, UR Play, HDrezka, TED, Kinogo och Cinemar (se ovan): behövs för att visa undertexter över videon.",
        // </sync:pp-s6>
        "pp.s6.l3.n": "Översättningstjänster",
        "pp.s6.l3.d": "translate.googleapis.com, api.mymemory.translated.net, en.wiktionary.org: behövs för översättning och ordboksuppslag.",
        "pp.s6.l4.n": "Valfri åtkomst till leverantörer",
        "pp.s6.l4.d": "api.deepl.com, api-free.deepl.com, generativelanguage.googleapis.com och api.openai.com: begärs bara när du sparar en nyckel för leverantören; om du tar bort nyckeln i inställningarna återkallas den, och den kan även återkallas i Chrome.",
        "pp.s6.l5.n": "Kortkommando",
        "pp.s6.l5.d": "Alt+Skift+P slår på och av UnderSub; du kan ändra det på chrome://extensions/shortcuts.",
        "pp.s6.l6.n": "Sajter du slår på själv",
        "pp.s6.l6.d": "scripting, activeTab och valfri åtkomst till https-sajter: används bara när du trycker på Slå på på en sajt som inte finns i den inbyggda listan. Åtkomst begärs bara för den sajten, stannar på din enhet och kan tas bort i UnderSubs inställningar eller i Chrome. ”Slå på på alla sajter” är ett separat val: Chrome frågar då en gång om åtkomst till alla https-sajter, UnderSub läser även där bara sidans egna undertextanrop, och ”Slå av på alla sajter” i inställningarna tar bort åtkomsten (i popup-fönstret kan du undanta en enskild sajt). När du öppnar popupen medan UnderSub är påslaget kontrollerar tillägget dessutom lokalt om den aktuella sidan har inbäddade spelare från andra domäner (adresserna till dess iframes) för att kunna erbjuda att slå på UnderSub även där; listan sparas eller skickas ingenstans.",
        "pp.s7.t": "Vad vi aldrig gör",
        "pp.s7.l1": "Säljer eller hyr ut dina data.",
        "pp.s7.l2": "Visar reklam eller låter annonsörer använda tillägget.",
        "pp.s7.l3": "Kör analys, felrapportering eller spårningspixlar.",
        "pp.s7.l4": "Bygger profiler över dig eller använder dina data för kredit- eller låneavgöranden.",
        "pp.s7.l5": "Läser in eller kör kod från fjärrservrar – all kod ligger i tilläggspaketet.",
        "pp.s7.l6": "Läser inte sidor utanför de inbyggda webbplatserna och dem du själv slår på.",
        "pp.s8.t": "API-nycklar",
        "pp.s8.p1": "En nyckel du lägger till lagras lokalt och används bara av tilläggets bakgrundstjänst för att kontakta den leverantör du valt. Den ingår inte i exporter eller diagnostikrapporter, synkroniseras inte och skickas aldrig till utvecklaren. Du kan när som helst ta bort den med knappen ”Ta bort nyckeln” i inställningarna; då återkallas också tilläggets åtkomst till leverantörens domän. Skapa gärna en nyckel med utgiftsgräns om leverantören tillåter det.",
        "pp.s9.t": "Dina val och rättigheter",
        "pp.s9.p1": "Eftersom dina data finns på din enhet styr du över dem direkt:",
        "pp.s9.l1": "Exportera – spara ditt ordförråd som CSV (lämpligt för Anki) eller en fullständig JSON-säkerhetskopia.",
        "pp.s9.l2": "Radera – ta bort enskilda ord, hela ordförrådet, historiken eller din API-nyckel i tillägget; när du avinstallerar tillägget raderas alla dess lokala data.",
        "pp.s9.l3": "Stäng av – inaktivera visningshistorik, valfria leverantörer eller själva tillägget när som helst.",
        "pp.s9.l4": "Återkalla behörigheter – ta bort valfri webbplatsåtkomst i Chromes tilläggsinställningar.",
        "pp.s9.p2": "Beroende på var du bor (till exempel EU/Storbritannien enligt GDPR eller Kalifornien enligt CCPA) kan du ha rätt att få tillgång till, rätta, radera eller flytta dina personuppgifter och att invända mot behandlingen. Utvecklaren har inte dina data, så dessa rättigheter utövas med verktygen ovan; för data som Google eller en annan leverantör du valt har, kontakta den leverantören. Du kan också vända dig till din nationella dataskyddsmyndighet. Undantaget är återkoppling som du själv väljer att skicka.",
        "pp.s10.t": "Barn",
        "pp.s10.p1": "UnderSub är ett språkinlärningsverktyg för en bred publik och riktar sig inte till barn under 13 år (eller den ålder som lokal lag anger). Det samlar medvetet inte in personuppgifter från någon, barn inkluderade. De videotjänster som stöds har egna åldersregler; yngre användare bör ha en förälder eller vårdnadshavare med sig.",
        "pp.s11.t": "Säkerhet och internationella överföringar",
        "pp.s11.p1": "Förfrågningar till översättningsleverantörer använder HTTPS. Lokal lagring innebär att det inte finns någon central databas som kan läcka. Tilläggets kod ligger i dess paket och kör inga fjärrskript.",
        "pp.s11.p2": "Översättningsleverantörer kan behandla förfrågningar i andra länder än ditt. Genom att använda en leverantör godkänner du dess behandling enligt dess egen policy.",
        "pp.s12.t": "Den här webbplatsen",
        "pp.s12.p1": "UnderSubs webbplats är en statisk sida. Den sätter inga cookies, innehåller ingen analys, reklam eller tredjepartsskript och typsnitt och läser inte in något från andra webbplatser. Ditt valda språk och färgtema kommer bara ihåg i webbläsarens localStorage. Den interaktiva demon körs helt i din webbläsare; ord du ”sparar” där finns i minnet och försvinner när du stänger sidan. Som alla webbvärdar kan värdtjänsten spara vanliga serverloggar (till exempel IP-adress och tidpunkt) för säkerhet och drift.",
        "pp.s13.t": "Chrome Web Stores policy för användardata",
        "pp.s13.p1": "UnderSubs användning av information följer Chrome Web Stores policy för användardata, inklusive kraven på begränsad användning: data används bara för att ge de översättnings-, ordboks- och inlärningsfunktioner som beskrivs här, överförs inte till tredje part utom som beskrivs i denna policy, används inte för orelaterade syften och läses inte av människor.",
        "pp.s14.t": "Ändringar och kontakt",
        "pp.s14.p1": "Om UnderSubs funktioner eller datahantering ändras uppdaterar vi den här sidan och datumet ”Senast uppdaterad” och nämner betydande ändringar i tilläggets versionsanteckningar.",
        "pp.s14.p2": "Frågor eller integritetsförfrågningar:",
    },
};

// Структура страницы: p — абзацы до списка, items — список, tail — абзацы после списка
const SECTIONS = [
    { id: "s1", items: ["l1", "l2", "l3", "l4", "l5"] },
    { id: "s2", p: ["p1"] },
    { id: "s3", p: ["p1"], nd: [/*sync:pp-nd*/"l1", "l2", "l3", "l4", "l5", "l6", "l7", "l8"/*end*/], tail: ["p2"] },
    { id: "s4", p: ["p1"], nd: ["l1", "l2", "l3", "l4", "l5", "l6"], tail: ["p2"] },
    { id: "s5", p: ["p1"], nd: ["l1", "l2", "l3", "l4", "l5", "l6", "l7", "l8"], tail: ["p2"] },
    { id: "s6", nd: ["l1", "l2", "l6", "l3", "l4", "l5"] },
    { id: "s7", items: ["l1", "l2", "l3", "l4", "l5", "l6"] },
    { id: "s8", p: ["p1"] },
    { id: "s9", p: ["p1"], items: ["l1", "l2", "l3", "l4"], tail: ["p2"] },
    { id: "s10", p: ["p1"] },
    { id: "s11", p: ["p1", "p2"] },
    { id: "s12", p: ["p1"] },
    { id: "s13", p: ["p1"] },
    { id: "s14", p: ["p1", "p2"], contact: true },
];

const $ = (id) => document.getElementById(id);
const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* localStorage может быть недоступен */ } },
};
let uiLang = "en";

function t(key) {
    const dict = I18N[uiLang] || I18N.en;
    return dict[key] || I18N.en[key] || key;
}

function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
}

function render() {
    document.documentElement.lang = uiLang;
    document.title = `${t("pp.title")} — UnderSub`;
    document.querySelectorAll("[data-i18n]").forEach((n) => { n.textContent = t(n.dataset.i18n); });

    const toc = $("ppToc");
    const body = $("ppBody");
    toc.textContent = "";
    body.textContent = "";

    SECTIONS.forEach((sec, i) => {
        const num = i + 1;
        const link = el("a", "", `${num}. ${t(`pp.${sec.id}.t`)}`);
        link.href = `#${sec.id}`;
        toc.appendChild(link);

        const box = el("section", "pp-sec");
        box.id = sec.id;
        box.appendChild(el("h2", "", `${num}. ${t(`pp.${sec.id}.t`)}`));
        (sec.p || []).forEach((k) => box.appendChild(el("p", "", t(`pp.${sec.id}.${k}`))));
        if (sec.items) {
            const ul = el("ul", "pp-list");
            sec.items.forEach((k) => ul.appendChild(el("li", "", t(`pp.${sec.id}.${k}`))));
            box.appendChild(ul);
        }
        if (sec.nd) {
            const ul = el("ul", "pp-list pp-nd");
            sec.nd.forEach((k) => {
                const li = el("li");
                li.append(el("strong", "", t(`pp.${sec.id}.${k}.n`)), el("span", "", ` — ${t(`pp.${sec.id}.${k}.d`)}`));
                ul.appendChild(li);
            });
            box.appendChild(ul);
        }
        (sec.tail || []).forEach((k) => box.appendChild(el("p", "", t(`pp.${sec.id}.${k}`))));
        if (sec.contact) {
            const p = el("p", "pp-contact");
            p.appendChild(el("strong", "", `${t("pp.contactLine")}: `));
            if (CONTACT_EMAIL) {
                const a = el("a", "", CONTACT_EMAIL);
                a.href = `mailto:${CONTACT_EMAIL}`;
                p.appendChild(a);
            }
            if (GITHUB_ISSUES_URL) {
                if (CONTACT_EMAIL) p.appendChild(document.createTextNode(" · "));
                const a = el("a", "", GITHUB_ISSUES_URL.replace(/^https?:\/\//, ""));
                a.href = GITHUB_ISSUES_URL;
                a.target = "_blank";
                a.rel = "noopener noreferrer";
                p.appendChild(a);
            }
            if (!CONTACT_EMAIL && !GITHUB_ISSUES_URL) p.appendChild(document.createTextNode(t("pp.contactGeneric")));
            box.appendChild(p);
        }
        body.appendChild(box);
    });
}

// Подсветка текущего раздела в оглавлении
function initSpy() {
    const onScroll = () => {
        const secs = Array.from(document.querySelectorAll(".pp-sec"));
        let cur = secs[0];
        secs.forEach((s) => { if (s.getBoundingClientRect().top <= 120) cur = s; });
        document.querySelectorAll("#ppToc a").forEach((a) => a.classList.toggle("on", cur && a.getAttribute("href") === `#${cur.id}`));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
}

function init() {
    const saved = store.get("polysub.lang");
    const nav = (navigator.language || "en").toLowerCase().split("-")[0];
    uiLang = I18N[saved] ? saved : (I18N[nav] ? nav : "en");
    $("langSelect").value = uiLang;

    // Тему выставляет и переключает theme.js (общий для лендинга и этой страницы)

    $("langSelect").addEventListener("change", (e) => {
        uiLang = e.target.value;
        store.set("polysub.lang", uiLang);
        render();
        initSpyRefresh();
    });
    render();
    initSpy();
    if (location.hash) {
        const target = document.getElementById(location.hash.slice(1));
        if (target) target.scrollIntoView();
    }
}
function initSpyRefresh() { window.dispatchEvent(new Event("scroll")); }
init();
