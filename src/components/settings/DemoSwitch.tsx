"use client";

import { useState } from "react";
import { Switch } from "radix-ui";
import { Tile, TileHeader } from "@/components/ui/Tile";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { useToast } from "@/components/ui/Toast";
import { useStore } from "@/lib/store";

export function DemoSwitch() {
  const { isDemo, setDemoMode } = useStore();
  const toast = useToast();
  const [confirm, setConfirm] = useState(false);
  return (
    <Tile data-ui="settings.demo-section" aria-labelledby="demo-title" id="demo" className="scroll-mt-24">
      <TileHeader id="demo-title" title="Demo mode" meta={isDemo ? <span className="pill pill-warning">On</span> : <span className="pill">Off</span>} />
      <div className="flex items-start justify-between gap-4">
        <div>
          <label htmlFor="demo-switch" className="font-semibold text-ink">Show demo data</label>
          <p className="mt-1 text-[length:var(--text-sm)] text-ink-2">
            Made-up numbers dated Jan 1 – Mar 9, 2027, for trying the site. They are never saved and never mixed with your own data. Edits in demo mode vanish when you reload.
          </p>
        </div>
        <Switch.Root id="demo-switch" checked={isDemo} onCheckedChange={() => setConfirm(true)} className="switch" data-ui="settings.demo-switch">
          <Switch.Thumb className="switch-thumb" />
        </Switch.Root>
      </div>
      <ConfirmDialog
        open={confirm}
        onOpenChange={setConfirm}
        title={isDemo ? "Turn demo mode off?" : "Turn demo mode on?"}
        body={isDemo ? "You will see your own data. Until Phase 1 connects the database, that is an empty log dated today, so you can review the empty screens." : "You will see made-up demo numbers. Your own data is not changed."}
        confirmLabel={isDemo ? "Turn off" : "Turn on"}
        onConfirm={() => {
          setDemoMode(!isDemo);
          toast(isDemo ? "Demo mode off." : "Demo mode on.");
        }}
        dataUi="settings.demo-confirm"
      />
    </Tile>
  );
}
