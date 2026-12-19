"use client";

import { Dialog } from "radix-ui";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { clsx } from "clsx";

/** Bottom sheet on iPhone, centered dialog on Mac (same component, CSS decides). */
export function Sheet({ open, onOpenChange, title, description, children, footer, wide, dataUi }: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  wide?: boolean;
  dataUi?: string;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay" />
        <Dialog.Content className={clsx("sheet glass-panel", wide && "sheet-wide")} data-ui={dataUi} aria-describedby={description ? undefined : undefined}>
          <div className="flex items-start justify-between gap-4 px-5 pb-2 pt-5">
            <div>
              <Dialog.Title className="t-heading">{title}</Dialog.Title>
              {description ? <Dialog.Description className="mt-1 text-[length:var(--text-sm)] text-ink-2">{description}</Dialog.Description> : <Dialog.Description className="sr-only">{title}</Dialog.Description>}
            </div>
            <Dialog.Close className="btn btn-ghost btn-icon -mr-2 -mt-1" aria-label="Close">
              <X size={20} aria-hidden />
            </Dialog.Close>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5">{children}</div>
          {footer ? <div className="flex justify-end gap-2 border-t border-line px-5 py-4">{footer}</div> : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
