"use client";
import React from "react";
import { useState } from "react";

import { Save, Loader2 } from "lucide-react";

import { NumericFormat } from "react-number-format";

import ErrorMessage from "../../components/error-message";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { PaymentInputForm, pagoInputSchema } from "@/shared/pago.schema";

import { useCreatePagos } from "@/hooks/pagos/usePago";
import { toastPromise, toastError } from "@/lib/notifications/toast";
import { error } from "console";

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

  const estados = ["Pagado", "Pendiente", "Vencido"];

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
console.log(result.data)
      toastPromise(await createMutation.mutateAsync(result.data), {
        loading: "Guardando...",
        error: "No se pudo guardar",
        success: "Guardado correctamente",
      });

      setNewRecibo(empty());
    } catch (error) {
      toastError();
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
      <section className="w-full">
        <form
          className="w-full rounded-xl border border-border bg-card text-card-foreground p-5 sm:p-6 space-y-6"
          onSubmit={(e) => {
            e.preventDefault();

            handleSave(newRecibo);
          }}
        >
          <div className="space-y-1">
            <h2 className="text-xl font-semibold tracking-tight">
              Formulario de registro
            </h2>
            <p className="text-sm text-muted-foreground">
              Completa la información del nuevo pago.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Concepto */}
            <div className="space-y-1">
              <label
                className="text-sm font-medium text-foreground"
                htmlFor="tipo"
              >
                ¿Qué pagaste?
              </label>

              <Input
                className="h-10 w-full"
                id="tipo"
                type="text"
                placeholder="Ej: agua, luz, etc."
                value={newRecibo.tipo}
                aria-invalid={!!errors.tipo}
                onChange={(e) => {
                  handleChange("tipo", e.currentTarget.value);
                }}
              />

              <ErrorMessage message={errors.tipo} />
            </div>

            {/* Fecha */}
            <div className="space-y-2">
              <label
                className="text-sm font-medium text-foreground"
                htmlFor="fecha"
              >
                Fecha de pago
              </label>

              <Input
                className="h-10 w-full"
                id="fecha"
                type="date"
                aria-invalid={!!errors.fecha}
                value={newRecibo.fecha}
                onChange={(e) => handleChange("fecha", e.currentTarget.value)}
              />

              <ErrorMessage message={errors.fecha} />
            </div>

            {/* Monto */}
            <div className="relative space-y-2">
              <label
                className="text-sm font-medium text-foreground"
                htmlFor="monto"
              >
                Monto
              </label>

              <NumericFormat
                className="h-10 w-full tabular-nums"
                id="monto"
                customInput={Input}
                inputMode="decimal"
                prefix="₡"
                thousandSeparator=","
                decimalSeparator="."
                allowNegative={false}
                fixedDecimalScale
                decimalScale={2}
                placeholder="0"
                aria-invalid={!!errors.monto}
                value={Number.isNaN(newRecibo.monto) ? "" : newRecibo.monto}
                onValueChange={(values) => {
                  handleChange("monto", values.floatValue ?? NaN);
                }}
              />

              <ErrorMessage message={errors.monto} />
            </div>

            {/* Estado */}
            <div className="space-y-2">
              <label
                className="text-sm font-medium text-foreground"
                htmlFor="estado"
              >
                Estado
              </label>

              <select
              aria-invalid={!!errors.estado}
                value={newRecibo.estado}
                onChange={(e) =>
                  handleChange(
                    "estado",
                    e.currentTarget.value as PaymentInputForm["estado"],
                  )
                }
                className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground shadow-sm outline-none transition-colors hover:border-ring/50 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
              >
                
                <option value="pagado">Pagado</option>
                <option value="pendiente">Pendiente</option>
                <option value="vencido">Vencido</option>
              </select>

              <ErrorMessage message={errors.estado} />
            </div>
          </div>

          {/* Acciones */}
          <div className="flex justify-end border-t border-border pt-5">
            <Button
              disabled={createMutation.isPending}
              type="submit"
              className="w-full sm:w-auto min-w-36"
            >
              {createMutation.isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Save className="mr-2 h-4 w-4" />
              )}

              <span>
                {createMutation.isPending ? "Guardando..." : "Guardar"}
              </span>
            </Button>
          </div>
        </form>
      </section>
    </>
  );
}

export default RegistrarForm;
