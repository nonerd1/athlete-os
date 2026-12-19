"use client";

import { ThemePicker } from "./ThemePicker";
import { PlanSettings } from "./PlanSettings";
import { TargetsSettings } from "./TargetsSettings";
import { GoalsSettings } from "./GoalsSettings";
import { UnitsInfo } from "./UnitsInfo";
import { DataSettings } from "./DataSettings";
import { DemoSwitch } from "./DemoSwitch";
import { AccountSettings } from "./AccountSettings";

export function SettingsPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="t-display">Settings</h1>
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
        <ThemePicker className="lg:col-span-2" />
        <DemoSwitch />
        <PlanSettings />
        <TargetsSettings />
        <GoalsSettings />
        <DataSettings className="lg:col-span-2" />
        <UnitsInfo />
        <AccountSettings />
      </div>
    </div>
  );
}
