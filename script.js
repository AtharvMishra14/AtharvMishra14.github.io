/* Minimal theme switcher: System / Dark / Light (persisted locally) */
(function () {
  var STORAGE_KEY = "portfolio-theme";
  var root = document.documentElement;
  var themeMeta = document.getElementById("theme-color-meta");
  var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-theme-choice]"));
  var lightMq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;

  function readSavedMode() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "system" || saved === "dark" || saved === "light") {
        return saved;
      }
    } catch (e) {}
    return "system";
  }

  function writeSavedMode(mode) {
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch (e) {}
  }

  function resolveTheme(mode) {
    if (mode === "system") {
      return lightMq && lightMq.matches ? "light" : "dark";
    }
    return mode;
  }

  function applyTheme(mode) {
    var resolved = resolveTheme(mode);
    root.setAttribute("data-theme-mode", mode);
    root.setAttribute("data-theme", resolved);

    if (themeMeta) {
      themeMeta.setAttribute("content", resolved === "light" ? "#f3f4f7" : "#111215");
    }

    buttons.forEach(function (btn) {
      var active = btn.getAttribute("data-theme-choice") === mode;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  var currentMode = readSavedMode();
  applyTheme(currentMode);

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      currentMode = btn.getAttribute("data-theme-choice") || "system";
      writeSavedMode(currentMode);
      applyTheme(currentMode);
    });
  });

  if (lightMq) {
    var onSystemChange = function () {
      if (currentMode === "system") {
        applyTheme("system");
      }
    };
    if (typeof lightMq.addEventListener === "function") {
      lightMq.addEventListener("change", onSystemChange);
    } else if (typeof lightMq.addListener === "function") {
      lightMq.addListener(onSystemChange);
    }
  }
})();
