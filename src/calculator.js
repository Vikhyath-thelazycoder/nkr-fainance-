const $ = (sel) => document.querySelector(sel);
const money = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const defaults = [
  [1000000, 10, 5],
  [10000, 12, 10],
  [100000, 7, 3],
];
const states = defaults.map((a) => a.slice());
let mode = 0,
  baseline = null,
  previous = 0,
  frame;
const tabs = [...document.querySelectorAll(".tabs button")];
const root = $("#calculators"),
  compare = $("#compare"),
  schedule = $("#schedule"),
  versus = $("#versus");
function calculate([p, rate, y], type = 0) {
  const n = y * 12,
    r = rate / 1200;
  const emi = r ? (p * r) / -Math.expm1(-n * Math.log1p(r)) : p / n;
  const principal = type === 1 ? p * n : p;
  const total =
    type === 0
      ? emi * n
      : type === 1
        ? r
          ? (p * (1 + r) * Math.expm1(n * Math.log1p(r))) / r
          : principal
        : p * (1 + rate / 400) ** (4 * y);
  return {
    emi,
    total,
    principal,
    interest: total - principal,
    value: type ? total : emi,
  };
}
function show(m) {
  mode = m;
  baseline = null;
  tabs.forEach((btn, i) => btn.setAttribute("aria-pressed", i === m));
  compare.hidden = schedule.hidden = m !== 0;
  const fields = [
    [
      ["Loan amount", "Monthly investment", "Deposit amount"][m],
      m === 1 ? 1 : 100,
      m === 1 ? 1000000 : 50000000,
      1,
      "₹",
    ],
    [
      m === 1 ? "Expected annual return" : "Annual interest rate",
      0,
      30,
      0.01,
      "%",
    ],
    ["Duration", 1, m === 2 ? 10 : 30, 1, "yr"],
  ];
  $("#inputs").innerHTML = fields
    .map(
      ([name, min, max, step, unit], i) =>
        `<div class="field"><label for="n${i}">${name}</label><div class="number"><span>${unit}</span><input type="text" inputmode="${i === 1 ? "decimal" : "numeric"}" id="n${i}" aria-describedby="hint${i}"></div></div><small id="hint${i}" hidden>Enter ${min.toLocaleString("en-IN")} to ${max.toLocaleString("en-IN")}${i === 1 ? " (up to two decimal places)" : " in whole numbers"}.</small><input aria-label="${name} slider" type="range" id="r${i}" min="${min}" max="${max}" step="${step}" value="${states[m][i]}">`,
    )
    .join("");
  fields.forEach(([, min, max], i) => {
    const slider = $("#r" + i),
      num = $("#n" + i),
      hint = $("#hint" + i);
    function format() {
      num.value = states[m][i].toLocaleString("en-IN");
      hint.hidden = true;
      num.removeAttribute("aria-invalid");
    }
    format();
    num.onfocus = () => {
      num.value = String(states[m][i]);
      num.select();
    };
    num.oninput = () => {
      const raw = num.value.replaceAll(",", "").trim(),
        v = Number(raw);
      const valid =
        (i === 1 ? /^\d+(\.\d{0,2})?$/ : /^\d+$/).test(raw) &&
        v >= min &&
        v <= max;
      hint.hidden = valid;
      num.setAttribute("aria-invalid", !valid);
      if (valid) {
        states[m][i] = v;
        slider.value = v;
        update();
      }
    };
    num.onblur = format;
    num.onkeydown = (e) => {
      if (e.key === "Enter") num.blur();
    };
    slider.oninput = () => {
      states[m][i] = slider.valueAsNumber;
      format();
      update();
    };
  });
  update();
}
function update() {
  const current = states[mode],
    { principal, total, value, interest } = calculate(current, mode);
  current.forEach((v, i) => {
    const el = $("#r" + i);
    el.style.setProperty(
      "--progress",
      ((v - el.min) / (el.max - el.min)) * 100 + "%",
    );
    el.setAttribute("aria-valuetext", [money(v), v + "%", v + " years"][i]);
  });
  const label = mode ? "Estimated maturity value" : "Monthly EMI";
  $(".result").innerHTML =
    `${label}<strong style="--digits:${Math.max(10, money(value).length)}">${money(value)}</strong><div class="distribution" aria-hidden="true"><i style="width:${(100 * principal) / total}%"></i></div><div><b class="key">${mode ? "Amount invested" : "Principal"}</b><span>${money(principal)}</span></div><div><b class="key alt">${mode === 1 ? "Estimated gains" : "Total interest"}</b><span>${money(interest)}</span></div>${mode ? "" : "<div>Total repayment<span>" + money(total) + "</span></div>"}`;
  const big = $(".result strong"),
    start = previous || value,
    t0 = performance.now();
  cancelAnimationFrame(frame);
  if (
    !matchMedia("(prefers-reduced-motion: reduce)").matches &&
    start !== value
  ) {
    big.setAttribute("aria-label", money(value));
    const tick = (t) => {
      const k = Math.min(1, Math.max(0, (t - t0) / 280));
      previous = value + (start - value) * (1 - k) ** 3;
      big.textContent = money(previous);
      if (k < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  } else previous = value;
  $("#floating span").textContent =
    (mode ? "Maturity " : "EMI ") + money(value);
  window.dispatchEvent(
    new CustomEvent("balance", {
      detail: {
        amount: Math.sqrt(current[0] / Number($("#r0").max)),
        ratio: interest / total,
      },
    }),
  );
  compare.textContent = baseline ? "End comparison" : "Compare loans";
  compare.setAttribute("aria-expanded", !!baseline);
  versus.hidden = !baseline;
  if (baseline) renderComparison();
}
function renderComparison() {
  const b = states[0],
    a = calculate(baseline),
    c = calculate(b);
  const diff = (x, y) =>
    Math.round(x) === Math.round(y)
      ? "the same"
      : money(Math.abs(Math.round(x) - Math.round(y))) +
        (x < y ? " less" : " more");
  const rows = [
    ["Loan amount", money(baseline[0]), money(b[0])],
    ["Annual rate", baseline[1] + "%", b[1] + "%"],
    ["Years", baseline[2], b[2]],
    ["Monthly EMI", money(a.emi), money(c.emi)],
    ["Total interest", money(a.interest), money(c.interest)],
    ["Total repayment", money(a.total), money(c.total)],
  ];
  versus.innerHTML = `<h3>Compare loans</h3><p>A keeps your original inputs. Edit the calculator above to change B.</p><table><thead><tr><th>Loan</th><th>Option A</th><th>Option B</th></tr></thead><tbody>${rows.map(([label, a, b]) => "<tr><th>" + label + "</th><td>" + a + "</td><td>" + b + "</td></tr>").join("")}</tbody></table><p class="difference" aria-live="polite">With B, you pay ${diff(c.emi, a.emi)} per month and ${diff(c.interest, a.interest)} in total interest.</p><button id="changeB">Edit option B ↑</button>`;
  $("#changeB").onclick = () => $("#n0").focus();
}
compare.onclick = () => {
  if (baseline) {
    baseline = null;
    update();
    return;
  }
  baseline = states[0].slice();
  states[0][2] += states[0][2] <= 28 ? 2 : -2;
  $("#r2").value = states[0][2];
  $("#n2").value = states[0][2];
  update();
  versus.scrollIntoView({ block: "center" });
};
function rows() {
  let [balance, rate, y] = states[0];
  const { emi } = calculate(states[0]);
  return Array.from({ length: y * 12 }, (_, i) => {
    const interest = (balance * rate) / 1200,
      paid = emi - interest;
    balance = i === y * 12 - 1 ? 0 : balance - paid;
    return [i + 1, emi, paid, interest, balance];
  });
}
const columns = ["Month", "EMI", "Principal", "Interest", "Balance"];
schedule.onclick = () => {
  $("#payments .tablewrap").innerHTML =
    "<table><thead><tr>" +
    columns.map((x) => "<th>" + x + "</th>").join("") +
    "</tr></thead><tbody>" +
    rows()
      .map(
        (row) =>
          "<tr>" +
          row.map((v, i) => "<td>" + (i ? money(v) : v) + "</td>").join("") +
          "</tr>",
      )
      .join("") +
    "</tbody></table>";
  $("#payments").showModal();
};
$("#download").onclick = () => {
  const lines = [
    ["NKR Finances", ["Loan EMI", "Monthly SIP", "Fixed deposit"][mode]],
    ["Illustrative only. Excludes fees and taxes."],
    ["Currency", "INR"],
  ];
  function add(inputs, label) {
    const { emi, total, interest, principal } = calculate(inputs, mode);
    lines.push(
      [label],
      [mode === 1 ? "Monthly contribution" : "Amount", inputs[0]],
      ["Annual rate (%)", inputs[1]],
      ["Years", inputs[2]],
      ["Principal", principal],
      ["Interest or gains", interest.toFixed(2)],
      [mode ? "Maturity" : "Repayment", total.toFixed(2)],
    );
    if (!mode) lines.push(["Monthly EMI", emi.toFixed(2)]);
  }
  if (baseline) add(baseline, "Option A");
  add(states[mode], baseline ? "Option B" : "Summary");
  if (!mode)
    lines.push(
      [],
      ["Repayment schedule" + (baseline ? " for B" : "")],
      columns,
      ...rows().map((row) => row.map((v, i) => (i ? v.toFixed(2) : v))),
    );
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([lines.map((row) => row.join(",")).join("\r\n")], {
      type: "text/csv",
    }),
  );
  a.download = "NKR-" + ["loan", "SIP", "deposit"][mode] + ".csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
};
$("#reset").onclick = () => {
  states[mode] = defaults[mode].slice();
  show(mode);
};
tabs.forEach(
  (btn, i) =>
    (btn.onclick = () => {
      if (i !== mode) show(i);
    }),
);
window.plan = (m = 0, p, y, rate = defaults[m][1]) => {
  states[m] = [p, rate, y];
  show(m);
  root.scrollIntoView({ block: "start" });
};
function floating() {
  const box = $(".calc-controls").getBoundingClientRect(),
    result = $(".result").getBoundingClientRect();
  $("#floating").hidden =
    innerWidth > 780 ||
    box.top > innerHeight * 0.48 ||
    result.top < innerHeight - 70 ||
    box.bottom < 0;
}
addEventListener("scroll", floating, { passive: true });
addEventListener("resize", floating);
show(0);
floating();
