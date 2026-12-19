"use client";

import { Tabs } from "radix-ui";
import { Sheet } from "@/components/ui/Sheet";
import { useQuickAddState, type QuickTab } from "./QuickAddContext";
import { MealForm, MeasureForm, StepsForm, WeightForm, WhoopForm, WorkoutPickForm } from "./forms";

const TABS: { id: QuickTab; label: string }[] = [
  { id: "meal", label: "Meal" },
  { id: "weight", label: "Weight" },
  { id: "measure", label: "Waist/BF" },
  { id: "steps", label: "Steps" },
  { id: "whoop", label: "Whoop day" },
  { id: "workout", label: "Workout" },
];

export function QuickAddSheet() {
  const { isOpen, setOpen, tab, setTab } = useQuickAddState();
  const close = () => setOpen(false);
  return (
    <Sheet open={isOpen} onOpenChange={setOpen} title="Add" description="Log a number. Today's date is filled in." dataUi="quickadd">
      <Tabs.Root value={tab} onValueChange={(v) => setTab(v as QuickTab)}>
        <Tabs.List aria-label="What to add" className="-mx-1 mb-5 flex gap-1 overflow-x-auto px-1 pb-1" data-ui="quickadd.tabs">
          {TABS.map((t) => (
            <Tabs.Trigger key={t.id} value={t.id} className="segmented-item shrink-0 border border-line" data-ui={`quickadd.tabs.${t.id}`}>
              {t.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        <Tabs.Content value="meal"><MealForm onDone={close} /></Tabs.Content>
        <Tabs.Content value="weight"><WeightForm onDone={close} /></Tabs.Content>
        <Tabs.Content value="measure"><MeasureForm onDone={close} /></Tabs.Content>
        <Tabs.Content value="steps"><StepsForm onDone={close} /></Tabs.Content>
        <Tabs.Content value="whoop"><WhoopForm onDone={close} /></Tabs.Content>
        <Tabs.Content value="workout"><WorkoutPickForm onDone={close} /></Tabs.Content>
      </Tabs.Root>
    </Sheet>
  );
}
