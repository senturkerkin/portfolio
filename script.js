// Language switch (TR / EN)
const root = document.documentElement;
const titles = {
  tr: 'Erkin Şentürk — Product Designer',
  en: 'Erkin Şentürk — Product Designer',
};
function setLang(l) {
  root.dataset.lang = l;
  root.lang = l;
  document.title = titles[l];
  localStorage.setItem('lang', l);
}
document.querySelectorAll('.lang-switch button').forEach((b) =>
  b.addEventListener('click', () => setLang(b.dataset.set))
);

// Hide a project image gracefully if the file is missing
document.querySelectorAll('.visual img').forEach((img) => {
  img.addEventListener('error', () => { img.style.visibility = 'hidden'; });
});

// Fade images in as they scroll into view
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
