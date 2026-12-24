const { test, expect } = require("@playwright/test");
const url = process.env.NKR_URL || "http://127.0.0.1:8792/";
test.use({ channel: "chrome", reducedMotion: "reduce" });
test.describe.configure({ mode: "parallel" });
test.beforeEach(async ({ page }) => {
  await page.goto(url);
});
const world = (page) => page.locator("#world");
const ready = (page) => expect(world(page)).toHaveAttribute("data-ready", "true");

for (const width of [320, 390, 768, 1024, 1440])
  test("Fits width " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });

test("EMI, monthly investing and quarterly deposits", async ({ page }) => {
  const section = page.locator("#calculators");
  for (const [name, initial, zero] of [
    ["Loan EMI", "₹21,247", "₹16,667"],
    ["SIP", "₹23,23,391", "₹12,00,000"],
    ["Fixed deposit", "₹1,23,144", "₹1,00,000"],
  ]) {
    await section.getByRole("button", { name, exact: true }).click();
    await expect(section).toContainText(initial);
    await section.getByRole("slider").nth(1).press("Home");
    await expect(section).toContainText(zero);
  }
});

test("Every worked example matches the calculator it opens", async ({ page }) => {
  const buttons = page.locator("[data-plan]");
  await expect(buttons).toHaveCount(5);
  for (let i = 0; i < 5; i++) {
    const shown = await page.locator(".stop .sum strong").nth(i).textContent();
    await buttons.nth(i).click();
    await expect(page.locator(".result strong")).toHaveText(shown);
  }
});

test("Loads every file without errors", async ({ page }) => {
  const problems = [];
  page.on("pageerror", (e) => problems.push(e.message));
  page.on("response", (r) => r.status() >= 400 && problems.push(r.url()));
  await page.reload();
  await ready(page);
  await page.locator("#stories img").first().scrollIntoViewIfNeeded();
  await page.waitForLoadState("networkidle");
  expect(problems).toEqual([]);
});

test("Selecting the headline never shows text over the coin", async ({ page }) => {
  await ready(page);
  const style = await page.evaluate(() => {
    const e = document.querySelector("h1 span span");
    return [getComputedStyle(e).userSelect, ...[...document.querySelectorAll("h1, h1 span")].map((n) => getComputedStyle(n, "::selection").color)];
  });
  expect(style).toEqual(["none", ...Array(4).fill("rgba(0, 0, 0, 0)")]);
});

test("Coin flips, and the coin stacks follow the calculator", async ({ page }) => {
  await ready(page);
  await page.click("#flip");
  await expect(page.locator("#side")).toHaveText("NKR side up");
  await page.click("#flip");
  await expect(page.locator("#side")).toHaveText("Rupee side up");
  await page.locator("#calculators").evaluate((el) => el.scrollIntoView());
  const area = { clip: { x: 560, y: 150, width: 200, height: 420 } };
  await page.waitForTimeout(400);
  const before = await page.screenshot(area);
  await page.locator("#r1").press("End");
  await expect.poll(async () => before.equals(await page.screenshot(area))).toBe(false);
  await page.click(".tabs button:nth-child(2)");
  await expect(page.locator("#is-red")).toHaveText("Estimated gains");
});

test("Goals reach the calculator and the enquiry", async ({ page }) => {
  await page.click("#plan");
  await expect(page).toHaveURL(/#goals$/);
  await page.click("#planner button");
  await expect(page.locator("#r0")).toHaveValue("4000000");
  await page.click(".choices button:nth-child(3)");
  await page.fill("#questions label:nth-child(2) input", "8.75");
  await page.click("#planner button");
  await expect(page.locator("#r1")).toHaveValue("8.75");
  await page.click(".choices button:last-child");
  await page.click("#planner button");
  await expect(page.locator("textarea")).toHaveValue(/health cover for my family/);
});

test("Compare, schedule and CSV", async ({ page }) => {
  await page.click('[data-plan="0,500000,3"]');
  await page.click("#compare");
  await expect(page.locator("#versus")).toContainText("₹5,510 less");
  await page.click("#schedule");
  await expect(page.locator("#payments tbody tr")).toHaveCount(60);
  await expect(page.locator("#payments tbody tr:last-child td:last-child")).toHaveText("₹0");
  await page.click('[aria-label="Close schedule"]');
  const [file] = await Promise.all([page.waitForEvent("download"), page.click("#download")]);
  expect(file.suggestedFilename()).toBe("NKR-loan.csv");
  const csv = require("node:fs").readFileSync(await file.path(), "utf8");
  expect(csv).toContain("Option A");
  expect(csv).toMatch(/60,.*0\.00$/);
  await page.click("#reset");
  await expect(page.locator("#versus")).toBeHidden();
});

test("Enquiry validates and stays on the device", async ({ page }) => {
  const requests = [];
  await page.waitForLoadState("networkidle");
  await page.fill('[name="name"]', "Sample Visitor");
  await page.fill('[name="reply"]', "invalid");
  await page.fill("textarea", "Can we discuss a home loan?");
  await page.click("#enquiry .button");
  await expect(page.locator("#review")).not.toBeVisible();
  page.on("request", (r) => r.url().startsWith("http") && requests.push(r.url()));
  await page.fill('[name="reply"]', "visitor@example.com");
  await page.click("#enquiry .button");
  await expect(page.locator("#review pre")).toContainText("home loan");
  const [draft] = await Promise.all([page.waitForEvent("download"), page.click("#save")]);
  expect(draft.suggestedFilename()).toBe("NKR-enquiry.txt");
  expect(requests).toEqual([]);
});

test("Phone menu, stories, questions and legal text", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.click("#toggle");
  await expect(page.locator("#nav")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#nav")).toBeHidden();
  await page.click("#toggle");
  await page.click('#nav a[href="#faq"]');
  await expect(page.locator("#nav")).toBeHidden();
  await page.click("#faq details:nth-child(2) summary");
  await expect(page.locator("#faq details:nth-child(2) p")).toBeVisible();
  await page.click('[aria-label="Next story"]');
  await expect(page.locator("#stories img:visible")).toHaveAttribute("src", /home/);
  await page.click('[data-legal="privacy"]');
  await expect(page.locator("#legal")).toBeVisible();
});

test("Stories open their working examples", async ({ page }) => {
  await page.click("#stories article button");
  await expect(page.locator("#versus")).toContainText("₹56,602 more");
  await page.click('[aria-label="Previous story"]');
  await page.click("#stories article button");
  await expect(page.locator("#n0")).toHaveValue("5,000");
});

test("A down payment above the budget cannot pass", async ({ page }) => {
  await page.fill("#questions label:nth-child(2) input", "6000000");
  await page.click("#planner button");
  await expect(page.locator("#goal-summary")).toBeEmpty();
  await expect(page.locator("#r0")).toHaveValue("1000000");
});

test("The phone result bar leads to the result", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator(".calc-controls").evaluate((el) => scrollTo(0, scrollY + el.getBoundingClientRect().top - 340));
  await expect(page.locator("#floating")).toBeVisible();
  await page.click("#floating");
  await expect(page.locator("#floating")).toBeHidden();
});

test("Without WebGL the page still reads and calculates", async ({ page }) => {
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
      return /webgl/.test(type) ? null : get.call(this, type, ...rest);
    };
  });
  await page.goto(url);
  await expect(page.locator("html")).toHaveClass(/no-world/);
  await expect(page.locator("h1")).not.toHaveCSS("color", "rgba(0, 0, 0, 0)");
  await page.click('[data-plan="0,4000000,20"]');
  await expect(page.locator(".result strong")).toHaveText("₹38,601");
  await page.locator("#home").scrollIntoViewIfNeeded();
  await page.screenshot({ path: "test-results/no-world.jpg", type: "jpeg", quality: 60 });
});

test("The 3D floor is the same cream as the page", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(url);
  await page.waitForSelector("#world[data-ready=true]");
  const shot = await page.screenshot({ clip: { x: 1400, y: 300, width: 30, height: 30 } });
  const off = await page.evaluate(async (data) => {
    const image = await createImageBitmap(await (await fetch("data:image/png;base64," + data)).blob());
    const g = new OffscreenCanvas(30, 30).getContext("2d");
    g.drawImage(image, 0, 0);
    const d = g.getImageData(0, 0, 30, 30).data, sum = [0, 0, 0];
    d.forEach((v, i) => i % 4 < 3 && (sum[i % 4] += v / 900));
    return Math.max(...[0xf4, 0xee, 0xe1].map((v, i) => Math.abs(v - sum[i])));
  }, shot.toString("base64"));
  expect(off).toBeLessThan(5);
});
