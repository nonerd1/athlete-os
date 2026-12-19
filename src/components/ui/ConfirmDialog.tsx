"use client";

import { AlertDialog } from "radix-ui";
import type { ReactNode } from "react";

export function ConfirmDialog({ open, onOpenChange, title, body, confirmLabel, onConfirm, danger, dataUi }: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  title: string;
  body: ReactNode;
  confirmLabel: string;
  onConfirm: () => void;
  danger?: boolean;
  dataUi?: string;
}) {
  return (
    <AlertDialog.Root open={open} onOpenChange={onOpenChange}>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="overlay" />
        <AlertDialog.Content className="sheet glass-panel" data-ui={dataUi}>
          <div className="p-5">
            <AlertDialog.Title className="t-heading">{title}</AlertDialog.Title>
            <AlertDialog.Description asChild>
              <div className="mt-2 text-[length:var(--text-base)] text-ink-2">{body}</div>
            </AlertDialog.Description>
          </div>
          <div className="flex justify-end gap-2 border-t border-line px-5 py-4">
            <AlertDialog.Cancel className="btn btn-secondary">Cancel</AlertDialog.Cancel>
            <AlertDialog.Action className={danger ? "btn btn-danger" : "btn btn-primary"} onClick={onConfirm} data-ui={dataUi ? `${dataUi}.confirm` : undefined}>
              {confirmLabel}
            </AlertDialog.Action>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
