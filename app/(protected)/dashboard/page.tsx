"use client";
import {
  Wallet,
  ReceiptText,
  CalendarDays,
  TrendingUp,
  Loader2,
  ArrowUpRight,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useGetMontoMeses, useGetTopRecibos } from "@/hooks/pagos/usePago";

type TopRecibo = {
  tipo: string;
  monto: string;
};

export default function DashboardPage() {
  const formatCRC = new Intl.NumberFormat("es-CR", {
    style: "currency",
    currency: "CRC",
  });

  const { data, isLoading } = useGetMontoMeses();
  const topRecibos = useGetTopRecibos();
  const mesPasado = formatCRC.format(data?.totalMesPasado);
  const mesActual = formatCRC.format(data?.totalMesActual);
  

  return (
    <>
      {/* Barra superior */}
      <header className="flex h-16 shrink-0 items-center gap-3 border-b border-border/60 px-4 md:px-6">
        <SidebarTrigger className="-ml-1" />

        <Separator orientation="vertical" className="h-5" />

        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/dashboard">Inicio</BreadcrumbLink>
            </BreadcrumbItem>

            <BreadcrumbSeparator />

            <BreadcrumbItem>
              <BreadcrumbPage>Dashboard</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      {/* Contenido */}
      <main className="flex flex-1 flex-col gap-6 p-4 md:p-6">
        {/* Encabezado */}
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">
            Resumen general
          </h1>

          <p className="text-sm text-muted-foreground">
            Consulta el estado de tus pagos y servicios.
          </p>
        </div>

        {/* Indicadores */}
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {/* Mes actual */}
          <Card className="rounded-2xl border-border/70 shadow-sm transition-shadow hover:shadow-md">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <div className="space-y-1">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Mes actual
                </CardTitle>

                <CardDescription>Total de pagos registrados</CardDescription>
              </div>

              <div className="rounded-xl bg-primary/10 p-3 text-primary">
                <Wallet className="size-5" />
              </div>
            </CardHeader>

            <CardContent>
              {isLoading ? (
                <Loader2 className="size-6 animate-spin text-muted-foreground" />
              ) : (
                <div className="text-3xl font-semibold tracking-tight">
                  {mesActual ?? 0}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recibos más altos */}
          <Card className="rounded-2xl border-border/70 shadow-sm transition-shadow hover:shadow-md">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <div className="space-y-1">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Recibos más altos
                </CardTitle>

                <CardDescription>Principales conceptos del mes</CardDescription>
              </div>

              <div className="rounded-xl bg-primary/10 p-3 text-primary">
                <ReceiptText className="size-5" />
              </div>
            </CardHeader>

            <CardContent>
              {topRecibos.isLoading ? (
                <Loader2 className="size-6 animate-spin text-muted-foreground" />
              ) : (
                <div className="space-y-3">
                  {topRecibos.data?.length ? (
                    topRecibos.data.map((recibo: TopRecibo, index: number) => (
                      <div
                        key={recibo.tipo}
                        className="flex items-center justify-between gap-3"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted text-xs font-medium text-muted-foreground">
                            {index + 1}
                          </span>

                          <span className="truncate text-sm font-medium">
                            {recibo.tipo}
                          </span>
                        </div>

                        <span className="shrink-0 text-sm font-semibold tabular-nums">
                          {formatCRC.format(Number(recibo.monto))}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="py-2 text-sm text-muted-foreground">
                      No hay recibos registrados este mes.
                    </p>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Mes pasado */}
          <Card className="rounded-2xl border-border/70 shadow-sm transition-shadow hover:shadow-md md:col-span-2 xl:col-span-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <div className="space-y-1">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Mes pasado
                </CardTitle>

                <CardDescription>Total del periodo anterior</CardDescription>
              </div>

              <div className="rounded-xl bg-primary/10 p-3 text-primary">
                <CalendarDays className="size-5" />
              </div>
            </CardHeader>

            <CardContent>
              {isLoading ? (
                <Loader2 className="size-6 animate-spin text-muted-foreground" />
              ) : (
                <div className="text-3xl font-semibold tracking-tight">
                  {mesPasado ?? 0}
                </div>
              )}
            </CardContent>
          </Card>
        </section>
      </main>
    </>
  );
}
