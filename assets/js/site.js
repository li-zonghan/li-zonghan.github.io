(function () {
    "use strict";

    // Mobile menu
    var toggle = document.querySelector(".nav-toggle");
    var menu = document.getElementById("nav-menu");
    if (toggle && menu) {
        toggle.addEventListener("click", function () {
            var open = toggle.getAttribute("aria-expanded") === "true";
            toggle.setAttribute("aria-expanded", String(!open));
            menu.classList.toggle("is-open", !open);
        });
    }

    // First-person / third-person bio
    var buttons = document.querySelectorAll("[data-bio-perspective]");
    var panels = document.querySelectorAll("[data-bio-panel]");
    if (buttons.length && panels.length) {
        var saved = "first";
        try {
            var stored = localStorage.getItem("bio-perspective");
            if (stored === "first" || stored === "third") saved = stored;
        } catch (error) { saved = "first"; }

        var setPerspective = function (perspective, remember) {
            buttons.forEach(function (button) {
                var active = button.getAttribute("data-bio-perspective") === perspective;
                button.classList.toggle("is-active", active);
                button.setAttribute("aria-pressed", active ? "true" : "false");
            });
            panels.forEach(function (panel) {
                panel.hidden = panel.getAttribute("data-bio-panel") !== perspective;
            });
            if (remember) {
                try { localStorage.setItem("bio-perspective", perspective); } catch (error) { /* still works */ }
            }
        };
        buttons.forEach(function (button) {
            button.addEventListener("click", function () {
                setPerspective(button.getAttribute("data-bio-perspective"), true);
            });
        });
        setPerspective(saved, false);
    }
}());
