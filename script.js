// Typing roles
const roles = ["Web Developer", "Python & Java Coder", "Problem Solver", "Game Builder"];
let r = 0, c = 0, del = false;
const roleEl = document.getElementById("role");
(function type() {
  const word = roles[r];
  roleEl.textContent = word.slice(0, c);
  if (!del && c < word.length) c++;
  else if (del && c > 0) c--;
  else if (!del) { del = true; return setTimeout(type, 1300); }
  else { del = false; r = (r + 1) % roles.length; }
  setTimeout(type, del ? 40 : 90);
})();

// Theme toggle (remembered when storage is available)
const root = document.documentElement, btn = document.getElementById("theme");
function setTheme(t) {
  root.dataset.theme = t;
  btn.textContent = t === "dark" ? "☀" : "☾";
  try { localStorage.setItem("theme", t); } catch (e) {}
}
let saved = "dark";
try { saved = localStorage.getItem("theme") || "dark"; } catch (e) {}
setTheme(saved);
btn.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

// Ring follows the pointer slightly
const ring = document.getElementById("ring");
window.addEventListener("pointermove", e => {
  const x = (e.clientX / innerWidth - 0.5) * 24;
  const y = (e.clientY / innerHeight - 0.5) * 24;
  ring.style.transform = `translate(${x}px, ${y}px)`;
});

// Count-up stats
document.querySelectorAll("[data-count]").forEach(el => {
  const target = +el.dataset.count;
  let n = 0;
  const t = setInterval(() => {
    el.textContent = ++n;
    if (n >= target) clearInterval(t);
  }, 300);
});

// Reveal on scroll + fill skill meters
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("show");
    e.target.querySelectorAll(".meter i").forEach(m => (m.style.width = m.dataset.w + "%"));
    io.unobserve(e.target);
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(s => io.observe(s));

// Active nav link
const links = [...document.querySelectorAll("#menu a")];
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("section[id]").forEach(s => spy.observe(s));
