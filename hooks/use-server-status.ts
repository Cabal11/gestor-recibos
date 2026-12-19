// hooks/use-server-status.ts
"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";

// checking    -> primeros segundos: todavía no sabemos (no se muestra nada, evita parpadeos)
// online      -> el servidor respondió
// waking      -> no responde: probablemente está iniciando (plan gratuito)
// unreachable -> lleva demasiado tiempo sin responder
export type ServerStatus = "checking" | "online" | "waking" | "unreachable";

const HEALTH_URL = "/api/auth/ok"; // pasa por el proxy de Vercel hacia Render
const SHOW_AFTER_SECONDS = 2; // antes de esto no mostramos avisos
const GIVE_UP_AFTER_SECONDS = 120; // después de esto decimos que no hay conexión

async function pingServer() {
  const res = await fetch(HEALTH_URL, {
    cache: "no-store",
    // Si el servidor está dormido la petición puede quedarse colgada: la cortamos
    // a los 8 s y se vuelve a intentar sola (cada intento también ayuda a despertarlo)
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error("Servidor no disponible");
  return true;
}

export function useServerStatus() {
  // Todos los componentes que usen este hook comparten la misma consulta (misma queryKey):
  // aunque lo llames desde el login y el sidebar, solo se hace un ping.
  const query = useQuery({
    queryKey: ["server-status"],
    queryFn: pingServer,
    retry: false,
    // Caído: reintenta cada 4 s. Activo: ping cada 5 min, lo que además evita que el
    // servidor se duerma mientras alguien tiene la pestaña abierta.
    // Al volver a la pestaña también se vuelve a comprobar (refetchOnWindowFocus).
    refetchInterval: (q) => (q.state.status === "error" ? 4_000 : 5 * 60_000),
  });

  const isUp = query.status === "success";

  // Segundos que lleva sin responder (para mostrar "llevas 23 s esperando")
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (isUp) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => {
      clearInterval(id);
      setSeconds(0);
    };
  }, [isUp]);

  const status: ServerStatus = isUp
    ? "online"
    : seconds >= GIVE_UP_AFTER_SECONDS
      ? "unreachable"
      : seconds >= SHOW_AFTER_SECONDS
        ? "waking"
        : "checking";

  return { status, seconds };
}
