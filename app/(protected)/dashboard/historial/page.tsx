"use client";
import { DataTable } from "../components/data-table";
import { columnsHistorial } from "../components/columns";

import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import { useState } from "react";
import { EditModal } from "./components/modal";


import { useDeletePagos, useGetPagos } from "@/hooks/pagos/usePago";
import { UpdatePago } from "@/types/pago.schema";
import { toast } from "sonner";

function HistorialPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<UpdatePago | null>(
    null,
  );

  const getMutation = useGetPagos();
  const deleteMutation = useDeletePagos();

  function handleDelete(id: number) {
    toast.promise(deleteMutation.mutateAsync(id), {
      loading: "Eliminando...",
      success: "Eliminado correctamente",
      error: (err) =>
        err instanceof Error ? err.message : "No se pudo eliminar",
    });
  }

  function handleEdit(payment: UpdatePago) {
    if (payment === null) {
      setSelectedPayment(null);
      setIsModalOpen(false);
      return;
    }

    setSelectedPayment(payment);
    setIsModalOpen(true);
  }

  return (
    <>
      {/* Encabezado */}
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border/60 px-4 sm:px-6">
        <SidebarTrigger className="-ml-1 rounded-lg" />

        <Separator orientation="vertical" className="mx-1 h-4" />

        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link
                  href="/dashboard"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Inicio
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>

            <BreadcrumbSeparator />

            <BreadcrumbItem>
              <BreadcrumbPage className="font-medium">
                Historial de pagos
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      {/* Modal para editar recibo */}
      {selectedPayment && (
        <EditModal
          key={selectedPayment.id}
          payment={selectedPayment}
          open={isModalOpen}
          onOpenChange={setIsModalOpen}
        />
      )}

      {/* Contenido principal */}
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 p-4 sm:p-6 lg:p-8">
        <section className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Historial de pagos
          </h1>

          <p className="text-sm text-muted-foreground sm:text-base">
            Consulta y administra los recibos que has registrado anteriormente.
          </p>
        </section>

        {/* Tabla de pagos */}
        <section className="min-w-0 space-y-4">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold tracking-tight">
              Pagos realizados
            </h2>

            <p className="text-sm text-muted-foreground">
              Revisa los detalles de tus pagos y gestiona sus registros.
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm">
            <div className="p-3 sm:p-5">
              {getMutation.isPending ? (
                <div className="flex min-h-32 items-center justify-center text-sm text-muted-foreground">
                  Cargando registros...
                </div>
              ) : (
                <DataTable
                  data={getMutation.data ?? []}
                  columns={columnsHistorial(handleEdit, handleDelete)}
                  mostrarEdit={true}
                />
              )}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default HistorialPage;
