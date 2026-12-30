const root = document.documentElement;
const toggle = document.getElementById("theme");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
function isDark() {
  return root.dataset.theme ? root.dataset.theme === "dark" : systemTheme.matches;
}
function updateButton() {
  toggle.textContent = isDark() ? "Light mode" : "Dark mode";
  toggle.setAttribute("aria-label", "Switch to " + toggle.textContent.toLowerCase());
}
toggle.addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  updateButton();
});
systemTheme.addEventListener?.("change", updateButton);
updateButton();
toggle.hidden = false;
