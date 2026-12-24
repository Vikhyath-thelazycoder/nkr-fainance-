const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const rupees = (x) => "₹" + Math.round(x).toLocaleString("en-IN");
const tabs = $$(".choices button");
const goals = [
  [
    ["Property budget (₹)", 5000000],
    ["Down payment (₹)", 1000000],
    ["Loan term (years)", 20],
  ],
  [
    ["Startup costs (₹)", 2000000],
    ["Your contribution (₹)", 500000],
    ["Loan term (years)", 5],
  ],
  [
    ["Monthly investment (₹)", 10000],
    ["Expected annual return (%)", 12],
    ["Investment period (years)", 10],
  ],
  [
    ["Who needs cover?", ["My family", "Myself", "My parents"]],
    ["Type of cover", ["Health", "Life", "Both"]],
    ["Existing policy", ["None", "Personal", "Through an employer"]],
  ],
];
let goal = 0;
const fields = $("#questions"),
  planner = $("#planner");
function goalFields(i) {
  goal = i;
  tabs.forEach((btn, j) => btn.setAttribute("aria-pressed", j === i));
  fields.innerHTML = goals[i]
    .map(([label, value], k) => {
      const [min, max, step] =
        k === 2
          ? [1, 30, 1]
          : i === 2
            ? k === 0
              ? [1, 1000000, 1]
              : [0, 30, 0.01]
            : [k === 0 ? 100 : 0, 500000000, 1];
      return (
        "<label>" +
        label +
        (Array.isArray(value)
          ? "<select>" +
            value.map((x) => "<option>" + x + "</option>").join("") +
            "</select>"
          : `<input type="number" inputmode="${step === 1 ? "numeric" : "decimal"}" min="${min}" max="${max}" step="${step}" required value="${value}">`) +
        "</label>"
      );
    })
    .join("");
  $("#planner button").textContent = [
    "Calculate EMI ↗",
    "Calculate EMI ↗",
    "Project my SIP ↗",
    "Build my enquiry ↗",
  ][i];
  fields.querySelectorAll("input").forEach((input) => {
    if (+input.max < 10000) return;
    const amount = document.createElement("small");
    amount.className = "money-hint";
    input.after(amount);
    input.oninput = () => {
      amount.textContent =
        input.value && input.validity.valid ? rupees(input.valueAsNumber) : "";
    };
    input.oninput();
  });
  goalPreview();
}
function goalPreview() {
  const [a, b, c] = fields.querySelectorAll("input,select");
  let summary = "";
  if (goal < 2) {
    const n = a.valueAsNumber - b.valueAsNumber;
    b.setCustomValidity(
      n < 100
        ? "Leave at least ₹100 to finance."
        : n > 50000000
          ? "This calculator covers loans up to ₹5 crore."
          : "",
    );
    if (planner.matches(":valid")) summary = "Loan required · " + rupees(n);
  } else if (goal === 2 && planner.matches(":valid"))
    summary =
      "Total contributions · " + rupees(a.valueAsNumber * c.valueAsNumber * 12);
  else if (goal === 3)
    summary = "Prepare questions about coverage and exclusions.";
  $("#goal-summary").value = summary;
}
fields.oninput = goalPreview;
tabs.forEach((el, i) => (el.onclick = () => goalFields(i)));
goalFields(0);
planner.onsubmit = (e) => {
  e.preventDefault();
  const [a, b, c] = [...fields.querySelectorAll("input,select")].map((el) =>
    goal === 3 ? el.value : +el.value,
  );
  if (goal === 3)
    insurance(
      `I’d like to discuss ${b.toLowerCase()} cover for ${a.toLowerCase()}. Existing policy — ${c}. What is included and excluded?`,
    );
  else if (goal === 2) window.plan(1, a, c, b);
  else window.plan(0, a - b, c);
};
const stories = [
  [
    "A shorter loan",
    "A shop owner needs ₹5 lakh for new equipment. At an illustrative 10% annual rate, choosing three years over five costs ₹5,510 more each month and saves about ₹56,602 in total interest.",
    "Compare both terms",
    () => {
      window.plan(0, 500000, 3);
      $("#compare").click();
    },
  ],
  [
    "The first home",
    "A couple has set aside ₹10 lakh for a ₹50 lakh flat. They want to see how a 20-year term affects the monthly payment on the remaining ₹40 lakh.",
    "Try the home loan",
    () => window.plan(0, 4000000, 20),
  ],
  [
    "A monthly habit",
    "A new graduate sets aside ₹5,000 a month. Over ten years that adds up to ₹6 lakh in contributions. Change the return assumption to explore different outcomes.",
    "Explore the SIP",
    () => window.plan(1, 5000, 10),
  ],
];
let current = 0;
function story(i) {
  current = (i + stories.length) % stories.length;
  const [title, copy, label, run] = stories[current];
  $("#stories article").innerHTML =
    `<h3>${title}</h3><p>${copy}</p><button class="textlink">${label} ↗</button>`;
  $("#stories article button").onclick = run;
  $(".paging span").textContent = current + 1 + " / " + stories.length;
}
$$(".paging button").forEach(
  (btn, i) => (btn.onclick = () => story(current + (i ? 1 : -1))),
);
story(0);
const form = $("#enquiry"),
  reply = form.elements.reply,
  question = form.elements.question;
let priorSuggestion = "";
function insurance(message) {
  form.elements.topic.value = "Insurance";
  if (!question.value.trim() || question.value === priorSuggestion) {
    question.value = message;
    priorSuggestion = message;
    question.setCustomValidity("");
  }
  $("#contact").scrollIntoView();
}
$("#ask-policy").onclick = () =>
  insurance(
    "I would like to compare insurance coverage, exclusions and premiums.",
  );
reply.oninput = () => reply.setCustomValidity("");
question.oninput = () => question.setCustomValidity("");
form.onsubmit = (e) => {
  e.preventDefault();
  const contact = reply.value.trim();
  if (
    !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contact) &&
    !/^\+?\d{7,15}$/.test(contact.replace(/[ ()-]/g, ""))
  )
    reply.setCustomValidity("Enter a phone number or email address.");
  if (!question.value.trim())
    question.setCustomValidity("Enter your question.");
  if (!form.reportValidity()) return;
  const data = Object.fromEntries(new FormData(form));
  $("#review pre").textContent =
    `NKR Finances — ${data.topic}\n\n${data.name.trim()}\n${contact}\n\n${data.question.trim()}`;
  $("#review").showModal();
};
form.onreset = () => {
  reply.setCustomValidity("");
  question.setCustomValidity("");
  $("#review pre").textContent = "";
};
$("#save").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([$("#review pre").textContent], {
      type: "text/plain;charset=utf-8",
    }),
  );
  a.download = "NKR-enquiry.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
};
$$("[data-legal]").forEach(
  (btn) =>
    (btn.onclick = () => {
      $("#legal h2").textContent = btn.textContent;
      $("#legal p").textContent =
        btn.dataset.legal === "privacy"
          ? "Calculations and draft enquiries run in your browser. The page does not send these values to NKR. Downloaded files remain on your device until you remove them."
          : "The tools provide illustrations using your inputs. Estimates exclude fees and taxes. They do not represent a loan approval, policy offer or guaranteed investment return. Review the provider’s written terms before committing.";
      $("#legal").showModal();
    }),
);
