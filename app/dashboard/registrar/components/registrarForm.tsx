"use client";
import React from "react";
import { useState } from "react";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Save, Loader2 } from "lucide-react";

import { NumericFormat } from "react-number-format";
import { Button } from "@/components/ui/button";
import ErrorMessage from "../../components/error-message";
import { Input } from "@/components/ui/input";

import { PaymentInputForm, pagoInputSchema } from "@/shared/pago.schema";

import { createPago } from "@/app/services/registrar/pagos";
import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCreatePagos } from "@/hooks/pagos/usePago";
import { toastPromise } from "@/lib/notifications/toast";

// interface Props {
//   onNuevoRegistro: (recibo: Payment) => void;
//   id: number;
// }

function RegistrarForm() {
  const today = new Date();
  const fechaActual = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const createMutation = useCreatePagos();

  const empty = (): PaymentInputForm => ({
    tipo: "",
    fecha: fechaActual,
    monto: NaN,
    estado: "pagado",
  });

  const estados = ["pagado", "pendiente", "vencido"];

  const [newRecibo, setNewRecibo] = useState<PaymentInputForm>(empty());
  const [errors, setErrors] = useState<
    Partial<Record<keyof PaymentInputForm, string>>
  >({});

  const handleSave = async (recibo: PaymentInputForm) => {
    try {
      const result = pagoInputSchema.safeParse(recibo);

      if (!result.success) {
        const fieldErrors = result.error.flatten().fieldErrors;
        setErrors({
          tipo: fieldErrors.tipo?.[0],
          monto: fieldErrors.monto?.[0],
          fecha: fieldErrors.fecha?.[0],
        });

        return;
      }

      toastPromise(await createMutation.mutateAsync(result.data), {
        loading: "Guardando...",
        error: "No se pudo guardar",
        success: "Guardado correctamente",
      });
      // toast.promise(
      //   async () => {
      //     await createMutation.mutateAsync(result.data);
      //   },
      //   {
      //     loading: "Guardando...",
      //     success: `Se ha creado correctamente ${result.data.tipo}`,
      //     error: "No se pudo guardar",
      //   },
      // );

      setNewRecibo(empty());
    } catch (error) {
      
      console.error(`No se pudo guardar el registro: ${error}`);
    }
  };

  const handleChange = <K extends keyof PaymentInputForm>(
    field: K,
    value: PaymentInputForm[K],
  ) => {
    setNewRecibo((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: undefined,
    }));
  };

  return (
    <>
      <section className="bg-gray-100 mx-auto mt-5 rounded-xl p-4">
        <div>
          <h2 className="text-xl font-bold mb-4 text-center">
            Formulario de registro
          </h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();

              handleSave(newRecibo);
            }}
            className="w-full"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="tipo"
                >
                  ¿Qué pagaste?
                </label>
                <Input
                  className="h-10 w-full shadow appearance-none border rounded w- py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="tipo"
                  type="text"
                  placeholder="Ej: agua, luz, etc."
                  value={newRecibo.tipo}
                  onChange={(e) => handleChange("tipo", e.currentTarget.value)}
                />
                <ErrorMessage message={errors.tipo} />
              </div>

              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="fecha"
                >
                  Fecha de pago
                </label>
                <Input
                  className="w-full h-10 shadow appearance-none border rounded py-2 px-6 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="fecha"
                  type="date"
                  value={newRecibo.fecha}
                  onChange={(e) => handleChange("fecha", e.currentTarget.value)}
                />
                <ErrorMessage message={errors.fecha} />
              </div>
              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="monto"
                >
                  Monto
                </label>
                {/* <span className="text-gray-700 text-lg font-bold absolute ml-2 mt-0.5">
                ₡
              </span> */}
                <NumericFormat
                  className="h-10 w-full shadow appearance-none border rounded py-2 px-6 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="monto"
                  prefix="₡"
                  thousandSeparator=","
                  customInput={Input}
                  allowNegative={false}
                  fixedDecimalScale
                  placeholder="0"
                  min="0"
                  step="0.01"
                  value={newRecibo.monto}
                  onValueChange={(values) => {
                    setNewRecibo((prev) => ({
                      ...prev,
                      monto: Number(values.floatValue),
                    }));
                    if (values.floatValue !== undefined) {
                      setErrors((prev) => ({ ...prev, monto: undefined }));
                    }
                  }}
                />
                <ErrorMessage message={errors.monto} />
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="estado"
                >
                  Estado
                </label>

                <Select
                  value={newRecibo.estado}
                  onValueChange={(value) =>
                    handleChange("estado", value as PaymentInputForm["estado"])
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Seleccionar estado" />
                  </SelectTrigger>

                  <SelectContent>
                    {estados.map((estado) => (
                      <SelectItem key={estado} value={estado}>
                        {estado.charAt(0).toUpperCase() + estado.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <ErrorMessage message={errors.estado} />
              </div>
              <Button
                disabled={createMutation.isPending}
                type="submit"
                className="mt-6 bg-green-600 text-white shadow-sm
    transition-all duration-200
    hover:bg-green-700 hover:shadow-md
    active:scale-[0.98]
    disabled:cursor-not-allowed disabled:opacity-70"
              >
                {createMutation.isPending ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Save className="mr-2 h-4 w-4" />
                )}
                {
                  <span>
                    {createMutation.isPending ? "Guardando..." : "Guardar"}
                  </span>
                }
              </Button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

export default RegistrarForm;
