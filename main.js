const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") body.classList.add("light");
themeToggle.textContent = body.classList.contains("light") ? "☾" : "☼";
themeToggle.addEventListener("click", () => {
  body.classList.toggle("light");
  const theme = body.classList.contains("light") ? "light" : "dark";
  localStorage.setItem("portfolio-theme", theme);
  themeToggle.textContent = theme === "light" ? "☾" : "☼";
});
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
function updateClock() {
  const now = new Date();
  const clock = document.getElementById("liveClock");
  clock.textContent = "🕒 " + now.toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"});
  document.getElementById("year").textContent = now.getFullYear();
}
updateClock();
setInterval(updateClock, 1000);
