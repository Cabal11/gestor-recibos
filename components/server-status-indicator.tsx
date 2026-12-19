// components/server-status-indicator.tsx
"use client";

import { useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { ServerStatus, useServerStatus } from "@/hooks/use-server-status";

const CONFIG: Record<ServerStatus, { dot: string; label: string }> = {
  checking: { dot: "bg-muted-foreground/40", label: "Comprobando servidor" },
  online: { dot: "bg-emerald-500", label: "Servidor activo" },
  waking: { dot: "bg-amber-500 animate-pulse", label: "Servidor iniciando" },
  unreachable: { dot: "bg-red-500", label: "Sin conexión con el servidor" },
};

// Colócarlo dentro de <SidebarFooter> (o donde prefieras en el dashboard)
export function ServerStatusIndicator() {
  const { status, seconds } = useServerStatus();
  const queryClient = useQueryClient();
  const previous = useRef<ServerStatus>(status);

  // Avisos al cambiar de estado. Este efecto va solo aquí (no en el hook)
  // para que no se dispare varias veces si el hook se usa en varios lugares.
  useEffect(() => {
    if (previous.current === "online" && status === "waking") {
      toast.warning("El servidor entró en reposo. Reactivándolo…", {
        id: "server-status",
      });
    }

    if (previous.current === "waking" && status === "online") {
      toast.success("Servidor listo", { id: "server-status" });
      // Mientras dormía, las consultas del dashboard fallaron: las repetimos ahora
      queryClient.invalidateQueries({
        predicate: (q) => q.queryKey[0] !== "server-status",
      });
    }

    previous.current = status;
  }, [status, queryClient]);

  const { dot, label } = CONFIG[status];

  return (
    <div
      role="status"
      aria-live="polite"
      title={label} // visible como tooltip cuando el sidebar está colapsado
      className="flex items-center gap-2 px-2 py-1.5 text-xs text-muted-foreground"
    >
      <span className={cn("h-2 w-2 shrink-0 rounded-full", dot)} />
      {/* group-data-[collapsible=icon]:hidden -> se oculta el texto con el sidebar colapsado */}
      <span className="truncate group-data-[collapsible=icon]:hidden">{label}</span>
      {status === "waking" && (
        <span
          aria-hidden
          className="ml-auto tabular-nums group-data-[collapsible=icon]:hidden"
        >
          {seconds}s
        </span>
      )}
    </div>
  );
}