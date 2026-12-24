const motion = !matchMedia("(prefers-reduced-motion:reduce)").matches;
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
const topics = [
  [
    "Personal",
    "loans",
    "Planning a wedding, a trip or a big purchase? See how a personal loan fits your monthly budget.",
    "Calculate EMI",
    "M4 8h16v13H4zM8 8V6a4 4 0 0 1 8 0v2M9 12h6m-6 3h6m-4-3c5 0 4 4-1 4l4 3",
  ],
  [
    "Home",
    "loans",
    "Found a place you love? Subtract your down payment and explore monthly repayments on the balance.",
    "Calculate EMI",
    "M2 11 12 2l10 9M5 9v12h14V9m-9 12v-7h4v7",
  ],
  [
    "Business",
    "loans",
    "Budget for equipment, inventory or a bigger space. Compare monthly repayments with your cash flow.",
    "Calculate EMI",
    "M3 7h18v14H3zM8 7V3h8v4M3 12q9 4 18 0m-9 0v4",
  ],
  [
    "Invest",
    "monthly",
    "Choose a monthly SIP amount and see how time and different return assumptions affect your goal.",
    "Explore SIP",
    "M3 20h18M4 16V12m6 4V9m6 7v-5M3 9l6-5 5 3 7-5m0 0v5m0-5h-5",
  ],
  [
    "Fixed",
    "deposits",
    "Setting money aside for later? Estimate what a one-time deposit could grow to over your chosen term.",
    "Estimate value",
    "M3 9l9-6 9 6H3zm3 3v6m6-6v6m6-6v6M3 21h18",
  ],
  [
    "Insurance",
    "cover",
    "Review the details that matter to you, from who’s covered to exclusions and renewal costs.",
    "View checklist",
    "M12 2 3 6q0 12 9 16 9-4 9-16zM8 12l3 3 5-6",
  ],
];
const get = (id) => document.getElementById(id);
const panels = [...document.querySelectorAll("#services details")];
const deck = document.querySelector(".switcher"),
  action = document.querySelector(".action");
let selected = 0;
deck.innerHTML = topics
  .map(
    (topic, i) =>
      `<button aria-pressed="${i === 0}"><svg viewBox="0 0 24 24"><path d="${topic[4]}"/></svg>${panels[i].querySelector("summary").textContent}</button>`,
  )
  .join("");
get("bloom").innerHTML = Array.from(
  { length: 12 },
  (_, i) =>
    `<ellipse cx="300" cy="228" rx="100" ry="158" transform="rotate(${i * 30} 300 358)"/>`,
).join("");
function select(i) {
  selected = (i + topics.length) % topics.length;
  const [a, b, p, label] = topics[selected];
  get("topic").textContent = a;
  get("kind").textContent = b + ".";
  get("pitch").textContent = p;
  action.firstElementChild.textContent = label;
  get("details").hidden = selected === 5;
  get("count").textContent = "0" + (selected + 1);
  document.querySelector(".slider i").style.width =
    ((selected + 1) / 6) * 100 + "%";
  Array.from(deck.children).forEach((el, j) =>
    el.setAttribute("aria-pressed", j === selected),
  );
  if (motion) {
    get("feature").animate(
      [
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 360, easing: "ease-out" },
    );
    get("bloom").animate(
      [{ transform: "rotate(-30deg)" }, { transform: "rotate(0deg)" }],
      { duration: 600, easing: "ease-out" },
    );
  }
}
Array.from(deck.children).forEach(
  (el, i) =>
    (el.onclick = () => {
      select(i);
      if (document.querySelector(".cover").getBoundingClientRect().top < 0)
        document.querySelector(".cover").scrollIntoView();
    }),
);
document
  .querySelectorAll(".slider button")
  .forEach((btn, i) => (btn.onclick = () => select(selected + (i ? 1 : -1))));
function expand() {
  panels[selected].open = true;
  panels[selected].scrollIntoView({ block: "center" });
}
get("details").onclick = (e) => {
  e.preventDefault();
  expand();
};
action.onclick = () => {
  const preset = panels[selected].querySelector("[data-plan]");
  if (preset) preset.click();
  else expand();
};
