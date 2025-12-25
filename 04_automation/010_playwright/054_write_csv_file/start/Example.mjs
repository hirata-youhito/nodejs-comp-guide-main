import { chromium } from "@playwright/test";
import * as fs from "fs";
import { Parser } from "json2csv";

(async () => {
  const browser = await chromium.launch({ headless: false, slowMo: 500 });
  const page = await browser.newPage();
  await page.goto("http://localhost:3000");

  const pager3Locator = page.locator(".page-link.page-number >> nth=2");

  const cardLocators = page.locator(".cards.list-group-item");
  const cardCount = await cardLocators.count();

  const fetchedCards = [];
  for (let i = 0; i < cardCount; i++) {
    const cardLocator = cardLocators.locator(`nth=${i} >> a`);
    const personName = await cardLocator.textContent();

    await cardLocator.click();
    let companyText = "";
    try {
      const companyLocator = page.locator(".card-title.company");
      companyText = await companyLocator.textContent();
    } catch {}
    const divisionLocator = page.locator(".division");
    const divisionText = await divisionLocator.textContent();
    if (!divisionText.includes("係長")) {
      const backLocator = page.locator("text=戻る");
      await backLocator.click();
      continue;
    }

    fetchedCards.push({
      company: companyText,
      name: personName,
    });
  }

  await browser.close();

  const parser = new Parser();
  const csv = parser.parse(fetchedCards);

  fs.writeFileSync("./text-data.csv", csv);
})();
