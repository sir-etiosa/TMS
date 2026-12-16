import { THEME_STORAGE_KEY } from "./constants";

// Runs synchronously before paint (inlined as the first child of <body>)
// so the page never flashes the wrong theme on load.
export const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem("${THEME_STORAGE_KEY}");
    var theme = stored === "light" || stored === "dark"
      ? stored
      : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  } catch (error) {}
})();
`;
