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
    "demo.phrase": "Phrase",
    "demo.glossary": "Glossary",
        "demo.saved": "Saved ✓",
        "demo.hover": "Open card on hover",
        "demo.play": "Play / Pause",
        "demo.prev": "Previous line",
        "demo.next": "Next line",
        "demo.close": "Close",
        "demo.seek": "Seek",
        "credit.made": "Made by",
        "demo.base": "Base form",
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
        "flow.title": "How UnderSub fits into 15 minutes a day",
        "flow.1.t": "Open any YouTube video",
        "flow.1.d": "Turn on captions and enable UnderSub directly from the player bar or extension popup.",
        "flow.2.t": "Click unfamiliar words",
        "flow.2.d": "The video pauses automatically while you inspect the translation, listen to pronunciation, and save the word with its sentence context.",
        "flow.3.t": "Review in Dashboard",
        "flow.3.d": "Open the built-in Learning Dashboard to practice due flashcards with keyboard shortcuts and lock new vocabulary into long-term memory.",
        "priv.badge": "Privacy First",
        "priv.title": "Your data stays on your device",
        "priv.lead": "UnderSub has no backend servers, no user accounts, and no analytics trackers.",
        "priv.1.t": "Local-Only Storage",
        "priv.1.d": "All saved words, watch history, study streaks, and settings are stored exclusively in your browser's local storage (chrome.storage.local).",
        "priv.2.t": "Protected API Keys",
        "priv.2.d": "If you add your own DeepL, Gemini, or OpenAI key, it never leaves your browser except in direct HTTPS requests to that provider.",
        "priv.3.t": "Offline AI Option",
        "priv.3.d": "Supports Chrome's on-device Translator API so you can translate words completely offline without network requests.",
        "cta.title": "Ready to turn YouTube into your language lab?",
        "cta.sub": "Install UnderSub in seconds — free, lightweight, and open for multi-language learners.",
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
    "demo.phrase": "Фразу",
    "demo.glossary": "Глоссарий",
        "demo.saved": "Сохранено ✓",
        "demo.hover": "Открывать карточку при наведении",
        "demo.play": "Пуск / Пауза",
        "demo.prev": "Предыдущая строка",
        "demo.next": "Следующая строка",
        "demo.close": "Закрыть",
        "demo.seek": "Перемотка",
        "credit.made": "Сделал",
        "demo.base": "Начальная форма",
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
        "flow.title": "Как вписать UnderSub в 15 минут в день",
        "flow.1.t": "Откройте любое видео на YouTube",
        "flow.1.d": "Включите субтитры и активируйте UnderSub прямо из панели плеера или меню расширения.",
        "flow.2.t": "Нажимайте на незнакомые слова",
        "flow.2.d": "Видео само встанет на паузу, пока вы смотрите перевод, слушаете произношение и сохраняете слово с примером.",
        "flow.3.t": "Повторяйте в дашборде",
        "flow.3.d": "Открывайте встроенный дашборд обучения, тренируйте карточки с горячими клавишами и закрепляйте лексику.",
        "priv.badge": "Приватность прежде всего",
        "priv.title": "Ваши данные остаются на вашем устройстве",
        "priv.lead": "У UnderSub нет собственных серверов, аккаунтов и трекеров аналитики.",
        "priv.1.t": "Только локальное хранение",
        "priv.1.d": "Все сохранённые слова, история просмотров, статистика и настройки хранятся исключительно в chrome.storage.local.",
        "priv.2.t": "Защита API-ключей",
        "priv.2.d": "Если вы подключаете свой ключ DeepL, Gemini или OpenAI, он используется только для прямых HTTPS-запросов к выбранному сервису.",
        "priv.3.t": "Поддержка офлайн-ИИ",
        "priv.3.d": "Поддерживается встроенный в Chrome Translator API для перевода слов полностью без интернета.",
        "cta.title": "Готовы превратить YouTube в языковую лабораторию?",
        "cta.sub": "Установите UnderSub за пару секунд — бесплатно, легко и для любых языков.",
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
    "demo.phrase": "Фразу",
    "demo.glossary": "Глосарій",
        "demo.saved": "Збережено ✓",
        "demo.hover": "Відкривати картку при наведенні",
        "demo.play": "Пуск / Пауза",
        "demo.prev": "Попередній рядок",
        "demo.next": "Наступний рядок",
        "demo.close": "Закрити",
        "demo.seek": "Перемотування",
        "credit.made": "Створив",
        "demo.base": "Початкова форма",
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
        "flow.title": "Як вписати UnderSub у 15 хвилин на день",
        "flow.1.t": "Відкрийте будь-яке відео на YouTube",
        "flow.1.d": "Увімкніть субтитри та активуйте UnderSub прямо з панелі плеєра або меню розширення.",
        "flow.2.t": "Натискайте на незнайомі слова",
        "flow.2.d": "Відео саме стане на паузу, поки ви дивитеся переклад, слухаєте вимову та зберігаєте слово з прикладом.",
        "flow.3.t": "Повторюйте в дашборді",
        "flow.3.d": "Відкривайте вбудований дашборд навчання, тренуйте картки з гарячими клавішами та закріплюйте лексику.",
        "priv.badge": "Приватність передусім",
        "priv.title": "Ваші дані залишаються на вашому пристрої",
        "priv.lead": "У UnderSub немає власних серверів, акаунтів і трекерів аналітики.",
        "priv.1.t": "Лише локальне зберігання",
        "priv.1.d": "Усі збережені слова, історія переглядів, статистика та налаштування зберігаються виключно в chrome.storage.local.",
        "priv.2.t": "Захист API-ключів",
        "priv.2.d": "Якщо ви підключаєте власний ключ DeepL, Gemini або OpenAI, він використовується лише для прямих HTTPS-запитів до обраного сервісу.",
        "priv.3.t": "Підтримка офлайн-ШІ",
        "priv.3.d": "Підтримується вбудований у Chrome Translator API для перекладу слів повністю без інтернету.",
        "cta.title": "Готові перетворити YouTube на мовну лабораторію?",
        "cta.sub": "Встановіть UnderSub за кілька секунд — безкоштовно, легко та для будь-яких мов.",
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
    "demo.phrase": "Frasen",
    "demo.glossary": "Ordlista",
        "demo.saved": "Sparat ✓",
        "demo.hover": "Öppna kort vid hovring",
        "demo.play": "Spela / Pausa",
        "demo.prev": "Föregående rad",
        "demo.next": "Nästa rad",
        "demo.close": "Stäng",
        "demo.seek": "Spola",
        "credit.made": "Skapad av",
        "demo.base": "Grundform",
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
        "flow.title": "Så passar UnderSub in på 15 minuter om dagen",
        "flow.1.t": "Öppna valfri YouTube-video",
        "flow.1.d": "Slå på undertexter och aktivera UnderSub direkt från spelaren eller tilläggsmenyn.",
        "flow.2.t": "Klicka på okända ord",
        "flow.2.d": "Videon pausas automatiskt medan du läser översättningen, lyssnar på uttalet och sparar ordet med sammanhang.",
        "flow.3.t": "Repetera i studieöversikten",
        "flow.3.d": "Öppna den inbyggda översikten för att träna flashcards med kortkommandon och befästa ordförrådet.",
        "priv.badge": "Integritet först",
        "priv.title": "Din data stannar på din enhet",
        "priv.lead": "UnderSub har inga egna servrar, inga användarkonton och ingen spårning.",
        "priv.1.t": "Endast lokal lagring",
        "priv.1.d": "Alla sparade ord, visningshistorik, studiesviter och inställningar lagras enbart i chrome.storage.local.",
        "priv.2.t": "Skyddade API-nycklar",
        "priv.2.d": "Om du lägger till en egen nyckel för DeepL, Gemini eller OpenAI skickas den endast direkt via HTTPS till vald tjänst.",
        "priv.3.t": "Offline-AI som alternativ",
        "priv.3.d": "Stöder Chromes inbyggda Translator API så att du kan översätta ord helt offline.",
        "cta.title": "Redo att göra YouTube till ditt språklabb?",
        "cta.sub": "Installera UnderSub på några sekunder — gratis, snabbt och byggt för flera språk.",
        "cta.btn": "Öppna i Chrome Web Store",
    },
};

// Слово: W(слово, начальная форма, часть речи, [en, ru, uk, sv], англ. определение)
const W = (w, lemma, pos, tr, gloss) => ({ w, lemma, pos, tr: { en: tr[0], ru: tr[1], uk: tr[2], sv: tr[3] }, gloss: gloss || "" });
// Строка субтитров: начало (сек), перевод [en, ru, uk, sv], слова
const LINE = (start, trans, words) => ({ start, trans: { en: trans[0], ru: trans[1], uk: trans[2], sv: trans[3] }, words });

const DEMO_CLIPS = [
    {
        id: "sv", label: "🇸🇪 Svenska", lang: "sv-SE", code: "sv", dur: 340,
        channel: "Svenska i Vardagen · 04:18", title: "Att fika i Uppsala — vardagliga uttryck",
        lines: [
            LINE(72, [
                "Shall we grab a coffee and a cinnamon bun before the lecture starts?",
                "Может, выпьем кофе с булочкой с корицей до начала лекции?",
                "Може, вип'ємо кави з булочкою з корицею до початку лекції?",
                "Ska vi ta en fika och en kanelbulle innan föreläsningen börjar?",
            ], [
                W("Ska", "skola", "verb", ["shall / will", "собираться / буду", "збиратися / буду", "hjälpverb (framtid)"], "to be going to; shall"),
                W("vi", "vi", "pron", ["we", "мы", "ми", "pronomen"], "we"),
                W("ta", "ta", "verb", ["take / have", "взять / выпить", "взяти / випити", "gripa, dricka"], "to take; to have (food or drink)"),
                W("en", "en", "art", ["a / an", "один (неизм. артикль)", "один (артикль)", "obestämd artikel"], "a, an (common gender)"),
                W("fika", "fika", "noun", ["coffee & pastry break", "перерыв на кофе со сладким", "перерва на каву зі смаколиком", "kaffepaus med tilltugg"], "a social break with coffee and something sweet"),
                W("och", "och", "conj", ["and", "и", "і / та", "konjunktion"], "and"),
                W("en", "en", "art", ["a / an", "одна", "одна", "obestämd artikel"], "a, an (common gender)"),
                W("kanelbulle", "kanelbulle", "noun", ["cinnamon bun", "булочка с корицей", "булочка з корицею", "vetebulle med kanel"], "a sweet roll flavoured with cinnamon"),
                W("innan", "innan", "conj", ["before", "до того как / перед", "перш ніж / до", "före i tid"], "before"),
                W("föreläsningen", "föreläsning", "noun", ["the lecture", "лекция", "лекція", "undervisning på högskola"], "a talk given to a class of students"),
                W("börjar?", "börja", "verb", ["starts / begins", "начинается", "починається", "startar"], "to begin, to start"),
            ]),
            LINE(80, [
                "It actually helps a lot to listen to real conversations every single day.",
                "На самом деле очень помогает слушать живые разговоры каждый день.",
                "Насправді дуже допомагає слухати живі розмови щодня.",
                "Det hjälper faktiskt mycket att lyssna på riktiga samtal varje dag.",
            ], [
                W("Det", "det", "pron", ["it", "это", "це", "pronomen"], "it, that"),
                W("hjälper", "hjälpa", "verb", ["helps", "помогает", "допомагає", "underlättar"], "to help, to assist"),
                W("faktiskt", "faktisk", "adv", ["actually / in fact", "на самом деле / фактически", "насправді / фактично", "verkligen"], "in fact, actually"),
                W("mycket", "mycket", "adv", ["a lot / much", "много / сильно", "багато / сильно", "i hög grad"], "much, a lot"),
                W("att", "att", "part", ["to (infinitive)", "частица инфинитива", "частка інфінітива", "infinitivmärke"], "to (marks the infinitive)"),
                W("lyssna", "lyssna", "verb", ["listen", "слушать", "слухати", "höra uppmärksamt"], "to listen"),
                W("på", "på", "prep", ["to / on", "на / к", "на / до", "preposition"], "on, at; to (after 'lyssna')"),
                W("riktiga", "riktig", "adj", ["real / genuine", "настоящие / живые", "справжні / живі", "äkta"], "real, genuine"),
                W("samtal", "samtal", "noun", ["conversations", "разговоры / беседы", "розмови / бесіди", "konversationer"], "a conversation"),
                W("varje", "varje", "pron", ["every / each", "каждый", "кожний", "varenda"], "each, every"),
                W("dag.", "dag", "noun", ["day", "день", "день", "dygn"], "day"),
            ]),
            LINE(88, [
                "In Sweden, fika is an important part of everyday life.",
                "В Швеции фика — важная часть повседневной жизни.",
                "У Швеції фіка — важлива частина повсякденного життя.",
                "I Sverige är fika en viktig del av vardagen.",
            ], [
                W("I", "i", "prep", ["in", "в", "в / у", "på plats"], "in, inside (a place or time)"),
                W("Sverige", "Sverige", "noun", ["Sweden", "Швеция", "Швеція", "land i Norden"], "a country in northern Europe"),
                W("är", "vara", "verb", ["is / are", "есть / является", "є / це", "presens av «vara»"], "present tense of 'vara': to be"),
                W("fika", "fika", "noun", ["coffee & pastry break", "перерыв на кофе со сладким", "перерва на каву зі смаколиком", "kaffepaus med tilltugg"], "a social break with coffee and something sweet"),
                W("en", "en", "art", ["a / an", "один (артикль)", "один (артикль)", "obestämd artikel"], "a, an (common gender)"),
                W("viktig", "viktig", "adj", ["important", "важная", "важлива", "betydelsefull"], "important, significant"),
                W("del", "del", "noun", ["part", "часть", "частина", "andel"], "a part, a portion"),
                W("av", "av", "prep", ["of", "из / от", "з / від", "ursprung, ägare"], "of, by, off"),
                W("vardagen.", "vardag", "noun", ["everyday life", "повседневная жизнь", "повсякденне життя", "vanlig dag"], "an ordinary weekday; everyday life"),
            ]),
            LINE(96, [
                "Do you want coffee or tea with the cake?",
                "Хочешь кофе или чай к пирожному?",
                "Хочеш каву чи чай до тістечка?",
                "Vill du ha kaffe eller te till kakan?",
            ], [
                W("Vill", "vilja", "verb", ["want", "хочешь", "хочеш", "önska"], "to want, to wish"),
                W("du", "du", "pron", ["you", "ты", "ти", "andra person"], "you (singular)"),
                W("ha", "ha", "verb", ["have", "иметь / взять", "мати / взяти", "äga"], "to have"),
                W("kaffe", "kaffe", "noun", ["coffee", "кофе", "кава", "varm dryck"], "a hot drink made from roasted beans"),
                W("eller", "eller", "conj", ["or", "или", "або", "alternativ"], "or"),
                W("te", "te", "noun", ["tea", "чай", "чай", "varm dryck"], "a hot drink made by steeping leaves"),
                W("till", "till", "prep", ["with / to", "к / до", "до / з", "mot, för"], "to, toward; here: with"),
                W("kakan?", "kaka", "noun", ["the cake / biscuit", "пирожное / печенье", "тістечко / печиво", "bakverk"], "a baked sweet treat"),
            ]),
        ],
    },
    {
        id: "en", label: "🇬🇧 English", lang: "en-US", code: "en", dur: 664,
        channel: "Tech & Craft · 08:42", title: "Why building small tools makes you a better developer",
        lines: [
            LINE(135, [
                "Consistent practice beats passive tutorials whenever you build real projects.",
                "Регулярная практика побеждает пассивные туториалы, когда вы делаете реальные проекты.",
                "Регулярна практика перемагає пасивні туторіали, коли ви створюєте реальні проєкти.",
                "Regelbunden övning slår passiva guider när du bygger riktiga projekt.",
            ], [
                W("Consistent", "consistent", "adj", ["steady / regular", "последовательная / регулярная", "послідовна / регулярна", "konsekvent"]),
                W("practice", "practice", "noun", ["repeated exercise", "практика", "практика", "övning"]),
                W("beats", "beat", "verb", ["outperforms / defeats", "побеждает / превосходит", "перемагає / перевершує", "slår"]),
                W("passive", "passive", "adj", ["without active effort", "пассивные", "пасивні", "passiva"]),
                W("tutorials", "tutorial", "noun", ["step-by-step guides", "обучающие ролики", "навчальні відео", "instruktionsvideor"]),
                W("whenever", "whenever", "conj", ["every time that", "всякий раз когда", "щоразу коли", "när helst"]),
                W("you", "you", "pron", ["pronoun", "вы / ты", "ви / ти", "du"]),
                W("build", "build", "verb", ["create / construct", "создаёте / строите", "створюєте / будуєте", "bygger"]),
                W("real", "real", "adj", ["actual / genuine", "реальные", "реальні", "riktiga"]),
                W("projects.", "project", "noun", ["undertakings / apps", "проекты", "проєкти", "projekt"]),
            ]),
            LINE(143, [
                "Every small tool you ship teaches you something new.",
                "Каждый небольшой инструмент, который вы выпускаете, учит вас чему-то новому.",
                "Кожен невеликий інструмент, який ви випускаєте, навчає вас чогось нового.",
                "Varje litet verktyg du släpper lär dig något nytt.",
            ], [
                W("Every", "every", "pron", ["each one", "каждый", "кожен", "varje"]),
                W("small", "small", "adj", ["little / compact", "небольшой", "невеликий", "liten"]),
                W("tool", "tool", "noun", ["instrument / utility", "инструмент", "інструмент", "verktyg"]),
                W("you", "you", "pron", ["pronoun", "вы / ты", "ви / ти", "du"]),
                W("ship", "ship", "verb", ["release / deliver", "выпускаете / отправляете", "випускаєте / відправляєте", "släpper / levererar"]),
                W("teaches", "teach", "verb", ["instructs", "учит", "навчає", "lär"]),
                W("something", "something", "pron", ["some thing", "что-то", "щось", "något"]),
                W("new.", "new", "adj", ["not seen before", "новому", "нового", "nytt"]),
            ]),
            LINE(151, [
                "Start with a tiny problem and solve it completely.",
                "Начните с крошечной задачи и решите её полностью.",
                "Почніть із крихітної задачі й розв'яжіть її повністю.",
                "Börja med ett litet problem och lös det helt.",
            ], [
                W("Start", "start", "verb", ["begin", "начните", "почніть", "börja"]),
                W("with", "with", "prep", ["using / from", "с / из", "з / із", "med"]),
                W("a", "a", "art", ["one", "один (артикль)", "один (артикль)", "ett"]),
                W("tiny", "tiny", "adj", ["very small", "крошечный", "крихітний", "pytteliten"]),
                W("problem", "problem", "noun", ["challenge / task", "задача / проблема", "задача / проблема", "problem"]),
                W("and", "and", "conj", ["plus", "и", "і / й", "och"]),
                W("solve", "solve", "verb", ["figure out", "решите", "розв'яжіть", "lös"]),
                W("it", "it", "pron", ["that thing", "её / это", "її / це", "det"]),
                W("completely.", "completely", "adv", ["fully / entirely", "полностью", "повністю", "helt"]),
            ]),
        ],
    },
    {
        id: "de", label: "🇩🇪 Deutsch", lang: "de-DE", code: "de", dur: 560,
        channel: "Alltag & Wissen · 06:10", title: "Wie man neue Wörter im Kontext behält",
        lines: [
            LINE(184, [
                "New words stay in your memory much faster.",
                "Новые слова запоминаются гораздо быстрее.",
                "Нові слова запам'ятовуються набагато швидше.",
                "Nya ord fastnar i minnet mycket snabbare.",
            ], [
                W("Neue", "neu", "adj", ["new", "новые", "нові", "nya"], "new, recent"),
                W("Wörter", "Wort", "noun", ["words", "слова", "слова", "ord"], "a word (plural: Wörter)"),
                W("bleiben", "bleiben", "verb", ["stay / stick", "остаются / запоминаются", "залишаються / запам'ятовуються", "stannar kvar"], "to stay, to remain"),
                W("viel", "viel", "adv", ["much", "гораздо / намного", "набагато", "mycket"], "much, a lot"),
                W("schneller", "schnell", "adv", ["faster", "быстрее", "швидше", "snabbare"], "faster (comparative of 'schnell')"),
                W("im", "in + dem", "prep", ["in the", "в", "у / в", "i"], "in the (contraction of 'in dem')"),
                W("Gedächtnis.", "Gedächtnis", "noun", ["memory", "память", "пам'ять", "minnet"], "memory; the ability to remember"),
            ]),
            LINE(192, [
                "Repetition is the key to learning.",
                "Повторение — ключ к обучению.",
                "Повторення — ключ до навчання.",
                "Repetition är nyckeln till lärande.",
            ], [
                W("Wiederholung", "Wiederholung", "noun", ["repetition", "повторение", "повторення", "upprepning"], "doing or saying something again"),
                W("ist", "sein", "verb", ["is", "есть", "є", "är"], "to be (3rd person singular)"),
                W("der", "der", "art", ["the", "определённый артикль", "означений артикль", "bestämd artikel"], "the (masculine, nominative)"),
                W("Schlüssel", "Schlüssel", "noun", ["key", "ключ", "ключ", "nyckel"], "a key; something that opens a lock"),
                W("zum", "zu + dem", "prep", ["to the", "к / для", "до / для", "till"], "to the (contraction of 'zu dem')"),
                W("Lernen.", "Lernen", "noun", ["learning", "обучение", "навчання", "inlärning"], "learning; the act of studying"),
            ]),
            LINE(200, [
                "Write the sentence down and say it out loud.",
                "Запиши предложение и произнеси его вслух.",
                "Запиши речення й вимов його вголос.",
                "Skriv upp meningen och säg den högt.",
            ], [
                W("Schreib", "schreiben", "verb", ["write", "пиши", "пиши", "skriv"], "to write"),
                W("dir", "du", "pron", ["for yourself", "себе", "собі", "åt dig"], "to you (dative of 'du')"),
                W("den", "der", "art", ["the", "артикль", "артикль", "bestämd artikel"], "the (masculine, accusative)"),
                W("Satz", "Satz", "noun", ["sentence", "предложение", "речення", "mening"], "a sentence"),
                W("auf", "auf", "part", ["down (verb prefix)", "(отделяемая приставка)", "(відокремлюваний префікс)", "upp (verbpartikel)"], "up, on; part of 'aufschreiben'"),
                W("und", "und", "conj", ["and", "и", "і / та", "och"], "and"),
                W("sprich", "sprechen", "verb", ["speak / say", "произнеси", "вимов", "säg"], "to speak, to talk"),
                W("ihn", "er", "pron", ["him / it", "его", "його", "honom / den"], "him, it (accusative of 'er')"),
                W("laut.", "laut", "adv", ["loudly", "вслух / громко", "вголос / голосно", "högt"], "loud; aloud"),
            ]),
        ],
    },
    {
        id: "es", label: "🇪🇸 Español", lang: "es-ES", code: "es", dur: 450,
        channel: "Viajes y Cultura · 05:02", title: "Un paseo por el mercado local por la mañana",
        lines: [
            LINE(108, [
                "Fresh fruit fills the whole square.",
                "Свежие фрукты наполняют всю площадь.",
                "Свіжі фрукти наповнюють усю площу.",
                "Färsk frukt fyller hela torget.",
            ], [
                W("La", "el", "art", ["the", "определённый артикль", "означений артикль", "bestämd artikel"], "the (feminine singular)"),
                W("fruta", "fruta", "noun", ["fruit", "фрукты", "фрукти", "frukt"], "fruit"),
                W("fresca", "fresco", "adj", ["fresh", "свежие", "свіжі", "färsk"], "fresh, cool"),
                W("llena", "llenar", "verb", ["fills", "наполняет", "наповнює", "fyller"], "to fill"),
                W("toda", "todo", "adj", ["the whole", "всю", "усю", "hela"], "all, whole"),
                W("la", "el", "art", ["the", "артикль", "артикль", "den"], "the (feminine singular)"),
                W("plaza.", "plaza", "noun", ["square / plaza", "площадь", "площа", "torget"], "a public square"),
            ]),
            LINE(116, [
                "The vendors greet everyone with a smile.",
                "Продавцы приветствуют всех с улыбкой.",
                "Продавці вітають усіх з усмішкою.",
                "Försäljarna hälsar på alla med ett leende.",
            ], [
                W("Los", "el", "art", ["the", "артикль (мн. ч.)", "артикль (мн.)", "bestämd artikel"], "the (masculine plural)"),
                W("vendedores", "vendedor", "noun", ["vendors", "продавцы", "продавці", "försäljare"], "a person who sells things"),
                W("saludan", "saludar", "verb", ["greet", "приветствуют", "вітають", "hälsar"], "to greet, to say hello"),
                W("a", "a", "prep", ["(to) / at", "(предлог)", "(прийменник)", "till"], "to, at; also marks a person as the object"),
                W("todos", "todo", "pron", ["everyone", "всех", "усіх", "alla"], "all, everyone"),
                W("con", "con", "prep", ["with", "с", "з", "med"], "with"),
                W("una", "uno", "art", ["a", "один (артикль)", "один (артикль)", "obestämd artikel"], "a, an (feminine)"),
                W("sonrisa.", "sonrisa", "noun", ["smile", "улыбка", "усмішка", "leende"], "a smile; a happy look on the face"),
            ]),
            LINE(124, [
                "How much do these tomatoes cost, please?",
                "Сколько стоят эти помидоры, пожалуйста?",
                "Скільки коштують ці помідори, будь ласка?",
                "Hur mycket kostar de här tomaterna, tack?",
            ], [
                W("¿Cuánto", "cuánto", "adv", ["how much", "сколько", "скільки", "hur mycket"], "how much, how many"),
                W("cuestan", "costar", "verb", ["cost", "стоят", "коштують", "kostar"], "to cost, to have a price"),
                W("estos", "este", "pron", ["these", "эти", "ці", "dessa"], "this, these (masculine)"),
                W("tomates,", "tomate", "noun", ["tomatoes", "помидоры", "помідори", "tomater"], "a red fruit eaten as a vegetable"),
                W("por", "por", "prep", ["for", "ради / за", "заради / за", "för"], "for, by, through"),
                W("favor?", "favor", "noun", ["favour", "любезность", "люб'язність", "tjänst"], "a kind act; 'por favor' means please"),
            ]),
        ],
    },
];

const POS_LABEL = {
    verb: { en: "verb", ru: "глагол", uk: "дієслово", sv: "verb" },
    noun: { en: "noun", ru: "сущ.", uk: "ім.", sv: "subst." },
    adj: { en: "adj.", ru: "прил.", uk: "прикм.", sv: "adj." },
    adv: { en: "adv.", ru: "нареч.", uk: "присл.", sv: "adv." },
    pron: { en: "pron.", ru: "мест.", uk: "займ.", sv: "pron." },
    prep: { en: "prep.", ru: "предлог", uk: "прийм.", sv: "prep." },
    conj: { en: "conj.", ru: "союз", uk: "спол.", sv: "konj." },
    art: { en: "article", ru: "артикль", uk: "артикль", sv: "artikel" },
    part: { en: "particle", ru: "частица", uk: "частка", sv: "partikel" },
};
const UI_LANG_NAME = { en: "English", ru: "Русский", uk: "Українська", sv: "Svenska" };
const LAST_LINE_LEN = 8; // сколько секунд показывается последняя строка клипа перед зацикливанием
const CLEAN_RE = /[.,!?¿¡;:«»"]/g;

const $ = (id) => document.getElementById(id);

let uiLang = "en";
let clipIndex = 0;
let lineIndex = 0;
let curTime = DEMO_CLIPS[0].lines[0].start;   // текущее время клипа, сек
let isPlaying = true;
let pausedByLookup = false;                    // пауза поставлена карточкой слова (автопауза) — при закрытии продолжим
let demoVisible = true;
let lastTick = performance.now();
let hoverTimer = 0;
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
    document.querySelectorAll("[data-i18n-title]").forEach((el) => { el.title = t(el.dataset.i18nTitle); });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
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

const fmtClock = (sec) => {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};
const curClip = () => DEMO_CLIPS[clipIndex];
const clipEnd = (clip) => clip.lines[clip.lines.length - 1].start + LAST_LINE_LEN;
function lineIdxAt(clip, time) {
    let idx = 0;
    clip.lines.forEach((l, i) => { if (time >= l.start) idx = i; });
    return idx;
}

// ---------------------------------------------------------------- воспроизведение
function setPlaying(next) {
    isPlaying = next;
    lastTick = performance.now();
    if (next) pausedByLookup = false;
    $("demoPlayBtn").textContent = isPlaying ? "⏸" : "▶";
    $("videoWave").classList.toggle("paused", !isPlaying);
}

function renderClock() {
    const clip = curClip();
    const pct = Math.min(100, (curTime / clip.dur) * 100);
    $("demoTimeBadge").textContent = `${fmtClock(curTime)} / ${fmtClock(clip.dur)}`;
    $("demoProgressFill").style.width = `${pct}%`;
    $("demoProgressTrack").setAttribute("aria-valuenow", String(Math.round(pct)));
}

// Перемотка на произвольное время (в пределах субтитров клипа). Строка меняется, если время попало в другую
function seekTo(time) {
    const clip = curClip();
    curTime = Math.min(Math.max(time, clip.lines[0].start), clipEnd(clip) - 0.01);
    const idx = lineIdxAt(clip, curTime);
    if (idx !== lineIndex) {
        lineIndex = idx;
        hidePopover(false);
        renderLine();
    }
    renderClock();
}
function seekToLine(idx) {
    const clip = curClip();
    const i = (idx + clip.lines.length) % clip.lines.length;
    lineIndex = -1; // принудительная перерисовка строки
    seekTo(clip.lines[i].start);
}

function tick() {
    const now = performance.now();
    const dt = (now - lastTick) / 1000;
    lastTick = now;
    if (!isPlaying || !demoVisible || document.hidden) return;
    const clip = curClip();
    let next = curTime + dt;
    if (next >= clipEnd(clip)) next = clip.lines[0].start; // зацикливаем демо
    seekTo(next);
}
setInterval(tick, 250);

// ---------------------------------------------------------------- рендер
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
            hidePopover(false);
            setPlaying(true);
            renderPresets();
            renderDemo();
            seekToLine(0);
        });
        host.appendChild(btn);
    });
}

function renderLine() {
    const clip = curClip();
    const line = clip.lines[Math.max(0, lineIndex)] || clip.lines[0];

    const origHost = $("subOrigLine");
    origHost.textContent = "";
    line.words.forEach((wordItem) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sub-word";
        btn.textContent = wordItem.w;
        btn.addEventListener("click", () => { clearTimeout(hoverTimer); openWordPopover(wordItem, btn); });
        btn.addEventListener("mouseenter", () => {
            if (!$("demoHoverToggle").checked) return;
            clearTimeout(hoverTimer);
            hoverTimer = setTimeout(() => openWordPopover(wordItem, btn), 180);
        });
        btn.addEventListener("mouseleave", () => clearTimeout(hoverTimer));
        origHost.appendChild(btn);
    });

    const transEl = $("subTransLine");
    transEl.textContent = line.trans[uiLang] || line.trans.en;
    transEl.classList.toggle("blurred", $("demoBlurToggle").checked);
    transEl.classList.remove("revealed");
    syncTransA11y();
}

// Размытый перевод — это div, поэтому, пока он скрыт, делаем его кнопкой для клавиатуры и скринридеров:
// Tab — фокус, Enter/Пробел — показать или скрыть (мышь по-прежнему раскрывает наведением и кликом).
function syncTransA11y() {
    const el = $("subTransLine");
    if ($("demoBlurToggle").checked) {
        el.setAttribute("role", "button");
        el.tabIndex = 0;
        el.setAttribute("aria-pressed", String(el.classList.contains("revealed")));
    } else {
        el.removeAttribute("role");
        el.removeAttribute("tabindex");
        el.removeAttribute("aria-pressed");
    }
}
function toggleTransReveal() {
    if (!$("demoBlurToggle").checked) return;
    $("subTransLine").classList.toggle("revealed");
    syncTransA11y();
}

function renderDemo() {
    const clip = curClip();
    $("demoVideoChannel").textContent = clip.channel;
    $("demoVideoTitle").textContent = clip.title;
    lineIndex = lineIdxAt(clip, curTime);
    hidePopover(false);
    renderLine();
    renderClock();
}

// ---------------------------------------------------------------- карточка слова (как в расширении)
function hidePopover(resume) {
    clearTimeout(hoverTimer);
    $("wordPopover").hidden = true;
    activeWordObj = null;
    document.querySelectorAll(".sub-word").forEach((b) => b.classList.remove("active"));
    if (resume && pausedByLookup) setPlaying(true);
    else pausedByLookup = false;
}

function openWordPopover(wordItem, wordBtn) {
    const clip = curClip();
    activeWordObj = { ...wordItem, langCode: clip.code, locale: clip.lang };

    document.querySelectorAll(".sub-word").forEach((b) => b.classList.remove("active"));
    if (wordBtn) wordBtn.classList.add("active");

    // Автопауза: ставим на паузу, а при закрытии карточки продолжаем (как в расширении)
    if ($("demoAutoPauseToggle").checked && isPlaying) {
        setPlaying(false);
        pausedByLookup = true;
    }

    const cleanWord = wordItem.w.replace(CLEAN_RE, "");
    const translation = wordItem.tr[uiLang] || wordItem.tr.en;
    const posLabel = (POS_LABEL[wordItem.pos] || {})[uiLang] || wordItem.pos;

    $("popWord").textContent = cleanWord;
    const hasLemma = wordItem.lemma && wordItem.lemma.toLowerCase() !== cleanWord.toLowerCase();
    $("popPos").textContent = posLabel;
    $("popLemma").textContent = hasLemma ? ` · ${t("demo.base")}: ${wordItem.lemma}` : "";
    $("popGloss").textContent = uiLang !== "en" ? wordItem.tr.en : "";

    // Meanings as chips, as in the extension card: a click picks the one to show and save
    const meanings = translation.split(" / ");
    const chips = $("popChips");
    const pick = (term) => {
        activeWordObj.picked = term;
        $("popTrans").textContent = term;
        [...chips.children].forEach((c) => c.classList.toggle("on", c.textContent === term));
        const saved = savedSessionWords.find((x) => x.word.toLowerCase() === cleanWord.toLowerCase() && x.lang === clip.code);
        if (saved) { saved.translation = term; renderSavedList(); }
    };
    chips.textContent = "";
    if (meanings.length > 1) meanings.forEach((term) => {
        const c = document.createElement("button");
        c.type = "button";
        c.textContent = term;
        c.addEventListener("click", () => pick(term));
        chips.appendChild(c);
    });
    pick(meanings[0]);

    const line = wordBtn ? wordBtn.parentElement.textContent.replace(/\s+/g, " ").trim() : "";
    const at = line.indexOf(cleanWord);
    const mark = document.createElement("mark");
    mark.textContent = cleanWord;
    $("popCtx").textContent = "";
    if (at >= 0) $("popCtx").append(line.slice(0, at), mark, line.slice(at + cleanWord.length));
    activeWordObj.line = line;
    $("popPhraseBtn").disabled = false;
    $("popGlossBtn").classList.remove("on");

    const alreadySaved = savedSessionWords.some(
        (s) => s.word.toLowerCase() === cleanWord.toLowerCase() && s.lang === clip.code
    );
    const saveBtn = $("popSaveBtn");
    saveBtn.textContent = alreadySaved ? t("demo.saved") : t("demo.save");
    saveBtn.disabled = alreadySaved;

    $("wordPopover").hidden = false;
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

// ---------------------------------------------------------------- события
$("langSelect").addEventListener("change", (e) => {
    uiLang = e.target.value;
    try { localStorage.setItem("polysub.lang", uiLang); } catch (err) {}
    applyI18n();
});

$("demoBlurToggle").addEventListener("change", () => {
    $("subTransLine").classList.toggle("blurred", $("demoBlurToggle").checked);
    $("subTransLine").classList.remove("revealed");
    syncTransA11y();
});

$("subTransLine").addEventListener("click", toggleTransReveal);
$("subTransLine").addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " " && e.key !== "Spacebar") return;
    if (!$("demoBlurToggle").checked) return;
    e.preventDefault();   // пробел иначе прокрутит страницу
    toggleTransReveal();
});

$("demoPlayBtn").addEventListener("click", () => {
    if (isPlaying) { setPlaying(false); return; }
    hidePopover(false); // «Пуск» при открытой карточке: закрываем её и продолжаем
    setPlaying(true);
});
$("demoPrevBtn").addEventListener("click", () => seekToLine(lineIndex - 1));
$("demoNextBtn").addEventListener("click", () => seekToLine(lineIndex + 1));

// Клик по полосе прогресса — перемотка; стрелки на полосе — предыдущая/следующая строка
const track = $("demoProgressTrack");
track.addEventListener("click", (e) => {
    const rect = track.getBoundingClientRect();
    const frac = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    seekTo(frac * curClip().dur);
});
track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); seekToLine(lineIndex + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); seekToLine(lineIndex - 1); }
});

$("popClose").addEventListener("click", () => hidePopover(true));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("wordPopover").hidden) hidePopover(true); });

$("popSpeakBtn").addEventListener("click", () => {
    if (!activeWordObj) return;
    speak(activeWordObj.w.replace(CLEAN_RE, ""), activeWordObj.locale);
});

$("popSaveBtn").addEventListener("click", () => {
    if (!activeWordObj) return;
    const cleanWord = activeWordObj.w.replace(CLEAN_RE, "");
    const exists = savedSessionWords.some(
        (s) => s.word.toLowerCase() === cleanWord.toLowerCase() && s.lang === activeWordObj.langCode
    );
    if (!exists) {
        savedSessionWords.unshift({
            word: cleanWord,
            translation: activeWordObj.picked,
            lang: activeWordObj.langCode,
            locale: activeWordObj.locale,
        });
        renderSavedList();
    }
    $("popSaveBtn").textContent = t("demo.saved");
    $("popSaveBtn").disabled = true;
});

$("popPhraseBtn").addEventListener("click", () => {
    if (!activeWordObj || !activeWordObj.line) return;
    const line = curClip().lines.find((l) => l.words.some((w) => w.w === activeWordObj.w));
    savedSessionWords.unshift({ word: activeWordObj.line, translation: line ? line.trans[uiLang] || line.trans.en : "", lang: activeWordObj.langCode, locale: activeWordObj.locale });
    renderSavedList();
    $("popPhraseBtn").disabled = true;
});
$("popGlossBtn").addEventListener("click", () => $("popGlossBtn").classList.toggle("on"));

// Демо идёт только пока плеер на экране
if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => { demoVisible = entries[0].isIntersecting; lastTick = performance.now(); }, { threshold: 0.2 })
        .observe($("playerShell"));
}

// ---------------------------------------------------------------- init
let savedLang = null;
try { savedLang = localStorage.getItem("polysub.lang"); } catch (e) {}
const navLang = (navigator.language || "en").toLowerCase().split("-")[0];
const startLang = savedLang || navLang;
if (["en", "ru", "uk", "sv"].includes(startLang)) {
    uiLang = startLang;
    $("langSelect").value = uiLang;
}
let reduceMotion = false;
try { reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
renderPresets();
setPlaying(!reduceMotion);
applyI18n();
