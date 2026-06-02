const progressBar = document.querySelector(".scroll-progress");
const backToTop = document.querySelector(".back-to-top");
const navLinks = [...document.querySelectorAll("nav a[href^='#']")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);
const levelButtons = [...document.querySelectorAll("[data-level-target]")];
const levelCards = [...document.querySelectorAll(".level-card")];

document
  .querySelectorAll(".hero-copy, .hero-panel, .level-card, .comparison, .why, .next-steps, .summary")
  .forEach((element) => element.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const setScrollState = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  progressBar?.style.setProperty("--scroll-progress", Math.min(Math.max(progress, 0), 1));
  backToTop?.classList.toggle("is-visible", window.scrollY > 520);

  const visibleSections = sections.filter((section) => section.getBoundingClientRect().top <= 150);
  const currentSection = visibleSections[visibleSections.length - 1];

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", currentSection?.id === link.getAttribute("href").slice(1));
  });
};

levelButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const targetClass = button.dataset.levelTarget;
    const card = document.querySelector(`.level-card.${targetClass}`);

    levelButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    levelCards.forEach((item) => item.classList.toggle("is-spotlight", item === card));

    card?.scrollIntoView({ behavior: "smooth", block: "center" });
  });
});

backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", setScrollState, { passive: true });
window.addEventListener("resize", setScrollState);
setScrollState();
