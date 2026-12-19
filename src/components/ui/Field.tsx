import type { ComponentPropsWithoutRef } from "react";

export function Field({ label, error, hint, id, suffix, ...input }: ComponentPropsWithoutRef<"input"> & {
  label: string;
  error?: string | null;
  hint?: string;
  id: string;
  suffix?: string;
}) {
  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          className="input"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          style={suffix ? { paddingRight: "3rem" } : undefined}
          {...input}
        />
        {suffix ? (
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[length:var(--text-sm)] text-ink-3">{suffix}</span>
        ) : null}
      </div>
      {error ? (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      ) : hint ? (
        <p className="field-hint" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function SelectField({ label, id, children, ...rest }: ComponentPropsWithoutRef<"select"> & { label: string; id: string }) {
  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <select id={id} className="input" {...rest}>
        {children}
      </select>
    </div>
  );
}
