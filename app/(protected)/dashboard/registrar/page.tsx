"use client";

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

import { columnsRegistrar } from "./components/columns";
import RegistrarForm from "./components/registrarForm";
import { DataTable } from "../components/data-table";

import Link from "next/link";
import { useDeletePagos, useGetPagos } from "@/hooks/pagos/usePago";
import { EditModal } from "./components/modal";
import { toast } from "sonner";
import { UpdatePago } from "@/types/pago.schema";
import { useState } from "react";
import { Loader2 } from "lucide-react";

function RegistrarPage() {
  //mutation
  const pagosMutation = useGetPagos();
  const deletePago = useDeletePagos();

  const [selectedPago, setSelectedPago] = useState<UpdatePago | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleEdit = (pago: UpdatePago) => {
    setSelectedPago(pago);
    setModalOpen(true);
  };

  const handleDelete = (id: number) => {
    try {
      toast.promise(
        async () => {
          await deletePago.mutateAsync(id);
        },
        {
          loading: "Eliminando...",
          error: "No se pudo eliminar",
          success: "Eliminado correctamente",
        },
      );
    } catch (error) {
      console.error(error);
    }
  };

  
return (
  <>
    {/* Encabezado de navegación */}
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
              Registrar pagos
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </header>

    {/* Contenido principal */}
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 p-4 sm:p-6 lg:p-8">
      {/* Título de página */}
      <section className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Registrar pagos
        </h1>

        <p className="text-sm text-muted-foreground sm:text-base">
          Administra tus recibos y mantén un seguimiento de tus pagos.
        </p>
      </section>

      {/* Formulario */}
      <RegistrarForm />

      {/* Modal de edición */}
      {selectedPago && (
        <EditModal
          key={selectedPago.id}
          pago={selectedPago}
          open={modalOpen}
          onOpenChange={setModalOpen}
        />
      )}

      {/* Registros recientes */}
      <section className="min-w-0 space-y-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-semibold tracking-tight">
            Conceptos recientes
          </h2>

          <p className="text-sm text-muted-foreground">
            Consulta y administra los últimos pagos registrados.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm">
          <div className="p-3 sm:p-5">
            {pagosMutation.isPending ? (
              <div className="flex min-h-32 items-center justify-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="size-4 animate-spin" />
                Cargando registros...
              </div>
            ) : (
              <DataTable
                data={pagosMutation.data ?? []}
                columns={columnsRegistrar(handleEdit, handleDelete)}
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

export default RegistrarPage;
