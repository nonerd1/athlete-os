"use client";

import { useState, type FormEvent } from "react";
import { LogOut } from "lucide-react";
import { Tile, TileHeader } from "@/components/ui/Tile";
import { Field } from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";

/** Password change + sign out. Phase 0: validated, but nothing is sent until the database exists. */
export function AccountSettings() {
  const toast = useToast();
  const [f, setF] = useState({ current: "", next: "", confirm: "" });
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((x) => ({ ...x, [k]: e.target.value }));

  function submit(e: FormEvent) {
    e.preventDefault();
    const errs = {
      current: f.current ? null : "Enter your current password.",
      next: f.next.length >= 12 ? null : "Use at least 12 characters.",
      confirm: f.confirm === f.next ? null : "The two new passwords do not match.",
    };
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) return;
    toast("Password changes start working in Phase 1, when sign-in and the database are set up. Nothing was changed.");
    setF({ current: "", next: "", confirm: "" });
  }

  return (
    <Tile data-ui="settings.account-section" aria-labelledby="account-title">
      <TileHeader id="account-title" title="Account" />
      <form data-ui="settings.password-form" onSubmit={submit} noValidate>
        <h3 className="t-sub mb-3">Change password</h3>
        <div className="grid gap-3">
          <Field id="pw-current" label="Current password" type="password" autoComplete="current-password" value={f.current} onChange={set("current")} error={errors.current} />
          <Field id="pw-new" label="New password" type="password" autoComplete="new-password" value={f.next} onChange={set("next")} error={errors.next} hint="At least 12 characters" />
          <Field id="pw-confirm" label="New password again" type="password" autoComplete="new-password" value={f.confirm} onChange={set("confirm")} error={errors.confirm} />
        </div>
        <button type="submit" className="btn btn-secondary mt-4" data-ui="settings.password-save-btn">Change password</button>
      </form>
      <div className="mt-6 border-t border-line pt-4">
        <button type="button" className="btn btn-ghost -ml-2" onClick={() => toast("Sign-in arrives in Phase 1. There is no session to end yet.")} data-ui="settings.signout-btn">
          <LogOut size={16} aria-hidden /> Sign out
        </button>
      </div>
    </Tile>
  );
}
