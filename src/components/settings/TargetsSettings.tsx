"use client";

import { Tile, TileHeader } from "@/components/ui/Tile";
import { TargetsFields, useTargetsForm } from "@/components/nutrition/TargetsFields";
import { useStore } from "@/lib/store";

export function TargetsSettings() {
  const { settings } = useStore();
  return (
    <Tile data-ui="settings.targets-section" aria-labelledby="targets-s-title">
      <TileHeader id="targets-s-title" title="Daily targets" meta={settings.targets.kcalIsPlaceholder ? <span className="pill">Calories are a placeholder</span> : null} />
      <Form key={JSON.stringify(settings.targets)} />
    </Tile>
  );
}

function Form() {
  const { settings } = useStore();
  const form = useTargetsForm(settings.targets);
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        form.save();
      }}
    >
      <TargetsFields form={form} idPrefix="st" />
      <p className="field-hint mt-2">Once 14 days are fully logged, Nutrition suggests a calorie number from your own data.</p>
      <button type="submit" className="btn btn-secondary mt-4" data-ui="settings.targets-save-btn">Save targets</button>
    </form>
  );
}
