const { test, expect } = require("@playwright/test");
test.use({ channel: "chrome", reducedMotion: "reduce" });
test.beforeEach(async ({ page }) => {
  await page.goto(process.env.NKR_URL || "http://127.0.0.1:8792/");
});
for (const width of [320, 390, 768, 1024, 1440]) {
  test("Fits width " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
  });
}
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
test("Mobile menu leads to service presets and retains input", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.click("#toggle");
  await page.click('nav a[href="#services"]');
  await expect(page.locator("nav")).toBeHidden();
  await page
    .locator("#services")
    .getByText("Home loans", { exact: true })
    .click();
  await page.click('[data-plan="0,4000000,20"]');
  await expect(page.locator(".result strong")).toHaveText("₹38,601");
  await page.click(".tabs button:nth-child(2)");
  await page.click(".tabs button:first-child");
  await expect(page.locator("#r0")).toHaveValue("4000000");
});
test("3D responds to keyboard, drag and amount", async ({ page }) => {
  const hero = page.locator("#coins");
  await expect(hero).toHaveAttribute("data-ready", "true");
  const first = await hero.screenshot();
  await hero.press("ArrowRight");
  await expect
    .poll(async () => first.equals(await hero.screenshot()))
    .toBe(false);
  const box = await hero.boundingBox();
  await page.mouse.move(box.x + 100, box.y + 100);
  await page.mouse.down();
  const second = await hero.screenshot();
  await page.mouse.move(box.x + 200, box.y + 100, { steps: 5 });
  await page.mouse.up();
  await expect
    .poll(async () => second.equals(await hero.screenshot()))
    .toBe(false);
  await page.click("nav a[href='#calculators']");
  const stack = page.locator("#stack");
  await expect(stack).toHaveAttribute("data-ready", "true");
  const initial = await stack.screenshot();
  await page.press("#r0", "End");
  await expect
    .poll(async () => initial.equals(await stack.screenshot()))
    .toBe(false);
});
test("Compare, change exact inputs and download the complete schedule", async ({
  page,
}) => {
  await page.click('[data-plan="0,500000,3"]');
  await page.click("#compare");
  await expect(page.locator("#versus")).toContainText("₹5,510 less");
  await expect(page.locator("#versus")).toContainText("₹56,602 more");
  await page.fill("#n0", "735000");
  await page.press("#n0", "Enter");
  await expect(page.locator("#r0")).toHaveValue("735000");
  await page.click("#schedule");
  await expect(page.locator("#payments tbody tr")).toHaveCount(60);
  await expect(
    page.locator("#payments tbody tr:last-child td:last-child"),
  ).toHaveText("₹0");
  await page.keyboard.press("Escape");
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.click("#download"),
  ]);
  const csv = require("node:fs").readFileSync(await download.path(), "utf8");
  expect(csv).toContain("Option A");
  expect(csv).toContain("735000");
  expect(csv).toMatch(/60,.*0\.00$/);
  await page.click("#reset");
  await expect(page.locator("#versus")).toBeHidden();
  await expect(page.locator("#n0")).toHaveValue("10,00,000");
});
test("All goal paths pass values to the intended tool", async ({ page }) => {
  await page.click(".pill");
  await expect(page).toHaveURL(/#goals$/);
  await page.click("#planner button");
  await expect(page.locator("#r0")).toHaveValue("4000000");
  await page.click(".choices button:nth-child(2)");
  await page.fill("#questions label:first-child input", "2100000");
  await page.click("#planner button");
  await expect(page.locator("#r0")).toHaveValue("1600000");
  await page.click(".choices button:nth-child(3)");
  await page.fill("#questions label:nth-child(2) input", "8.75");
  await page.click("#planner button");
  await expect(page.locator("#r1")).toHaveValue("8.75");
  await page.click(".choices button:last-child");
  await page.click("#planner button");
  await expect(page.locator("#enquiry select")).toHaveValue("Insurance");
  await expect(page.locator("textarea")).toHaveValue(
    /health cover for my family/,
  );
});
test("Enquiry draft remains local", async ({ page }) => {
  const requests = [];
  page.on("request", (request) => requests.push(request.url()));
  await page.fill('[name="name"]', "Sample Visitor");
  await page.fill('[name="reply"]', "visitor@example.com");
  await page.fill("textarea", "Can we discuss a home loan?");
  await page.click("#enquiry .go");
  await expect(page.locator("#review pre")).toContainText("home loan");
  const [draft] = await Promise.all([
    page.waitForEvent("download"),
    page.click("#save"),
  ]);
  expect(draft.suggestedFilename()).toBe("NKR-enquiry.txt");
  await page.click("#review .form-actions button:last-child");
  await page.click("#enquiry [type=reset]");
  await expect(page.locator("textarea")).toHaveValue("");
  expect(requests.filter((url) => url.startsWith("http"))).toEqual([]);
});
for (const width of [390, 1440]) {
  test("Navigation and service previews " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    if (width === 390) {
      await page.click("#toggle");
      await page.click("#expand");
    } else await page.hover("#browse a");
    await expect(page.locator("#mega")).toBeVisible();
    await page.click('[data-svc="4"]');
    await expect(page.locator("#services details").nth(4)).toHaveAttribute(
      "open",
      "",
    );
    await expect(page.locator("#model-slot canvas")).toBeAttached();
    await page.locator("#calculators").evaluate((el) => el.scrollIntoView());
    if (width === 390) {
      await expect(page.locator("#floating")).toBeVisible();
      await page.click("#floating");
      await expect(page.locator("#floating")).toBeHidden();
    }
    await page.click('[data-legal="privacy"]');
    await expect(page.locator("#legal")).toBeVisible();
  });
}
test("Stories open working examples, FAQ and keyboard menu respond", async ({
  page,
}) => {
  await page.focus("#expand");
  await page.keyboard.press("Enter");
  await expect(page.locator("#mega")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mega")).toBeHidden();
  await page.click("#stories article button");
  await expect(page.locator("#versus")).toContainText("₹56,602 more");
  await page.click('[aria-label="Previous story"]');
  await page.click("#stories article button");
  await expect(page.locator("#n0")).toHaveValue("5,000");
  await page.click("#faq details:nth-child(2) summary");
  await expect(page.locator("#faq details:nth-child(2) p")).toBeVisible();
});
test("Invalid goal values and enquiry details cannot pass", async ({
  page,
}) => {
  await page.fill("#questions label:nth-child(2) input", "6000000");
  await page.click("#planner button");
  await expect(page.locator("#goal-summary")).toBeEmpty();
  await page.fill('[name="name"]', "Sample");
  await page.fill('[name="reply"]', "invalid");
  await page.fill("textarea", "A question");
  await page.click("#enquiry .go");
  await expect(page.locator("#review")).not.toBeVisible();
  await expect(page.locator("input:invalid")).toHaveCount(2);
});
