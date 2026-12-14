"use strict";
// UnderSub landing/theme.js — тема сайта: выбирает её до первой отрисовки и вешает переключатель на #themeBtn.
// Общий для index.html и privacy.html (подключается в <head> без defer, поэтому тема выставляется до показа страницы).
// Выбор хранится в localStorage под ключом polysub.theme; без сохранённого выбора берётся тема системы (prefers-color-scheme).
// Кнопка использует компонент .ps-theme-toggle из tokens.css; смена темы — круговое раскрытие от кнопки (View Transitions),
// а там, где API нет или включено «меньше движения», — плавная смена цветов классом ps-theme-anim.
(function () {
    var KEY = "polysub.theme";
    var root = document.documentElement;
    var COLORS = { dark: "#141414", light: "#fbf4e2" }; // как --ps-bg в tokens.css

    var LABEL = {
        en: "Switch between light and dark theme",
        ru: "Переключить светлую и тёмную тему",
        uk: "Перемкнути світлу й темну тему",
        sv: "Växla mellan ljust och mörkt läge"
    };

    function read() {
        try {
            var v = localStorage.getItem(KEY);
            return v === "light" || v === "dark" ? v : null;
        } catch (e) { return null; }
    }
    function write(v) {
        try { localStorage.setItem(KEY, v); } catch (e) { /* localStorage может быть недоступен */ }
    }
    function system() {
        try { return matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"; } catch (e) { return "dark"; }
    }
    function current() {
        return root.getAttribute("data-theme") === "light" ? "light" : "dark";
    }
    function apply(v) {
        root.setAttribute("data-theme", v);
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute("content", COLORS[v]);
    }

    // До первой отрисовки: сохранённый выбор, иначе тема системы
    apply(read() || system());

    // Следуем за системой, пока пользователь сам ничего не выбирал
    try {
        matchMedia("(prefers-color-scheme: light)").addEventListener("change", function () {
            if (!read()) apply(system());
        });
    } catch (e) {}

    var TT_SVG = '<svg class="tt-ico tt-sun-bg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
        + '<svg class="tt-ico tt-moon-bg" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'
        + '<span class="tt-thumb"><svg class="tt-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
        + '<svg class="tt-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg></span>';

    function reduceMotion() {
        try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; }
    }

    // Смена темы с анимацией: круг расходится от кнопки
    function switchTheme(next, btn) {
        write(next);
        if (reduceMotion()) { apply(next); return; }
        if (typeof document.startViewTransition === "function") {
            var r = btn.getBoundingClientRect();
            var x = r.left + r.width / 2;
            var y = r.top + r.height / 2;
            var radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
            var vt;
            try { vt = document.startViewTransition(function () { apply(next); }); } catch (e) { apply(next); return; }
            vt.ready.then(function () {
                root.animate(
                    { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + radius + "px at " + x + "px " + y + "px)"] },
                    { duration: 520, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
                );
            }).catch(function () {});
            return;
        }
        root.classList.add("ps-theme-anim");
        apply(next);
        setTimeout(function () { root.classList.remove("ps-theme-anim"); }, 500);
    }

    function mount() {
        var btn = document.getElementById("themeBtn");
        if (!btn) return;
        btn.classList.add("ps-theme-toggle");
        btn.type = "button";
        btn.setAttribute("role", "switch");
        btn.innerHTML = TT_SVG; // статическая разметка без пользовательских данных

        function sync() {
            var lang = String(root.lang || "en").toLowerCase().split("-")[0];
            var label = LABEL[lang] || LABEL.en;
            btn.setAttribute("aria-checked", String(current() === "dark"));
            btn.title = label;
            btn.setAttribute("aria-label", label);
        }
        sync();
        btn.addEventListener("click", function () {
            switchTheme(current() === "light" ? "dark" : "light", btn);
            sync();
        });
        // Подпись следует за языком страницы: landing.js / privacy.js меняют <html lang> при смене языка
        try {
            new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ["lang", "data-theme"] });
        } catch (e) {}
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
    else mount();
})();
