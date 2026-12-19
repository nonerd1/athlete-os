"use client";

import { ToggleGroup } from "radix-ui";
import { useStore } from "@/lib/store";
import { THEMES, type ThemeName } from "@/lib/types";

export function ThemeSwitcher({ dataUi = "shell.header.theme-switcher" }: { dataUi?: string }) {
  const { settings, setTheme } = useStore();
  return (
    <ToggleGroup.Root
      type="single"
      value={settings.theme}
      onValueChange={(v) => v && setTheme(v as ThemeName)}
      aria-label="Theme"
      className="segmented"
      data-ui={dataUi}
    >
      {THEMES.map((t) => (
        <ToggleGroup.Item key={t.id} value={t.id} className="segmented-item" data-ui={`${dataUi}.${t.id}`}>
          {t.label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}
