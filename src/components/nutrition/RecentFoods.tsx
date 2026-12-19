"use client";

import { Plus } from "lucide-react";
import { Tile, TileHeader } from "@/components/ui/Tile";
import { EmptyState } from "@/components/ui/EmptyState";
import { useToast } from "@/components/ui/Toast";
import { useDemoSuffix } from "@/components/quickadd/forms";
import { newId, useStore } from "@/lib/store";
import type { ISODate } from "@/lib/dates";
import type { MealType } from "@/lib/types";

/** Favorites first, then foods logged recently. One tap adds it to the chosen day. */
export function RecentFoods({ date, className }: { date: ISODate; className?: string }) {
  const { data, saveMeal } = useStore();
  const toast = useToast();
  const suffix = useDemoSuffix();

  const seen = new Set<string>();
  const items: { name: string; kcal: number; proteinG: number; carbsG: number; fatG: number; mealType: MealType }[] = [];
  const lastType = (name: string) => [...data.meals].reverse().find((m) => m.name.toLowerCase() === name.toLowerCase())?.mealType ?? "snacks";
  for (const f of data.savedFoods) {
    seen.add(f.name.toLowerCase());
    items.push({ ...f, mealType: lastType(f.name) });
  }
  for (const m of [...data.meals].sort((a, b) => b.date.localeCompare(a.date))) {
    if (items.length >= 10) break;
    if (seen.has(m.name.toLowerCase())) continue;
    seen.add(m.name.toLowerCase());
    items.push(m);
  }

  return (
    <Tile data-ui="nutrition.recent-foods" aria-labelledby="recent-title" className={className}>
      <TileHeader id="recent-title" title="Recent foods" />
      {items.length === 0 ? (
        <EmptyState title="No recent foods yet" body="Foods you log, and ones you save as favorites, show up here for one-tap logging." />
      ) : (
        <ul className="flex flex-wrap gap-2">
          {items.map((f) => (
            <li key={f.name}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                data-ui="nutrition.recent-foods.chip"
                aria-label={`Add ${f.name}, ${f.kcal} kcal, ${f.proteinG} g protein`}
                onClick={() => {
                  saveMeal({ id: newId("meal"), date, mealType: f.mealType, name: f.name, kcal: f.kcal, proteinG: f.proteinG, carbsG: f.carbsG, fatG: f.fatG });
                  toast(`Added ${f.name}, ${f.kcal} kcal.${suffix}`);
                }}
              >
                <Plus size={14} aria-hidden /> {f.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </Tile>
  );
}
