"use client";

import { useState, type FormEvent } from "react";
import { Sheet } from "@/components/ui/Sheet";
import { useStore } from "@/lib/store";
import { TargetsFields, useTargetsForm } from "./TargetsFields";

export function TargetsDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange} title="Edit targets" description="Carbs fill whatever calories are left after protein and the fat floor." dataUi="nutrition.targets-dialog">
      {open ? <Body onDone={() => onOpenChange(false)} /> : null}
    </Sheet>
  );
}

function Body({ onDone }: { onDone: () => void }) {
  const { settings } = useStore();
  const form = useTargetsForm(settings.targets);
  const [saving] = useState(false);
  function submit(e: FormEvent) {
    e.preventDefault();
    if (form.save()) onDone();
  }
  return (
    <form onSubmit={submit} noValidate>
      <TargetsFields form={form} idPrefix="td" />
      <div className="mt-6 flex justify-end gap-2">
        <button type="button" className="btn btn-secondary" onClick={onDone}>Cancel</button>
        <button type="submit" className="btn btn-primary" disabled={saving} data-ui="nutrition.targets-dialog.save-btn">Save targets</button>
      </div>
    </form>
  );
}
