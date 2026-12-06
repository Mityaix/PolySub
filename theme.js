"use strict";
/* PolySub: тема сайта (светлая/тёмная). Подключается в <head> синхронно, чтобы тема выставилась до первой отрисовки.
   Выбор хранится в localStorage ("polysub.theme"); пока выбора нет — следуем системной теме.
   Переключатель — <button id="themeBtn">; смена темы раскрывается кругом от кнопки (View Transitions), с запасным вариантом без неё. */
(function () {
    var KEY = "polysub.theme";
    var root = document.documentElement;
    var LABEL = { en: "Switch theme", ru: "Сменить тему", uk: "Змінити тему", sv: "Byt tema" };
    var ICONS = '<svg class="tt-ico tt-sun-bg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
        + '<svg class="tt-ico tt-moon-bg" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'
        + '<span class="tt-thumb"><svg class="tt-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
        + '<svg class="tt-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg></span>';

    function saved() { try { var v = localStorage.getItem(KEY); return v === "light" || v === "dark" ? v : null; } catch (e) { return null; } }
    function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
    function system() { try { return matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"; } catch (e) { return "dark"; } }
    function current() { return root.getAttribute("data-theme") === "light" ? "light" : "dark"; }

    var btn = null;
    function sync() {
        if (!btn) return;
        btn.setAttribute("aria-checked", String(current() === "dark"));
        var label = LABEL[root.lang] || LABEL.en;
        btn.title = label;
        btn.setAttribute("aria-label", label);
    }
    function apply(v) {
        root.setAttribute("data-theme", v);
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute("content", v === "light" ? "#f6f6f4" : "#141414");
        sync();
    }

    apply(saved() || system()); // до первой отрисовки

    // Пока пользователь сам не выбирал тему — следуем за системной
    try {
        matchMedia("(prefers-color-scheme: light)").addEventListener("change", function () { if (!saved()) apply(system()); });
    } catch (e) {}

    function toggle() {
        var next = current() === "light" ? "dark" : "light";
        save(next);
        var reduce = false;
        try { reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
        if (!document.startViewTransition || reduce) {
            if (!reduce) { root.classList.add("ps-theme-anim"); setTimeout(function () { root.classList.remove("ps-theme-anim"); }, 500); }
            apply(next);
            return;
        }
        var r = btn.getBoundingClientRect();
        var x = r.left + r.width / 2, y = r.top + r.height / 2;
        var radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        var vt = document.startViewTransition(function () { apply(next); });
        vt.ready.then(function () {
            root.animate(
                { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + radius + "px at " + x + "px " + y + "px)"] },
                { duration: 600, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: "::view-transition-new(root)" }
            );
        }).catch(function () {});
    }

    document.addEventListener("DOMContentLoaded", function () {
        btn = document.getElementById("themeBtn");
        if (!btn) return;
        btn.className = "ps-theme-toggle";
        btn.type = "button";
        btn.setAttribute("role", "switch");
        btn.innerHTML = ICONS;
        btn.addEventListener("click", toggle);
        sync();
        // подпись кнопки подстраивается под язык интерфейса
        new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ["lang"] });
    });
})();
