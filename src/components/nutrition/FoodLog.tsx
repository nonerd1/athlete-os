"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { Check, Pencil, Plus, Trash2 } from "lucide-react";
import { Tile, TileHeader } from "@/components/ui/Tile";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { useToast } from "@/components/ui/Toast";
import { useQuickAdd } from "@/components/quickadd/QuickAddContext";
import { useDemoSuffix } from "@/components/quickadd/forms";
import { useStore } from "@/lib/store";
import { formatWithWeekday, type ISODate } from "@/lib/dates";
import { formatInt } from "@/lib/units";
import { MEAL_TYPES, type Meal } from "@/lib/types";
import { MealEditSheet } from "./MealEditSheet";

export function FoodLog({ date, fullyLogged, className }: { date: ISODate; fullyLogged: boolean; className?: string }) {
  const { data, today, deleteMeal, setDayLogged } = useStore();
  const quick = useQuickAdd();
  const toast = useToast();
  const suffix = useDemoSuffix();
  const [editing, setEditing] = useState<Meal | null>(null);
  const [pending, setPending] = useState<Meal | null>(null);
  const meals = data.meals.filter((m) => m.date === date);

  return (
    <Tile data-ui="nutrition.foodlog" aria-labelledby="foodlog-title" className={className}>
      <TileHeader
        id="foodlog-title"
        title={date === today ? "Food log" : `Food log · ${formatWithWeekday(date)}`}
        meta={
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => quick.open("meal")} data-ui="nutrition.foodlog.add-btn">
            <Plus size={16} aria-hidden /> Log a meal
          </button>
        }
      />
      {meals.length === 0 ? (
        <EmptyState title="Nothing logged this day" body="Log meals as you go, or tap a recent food to add it again. Protein is the number that matters most." />
      ) : (
        <div className="flex flex-col gap-4">
          {MEAL_TYPES.map((mt) => {
            const rows = meals.filter((m) => m.mealType === mt.id);
            if (rows.length === 0) return null;
            const kcal = rows.reduce((s, m) => s + m.kcal, 0);
            return (
              <section key={mt.id} aria-labelledby={`meal-${mt.id}`}>
                <h3 id={`meal-${mt.id}`} className="mb-1 flex justify-between text-[length:var(--text-sm)] font-semibold text-ink-2">
                  <span>{mt.label}</span>
                  <span className="tabular-nums">{formatInt(kcal)} kcal</span>
                </h3>
                <ul className="divide-y divide-[var(--line)]">
                  {rows.map((m) => (
                    <li key={m.id} className="flex items-center gap-2 py-2" data-ui="nutrition.foodlog.row">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-ink">{m.name}</p>
                        <p className="text-[length:var(--text-sm)] tabular-nums text-ink-3">
                          {formatInt(m.kcal)} kcal · P {formatInt(m.proteinG)} · C {formatInt(m.carbsG)} · F {formatInt(m.fatG)} g
                        </p>
                      </div>
                      <button type="button" className="btn btn-ghost btn-icon" aria-label={`Edit ${m.name}`} onClick={() => setEditing(m)} data-ui="nutrition.foodlog.row-edit-btn">
                        <Pencil size={16} aria-hidden />
                      </button>
                      <button type="button" className="btn btn-ghost btn-icon" aria-label={`Delete ${m.name}`} onClick={() => setPending(m)} data-ui="nutrition.foodlog.row-delete-btn">
                        <Trash2 size={16} aria-hidden />
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}
      <div className="mt-5 border-t border-line pt-4">
        <label className="flex cursor-pointer items-start gap-3" data-ui="nutrition.foodlog.day-complete">
          <input
            type="checkbox"
            className="peer sr-only"
            checked={fullyLogged}
            onChange={(e) => {
              setDayLogged({ date, fullyLogged: e.target.checked });
              toast(e.target.checked ? `Marked fully logged.${suffix}` : `No longer marked fully logged.${suffix}`);
            }}
          />
          <span
            aria-hidden
            className={clsx(
              "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-[var(--focus)]",
              fullyLogged ? "border-transparent bg-[var(--accent)] text-[var(--accent-ink)]" : "border-[var(--line-strong)]",
            )}
          >
            {fullyLogged ? <Check size={16} /> : null}
          </span>
          <span>
            <span className="block font-semibold text-ink">Day fully logged</span>
            <span className="block text-[length:var(--text-sm)] text-ink-2">Tick when everything you ate is in. Only these days count toward the calorie estimate.</span>
          </span>
        </label>
      </div>
      <MealEditSheet meal={editing} onClose={() => setEditing(null)} />
      <ConfirmDialog
        open={pending != null}
        onOpenChange={(o) => !o && setPending(null)}
        title="Delete this entry?"
        body={pending ? `${pending.name}, ${pending.kcal} kcal.` : ""}
        confirmLabel="Delete"
        danger
        onConfirm={() => {
          if (!pending) return;
          deleteMeal(pending.id);
          toast(`Deleted ${pending.name}.${suffix}`);
          setPending(null);
        }}
        dataUi="nutrition.foodlog.delete-confirm"
      />
    </Tile>
  );
}
