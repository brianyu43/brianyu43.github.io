const root = document.documentElement;
const toggle = document.getElementById("theme");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
function isDark() {
  return root.dataset.theme ? root.dataset.theme === "dark" : systemTheme.matches;
}
function updateButton() {
  const label = isDark() ? "밝은 화면으로 전환" : "어두운 화면으로 전환";
  toggle.setAttribute("aria-label", label);
  toggle.title = label;
  toggle.querySelector(".moon").style.display = isDark() ? "none" : "block";
  toggle.querySelector(".sun").style.display = isDark() ? "block" : "none";
}
toggle.addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  updateButton();
});
systemTheme.addEventListener?.("change", updateButton);
updateButton();
toggle.hidden = false;
