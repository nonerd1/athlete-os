"use client";

import { useMemo } from "react";
import { useStore } from "@/lib/store";
import { todaySummary } from "@/lib/summary";
import { TodayHeadline } from "./TodayHeadline";
import { TodaySessionCard } from "./TodaySessionCard";
import { HrvCard } from "./HrvCard";
import { RhrCard } from "./RhrCard";
import { SleepCard } from "./SleepCard";
import { StrainCard } from "./StrainCard";
import { VolumeCard } from "./VolumeCard";
import { LatestSessionCard } from "./LatestSessionCard";
import { StepsCard } from "./StepsCard";
import { CountdownCard } from "./CountdownCard";
import { BodySnapshotCard } from "./BodySnapshotCard";
import { LastWeekCard } from "./LastWeekCard";

export function TodayPage() {
  const { data, settings, today } = useStore();
  const s = useMemo(() => todaySummary(data, settings, today), [data, settings, today]);
  return (
    <div className="flex flex-col gap-4">
      <TodayHeadline s={s} />
      <div className="grid grid-cols-2 gap-4 max-lg:grid-flow-row-dense lg:grid-cols-12">
        <TodaySessionCard s={s} />
        <HrvCard s={s} />
        <RhrCard s={s} />
        <SleepCard s={s} />
        <StrainCard s={s} />
        <BodySnapshotCard s={s} />
        <StepsCard s={s} />
        <CountdownCard s={s} />
        <VolumeCard s={s} />
        <LatestSessionCard s={s} />
        <LastWeekCard s={s} />
      </div>
    </div>
  );
}
