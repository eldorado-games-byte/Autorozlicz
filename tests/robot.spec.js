const { test, expect, devices } = require("@playwright/test");

const APP_URL = process.env.APP_URL || "http://127.0.0.1:8080/index.html";

test.use({ ...devices["iPhone 13"], defaultBrowserType: "chromium" });

async function holdButton(page, selector, ms) {
  const loc = page.locator(selector);
  await loc.scrollIntoViewIfNeeded();
  const box = await loc.boundingBox();
  if (!box) throw new Error("Brak elementu: " + selector);
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(ms);
  await page.mouse.up();
}

async function slideSlowly(page, knobSel, trackSel) {
  const knobLoc = page.locator(knobSel);
  const trackLoc = page.locator(trackSel);
  await trackLoc.scrollIntoViewIfNeeded();
  const knob = await knobLoc.boundingBox();
  const track = await trackLoc.boundingBox();
  if (!knob || !track) throw new Error("Brak suwaka");
  const startX = knob.x + knob.width / 2;
  const y = knob.y + knob.height / 2;
  const endX = track.x + track.width + 60;
  await page.mouse.move(startX, y);
  await page.mouse.down();
  for (let i = 1; i <= 20; i++) {
    await page.mouse.move(startX + ((endX - startX) * i) / 20, y);
    await page.waitForTimeout(45);
  }
  await page.mouse.up();
}

test.describe("Lucky Cash V21.0 — robot przeglądarkowy", () => {
  let consoleErrors = [];

  test.beforeEach(async ({ page }) => {
    consoleErrors = [];
    page.on("pageerror", err => consoleErrors.push("PAGEERROR: " + err.message));
    page.on("console", m => {
      if (m.type() === "error" && !m.text().includes("Failed to load resource")) {
        consoleErrors.push("CONSOLE: " + m.text());
      }
    });
    page.on("dialog", d => d.accept());
    await page.goto(APP_URL);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      await page.screenshot({ path: testInfo.outputPath("blad.png"), fullPage: true });
    }
    expect(consoleErrors, "Nieoczekiwane błędy JS w konsoli").toEqual([]);
  });

  test("Pełny obieg: start → dołożenie → serwis/zwrot → odczyt → reload → podlicz → rozlicz → PDF → koniec sezonu", async ({ page }) => {
    await page.selectOption("#pointSelect", "Kołobrzeg Kemping");

    // 1. Start — automat #1 (Cymbergaj)
    await page.click("#phaseStartBtn");
    await page.fill("#mechStartInput", "1000");
    await page.fill("#elecStartInput", "1000");
    await page.click("#confirmSaveBtn");
    await expect(page.locator("#statusSub")).toContainText("Zapisano:");
    await page.waitForTimeout(1600);

    // 2. Start — automat #2 (Zbijak)
    await page.fill("#mechStartInput", "500");
    await page.fill("#elecStartInput", "500");
    await page.click("#confirmSaveBtn");
    await page.waitForTimeout(1600);

    // 3. Start — automat #3 (Gift Wheel)
    await page.fill("#mechStartInput", "200");
    await page.fill("#elecStartInput", "200");
    for (let t = 1; t <= 5; t++) await page.fill(`#t${t}StartInput`, t === 1 ? "10" : "0");
    await page.fill("#bnStartInput", "100");
    await page.click("#confirmSaveBtn");
    await page.waitForTimeout(1600);

    // 4. Odczyt — Gift Wheel + blokada cofnięcia + dołożenie + serwis + zwrot
    await page.locator("#machineButtons button").nth(2).click();
    await expect(page.locator("#phaseEndBtn")).toHaveClass(/phase-active/);

    await page.fill("#mechEndInput", "150");
    await page.locator("#mechEndInput").blur();
    await expect(page.locator("#meterReversalBanner")).toBeVisible();
    await expect(page.locator("#confirmSaveBtn")).toBeDisabled();

    await page.fill("#mechEndInput", "1200");
    await page.fill("#elecEndInput", "1200");
    await page.fill("#machineCardInput", "300");

    await page.fill("#topupQtyInput", "5");
    await page.click("#topupBtnConfirm");
    await expect(page.locator("#t1StartInput")).toHaveValue("15");

    await page.fill("#t1LeftInput", "10");
    await page.fill("#bnLeftInput", "50");

    await page.click("#addServiceBtn");
    await page.fill("#serviceAmountInput", "50");
    await page.click("#saveServiceBtn");

    await page.click("#addRefundBtn");
    await page.fill("#refundAmountInput", "20");
    await page.click("#saveRefundBtn");

    await page.click("#confirmSaveBtn");
    await expect(page.locator("#statusSub")).toContainText("Zapisano:");
    await page.waitForTimeout(1600);

    // 5. Odczyty zerowe na pozostałych 2 automatach
    await page.locator("#machineButtons button").nth(0).click();
    await page.fill("#mechEndInput", "1000");
    await page.fill("#elecEndInput", "1000");
    await page.click("#confirmSaveBtn");
    await page.waitForTimeout(1600);

    await page.locator("#machineButtons button").nth(1).click();
    await page.fill("#mechEndInput", "500");
    await page.fill("#elecEndInput", "500");
    await page.click("#confirmSaveBtn");
    await page.waitForTimeout(1600);

    // 6. Odświeżenie strony i kontrola localStorage
    await page.reload();
    await page.selectOption("#pointSelect", "Kołobrzeg Kemping");
    await expect(page.locator("#recordsList .entry-card")).toHaveCount(6);

    const ls = await page.evaluate(() => JSON.parse(localStorage.getItem("ROZLICZ_PRO_LITE_V20_02") || "{}"));
    expect(ls.records?.["Kołobrzeg Kemping"]?.length).toBe(6);

    // 7. Podlicz i sprawdź kwoty (930 obrót, 70 nagrody, 860 do podziału)
    await page.locator(".csv-grid button:has-text('Podlicz')").click();
    await expect(page.locator("#settlementCard")).toBeVisible();
    await expect(page.locator("#setMachineTurnover")).toContainText("930,00 PLN");
    await expect(page.locator("#setPrizesCost")).toContainText("70,00 PLN");
    await expect(page.locator("#setTurnover")).toContainText("860,00 PLN");

    // 8. Rozlicz punkt i sprawdź zawartość raportu PDF
    await page.evaluate(() => { window.print = () => { window.__printed = true; }; });
    await page.click("button:has-text('Rozlicz punkt i raport PDF')");
    await expect(page.locator("#printReport")).toContainText("ELDORADO");
    await expect(page.locator("#printReport")).toContainText("860,00 PLN");
    await expect(page.locator("#reprintReportBtn")).toBeVisible();

    // 9. Suwak zakończenia sezonu
    await slideSlowly(page, "#slideEndSeasonWrap .slide-knob", "#slideEndSeasonWrap .slide-track");
    await expect(page.locator("#seasonStatusLine")).toContainText("zakończony");
  });

  test("Przytrzymania (Edytuj automaty 2s, + Automat 1.5s) i Stan nagród", async ({ page }) => {
    await holdButton(page, "#editMachinesHoldBtn", 2200);
    await expect(page.locator("#editMachinesBox")).toBeVisible();

    await holdButton(page, "#addMachineHoldBtn", 1700);
    await expect(page.locator("#addMachineBox")).toBeVisible();

    await page.click("#prizeStockBtn");
    await expect(page.locator("#prizeStockBody")).toBeVisible();
  });

  test("Test małpy: wszystkie 43 punkty + Podlicz + Rok bez błędów konsoli", async ({ page }) => {
    const points = await page.locator("#pointSelect option").evaluateAll(o => o.map(x => x.value));
    expect(points.length).toBeGreaterThanOrEqual(40);

    for (let i = 0; i < points.length; i++) {
      await page.selectOption("#pointSelect", points[i]);
      const tiles = page.locator("#machineButtons button");
      const cnt = await tiles.count();
      if (cnt > 0) await tiles.nth(i % cnt).click();
    }
    await page.click("button:has-text('Rok')");
    await expect(page.locator("#yearSummaryCard")).toBeVisible();
  });
});
