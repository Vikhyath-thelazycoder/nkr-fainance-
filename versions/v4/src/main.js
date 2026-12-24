const title = document.querySelector("h1"),
  motion = !matchMedia("(prefers-reduced-motion:reduce)").matches;
document.fonts.ready.then(() => {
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
import { monthlyPayment } from "./calculator.js";
const amount = document.querySelector("#amount"),
  terms = document.querySelectorAll("[data-years]");
const money = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
let years = 3;
function refresh() {
  const value = amount.valueAsNumber;
  document.querySelector("#principal").value = money(value);
  amount.setAttribute("aria-valuetext", money(value));
  document.querySelector("#monthly").value = money(
    monthlyPayment(value, 10, years),
  );
  const share = (value - Number(amount.min)) / (amount.max - amount.min);
  amount.style.setProperty("--progress", share * 100 + "%");
  window.dispatchEvent(new CustomEvent("loan-preview", { detail: share }));
}
terms.forEach(
  (btn) =>
    (btn.onclick = () => {
      years = Number(btn.dataset.years);
      terms.forEach((el) => el.setAttribute("aria-pressed", el === btn));
      refresh();
    }),
);
amount.oninput = refresh;
refresh();
document.querySelector("#breakdown").onclick = () =>
  window.plan(0, amount.valueAsNumber, years, 10);
