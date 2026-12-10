"use client";

import { ReceiptText } from "lucide-react";

export function WorkspaceBrand() {
  return (
    <div className="flex items-center gap-3 px-2 py-2">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
        <ReceiptText className="size-5" />
      </div>

      <div className="grid flex-1 text-left leading-tight group-data-[collapsible=icon]:hidden">
        <span className="truncate text-sm font-semibold tracking-tight">
          Recibos
        </span>

        <span className="truncate text-xs text-muted-foreground">
          Gestión de servicios
        </span>
      </div>
    </div>
  );
}
