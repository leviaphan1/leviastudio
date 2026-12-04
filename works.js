// Портфолио
const box = document.getElementById("works");
if (typeof WORKS !== "undefined" && WORKS.length) {
  WORKS.forEach(w => {
    const el = document.createElement(w.link ? "a" : "article");
    el.className = "card work reveal";
    if (w.link) { el.href = w.link; el.target = "_blank"; el.rel = "noopener"; }
    el.innerHTML = (w.image ? `<img src="${w.image}" alt="${w.title}" loading="lazy">` : "") +
      `<span class="num">${w.category || ""}</span><h3>${w.title}</h3><p>${w.description || ""}</p>`;
    box.appendChild(el);
  });
} else {
  box.innerHTML = '<div class="card empty reveal"><h3>Работы скоро появятся</h3><p>Раздел пополняется. Первые проекты будут опубликованы здесь.</p></div>';
}
// Тема
const root = document.documentElement;
document.getElementById("theme").onclick = () => {
  const cur = root.dataset.theme || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  const next = cur === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
};
// Меню на телефоне
const menu = document.getElementById("menu");
document.getElementById("burger").onclick = () => menu.classList.toggle("open");
menu.addEventListener("click", () => menu.classList.remove("open"));
// Появление при прокрутке
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 3) * 80 + "ms"; io.observe(el); });
document.getElementById("year").textContent = new Date().getFullYear();
