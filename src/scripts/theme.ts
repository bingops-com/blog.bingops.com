const button = document.getElementById("themeToggle");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
function updateButton() {
  const dark = document.documentElement.classList.contains("dark");
  button?.setAttribute("aria-pressed", String(dark));
  button?.setAttribute(
    "aria-label",
    `Switch to ${dark ? "light" : "dark"} theme`,
  );
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", dark ? "#111827" : "#f5f7fb");
}
button?.addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {}
  updateButton();
});
systemTheme.addEventListener("change", (event) => {
  let preference;
  try {
    preference = localStorage.getItem("theme");
  } catch {}
  if (preference !== "light" && preference !== "dark") {
    document.documentElement.classList.toggle("dark", event.matches);
    updateButton();
  }
});
updateButton();
