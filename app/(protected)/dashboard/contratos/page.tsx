"use client";
import { useState } from "react";

import ContratosForm from "./components/contratosForm";

import { columnsContrato } from "./components/columns";
import { DataTable } from "../components/data-table";
import { EditModal } from "./components/modal";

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

import { ContratoUpdate } from "@/types/contrato.schema";

import { toast } from "sonner";
import {
  useDeleteContrato,
  useGetContratos,
} from "@/hooks/contratos/useContrato";

function ContratosPage() {
  //Inicializar queries para eliminar datos
  const deleteMutation = useDeleteContrato();

  //Inicializar queries para obtener datos
  const { isPending, data } = useGetContratos();

  const [modalOpen, setModalOpen] = useState(false);

  const [selectedContrato, setSelectedContrato] =
    useState<ContratoUpdate | null>(null);

  function handleEdit(contrato: ContratoUpdate) {
    //Buscar el contrato a editar
    setSelectedContrato(contrato);
    setModalOpen(true);
  }

  function handleDelete(id: number) {
    //Enviar al server id para eliminar

    toast.promise(
      async () => {
        await deleteMutation.mutateAsync(id);
      },
      {
        loading: "Eliminando...",
        error: "No se pudo eliminar",
        success: "Eliminado correctamente",
      },
    );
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
                Contratos y servicios
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      {/* Contenido principal */}
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 p-4 sm:p-6 lg:p-8">
        {/* Formulario */}
        <ContratosForm />

        {/* Modal para editar */}
        {selectedContrato && (
          <EditModal
            key={selectedContrato.id}
            open={modalOpen}
            onOpenChange={setModalOpen}
            contrato={selectedContrato}
          />
        )}

        {/* Tabla de contratos */}
        <section className="min-w-0 space-y-4">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold tracking-tight">
              Categorías registradas
            </h2>

            <p className="text-sm text-muted-foreground">
              Consulta y administra tus contratos, planes y servicios
              registrados.
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm">
            <div className="p-3 sm:p-5">
              {isPending ? (
                <div className="flex min-h-32 items-center justify-center text-sm text-muted-foreground">
                  Cargando registros...
                </div>
              ) : (
                <DataTable
                  data={data ?? []}
                  columns={columnsContrato(handleEdit, handleDelete)}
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

export default ContratosPage;
