"use client";

import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Headline } from "@/components/ui/Headline";
import { useQuickAdd } from "@/components/quickadd/QuickAddContext";
import { useStore } from "@/lib/store";
import { diffDays } from "@/lib/dates";
import { nutritionHeadline } from "@/lib/headline";
import { dayTotals } from "@/lib/nutrition";
import { DateNav } from "./DateNav";
import { DailyFuelCard } from "./DailyFuelCard";
import { FoodLog } from "./FoodLog";
import { RecentFoods } from "./RecentFoods";
import { TargetsCard } from "./TargetsCard";
import { CalibrationCard } from "./CalibrationCard";
import { ProteinDaysChart } from "./ProteinDaysChart";

export function NutritionPage() {
  const { data, settings, today } = useStore();
  const params = useSearchParams();
  const router = useRouter();
  const quick = useQuickAdd();
  const raw = params.get("date");
  const date = raw && /^\d{4}-\d{2}-\d{2}$/.test(raw) && diffDays(raw, today) >= 0 ? raw : today;
  const setDate = (d: string) => router.replace(d === today ? "/nutrition" : `/nutrition?date=${d}`, { scroll: false });

  const totals = useMemo(() => dayTotals(data.meals, date), [data.meals, date]);
  const fullyLogged = data.nutritionDays.some((n) => n.date === date && n.fullyLogged);
  const headline = nutritionHeadline({
    kcal: totals.kcal,
    kcalTarget: settings.targets.kcal,
    proteinG: totals.proteinG,
    proteinTarget: settings.targets.proteinG,
    mealCount: totals.count,
    fullyLogged,
    isToday: date === today,
  });

  return (
    <div className="flex flex-col gap-4">
      <Headline
        data={headline}
        dataUi="nutrition.headline"
        actions={
          <button type="button" className="btn btn-primary" onClick={() => quick.open("meal")} data-ui="nutrition.headline.log-btn">
            Log a meal
          </button>
        }
        aside={<DateNav date={date} today={today} onChange={setDate} />}
      />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <DailyFuelCard totals={totals} targets={settings.targets} className="lg:col-span-5" />
        <FoodLog date={date} fullyLogged={fullyLogged} className="lg:col-span-7 lg:row-span-2" />
        <RecentFoods date={date} className="lg:col-span-5" />
        <TargetsCard className="lg:col-span-4" />
        <CalibrationCard className="lg:col-span-4" />
        <ProteinDaysChart className="lg:col-span-4" />
      </div>
    </div>
  );
}
