const $ = (s) => document.querySelector(s);
const panels = [...document.querySelectorAll("#services details")];
const desktop = matchMedia("(min-width:916px)"),
  menu = $("#mega"),
  nav = $("#nav"),
  toggle = $("#toggle"),
  browse = $("#browse"),
  expand = $("#expand");
const motion = !matchMedia("(prefers-reduced-motion:reduce)").matches;
function model(index) {
  window.dispatchEvent(new CustomEvent("preview", { detail: index }));
}
function active() {
  return Math.max(
    0,
    panels.findIndex((el) => el.open),
  );
}
let closeTimer;
function popup(open) {
  clearTimeout(closeTimer);
  if (menu.hidden === !open) return;
  menu.hidden = !open;
  expand.setAttribute("aria-expanded", open);
  $(open ? "#mini" : "#model-slot").append($("#model"));
  model(open ? 0 : active());
}
function mobile(open) {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
  if (!open) popup(false);
}
toggle.onclick = () => mobile(!nav.classList.contains("open"));
expand.onclick = () => popup(menu.hidden);
browse.querySelector("a").onpointerenter = (e) => {
  if (
    desktop.matches &&
    e.pointerType === "mouse" &&
    !e.target.closest("#expand")
  )
    popup(true);
};
browse.onpointerenter = () => clearTimeout(closeTimer);
browse.onpointerleave = () => {
  if (desktop.matches) closeTimer = setTimeout(() => popup(false), 220);
};
browse.onfocusout = (e) => {
  if (!browse.contains(e.relatedTarget)) popup(false);
};
document.addEventListener("click", (e) => {
  if (e.target.closest("#toggle,#expand")) return;
  if (!e.target.closest("#mega") || e.target.closest("a,button")) mobile(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!menu.hidden) {
    popup(false);
    expand.focus();
  } else if (nav.classList.contains("open")) {
    mobile(false);
    toggle.focus();
  }
});
desktop.onchange = () => mobile(false);
menu.querySelectorAll("[data-svc]").forEach((btn) => {
  const i = Number(btn.dataset.svc);
  btn.onpointerenter = btn.onfocus = () => model(i);
  btn.onclick = () => {
    mobile(false);
    const el = panels[i];
    el.open = true;
    el.querySelector("summary").focus({ preventScroll: true });
    el.scrollIntoView({ block: "center" });
  };
});
panels.forEach((el, index) =>
  el.addEventListener("toggle", () => {
    if (menu.hidden) model(active());
  }),
);
document
  .querySelectorAll("[data-plan]")
  .forEach(
    (btn) =>
      (btn.onclick = () =>
        window.plan(...btn.dataset.plan.split(",").map(Number))),
  );
function progress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.transform = "scaleX(" + (max ? scrollY / max : 0) + ")";
}
addEventListener("scroll", progress, { passive: true });
addEventListener("resize", progress);
progress();
if (motion)
  document.querySelectorAll("#faq details").forEach((el) => {
    const p = el.querySelector("p");
    let effect;
    el.querySelector("summary").onclick = (e) => {
      e.preventDefault();
      if (effect) return;
      const opening = !el.open;
      el.open = true;
      effect = p.animate(
        [
          { height: "0px", opacity: 0 },
          { height: p.scrollHeight + "px", opacity: 1 },
        ],
        {
          duration: 235,
          easing: "ease-out",
          direction: opening ? "normal" : "reverse",
        },
      );
      effect.onfinish = () => {
        el.open = opening;
        effect = null;
      };
    };
  });
