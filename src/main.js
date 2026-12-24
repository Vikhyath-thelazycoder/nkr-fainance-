const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const nav = $("#nav"),
  toggle = $("#toggle"),
  mast = $("#mast"),
  sheet = $(".sheet");

function menu(open) {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
}
toggle.onclick = () => menu(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!e.target.closest("#toggle") && (e.target.closest("#nav a") || !e.target.closest("#nav"))) menu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || !nav.classList.contains("open")) return;
  menu(false);
  toggle.focus();
});

$$("[data-plan]").forEach(
  (btn) => (btn.onclick = () => window.plan(...btn.dataset.plan.split(",").map(Number))),
);

// Shared scripts keep their state in the page; pass what the 3D needs along.
const goals = $$(".choices button"),
  tabs = $$(".tabs button"),
  pictures = $$("#stories img");
function sync() {
  dispatchEvent(new CustomEvent("goal", { detail: goals.findIndex((b) => b.ariaPressed === "true") }));
  const mode = tabs.findIndex((b) => b.ariaPressed === "true");
  $("#is-white").textContent = ["The loan", "What you invest", "Your deposit"][mode];
  $("#is-red").textContent = ["Interest", "Estimated gains", "Interest"][mode];
  const story = parseInt($(".paging span").textContent) - 1;
  pictures.forEach((img, i) => (img.hidden = i !== story));
}
document.addEventListener("click", sync);
sync();

const services = $$(".stop"),
  links = $$(".index a");
function onScroll() {
  const { top, bottom } = sheet.getBoundingClientRect(),
    h = mast.offsetHeight;
  mast.classList.toggle("on-sheet", top <= h / 2 && bottom > h / 2);
  const now = services.findLastIndex((el) => el.getBoundingClientRect().top < innerHeight / 2);
  links.forEach((a, i) => (i === now ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll);
onScroll();

// Sheet and panel content arrives in reading order, once.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const seen = new IntersectionObserver(
    (records) =>
      records
        .filter((r) => r.isIntersecting)
        .forEach(({ target }, i) => {
          seen.unobserve(target);
          const picture = target.matches("figure");
          target.animate(
            picture
              ? [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0)" }]
              : [{ translate: "0 28px", opacity: 0 }, { translate: "0 0", opacity: 1 }],
            {
              duration: picture ? 1100 : 750,
              delay: i * 75,
              fill: "backwards",
              easing: picture ? "cubic-bezier(.76,0,.24,1)" : "cubic-bezier(.16,1,.3,1)",
            },
          );
        }),
    { rootMargin: "0px 0px -8% 0px" },
  );
  $$(".sheet :is(h2, .lead, li, .button, figure, article, details, .paging), .panel").forEach((el) => seen.observe(el));
}
