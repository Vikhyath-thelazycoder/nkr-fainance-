export function monthlyPayment(p, rate, years) {
  const r = rate / 1200,
    n = years * 12;
  return r ? (p * r) / (1 - (1 + r) ** -n) : p / n;
}
(() => {
  const root = document.getElementById("calculators");
  const find = (selector) => root.querySelector(selector);
  const buttons = [...root.querySelectorAll(".tabs button")];
  const inputs = find("#inputs");
  const result = find(".result");
  const money = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
  const states = [
    [1000000, 10, 5],
    [10000, 12, 10],
    [100000, 7, 3],
  ];
  function show(mode) {
    buttons.forEach((button, i) =>
      button.setAttribute("aria-pressed", i === mode),
    );
    const sip = mode === 1;
    const unit = sip ? 500 : 10000;
    const fields = [
      [
        ["Loan amount", "Monthly investment", "Deposit amount"][mode],
        unit,
        sip ? 200000 : 20000000,
        unit,
      ],
      [sip ? "Expected annual return" : "Annual interest rate", 0, 30, 0.1],
      ["Duration", 1, mode === 2 ? 10 : 30, 1],
    ];
    inputs.innerHTML = fields
      .map(
        ([name, min, max, step], i) =>
          `<label for="r${i}">${name}<output for="r${i}"></output></label><input type="range" id="r${i}" min="${min}" max="${max}" step="${step}" value="${states[mode][i]}" aria-label="${name}">`,
      )
      .join("");
    const sliders = [...inputs.querySelectorAll("input")];
    const outputs = inputs.querySelectorAll("output");
    function update() {
      const values = sliders.map((slider) => slider.valueAsNumber);
      states[mode] = values;
      const [p, rate, years] = values;
      const n = years * 12,
        r = rate / 1200;
      const emi = monthlyPayment(p, rate, years);
      const principal = sip ? p * n : p;
      const total =
        mode === 0
          ? emi * n
          : sip
            ? r
              ? (p * (1 + r) * ((1 + r) ** n - 1)) / r
              : principal
            : p * (1 + rate / 400) ** (4 * years);
      const labels = [
        money(p),
        rate + "%",
        years + (years === 1 ? " year" : " years"),
      ];
      sliders.forEach((slider, i) => {
        outputs[i].value = labels[i];
        slider.setAttribute("aria-valuetext", labels[i]);
        slider.style.setProperty(
          "--progress",
          ((values[i] - slider.min) / (slider.max - slider.min)) * 100 + "%",
        );
      });
      const value = money(mode ? total : emi);
      result.innerHTML = `${mode ? "Estimated maturity value" : "Monthly EMI"}
        <strong style="--digits:${Math.max(10, value.length)}">${value}</strong>
        <div>${mode ? "Amount invested" : "Principal"}<span>${money(principal)}</span></div>
        <div>${sip ? "Estimated gains" : "Total interest"}<span>${money(total - principal)}</span></div>
        ${mode ? "" : "<div>Total repayment<span>" + money(total) + "</span></div>"}`;
      const detail = {
        ratio: Math.max(0, 1 - principal / total),
        amount: Math.sqrt(p / fields[0][2]),
      };
      window.dispatchEvent(new CustomEvent("balance", { detail }));
    }
    inputs.oninput = update;
    update();
  }
  buttons.forEach((button, i) => (button.onclick = () => show(i)));
  window.plan = (mode = 0, amount, years, rate) => {
    if (rate != null) states[mode][1] = rate;
    if (amount != null) states[mode][0] = amount;
    if (years != null) states[mode][2] = years;
    show(mode);
    root.scrollIntoView({ block: "start" });
  };
  show(0);
})();
