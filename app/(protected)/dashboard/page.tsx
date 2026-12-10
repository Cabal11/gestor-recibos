"use client";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useGetMontoMeses, useGetTopRecibos } from "@/hooks/pagos/usePago";
import { Loader2 } from "lucide-react";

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
      <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
        <div className="flex items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-vertical:h-4 data-vertical:self-auto"
          />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="#">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>Dashboard</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="grid auto-rows-min gap-4 md:grid-cols-3 max-h-0.5">
          {/* Primer card */}
          <Card className="aspect-video rounded-xl bg-muted/50 text-3xl text-center">
            <CardHeader>
              <CardTitle className="text-3xl">Mes actual</CardTitle>
              <CardDescription className="text-2xl">Total</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <p>{mesActual ?? 0}</p>
              )}
            </CardContent>
          </Card>
          {/* Segundo card */}
          <Card className="aspect-video rounded-xl bg-muted/50 text-3xl text-center">
            <CardHeader>
              <CardTitle className="text-2xl">Recibos altos del mes</CardTitle>
              <CardDescription className="text-2xl">Top 5</CardDescription>
            </CardHeader>
            <CardContent>
              {topRecibos.isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                topRecibos.data?.map((recibo: TopRecibo) => (
                  <ul key={recibo.tipo}>
                    <li>
                      {recibo.tipo}: {formatCRC.format(Number(recibo.monto))}
                    </li>
                  </ul>
                ))
              )}
            </CardContent>
          </Card>
          {/* Tercer card */}
          <Card className="aspect-video rounded-xl bg-muted/50 text-3xl text-center">
            <CardHeader>
              <CardTitle className="text-2xl">Mes pasado</CardTitle>
              <CardDescription className="text-2xl">Total</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <p>{mesPasado ?? 0}</p>
              )}
            </CardContent>
          </Card>
          {/* <div className="aspect-video rounded-xl bg-muted/50" /> */}
        </div>
        {/* <div className="min-h-screen flex-1 rounded-xl bg-muted/50 md:min-h-min" /> */}
      </div>
    </>
  );
}
