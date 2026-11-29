import { chromium } from "playwright";

const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 375, height: 812 },
];

const browser = await chromium.launch();

for (const vp of viewports) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();
  await page.goto("http://localhost:3001", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);

  await page.evaluate(() => {
    document.querySelectorAll("[data-aos]").forEach((el) => {
      el.classList.add("aos-animate");
    });
  });
  await page.waitForTimeout(800);

  await page.screenshot({
    path: `/tmp/opencode/bexx-${vp.name}-full.png`,
    fullPage: true,
  });

  await page.screenshot({
    path: `/tmp/opencode/bexx-${vp.name}-viewport.png`,
  });

  const hscroll = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  console.log(`${vp.name}: horizontal scroll = ${hscroll}px`);

  await context.close();
}

await browser.close();
console.log("Screenshots saved to /tmp/opencode/");
