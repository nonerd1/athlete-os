"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Sheet } from "@/components/ui/Sheet";
import { useToast } from "@/components/ui/Toast";
import { useDemoSuffix } from "@/components/quickadd/forms";
import { num } from "@/components/quickadd/validate";
import { useStore } from "@/lib/store";
import type { Template, TemplateExercise } from "@/lib/types";

type Row = { exerciseId: string; sets: string; repLow: string; repHigh: string };
const toRows = (t: Template): Row[] => t.exercises.map((e) => ({ exerciseId: e.exerciseId, sets: String(e.sets), repLow: String(e.repLow), repHigh: String(e.repHigh) }));

/** Edit the four starter sessions: exercises, set counts and rep ranges. */
export function TemplateEditor({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { data } = useStore();
  const [tplId, setTplId] = useState(data.templates[0]?.id ?? "");
  const tpl = data.templates.find((t) => t.id === tplId);
  return (
    <Sheet open={open} onOpenChange={onOpenChange} title="Edit template" description="Starter sessions are placeholders. Change exercises, sets and rep ranges to suit you." wide dataUi="train.template-editor">
      <div role="radiogroup" aria-label="Session" className="segmented mb-4 flex-wrap">
        {data.templates.map((t) => (
          <button key={t.id} type="button" role="radio" aria-checked={t.id === tplId} className="segmented-item" onClick={() => setTplId(t.id)} data-ui={`train.template-editor.pick-${t.id}`}>
            {t.name}
          </button>
        ))}
      </div>
      {tpl ? <TemplateForm key={tpl.id} tpl={tpl} onDone={() => onOpenChange(false)} /> : null}
    </Sheet>
  );
}

function TemplateForm({ tpl, onDone }: { tpl: Template; onDone: () => void }) {
  const { data, saveTemplate } = useStore();
  const toast = useToast();
  const suffix = useDemoSuffix();
  const [rows, setRows] = useState<Row[]>(() => toRows(tpl));
  const [adding, setAdding] = useState("");
  const [error, setError] = useState<string | null>(null);
  const exName = (id: string) => data.exercises.find((e) => e.id === id)?.name ?? id;
  const unused = data.exercises.filter((e) => !rows.some((r) => r.exerciseId === e.id));
  const setRow = (i: number, k: keyof Row, v: string) => setRows((rs) => rs.map((r, j) => (j === i ? { ...r, [k]: v } : r)));

  function save() {
    for (const r of rows) {
      const err =
        num(r.sets, { label: "sets", min: 1, max: 10, integer: true }) ??
        num(r.repLow, { label: "the low end", min: 1, max: 300, integer: true }) ??
        num(r.repHigh, { label: "the high end", min: 1, max: 300, integer: true }) ??
        (Number(r.repLow) > Number(r.repHigh) ? "The low end must not be above the high end." : null);
      if (err) {
        setError(`${exName(r.exerciseId)}: ${err}`);
        return;
      }
    }
    if (rows.length === 0) {
      setError("Keep at least one exercise.");
      return;
    }
    const exercises: TemplateExercise[] = rows.map((r) => ({ exerciseId: r.exerciseId, sets: Number(r.sets), repLow: Number(r.repLow), repHigh: Number(r.repHigh) }));
    saveTemplate({ ...tpl, exercises });
    toast(`${tpl.name} saved.${suffix}`);
    onDone();
  }

  return (
    <div data-ui="train.template-editor.form">
      <div className="hidden grid-cols-[1fr_4rem_4rem_4rem_2.75rem] gap-2 pb-1 text-[length:var(--text-xs)] text-ink-3 sm:grid">
        <span>Exercise</span><span>Sets</span><span>Low</span><span>High</span><span className="sr-only">Remove</span>
      </div>
      <ul className="flex flex-col divide-y divide-[var(--line)]">
        {rows.map((r, i) => (
          <li key={r.exerciseId} className="grid grid-cols-[1fr_auto] items-center gap-2 py-2 sm:grid-cols-[1fr_4rem_4rem_4rem_2.75rem]">
            <span className="text-[length:var(--text-sm)] text-ink">{exName(r.exerciseId)}</span>
            <button type="button" className="btn btn-ghost btn-icon sm:order-last" aria-label={`Remove ${exName(r.exerciseId)}`} onClick={() => setRows((rs) => rs.filter((_, j) => j !== i))} data-ui="train.template-editor.remove-btn">
              <Trash2 size={16} aria-hidden />
            </button>
            <div className="col-span-2 grid grid-cols-3 gap-2 sm:contents">
              {(["sets", "repLow", "repHigh"] as const).map((k) => (
                <label key={k} className="flex flex-col gap-1">
                  <span className="text-[length:var(--text-xs)] text-ink-3 sm:sr-only">{k === "sets" ? "Sets" : k === "repLow" ? "Low" : "High"}</span>
                  <input className="input" inputMode="numeric" value={r[k]} onChange={(e) => setRow(i, k, e.target.value)} aria-label={`${exName(r.exerciseId)} ${k === "sets" ? "sets" : k === "repLow" ? "low end of range" : "high end of range"}`} />
                </label>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex gap-2">
        <select className="input" value={adding} onChange={(e) => setAdding(e.target.value)} aria-label="Exercise to add">
          <option value="">Add an exercise…</option>
          {unused.map((e) => (
            <option key={e.id} value={e.id}>{e.name}</option>
          ))}
        </select>
        <button
          type="button"
          className="btn btn-secondary shrink-0"
          disabled={!adding}
          onClick={() => {
            setRows((rs) => [...rs, { exerciseId: adding, sets: "3", repLow: "6", repHigh: "12" }]);
            setAdding("");
          }}
          data-ui="train.template-editor.add-btn"
        >
          <Plus size={16} aria-hidden /> Add
        </button>
      </div>
      <p className="field-hint mt-2">Plank-style holds use seconds for the range.</p>
      {error ? <p className="field-error mt-3" role="alert">{error}</p> : null}
      <div className="mt-6 flex justify-end gap-2">
        <button type="button" className="btn btn-secondary" onClick={onDone}>Cancel</button>
        <button type="button" className="btn btn-primary" onClick={save} data-ui="train.template-editor.save-btn">Save {tpl.name}</button>
      </div>
    </div>
  );
}
