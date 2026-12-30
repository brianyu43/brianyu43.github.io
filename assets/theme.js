const root = document.documentElement;
const toggle = document.getElementById("theme");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
function isDark() {
  return root.dataset.theme ? root.dataset.theme === "dark" : systemTheme.matches;
}
function updateButton() {
  toggle.textContent = isDark() ? "밝은 화면" : "어두운 화면";
  toggle.setAttribute("aria-label", toggle.textContent + "으로 전환");
}
toggle.addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  updateButton();
});
systemTheme.addEventListener?.("change", updateButton);
updateButton();
toggle.hidden = false;
