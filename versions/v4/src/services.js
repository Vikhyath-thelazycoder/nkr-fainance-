(() => {
  const root = document.querySelector("#services");
  const list = [...root.querySelectorAll("details")];
  const engraving = root.querySelector("svg g");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const number = root.querySelector("svg text");
  function draw(index) {
    const petals = [9, 12, 7, 16, 10, 6][index];
    const ring = document.createElementNS("http://www.w3.org/2000/svg", "path");
    const points = [];
    for (let i = 0; i < petals * 36; i++) {
      const t = (i * Math.PI * 2) / (petals * 36);
      const radius =
        96 + 45 * Math.cos(t * petals) + 6 * Math.sin(t * petals * 2);
      points.push(
        (radius * Math.cos(t)).toFixed(2) +
          "," +
          (radius * Math.sin(t)).toFixed(2),
      );
    }
    ring.setAttribute("d", "M" + points.join(" ") + "Z");
    engraving.replaceChildren(
      ...Array.from({ length: 28 }, (_, i) => {
        const path = ring.cloneNode();
        path.setAttribute(
          "transform",
          "rotate(" +
            (i * 245) / (28 * petals) +
            ") scale(" +
            (1 - i * 0.009) +
            ")",
        );
        return path;
      }),
    );
    number.textContent = String(index + 1).padStart(2, "0");
    if (!reduced.matches)
      engraving.animate(
        [{ transform: "rotate(-40deg) scale(.8)" }, { transform: "none" }],
        { duration: 650, easing: "cubic-bezier(.2,.75,.15,1)" },
      );
  }
  draw(0);
  list.forEach((el, index) =>
    el.addEventListener("toggle", () => {
      if (el.open) draw(index);
    }),
  );
  root.querySelectorAll("[data-plan]").forEach((button) => {
    button.addEventListener("click", () =>
      window.plan(...button.dataset.plan.split(",").map(Number)),
    );
  });
})();
