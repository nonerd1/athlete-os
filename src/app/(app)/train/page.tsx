import type { Metadata } from "next";
import { TrainPage } from "@/components/train/TrainPage";

export const metadata: Metadata = { title: "Train" };

export default function Page() {
  return <TrainPage />;
}
