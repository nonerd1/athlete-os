import type { Page } from "@playwright/test";

export const THEMES = ["glass", "calm", "editorial", "night"] as const;
export const VIEWPORTS = {
  iphone: { width: 390, height: 844 },
  mac: { width: 1440, height: 900 },
} as const;

export const ui = (page: Page, id: string) => page.locator(`[data-ui="${id}"]`);

/** Collects console errors and page errors so a test can assert there were none. */
export function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

export async function setTheme(page: Page, theme: string, demo = true) {
  await page.addInitScript(
    ([t, d]) => {
      localStorage.setItem("athlete-os-theme", t);
      localStorage.setItem("athlete-os-demo", d);
    },
    [theme, demo ? "on" : "off"],
  );
}
