import { chromium } from "playwright";

const checks = [
  {
    id: "C1-banned-purple",
    desc: "No purple/indigo/violet in computed CSS custom properties",
    test: async (page) => {
      const hasPurple = await page.evaluate(() => {
        const root = getComputedStyle(document.documentElement);
        const all = ["--color-primary", "--color-primary-dark", "--color-primary-light", "--color-primary-muted"];
        const forbidden = /#(6d|7c|8b|93)[a-f0-9]{2,}i/;
        const bannedHex = /#[6-8][0-9a-f]0000|#8b5cf6|#7c3aed|#6d28d9|#4f46e5|#6366f1|#4338ca/i;
        for (const prop of all) {
          const v = root.getPropertyValue(prop) || "";
          if (bannedHex.test(v)) return true;
        }
        const bodyText = document.body.innerText;
        if (/\b#8b5cf6\b|\b#7c3aed\b/i.test(bodyText)) return true;
        return false;
      });
      return !hasPurple;
    },
  },
  {
    id: "H2-gradient-text",
    desc: "No gradient-text headlines (background-clip: text with gradient)",
    test: async (page) => {
      const hasGradientText = await page.evaluate(() => {
        const els = document.querySelectorAll("h1,h2,h3");
        for (const el of els) {
          const s = getComputedStyle(el);
          if (s.webkitBackgroundClip === "text" || s.backgroundClip === "text") {
            if (s.backgroundImage.includes("gradient")) return true;
          }
        }
        return false;
      });
      return !hasGradientText;
    },
  },
  {
    id: "K1-identical-3col",
    desc: "No identical 3-column feature grid repeated twice on page",
    test: async (page) => {
      const result = await page.evaluate(() => {
        const grids = [...document.querySelectorAll("[class*='grid-cols-3']")];
        const signatures = new Set();
        for (const g of grids) {
          const children = [...g.children];
          if (children.length !== 3) continue;
          const sig = children.map(c => c.tagName + ":" + c.innerHTML.length).join("|");
          signatures.add(sig);
        }
        return { totalGrids: grids.length, uniqueSigs: signatures.size, repeated: signatures.size < grids.length ? grids.length - signatures.size : 0 };
      });
      return result.repeated < 2;
    },
  },
  {
    id: "I1-emoji-icons",
    desc: "No emoji used as functional icons in body",
    test: async (page) => {
      const hasEmoji = await page.evaluate(() => {
        const emojiRegex = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu;
        const text = document.body.innerText;
        return emojiRegex.test(text);
      });
      return !hasEmoji;
    },
  },
  {
    id: "K3-hover-scale",
    desc: "No hover:scale-* class on any element",
    test: async (page) => {
      const hasScaleHover = await page.evaluate(() => {
        return !!document.querySelector("[class*='hover:scale']");
      });
      return !hasScaleHover;
    },
  },
  {
    id: "MO10-reduced-motion",
    desc: "prefers-reduced-motion is handled (CSS media query present)",
    test: async (page) => {
      const hasReducedMotion = await page.evaluate(() => {
        const sheets = [...document.styleSheets];
        for (const sheet of sheets) {
          try {
            for (const rule of sheet.cssRules) {
              if (rule.media && rule.media.mediaText?.includes("prefers-reduced-motion")) {
                return true;
              }
            }
          } catch { continue; }
        }
        return false;
      });
      return hasReducedMotion;
    },
  },
  {
    id: "T1-inter-only",
    desc: "Inter is not the only typeface; a display face is present",
    test: async (page) => {
      const fonts = await page.evaluate(() => {
        const fonts = new Set();
        document.querySelectorAll("*").forEach(el => {
          const f = getComputedStyle(el).fontFamily;
          if (f) fonts.add(f.split(",")[0].trim());
        });
        return [...fonts];
      });
      return fonts.length >= 2 || fonts.some(f => !/^Inter/i.test(f));
    },
  },
  {
    id: "N1-glass-navbar",
    desc: "Navbar is not glassmorphic (no backdrop-filter on header)",
    test: async (page) => {
      const hasGlass = await page.evaluate(() => {
        const nav = document.querySelector("header, [role='banner'], nav");
        if (!nav) return false;
        const s = getComputedStyle(nav);
        return s.backdropFilter && s.backdropFilter !== "none";
      });
      return !hasGlass;
    },
  },
  {
    id: "A11y-main",
    desc: "Page has <main> landmark",
    test: async (page) => {
      const hasMain = await page.evaluate(() => !!document.querySelector("main"));
      return hasMain;
    },
  },
  {
    id: "A11y-lang",
    desc: "HTML has lang attribute",
    test: async (page) => {
      const hasLang = await page.evaluate(() => {
        const lang = document.documentElement.getAttribute("lang");
        return !!lang && lang.length > 0;
      });
      return hasLang;
    },
  },
  {
    id: "H9-no-mockup-chrome",
    desc: "No fake macOS traffic-light dots in hero mockup",
    test: async (page) => {
      const hasDots = await page.evaluate(() => {
        const hero = document.querySelector('section[aria-label="Product introduction"]');
        if (!hero) return false;
        const dots = hero.querySelectorAll("span[class*='rounded-full'][class*='h-3'][class*='w-3']");
        return dots.length >= 3;
      });
      return !hasDots;
    },
  },
  {
    id: "K8-pricing-asymmetric",
    desc: "Pricing cards are not 3 identical equal-width columns",
    test: async (page) => {
      const isAsymmetric = await page.evaluate(() => {
        const pricing = document.querySelector('#pricing');
        if (!pricing) return true;
        const cards = pricing.querySelectorAll('[data-aos] > div, .grid > div');
        const cardDivs = [...pricing.querySelectorAll(".grid > div")].filter(d => d.querySelector('h3'));
        if (cardDivs.length < 2) return true;
        const widths = cardDivs.map(c => c.getBoundingClientRect().width);
        const allEqual = widths.every(w => Math.abs(w - widths[0]) < 2);
        return !allEqual;
      });
      return isAsymmetric;
    },
  },
  {
    id: "FO1-no-dead-footer",
    desc: "Footer does not have a 4-col mega grid of dead # links",
 test: async (page) => {
 const ok = await page.evaluate(() => {
 const footer = document.querySelector('footer');
 if (!footer) return true;
 const deadLinks = footer.querySelectorAll('a[href="#"]').length;
 return deadLinks <= 2;
 });
 return ok;
 },
 },
  {
    id: "I2-no-icon-boxes",
    desc: "Feature icons are not wrapped in colored rounded-square bg containers",
    test: async (page) => {
      const ok = await page.evaluate(() => {
        const feat = document.querySelector('#features');
        if (!feat) return true;
        const iconBoxes = feat.querySelectorAll(".bg-primary-muted, .bg-card-muted[class*='rounded'] > svg");
        return iconBoxes.length === 0;
      });
      return ok;
    },
  },
];

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
await page.goto("http://localhost:3001", { waitUntil: "networkidle" });
await page.waitForTimeout(1500);

await page.evaluate(() => {
  document.querySelectorAll("[data-aos]").forEach(el => el.classList.add("aos-animate"));
});
await page.waitForTimeout(500);

const results = [];
for (const check of checks) {
  try {
    const pass = await check.test(page);
    results.push({ id: check.id, desc: check.desc, pass });
  } catch (e) {
    results.push({ id: check.id, desc: check.desc, pass: false, error: String(e) });
  }
}

console.log("=== BexxRouter Anti-Slop Audit ===\n");
for (const r of results) {
  const mark = r.pass ? "PASS" : "FAIL";
  console.log(`[${mark}] ${r.id} — ${r.desc}${r.error ? ` (error: ${r.error})` : ""}`);
}
const passCount = results.filter(r => r.pass).length;
console.log(`\n${passCount}/${results.length} passed`);

await context.close();
await browser.close();
