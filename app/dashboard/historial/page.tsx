"use client";
import { DataTable } from "../components/data-table";
import { columnsHistorial } from "../components/columns";
import { Payment } from "@/types/payment";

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

import { updatePagos, deletePagos } from "@/app/services/registrar/pagos";
import { toastPromise } from "@/lib/notifications/toast";
import { useDeletePagos, useGetPagos } from "@/hooks/pagos/usePago";
import { UpdatePago } from "@/shared/pago.schema";

function HistorialPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<UpdatePago | null>(null);

  const getMutation = useGetPagos()
  const deleteMutation = useDeletePagos();

  async function handleDelete(id: number) {
    toastPromise(await deleteMutation.mutateAsync(id), {
      loading: "Eliminando...",
      success: "Eliminado correctamente",
      error: "No se pudo eliminar",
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

  // function handleSave(updatedPayment: Payment) {
  //   EditPagos(updatedPayment);
  //   setHistorial((prevData) =>
  //     prevData.map((item) =>
  //       item.id === updatedPayment.id ? updatedPayment : item,
  //     ),
  //   );
  //   setSelectedPayment(null);
  //   setIsModalOpen(false);
  // }

  return (
    <>
      {/* Encabezado de la página con el breadcrumb y el trigger del sidebar */}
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
                <BreadcrumbPage>Historial de pagos</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>

      {/* Contenido principal */}
      <section className="bg-gray-100 sm:w-sm lg:w-lg mx-auto rounded-xl mt-10 p-4">
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Historial de pagos realizados
        </label>

        {/* Modal para editar recibo */}
        {selectedPayment && (
          <EditModal
            key={selectedPayment.id}
            payment={selectedPayment}
            open={isModalOpen}
            onOpenChange={setIsModalOpen}
            
          />
        )}

        {/* Tabla de datos y botones */}
        <div className="container mx-auto py-6">
          <DataTable
            columns={columnsHistorial(handleEdit, handleDelete)}
            data={getMutation.data}
            mostrarEdit={true}
          />
        </div>
      </section>
    </>
  );
}

export default HistorialPage;
