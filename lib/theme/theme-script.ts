import { THEME_MODE_STORAGE_KEY, THEME_STORAGE_KEY } from "./constants";

// Runs synchronously before paint (inlined as the first child of <body>)
// so the page never flashes the wrong theme on load.
export const themeInitScript = `
(function () {
  try {
    var modeKey = "${THEME_MODE_STORAGE_KEY}";
    var themeKey = "${THEME_STORAGE_KEY}";
    var mode = localStorage.getItem(modeKey);
    var stored = localStorage.getItem(themeKey);

    function getWatTheme() {
      var now = new Date();
      var watParts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Africa/Lagos",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }).formatToParts(now);
      var values = {};
      watParts.forEach(function (part) { values[part.type] = part.value; });
      var hour = Number(values.hour);
      var minute = Number(values.minute);
      var minutes = (hour * 60) + minute;
      return minutes >= 390 && minutes < 1080 ? "light" : "dark";
    }

    var theme = mode === "manual" && (stored === "light" || stored === "dark")
      ? stored
      : getWatTheme();

    document.documentElement.setAttribute("data-theme", theme);
    if (mode !== "manual") {
      localStorage.setItem(themeKey, theme);
      localStorage.setItem(modeKey, "auto");
    }

    window.setInterval(function () {
      if (localStorage.getItem(modeKey) === "manual") return;
      var next = getWatTheme();
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(themeKey, next);
    }, 60000);
  } catch (error) {}
})();
`;
