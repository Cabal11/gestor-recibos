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
import { UpdatePago } from "@/shared/pago.schema";
import { useState } from "react";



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
    //Eliminar Id
    console.log("Id: ", id)
    try {
      toast.promise(async () => {
         await deletePago.mutateAsync(id)
       
      }, {
        loading: "Eliminando...",
        error: "No se pudo eliminar",
        success: "Eliminado correctamente",
      });
    } catch (error) {
      console.error(error);
    }
  };

  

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
                  <Link href="/dashboard">Inicio</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>Registrar </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>

      <div className="w-full max-w-4xl mx-auto px-4">
        {/* Formulario de guardar recibos */}
        <RegistrarForm />
        {selectedPago && (
          <EditModal
            key={selectedPago.id}
            pago={selectedPago}
            open={modalOpen}
            onOpenChange={setModalOpen}
          />
        )}

        <section className="w-full rounded-xl border border-border bg-card text-card-foreground p-4 mt-10">
          <label className="text-lg">Conceptos recientes</label>
          <div className="w-full py-6">
            {pagosMutation.isPending ? (
              "Cargando...."
            ) : (
              <DataTable
                data={pagosMutation.data ?? []}
                columns={columnsRegistrar(handleEdit, handleDelete)}
                mostrarEdit={true}
              />
            )}
          </div>
        </section>
      </div>
    </>
  );
}

export default RegistrarPage;
