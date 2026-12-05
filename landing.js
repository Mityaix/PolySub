"use strict";

const I18N = {
    en: {
        "nav.demo": "Interactive Demo",
        "nav.features": "Features",
        "nav.workflow": "How It Works",
        "nav.privacy": "Privacy",
        "nav.install": "Add to Chrome",
        "hero.badge": "Chrome Extension · YouTube Dual Subtitles",
        "hero.title": "Learn languages naturally while watching YouTube",
        "hero.sub": "Dual subtitles with instant word & phrase translation, auto-pause on lookup, pronunciation, and spaced-repetition flashcards — stored locally in your browser.",
        "hero.ctaPrimary": "Add to Chrome — Free",
        "hero.ctaDemo": "Try Interactive Demo ↓",
        "hero.trust1": "✓ No account required",
        "hero.trust2": "✓ 100% local vocabulary",
        "hero.trust3": "✓ Chrome Offline AI & BYOK",
        "stat.langs": "Supported languages",
        "stat.srs": "Spaced repetition built-in",
        "stat.cloud": "Data sent to our servers",
        "stat.export": "Anki export & full backup",
        "demo.title": "Interactive Subtitle Sandbox",
        "demo.sub": "Click any word in the subtitles below to see instant translation, base form, audio pronunciation, and save it to your live demo dictionary.",
        "demo.blur": "Blur translation (Listening)",
        "demo.autopause": "Auto-pause on lookup",
        "demo.speak": "Pronounce",
        "demo.save": "Save word",
        "demo.saved": "Saved ✓",
        "demo.savedTitle": "Saved in this session",
        "demo.savedHint": "Words you click & save in the player appear here immediately, ready for flashcards.",
        "feat.title": "Everything you need for active video immersion",
        "feat.sub": "Designed to keep you focused on the video without constantly switching tabs to a dictionary.",
        "feat.1.t": "Dual Subtitles on YouTube",
        "feat.1.d": "Display original and translated captions simultaneously with full control over font size, colors, background opacity, and screen position.",
        "feat.2.t": "Instant Word & Phrase Lookup",
        "feat.2.d": "Click or hover any word to see contextual translation, lemma (dictionary form), part of speech, and native pronunciation.",
        "feat.3.t": "Learning Dashboard & SM-2",
        "feat.3.d": "Review saved words with built-in spaced repetition flashcards, track your daily streak, and jump back to the exact video timestamp.",
        "feat.4.t": "Listening Training Mode",
        "feat.4.d": "Blur the translation line by default so your ears do the work first, and reveal the meaning with a single click when needed.",
        "feat.5.t": "Flexible Translation Engines",
        "feat.5.d": "Use YouTube tracks, free fallback dictionaries, Chrome's built-in offline Translator AI, or connect your own DeepL, Gemini, or OpenAI key.",
        "feat.6.t": "Anki CSV & JSON Backup",
        "feat.6.d": "Export filtered vocabulary to CSV with video timestamps and context sentences, or back up your entire progress in JSON.",
        "flow.title": "How PolySub fits into 15 minutes a day",
        "flow.1.t": "Open any YouTube video",
        "flow.1.d": "Turn on captions and enable PolySub directly from the player bar or extension popup.",
        "flow.2.t": "Click unfamiliar words",
        "flow.2.d": "The video pauses automatically while you inspect the translation, listen to pronunciation, and save the word with its sentence context.",
        "flow.3.t": "Review in Dashboard",
        "flow.3.d": "Open the built-in Learning Dashboard to practice due flashcards with keyboard shortcuts and lock new vocabulary into long-term memory.",
        "priv.badge": "Privacy First",
        "priv.title": "Your data stays on your device",
        "priv.lead": "PolySub has no backend servers, no user accounts, and no analytics trackers.",
        "priv.1.t": "Local-Only Storage",
        "priv.1.d": "All saved words, watch history, study streaks, and settings are stored exclusively in your browser's local storage (chrome.storage.local).",
        "priv.2.t": "Protected API Keys",
        "priv.2.d": "If you add your own DeepL, Gemini, or OpenAI key, it never leaves your browser except in direct HTTPS requests to that provider.",
        "priv.3.t": "Offline AI Option",
        "priv.3.d": "Supports Chrome's on-device Translator API so you can translate words completely offline without network requests.",
        "cta.title": "Ready to turn YouTube into your language lab?",
        "cta.sub": "Install PolySub in seconds — free, lightweight, and open for multi-language learners.",
        "cta.btn": "Open in Chrome Web Store",
    },
    ru: {
        "nav.demo": "Интерактивное демо",
        "nav.features": "Возможности",
        "nav.workflow": "Как это работает",
        "nav.privacy": "Конфиденциальность",
        "nav.install": "Установить в Chrome",
        "hero.badge": "Расширение Chrome · Двойные субтитры для YouTube",
        "hero.title": "Учите языки естественно во время просмотра YouTube",
        "hero.sub": "Двойные субтитры с мгновенным переводом слов и фраз, автопаузой при наведении, озвучкой и карточками интервального повторения — всё хранится локально в браузере.",
        "hero.ctaPrimary": "Установить в Chrome — Бесплатно",
        "hero.ctaDemo": "Попробовать демо ↓",
        "hero.trust1": "✓ Без регистрации",
        "hero.trust2": "✓ Словарь 100% локально",
        "hero.trust3": "✓ Офлайн-ИИ Chrome и свои API",
        "stat.langs": "Поддерживаемых языков",
        "stat.srs": "Интервальное повторение",
        "stat.cloud": "Данных уходит на наши серверы",
        "stat.export": "Экспорт в Anki и бэкап",
        "demo.title": "Интерактивная песочница субтитров",
        "demo.sub": "Нажмите на любое слово в субтитрах ниже, чтобы увидеть контекстный перевод, начальную форму, послушать произношение и сохранить слово в словарь.",
        "demo.blur": "Скрывать перевод (аудирование)",
        "demo.autopause": "Автопауза при переводе",
        "demo.speak": "Озвучить",
        "demo.save": "В словарь",
        "demo.saved": "Сохранено ✓",
        "demo.savedTitle": "Сохранено за сессию",
        "demo.savedHint": "Слова, которые вы сохраняете в плеере, сразу появляются здесь и готовы к повторению.",
        "feat.title": "Всё нужное для активного погружения в язык",
        "feat.sub": "Создано, чтобы вы не отвлекались от видео и не переключались постоянно во вкладку со словарём.",
        "feat.1.t": "Двойные субтитры на YouTube",
        "feat.1.d": "Одновременный показ оригинала и перевода с гибкой настройкой шрифта, цветов, фона и положения на экране.",
        "feat.2.t": "Мгновенный перевод слов и фраз",
        "feat.2.d": "Кликните или наведите курсор на слово, чтобы увидеть перевод в контексте, начальную форму, часть речи и озвучку.",
        "feat.3.t": "Дашборд обучения и SM-2",
        "feat.3.d": "Повторяйте слова по умным карточкам, отслеживайте серию дней и возвращайтесь к точному моменту в видео.",
        "feat.4.t": "Режим тренировки аудирования",
        "feat.4.d": "Размывайте строку перевода, чтобы сначала понимать речь на слух, и открывайте подсказку одним кликом.",
        "feat.5.t": "Гибкие источники перевода",
        "feat.5.d": "Дорожки YouTube, бесплатные словари, встроенный офлайн-переводчик Chrome или ваш ключ DeepL, Gemini или OpenAI.",
        "feat.6.t": "Экспорт в Anki CSV и JSON",
        "feat.6.d": "Выгружайте отфильтрованный словарь в CSV с таймкодами и контекстом или делайте полную резервную копию в JSON.",
        "flow.title": "Как вписать PolySub в 15 минут в день",
        "flow.1.t": "Откройте любое видео на YouTube",
        "flow.1.d": "Включите субтитры и активируйте PolySub прямо из панели плеера или меню расширения.",
        "flow.2.t": "Нажимайте на незнакомые слова",
        "flow.2.d": "Видео само встанет на паузу, пока вы смотрите перевод, слушаете произношение и сохраняете слово с примером.",
        "flow.3.t": "Повторяйте в дашборде",
        "flow.3.d": "Открывайте встроенный дашборд обучения, тренируйте карточки с горячими клавишами и закрепляйте лексику.",
        "priv.badge": "Приватность прежде всего",
        "priv.title": "Ваши данные остаются на вашем устройстве",
        "priv.lead": "У PolySub нет собственных серверов, аккаунтов и трекеров аналитики.",
        "priv.1.t": "Только локальное хранение",
        "priv.1.d": "Все сохранённые слова, история просмотров, статистика и настройки хранятся исключительно в chrome.storage.local.",
        "priv.2.t": "Защита API-ключей",
        "priv.2.d": "Если вы подключаете свой ключ DeepL, Gemini или OpenAI, он используется только для прямых HTTPS-запросов к выбранному сервису.",
        "priv.3.t": "Поддержка офлайн-ИИ",
        "priv.3.d": "Поддерживается встроенный в Chrome Translator API для перевода слов полностью без интернета.",
        "cta.title": "Готовы превратить YouTube в языковую лабораторию?",
        "cta.sub": "Установите PolySub за пару секунд — бесплатно, легко и для любых языков.",
        "cta.btn": "Открыть в Chrome Web Store",
    },
    uk: {
        "nav.demo": "Інтерактивне демо",
        "nav.features": "Можливості",
        "nav.workflow": "Як це працює",
        "nav.privacy": "Конфіденційність",
        "nav.install": "Встановити в Chrome",
        "hero.badge": "Розширення Chrome · Подвійні субтитри для YouTube",
        "hero.title": "Вивчайте мови природно під час перегляду YouTube",
        "hero.sub": "Подвійні субтитри з миттєвим перекладом слів і фраз, автопаузою при наведенні, озвученням і картками інтервального повторення — усе зберігається локально у браузері.",
        "hero.ctaPrimary": "Встановити в Chrome — Безкоштовно",
        "hero.ctaDemo": "Спробувати демо ↓",
        "hero.trust1": "✓ Без реєстрації",
        "hero.trust2": "✓ Словник 100% локально",
        "hero.trust3": "✓ Офлайн-ШІ Chrome та власні API",
        "stat.langs": "Підтримуваних мов",
        "stat.srs": "Інтервальне повторення",
        "stat.cloud": "Даних надсилається на сервери",
        "stat.export": "Експорт в Anki та бекап",
        "demo.title": "Інтерактивна пісочниця субтитрів",
        "demo.sub": "Натисніть на будь-яке слово в субтитрах нижче, щоб побачити контекстний переклад, початкову форму, послухати вимову та зберегти слово.",
        "demo.blur": "Приховувати переклад (аудіювання)",
        "demo.autopause": "Автопауза при перекладі",
        "demo.speak": "Озвучити",
        "demo.save": "У словник",
        "demo.saved": "Збережено ✓",
        "demo.savedTitle": "Збережено за сесію",
        "demo.savedHint": "Слова, які ви зберігаєте в плеєрі, одразу з'являються тут і готові до повторення.",
        "feat.title": "Усе необхідне для активного занурення в мову",
        "feat.sub": "Створено, щоб ви не відволікалися від відео та не перемикалися постійно у вкладку зі словником.",
        "feat.1.t": "Подвійні субтитри на YouTube",
        "feat.1.d": "Одночасний показ оригіналу й перекладу з гнучким налаштуванням шрифту, кольорів, фону та положення на екрані.",
        "feat.2.t": "Миттєвий переклад слів і фраз",
        "feat.2.d": "Натисніть або наведіть курсор на слово, щоб побачити переклад у контексті, початкову форму, частину мови та озвучення.",
        "feat.3.t": "Дашборд навчання та SM-2",
        "feat.3.d": "Повторюйте слова за розумними картками, відстежуйте серію днів і повертайтеся до точного моменту у відео.",
        "feat.4.t": "Режим тренування аудіювання",
        "feat.4.d": "Розмивайте рядок перекладу, щоб спочатку розуміти мову на слух, і відкривайте підказку одним кліком.",
        "feat.5.t": "Гнучкі джерела перекладу",
        "feat.5.d": "Доріжки YouTube, безкоштовні словники, вбудований офлайн-перекладач Chrome або ваш ключ DeepL, Gemini чи OpenAI.",
        "feat.6.t": "Експорт в Anki CSV та JSON",
        "feat.6.d": "Вивантажуйте відфільтрований словник у CSV із таймкодами й контекстом або робіть повну резервну копію в JSON.",
        "flow.title": "Як вписати PolySub у 15 хвилин на день",
        "flow.1.t": "Відкрийте будь-яке відео на YouTube",
        "flow.1.d": "Увімкніть субтитри та активуйте PolySub прямо з панелі плеєра або меню розширення.",
        "flow.2.t": "Натискайте на незнайомі слова",
        "flow.2.d": "Відео саме стане на паузу, поки ви дивитеся переклад, слухаєте вимову та зберігаєте слово з прикладом.",
        "flow.3.t": "Повторюйте в дашборді",
        "flow.3.d": "Відкривайте вбудований дашборд навчання, тренуйте картки з гарячими клавішами та закріплюйте лексику.",
        "priv.badge": "Приватність передусім",
        "priv.title": "Ваші дані залишаються на вашому пристрої",
        "priv.lead": "У PolySub немає власних серверів, акаунтів і трекерів аналітики.",
        "priv.1.t": "Лише локальне зберігання",
        "priv.1.d": "Усі збережені слова, історія переглядів, статистика та налаштування зберігаються виключно в chrome.storage.local.",
        "priv.2.t": "Захист API-ключів",
        "priv.2.d": "Якщо ви підключаєте власний ключ DeepL, Gemini або OpenAI, він використовується лише для прямих HTTPS-запитів до обраного сервісу.",
        "priv.3.t": "Підтримка офлайн-ШІ",
        "priv.3.d": "Підтримується вбудований у Chrome Translator API для перекладу слів повністю без інтернету.",
        "cta.title": "Готові перетворити YouTube на мовну лабораторію?",
        "cta.sub": "Встановіть PolySub за кілька секунд — безкоштовно, легко та для будь-яких мов.",
        "cta.btn": "Відкрити в Chrome Web Store",
    },
    sv: {
        "nav.demo": "Interaktiv demo",
        "nav.features": "Funktioner",
        "nav.workflow": "Hur det fungerar",
        "nav.privacy": "Integritet",
        "nav.install": "Lägg till i Chrome",
        "hero.badge": "Chrome-tillägg · Dubbla undertexter för YouTube",
        "hero.title": "Lär dig språk naturligt medan du tittar på YouTube",
        "hero.sub": "Dubbla undertexter med direkt översättning av ord och fraser, autopaus vid uppslag, uttal och flashcards med repetitionsintervall — lagrat lokalt i webbläsaren.",
        "hero.ctaPrimary": "Lägg till i Chrome — Gratis",
        "hero.ctaDemo": "Testa interaktiv demo ↓",
        "hero.trust1": "✓ Inget konto krävs",
        "hero.trust2": "✓ 100 % lokal ordlista",
        "hero.trust3": "✓ Chrome Offline AI & egna API-nycklar",
        "stat.langs": "Språk som stöds",
        "stat.srs": "Inbyggd repetition (SM-2)",
        "stat.cloud": "Data skickad till våra servrar",
        "stat.export": "Anki-export & säkerhetskopia",
        "demo.title": "Interaktiv sandlåda för undertexter",
        "demo.sub": "Klicka på valfritt ord i undertexterna nedan för att se översättning, grundform, uttal och spara ordet i din demo-ordlista.",
        "demo.blur": "Dölj översättning (hörförståelse)",
        "demo.autopause": "Autopaus vid uppslag",
        "demo.speak": "Uttala",
        "demo.save": "Spara ord",
        "demo.saved": "Sparat ✓",
        "demo.savedTitle": "Sparat under sessionen",
        "demo.savedHint": "Ord du sparar i spelaren visas direkt här och är redo för flashcards.",
        "feat.title": "Allt du behöver för aktiv språkinlärning med video",
        "feat.sub": "Utformat för att hålla fokus på videon utan att ständigt byta flik till en ordbok.",
        "feat.1.t": "Dubbla undertexter på YouTube",
        "feat.1.d": "Visa original och översättning samtidigt med full kontroll över teckenstorlek, färger, bakgrund och placering.",
        "feat.2.t": "Direkt uppslag av ord & fraser",
        "feat.2.d": "Klicka eller hovra över valfritt ord för kontextuell översättning, grundform, ordklass och uttal.",
        "feat.3.t": "Studieöversikt & SM-2-kort",
        "feat.3.d": "Repetera sparade ord med smarta flashcards, följ din studiesvit och hoppa tillbaka till rätt tidpunkt i videon.",
        "feat.4.t": "Hörförståelseläge",
        "feat.4.d": "Gör översättningsraden suddig så att öronen får jobba först, och visa betydelsen med ett klick vid behov.",
        "feat.5.t": "Flexibla översättningskällor",
        "feat.5.d": "Använd YouTube-spår, gratis ordböcker, Chromes inbyggda offline-AI eller egen nyckel för DeepL, Gemini eller OpenAI.",
        "feat.6.t": "Anki CSV & JSON-backup",
        "feat.6.d": "Exportera din filtrerade ordlista till CSV med tidskoder och exempelmeningar, eller spara en komplett JSON-kopia.",
        "flow.title": "Så passar PolySub in på 15 minuter om dagen",
        "flow.1.t": "Öppna valfri YouTube-video",
        "flow.1.d": "Slå på undertexter och aktivera PolySub direkt från spelaren eller tilläggsmenyn.",
        "flow.2.t": "Klicka på okända ord",
        "flow.2.d": "Videon pausas automatiskt medan du läser översättningen, lyssnar på uttalet och sparar ordet med sammanhang.",
        "flow.3.t": "Repetera i studieöversikten",
        "flow.3.d": "Öppna den inbyggda översikten för att träna flashcards med kortkommandon och befästa ordförrådet.",
        "priv.badge": "Integritet först",
        "priv.title": "Din data stannar på din enhet",
        "priv.lead": "PolySub har inga egna servrar, inga användarkonton och ingen spårning.",
        "priv.1.t": "Endast lokal lagring",
        "priv.1.d": "Alla sparade ord, visningshistorik, studiesviter och inställningar lagras enbart i chrome.storage.local.",
        "priv.2.t": "Skyddade API-nycklar",
        "priv.2.d": "Om du lägger till en egen nyckel för DeepL, Gemini eller OpenAI skickas den endast direkt via HTTPS till vald tjänst.",
        "priv.3.t": "Offline-AI som alternativ",
        "priv.3.d": "Stöder Chromes inbyggda Translator API så att du kan översätta ord helt offline.",
        "cta.title": "Redo att göra YouTube till ditt språklabb?",
        "cta.sub": "Installera PolySub på några sekunder — gratis, snabbt och byggt för flera språk.",
        "cta.btn": "Öppna i Chrome Web Store",
    },
};

const DEMO_CLIPS = [
    {
        id: "sv",
        label: "🇸🇪 Svenska",
        lang: "sv-SE",
        code: "sv",
        channel: "Svenska i Vardagen · 04:18",
        title: "Att fika i Uppsala — vardagliga uttryck",
        lines: [
            {
                time: "01:12 / 05:40",
                pct: 28,
                trans: {
                    en: "Shall we grab a coffee and a cinnamon bun before the lecture starts?",
                    ru: "Может, выпьем кофе с булочкой с корицей до начала лекции?",
                    uk: "Може, вип'ємо кави з булочкою з корицею до початку лекції?",
                    sv: "Ska vi ta en fika och en kanelbulle innan föreläsningen börjar?",
                },
                words: [
                    { w: "Ska", lemma: "skola", pos: "verb", tr: { en: "shall / will", ru: "собираться / буду", uk: "збиратися / буду", sv: "hjälpverb (framtid)" } },
                    { w: "vi", lemma: "vi", pos: "pron", tr: { en: "we", ru: "мы", uk: "ми", sv: "pronomen" } },
                    { w: "ta", lemma: "ta", pos: "verb", tr: { en: "take / have", ru: "взять / выпить", uk: "взяти / випити", sv: "gripa, dricka" } },
                    { w: "en", lemma: "en", pos: "art", tr: { en: "a / an", ru: "один (неизм. артикль)", uk: "один (артикль)", sv: "obestämd artikel" } },
                    { w: "fika", lemma: "fika", pos: "noun", tr: { en: "coffee & pastry break", ru: "перерыв на кофе со сладким", uk: "перерва на каву зі смаколиком", sv: "kaffepaus med tilltugg" } },
                    { w: "och", lemma: "och", pos: "conj", tr: { en: "and", ru: "и", uk: "і / та", sv: "konjunktion" } },
                    { w: "en", lemma: "en", pos: "art", tr: { en: "a / an", ru: "одна", uk: "одна", sv: "obestämd artikel" } },
                    { w: "kanelbulle", lemma: "kanelbulle", pos: "noun", tr: { en: "cinnamon bun", ru: "булочка с корицей", uk: "булочка з корицею", sv: "vetebulle med kanel" } },
                    { w: "innan", lemma: "innan", pos: "conj", tr: { en: "before", ru: "до того как / перед", uk: "перш ніж / до", sv: "före i tid" } },
                    { w: "föreläsningen", lemma: "föreläsning", pos: "noun", tr: { en: "the lecture", ru: "лекция", uk: "лекція", sv: "undervisning på högskola" } },
                    { w: "börjar?", lemma: "börja", pos: "verb", tr: { en: "starts / begins", ru: "начинается", uk: "починається", sv: "startar" } },
                ],
            },
            {
                time: "01:26 / 05:40",
                pct: 36,
                trans: {
                    en: "It actually helps a lot to listen to real conversations every single day.",
                    ru: "На самом деле очень помогает слушать живые разговоры каждый день.",
                    uk: "Насправді дуже допомагає слухати живі розмови щодня.",
                    sv: "Det hjälper faktiskt mycket att lyssna på riktiga samtal varje dag.",
                },
                words: [
                    { w: "Det", lemma: "det", pos: "pron", tr: { en: "it", ru: "это", uk: "це", sv: "pronomen" } },
                    { w: "hjälper", lemma: "hjälpa", pos: "verb", tr: { en: "helps", ru: "помогает", uk: "допомагає", sv: "underlättar" } },
                    { w: "faktiskt", lemma: "faktisk", pos: "adv", tr: { en: "actually / in fact", ru: "на самом деле / фактически", uk: "насправді / фактично", sv: "verkligen" } },
                    { w: "mycket", lemma: "mycket", pos: "adv", tr: { en: "a lot / much", ru: "много / сильно", uk: "багато / сильно", sv: "i hög grad" } },
                    { w: "att", lemma: "att", pos: "part", tr: { en: "to (infinitive)", ru: "частица инфинитива", uk: "частка інфінітива", sv: "infinitivmärke" } },
                    { w: "lyssna", lemma: "lyssna", pos: "verb", tr: { en: "listen", ru: "слушать", uk: "слухати", sv: "höra uppmärksamt" } },
                    { w: "på", lemma: "på", pos: "prep", tr: { en: "to / on", ru: "на / к", uk: "на / до", sv: "preposition" } },
                    { w: "riktiga", lemma: "riktig", pos: "adj", tr: { en: "real / genuine", ru: "настоящие / живые", uk: "справжні / живі", sv: "äkta" } },
                    { w: "samtal", lemma: "samtal", pos: "noun", tr: { en: "conversations", ru: "разговоры / беседы", uk: "розмови / бесіди", sv: "konversationer" } },
                    { w: "varje", lemma: "varje", pos: "pron", tr: { en: "every / each", ru: "каждый", uk: "кожний", sv: "varenda" } },
                    { w: "dag.", lemma: "dag", pos: "noun", tr: { en: "day", ru: "день", uk: "день", sv: "dygn" } },
                ],
            },
        ],
    },
    {
        id: "en",
        label: "🇬🇧 English",
        lang: "en-US",
        code: "en",
        channel: "Tech & Craft · 08:42",
        title: "Why building small tools makes you a better developer",
        lines: [
            {
                time: "02:15 / 11:04",
                pct: 42,
                trans: {
                    en: "Consistent practice beats passive tutorials whenever you build real projects.",
                    ru: "Регулярная практика побеждает пассивные туториалы, когда вы делаете реальные проекты.",
                    uk: "Регулярна практика перемагає пасивні туторіали, коли ви створюєте реальні проєкти.",
                    sv: "Regelbunden övning slår passiva guider när du bygger riktiga projekt.",
                },
                words: [
                    { w: "Consistent", lemma: "consistent", pos: "adj", tr: { en: "steady / regular", ru: "последовательная / регулярная", uk: "послідовна / регулярна", sv: "konsekvent" } },
                    { w: "practice", lemma: "practice", pos: "noun", tr: { en: "repeated exercise", ru: "практика", uk: "практика", sv: "övning" } },
                    { w: "beats", lemma: "beat", pos: "verb", tr: { en: "outperforms / defeats", ru: "побеждает / превосходит", uk: "перемагає / перевершує", sv: "slår" } },
                    { w: "passive", lemma: "passive", pos: "adj", tr: { en: "without active effort", ru: "пассивные", uk: "пасивні", sv: "passiva" } },
                    { w: "tutorials", lemma: "tutorial", pos: "noun", tr: { en: "step-by-step guides", ru: "обучающие ролики", uk: "навчальні відео", sv: "instruktionsvideor" } },
                    { w: "whenever", lemma: "whenever", pos: "conj", tr: { en: "every time that", ru: "всякий раз когда", uk: "щоразу коли", sv: "när helst" } },
                    { w: "you", lemma: "you", pos: "pron", tr: { en: "pronoun", ru: "вы / ты", uk: "ви / ти", sv: "du" } },
                    { w: "build", lemma: "build", pos: "verb", tr: { en: "create / construct", ru: "создаёте / строите", uk: "створюєте / будуєте", sv: "bygger" } },
                    { w: "real", lemma: "real", pos: "adj", tr: { en: "actual / genuine", ru: "реальные", uk: "реальні", sv: "riktiga" } },
                    { w: "projects.", lemma: "project", pos: "noun", tr: { en: "undertakings / apps", ru: "проекты", uk: "проєкти", sv: "projekt" } },
                ],
            },
        ],
    },
    {
        id: "de",
        label: "🇩🇪 Deutsch",
        lang: "de-DE",
        code: "de",
        channel: "Alltag & Wissen · 06:10",
        title: "Wie man neue Wörter im Kontext behält",
        lines: [
            {
                time: "03:04 / 09:20",
                pct: 55,
                trans: {
                    en: "New vocabulary sticks much faster when you connect it to a vivid scene.",
                    ru: "Новая лексика запоминается гораздо быстрее, когда вы связываете её с живой сценой.",
                    uk: "Нова лексика запам'ятовується набагато швидше, коли ви пов'язуєте її з живою сценою.",
                    sv: "Nya ord fastnar mycket snabbare när du kopplar dem till en tydlig scen.",
                },
                words: [
                    { w: "Neue", lemma: "neu", pos: "adj", tr: { en: "new", ru: "новая", uk: "нова", sv: "nya" } },
                    { w: "Wörter", lemma: "Wort", pos: "noun", tr: { en: "words", ru: "слова", uk: "слова", sv: "ord" } },
                    { w: "bleiben", lemma: "bleiben", pos: "verb", tr: { en: "stay / stick", ru: "остаются / запоминаются", uk: "залишаються / запам'ятовуються", sv: "stannar kvar" } },
                    { w: "viel", lemma: "viel", pos: "adv", tr: { en: "much", ru: "гораздо / намного", uk: "набагато", sv: "mycket" } },
                    { w: "schneller", lemma: "schnell", pos: "adv", tr: { en: "faster", ru: "быстрее", uk: "швидше", sv: "snabbare" } },
                    { w: "im", lemma: "in + dem", pos: "prep", tr: { en: "in the", ru: "в", uk: "у / в", sv: "i" } },
                    { w: "Gedächtnis.", lemma: "Gedächtnis", pos: "noun", tr: { en: "memory", ru: "память", uk: "пам'ять", sv: "minnet" } },
                ],
            },
        ],
    },
    {
        id: "es",
        label: "🇪🇸 Español",
        lang: "es-ES",
        code: "es",
        channel: "Viajes y Cultura · 05:02",
        title: "Un paseo por el mercado local por la mañana",
        lines: [
            {
                time: "01:48 / 07:30",
                pct: 31,
                trans: {
                    en: "Fresh fruit and warm bread fill the whole square with an amazing aroma.",
                    ru: "Свежие фрукты и тёплый хлеб наполняют всю площадь потрясающим ароматом.",
                    uk: "Свіжі фрукти й теплий хліб наповнюють усю площу неймовірним ароматом.",
                    sv: "Färsk frukt och varmt bröd fyller hela torget med en fantastisk doft.",
                },
                words: [
                    { w: "La", lemma: "el", pos: "art", tr: { en: "the", ru: "определённый артикль", uk: "означений артикль", sv: "bestämd artikel" } },
                    { w: "fruta", lemma: "fruta", pos: "noun", tr: { en: "fruit", ru: "фрукты", uk: "фрукти", sv: "frukt" } },
                    { w: "fresca", lemma: "fresco", pos: "adj", tr: { en: "fresh", ru: "свежие", uk: "свіжі", sv: "färsk" } },
                    { w: "llena", lemma: "llenar", pos: "verb", tr: { en: "fills", ru: "наполняет", uk: "наповнює", sv: "fyller" } },
                    { w: "toda", lemma: "todo", pos: "adj", tr: { en: "the whole", ru: "всю", uk: "усю", sv: "hela" } },
                    { w: "la", lemma: "el", pos: "art", tr: { en: "the", ru: "артикль", uk: "артикль", sv: "den" } },
                    { w: "plaza.", lemma: "plaza", pos: "noun", tr: { en: "square / plaza", ru: "площадь", uk: "площа", sv: "torget" } },
                ],
            },
        ],
    },
];

const $ = (id) => document.getElementById(id);

let uiLang = "en";
let clipIndex = 0;
let lineIndex = 0;
let isPlaying = true;
let activeWordObj = null;
const savedSessionWords = [];

function t(key) {
    const dict = I18N[uiLang] || I18N.en;
    return dict[key] || I18N.en[key] || key;
}

function applyI18n() {
    document.documentElement.lang = uiLang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        el.textContent = t(el.dataset.i18n);
    });
    renderDemo();
    renderSavedList();
}

function speak(text, locale) {
    if (!text || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = locale || "en-US";
    window.speechSynthesis.speak(u);
}

function setPlaying(next) {
    isPlaying = next;
    $("demoPlayBtn").textContent = isPlaying ? "⏸" : "▶";
    $("videoWave").classList.toggle("paused", !isPlaying);
}

function renderPresets() {
    const host = $("demoPresets");
    host.textContent = "";
    DEMO_CLIPS.forEach((clip, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `preset-btn${idx === clipIndex ? " active" : ""}`;
        btn.textContent = clip.label;
        btn.addEventListener("click", () => {
            clipIndex = idx;
            lineIndex = 0;
            activeWordObj = null;
            $("wordPopover").hidden = true;
            setPlaying(true);
            renderPresets();
            renderDemo();
        });
        host.appendChild(btn);
    });
}

function openWordPopover(wordItem, wordBtn) {
    const clip = DEMO_CLIPS[clipIndex];
    activeWordObj = { ...wordItem, langCode: clip.code, locale: clip.lang };

    document.querySelectorAll(".sub-word").forEach((b) => b.classList.remove("active"));
    if (wordBtn) wordBtn.classList.add("active");

    if ($("demoAutoPauseToggle").checked) {
        setPlaying(false);
    }

    const cleanWord = wordItem.w.replace(/[.,!?¿¡;:«»"]/g, "");
    $("popWord").textContent = cleanWord;
    $("popPos").textContent = wordItem.pos;
    $("popTrans").textContent = wordItem.tr[uiLang] || wordItem.tr.en;
    $("popLemma").textContent = wordItem.lemma && wordItem.lemma.toLowerCase() !== cleanWord.toLowerCase()
        ? `Base: ${wordItem.lemma}`
        : "";

    const alreadySaved = savedSessionWords.some(
        (s) => s.word.toLowerCase() === cleanWord.toLowerCase() && s.lang === clip.code
    );
    const saveBtn = $("popSaveBtn");
    saveBtn.textContent = alreadySaved ? t("demo.saved") : `★ ${t("demo.save")}`;
    saveBtn.disabled = alreadySaved;

    $("wordPopover").hidden = false;
}

function renderDemo() {
    const clip = DEMO_CLIPS[clipIndex];
    const line = clip.lines[lineIndex] || clip.lines[0];

    $("demoVideoChannel").textContent = clip.channel;
    $("demoVideoTitle").textContent = clip.title;
    $("demoTimeBadge").textContent = line.time;
    $("demoProgressFill").style.width = `${line.pct}%`;

    const origHost = $("subOrigLine");
    origHost.textContent = "";
    line.words.forEach((wordItem) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sub-word";
        btn.textContent = wordItem.w;
        btn.addEventListener("click", () => openWordPopover(wordItem, btn));
        origHost.appendChild(btn);
    });

    const transEl = $("subTransLine");
    transEl.textContent = line.trans[uiLang] || line.trans.en;
    transEl.classList.toggle("blurred", $("demoBlurToggle").checked);
    transEl.classList.remove("revealed");
}

function renderSavedList() {
    $("demoSavedCount").textContent = String(savedSessionWords.length);
    const host = $("demoSavedList");
    host.textContent = "";

    savedSessionWords.forEach((item) => {
        const row = document.createElement("div");
        row.className = "dv-item";

        const left = document.createElement("div");
        const w = document.createElement("div");
        w.className = "dv-word";
        w.textContent = item.word;
        const tr = document.createElement("div");
        tr.className = "dv-trans";
        tr.textContent = item.translation;
        left.append(w, tr);

        const right = document.createElement("div");
        right.style.display = "flex";
        right.style.alignItems = "center";
        right.style.gap = "6px";

        const tag = document.createElement("span");
        tag.className = "dv-tag";
        tag.textContent = item.lang;

        const spk = document.createElement("button");
        spk.type = "button";
        spk.className = "ctrl-btn";
        spk.textContent = "🔊";
        spk.addEventListener("click", () => speak(item.word, item.locale));

        right.append(tag, spk);
        row.append(left, right);
        host.appendChild(row);
    });
}

// Event bindings
$("langSelect").addEventListener("change", (e) => {
    uiLang = e.target.value;
    applyI18n();
});

$("themeBtn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    $("themeBtn").textContent = next === "light" ? "🌙" : "☀️";
});

$("demoBlurToggle").addEventListener("change", () => {
    $("subTransLine").classList.toggle("blurred", $("demoBlurToggle").checked);
    $("subTransLine").classList.remove("revealed");
});

$("subTransLine").addEventListener("click", () => {
    if ($("demoBlurToggle").checked) {
        $("subTransLine").classList.toggle("revealed");
    }
});

$("demoPlayBtn").addEventListener("click", () => setPlaying(!isPlaying));

$("demoPrevBtn").addEventListener("click", () => {
    const clip = DEMO_CLIPS[clipIndex];
    lineIndex = (lineIndex - 1 + clip.lines.length) % clip.lines.length;
    $("wordPopover").hidden = true;
    renderDemo();
});

$("demoNextBtn").addEventListener("click", () => {
    const clip = DEMO_CLIPS[clipIndex];
    lineIndex = (lineIndex + 1) % clip.lines.length;
    $("wordPopover").hidden = true;
    renderDemo();
});

$("popClose").addEventListener("click", () => {
    $("wordPopover").hidden = true;
    document.querySelectorAll(".sub-word").forEach((b) => b.classList.remove("active"));
});

$("popSpeakBtn").addEventListener("click", () => {
    if (!activeWordObj) return;
    const cleanWord = activeWordObj.w.replace(/[.,!?¿¡;:«»"]/g, "");
    speak(cleanWord, activeWordObj.locale);
});

$("popSaveBtn").addEventListener("click", () => {
    if (!activeWordObj) return;
    const cleanWord = activeWordObj.w.replace(/[.,!?¿¡;:«»"]/g, "");
    const exists = savedSessionWords.some(
        (s) => s.word.toLowerCase() === cleanWord.toLowerCase() && s.lang === activeWordObj.langCode
    );
    if (!exists) {
        savedSessionWords.unshift({
            word: cleanWord,
            translation: activeWordObj.tr[uiLang] || activeWordObj.tr.en,
            lang: activeWordObj.langCode,
            locale: activeWordObj.locale,
        });
        renderSavedList();
    }
    $("popSaveBtn").textContent = t("demo.saved");
    $("popSaveBtn").disabled = true;
});

// Init
const navLang = (navigator.language || "en").toLowerCase().split("-")[0];
if (["en", "ru", "uk", "sv"].includes(navLang)) {
    uiLang = navLang;
    $("langSelect").value = uiLang;
}
renderPresets();
applyI18n();
