// components/server-status-banner.tsx
"use client";

import { CircleAlert, LoaderCircle } from "lucide-react";

import { cn } from "@/lib/utils";
import { useServerStatus } from "@/hooks/use-server-status";

// Se muestra solo cuando el servidor no responde. Si está despierto, no aparece nada.
export function ServerStatusBanner() {
  const { status, seconds } = useServerStatus();

  if (status === "online" || status === "checking") return null;

  const unreachable = status === "unreachable";

  return (
    <div
      role="status"
      className={cn(
        "mb-5 flex items-start gap-3 rounded-xl border p-3 text-sm",
        unreachable
          ? "border-red-500/30 bg-red-500/10"
          : "border-amber-500/30 bg-amber-500/10",
      )}
    >
      {unreachable ? (
        <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
      ) : (
        <LoaderCircle className="mt-0.5 h-4 w-4 shrink-0 animate-spin text-amber-400" />
      )}

      <div className="space-y-1">
        <p className="font-medium">
          {unreachable
            ? "No pudimos conectar con el servidor"
            : "Iniciando el servidor…"}
        </p>
        <p className="text-muted-foreground">
          {unreachable
            ? "Seguimos intentando. Puedes probar a iniciar sesión o recargar la página en un momento."
            : "Esta app usa un plan gratuito que se apaga tras un rato sin uso. Puede tardar cerca de un minuto. Puedes esperar aquí: el botón se activará solo."}
        </p>
      </div>

      {/* aria-hidden: el contador cambia cada segundo y no debe leerlo el lector de pantalla */}
      {!unreachable && (
        <span
          aria-hidden
          className="ml-auto text-muted-foreground tabular-nums"
        >
          {seconds}s
        </span>
      )}
    </div>
  );
}
