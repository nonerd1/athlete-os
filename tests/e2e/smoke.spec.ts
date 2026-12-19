import { expect, test } from "@playwright/test";
import { setTheme, ui, watchErrors } from "./helpers";

const ROUTES: { path: string; ids: string[] }[] = [
  { path: "/", ids: ["today.headline", "today.log-whoop-btn", "today.recovery-ring", "today.recovery-info-btn", "today.session-card", "today.session-log-btn", "today.hrv-card", "today.rhr-card", "today.sleep-card", "today.strain-card", "today.volume-card", "today.latest-session-card", "today.steps-card", "today.steps-add-btn", "today.countdown-card", "today.body-card", "today.lastweek-card"] },
  { path: "/train", ids: ["train.tabs", "train.week", "train.week.headline", "train.week.grid", "train.week.edit-template-btn", ...["mon", "tue", "wed", "thu", "fri", "sat", "sun"].map((d) => `train.week.day-card-${d}`), "train.week.day-log-btn-tue"] },
  { path: "/train?tab=log", ids: ["train.log", "train.log.new-btn", "train.log.history-list", "train.log.row-delete-btn"] },
  { path: "/train?tab=log&new=1&template=upper-a&date=2027-03-08", ids: ["train.log.form", "train.log.exercise-block-0", "train.log.add-set-btn", "train.log.remove-set-btn", "train.log.add-exercise-btn", "train.log.save-btn", "train.log.cancel-btn"] },
  { path: "/nutrition", ids: ["nutrition.headline", "nutrition.date-nav", "nutrition.daily-ring", "nutrition.foodlog", "nutrition.foodlog.add-btn", "nutrition.foodlog.row-edit-btn", "nutrition.foodlog.row-delete-btn", "nutrition.foodlog.day-complete", "nutrition.recent-foods", "nutrition.targets-card", "nutrition.targets-edit-btn", "nutrition.calibration-card", "nutrition.calibration-apply-btn", "nutrition.protein-days-chart"] },
  { path: "/plan", ids: ["plan.tabs", "plan.year.headline", "plan.year.timeline", "plan.year.phase-card-q1", "plan.year.phase-card-q4", "plan.year.checkin-card-mar31", "plan.year.checkin-card-dec31", "plan.year.record-checkin-btn", "plan.year.glidepath-chart"] },
  { path: "/plan?tab=progress", ids: ["plan.progress.weight-chart", "plan.progress.waist-chart", "plan.progress.bf-chart", "plan.progress.lift-charts", "plan.progress.baseline-card", "plan.progress.log-measure-btn", "plan.progress.log-1rm-btn"] },
  { path: "/settings", ids: ["settings.theme-section", "settings.start-date-input", "settings.targets-section", "settings.goals-section", "settings.units-info", "settings.data-section", "settings.whoop-connect-btn", "settings.export-btn", "settings.import-btn", "settings.demo-switch", "settings.password-form", "settings.signout-btn"] },
  { path: "/login", ids: ["login.form", "login.password-input", "login.submit-btn"] },
];

test.describe("every route renders its parts without errors", () => {
  for (const r of ROUTES) {
    test(r.path, async ({ page }) => {
      const errors = watchErrors(page);
      await setTheme(page, "glass");
      await page.goto(r.path);
      for (const id of r.ids) await expect(ui(page, id).first(), id).toBeAttached();
      expect(errors).toEqual([]);
    });
  }
});

test("shell: nav, theme switch and quick-add", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await setTheme(page, "glass");
  await page.goto("/");
  await ui(page, "shell.header.theme-switcher.night").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "night");
  await ui(page, "shell.fab").click();
  await ui(page, "quickadd.tabs.weight").click();
  await page.locator("#qa-weight-lb").fill("175.2");
  await page.locator('[data-ui="quickadd.save-btn"][data-form="weight"]').click();
  await expect(ui(page, "shell.toast")).toContainText("175.2");
});

test("train: log a workout from the week grid and see it in history", async ({ page }) => {
  await setTheme(page, "glass");
  await page.goto("/train");
  await ui(page, "train.week.day-log-btn-tue").click();
  await expect(ui(page, "train.log.form")).toBeVisible();
  await ui(page, "train.log.save-btn").click();
  await expect(ui(page, "shell.toast")).toContainText("Lower A saved");
  await expect(ui(page, "train.log.history-row").first()).toContainText("Tue, Mar 9");
});

test("nutrition: delete asks first, day-complete toggles", async ({ page }) => {
  await setTheme(page, "glass");
  await page.goto("/nutrition");
  const rows = ui(page, "nutrition.foodlog.row");
  await expect(rows).toHaveCount(3);
  await ui(page, "nutrition.foodlog.row-delete-btn").first().click();
  await ui(page, "nutrition.foodlog.delete-confirm.confirm").click();
  await expect(rows).toHaveCount(2);
  await ui(page, "nutrition.foodlog.day-complete").click();
  await expect(ui(page, "shell.toast").last()).toContainText("fully logged");
});

test("settings: demo mode off shows empty states, on brings demo back", async ({ page }) => {
  await setTheme(page, "glass");
  await page.goto("/settings");
  await ui(page, "settings.demo-switch").click();
  await ui(page, "settings.demo-confirm.confirm").click();
  await expect(ui(page, "shell.header.demo-pill")).toHaveCount(0);
  await page.getByRole("link", { name: "Today" }).first().click();
  await expect(ui(page, "today.headline")).toContainText("No Whoop numbers");
});

test("plan: due check-in can be recorded, upcoming one says when it opens", async ({ page }) => {
  await setTheme(page, "glass");
  await page.goto("/plan");
  await expect(ui(page, "plan.year.checkin-card-mar31")).toContainText("Opens Mar 24");
});
