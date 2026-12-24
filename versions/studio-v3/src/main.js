const title = document.querySelector("h1"),
  motion = !matchMedia("(prefers-reduced-motion:reduce)").matches;
function fit() {
  for (const line of title.children) {
    const x =
      (title.clientWidth * (line.className === "last" ? 0.62 : 1)) /
      line.offsetWidth;
    line.style.setProperty("--scale", x);
  }
}
fit();
document.fonts.ready.then(() => {
  fit();
  if (motion)
    for (const [i, line] of [...title.children].entries())
      line.animate(
        [
          { clipPath: "inset(0 0 100% 0)", translate: "0 18%" },
          { clipPath: "inset(0)", translate: "0 0" },
        ],
        {
          duration: 700,
          delay: i * 130,
          fill: "backwards",
          easing: "cubic-bezier(.2,.75,.3,1)",
        },
      );
});
window.addEventListener("resize", fit);
const menu = document.querySelector("#toggle"),
  navigation = document.querySelector("#nav");
function toggle(show) {
  navigation.classList.toggle("open", show);
  menu.setAttribute("aria-expanded", show);
}
document.addEventListener("click", (e) =>
  toggle(
    !!e.target.closest("#toggle") && !navigation.classList.contains("open"),
  ),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggle(false);
});
if (motion) {
  const observer = new IntersectionObserver((records) =>
    records.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.animate(
        [
          { translate: "0 42px", opacity: 0 },
          { translate: "0 0", opacity: 1 },
        ],
        { duration: 650, easing: "ease-out" },
      );
      observer.unobserve(target);
    }),
  );
  document.querySelectorAll("main h2").forEach((el) => observer.observe(el));
  const cover = document.querySelector(".cover");
  window.addEventListener(
    "scroll",
    () => {
      if (scrollY > cover.offsetHeight + 150) return;
      title.firstElementChild.style.translate = -scrollY * 0.16 + "px 0";
      title.lastElementChild.style.translate = -scrollY * 0.08 + "px 0";
    },
    { passive: true },
  );
}
const rail = document.querySelector(".rail");
document.querySelectorAll("#services details").forEach((panel) => {
  const button = document.createElement("button");
  button.textContent = panel.querySelector("summary").textContent;
  button.onclick = () => {
    panel.open = true;
    panel.querySelector("summary").focus({ preventScroll: true });
    panel.scrollIntoView({ block: "center" });
  };
  rail.append(button);
});
