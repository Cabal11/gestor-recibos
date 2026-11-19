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

import { ContratoUpdate } from "@/shared/contrato.schema";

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
                <BreadcrumbLink>
                  <Link href="/dashboard">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>Contratos & Servicios</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>

      <ContratosForm />

      <section className="bg-gray-100 sm:w-sm lg:w-lg mx-auto rounded-xl p-4 mt-10">
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Categorías registradas
        </label>

        {/* Modal componente para editar */}
        {selectedContrato && (
          <EditModal
            key={selectedContrato.id}
            open={modalOpen}
            onOpenChange={setModalOpen}
            contrato={selectedContrato}
          />
        )}

        {/* Tabla de contratos */}
        <div className="container mx-auto py-6">
          {isPending ? (
            "Cargando...."
          ) : (
            <DataTable
              data={data ?? []}
              columns={columnsContrato(handleEdit, handleDelete)}
              mostrarEdit={true}
            />
          )}
        </div>
      </section>
    </>
  );
}

export default ContratosPage;
