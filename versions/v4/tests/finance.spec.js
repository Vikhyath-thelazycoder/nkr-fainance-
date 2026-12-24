const { test, expect } = require("@playwright/test");
test.use({ channel: "chrome", reducedMotion: "reduce" });
test.beforeEach(async ({ page }) => {
  await page.goto(process.env.NKR_URL || "http://127.0.0.1:8790/");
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
  await page.click(".pill");
  const stack = page.locator("#stack");
  await expect(stack).toHaveAttribute("data-ready", "true");
  const initial = await stack.screenshot();
  await page.press("#r0", "End");
  await expect
    .poll(async () => initial.equals(await stack.screenshot()))
    .toBe(false);
});
test("Service shortcuts open the right guide", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  for (let i = 0; i < 6; i++) {
    await page.locator(".rail button").nth(i).click();
    await expect(page.locator("#services details").nth(i)).toHaveAttribute(
      "open",
      "",
    );
  }
});
for (const width of [320, 390, 820, 1440]) {
  test("Hero EMI and breakdown agree at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await expect(page.locator("#monthly")).toHaveText("₹16,134");
    await page.press("#r1", "Home");
    await page.press("#amount", "End");
    await page.click('[data-years="1"]');
    const emi = await page.locator("#monthly").textContent();
    expect(emi).toBe("₹1,75,832");
    await page.click("#breakdown");
    await expect(page.locator("#r0")).toHaveValue("2000000");
    await expect(page.locator("#r1")).toHaveValue("10");
    await expect(page.locator("#r2")).toHaveValue("1");
    await expect(page.locator(".result strong")).toHaveText(emi);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
  });
}
