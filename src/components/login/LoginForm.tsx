"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Field } from "@/components/ui/Field";

/**
 * Phase 0 preview: the form is real, the check is not. Phase 1 posts to
 * /api/auth/login (rate-limited, httpOnly session cookie).
 */
export function LoginForm() {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!pw) {
      setError("Enter your password.");
      return;
    }
    setError(null);
    setBusy(true);
    router.push("/");
  }

  return (
    <form data-ui="login.form" onSubmit={submit} noValidate className="glass-panel tile w-full max-w-sm !p-6">
      <div className="mb-6 flex items-center gap-2">
        <span aria-hidden className="inline-block size-5 rounded-full border-[3px] border-[var(--accent)] border-r-transparent" />
        <span className="font-semibold text-ink">Athlete OS</span>
      </div>
      <h1 className="t-heading">Unlock</h1>
      <p className="mb-5 mt-1 text-[length:var(--text-sm)] text-ink-2">Private. One password, kept signed in on this device.</p>
      <Field id="login-password" data-ui="login.password-input" label="Password" type="password" autoComplete="current-password" autoFocus value={pw} onChange={(e) => setPw(e.target.value)} error={error} />
      <button type="submit" className="btn btn-primary mt-5 w-full" disabled={busy} data-ui="login.submit-btn">
        {busy ? "Unlocking…" : "Unlock"}
      </button>
      <p className="field-hint mt-4">Preview: sign-in is checked from Phase 1. Any password opens the demo for now.</p>
    </form>
  );
}
