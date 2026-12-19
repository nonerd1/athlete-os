import type { Metadata } from "next";
import { NutritionPage } from "@/components/nutrition/NutritionPage";

export const metadata: Metadata = { title: "Nutrition" };

export default function Page() {
  return <NutritionPage />;
}
