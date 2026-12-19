import { test } from "@playwright/test";
import { setTheme, THEMES, ui, VIEWPORTS } from "./helpers";

/**
 * Phase 0 review set: every page and sub-tab, in all four themes, at iPhone
 * (390x844) and Mac (1440x900). Saved to screenshots/<viewport>/<theme>/.
 * Plus empty states (demo off) in Glass.
 */
const PAGES: { name: string; path: string; open?: "quickadd" | "template" }[] = [
  { name: "01-today", path: "/" },
  { name: "02-train-week", path: "/train" },
  { name: "03-train-log", path: "/train?tab=log" },
  { name: "04-train-log-form", path: "/train?tab=log&new=1&template=upper-a&date=2027-03-08" },
  { name: "05-train-template-editor", path: "/train", open: "template" },
  { name: "06-nutrition", path: "/nutrition" },
  { name: "07-plan-year", path: "/plan" },
  { name: "08-plan-progress", path: "/plan?tab=progress" },
  { name: "09-settings", path: "/settings" },
  { name: "10-quickadd", path: "/", open: "quickadd" },
  { name: "11-login", path: "/login" },
];

test.describe.configure({ mode: "parallel" });

for (const [vp, size] of Object.entries(VIEWPORTS)) {
  for (const theme of THEMES) {
    test(`${vp} ${theme}`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: size, deviceScaleFactor: 2, reducedMotion: "reduce" });
      const page = await ctx.newPage();
      await setTheme(page, theme);
      for (const p of PAGES) {
        await page.goto(p.path, { waitUntil: "networkidle" });
        if (p.open === "quickadd") await ui(page, "shell.fab").click();
        if (p.open === "template") await ui(page, "train.week.edit-template-btn").click();
        await page.waitForTimeout(400);
        await page.screenshot({ path: `screenshots/${vp}/${theme}/${p.name}.png`, fullPage: !p.open });
      }
      await ctx.close();
    });
  }
}

test("empty states (demo off)", async ({ browser }) => {
  for (const [vp, size] of Object.entries(VIEWPORTS)) {
    const ctx = await browser.newContext({ viewport: size, deviceScaleFactor: 2, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await setTheme(page, "glass", false);
    for (const p of PAGES.filter((x) => ["01-today", "03-train-log", "06-nutrition", "08-plan-progress"].includes(x.name))) {
      await page.goto(p.path, { waitUntil: "networkidle" });
      await page.waitForTimeout(400);
      await page.screenshot({ path: `screenshots/empty/${vp}-${p.name}.png`, fullPage: true });
    }
    await ctx.close();
  }
});
