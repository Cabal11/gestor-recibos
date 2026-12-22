"use client";
import React from "react";
import { useState } from "react";

import { Save, Loader2 } from "lucide-react";

import { NumericFormat } from "react-number-format";

import ErrorMessage from "../../components/error-message";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { PaymentInputForm, pagoInputSchema } from "@/types/pago.schema";

import { useCreatePagos } from "@/hooks/pagos/usePago";

import { toast } from "sonner";

function RegistrarForm() {
  const today = new Date();
  const fechaActual = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const createMutation = useCreatePagos();

  const empty = (fechaSeleccionada?: string): PaymentInputForm => ({
    tipo: "",
    fecha: fechaSeleccionada ?? fechaActual,
    monto: NaN,
    estado: "pagado",
  });

  const estados = ["Pagado", "Pendiente", "Vencido"];

  const [newRecibo, setNewRecibo] = useState<PaymentInputForm>(empty());
  const [errors, setErrors] = useState<
    Partial<Record<keyof PaymentInputForm, string>>
  >({});

  const handleSave = async (recibo: PaymentInputForm) => {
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

    toast.promise(createMutation.mutateAsync(result.data), {
      loading: "Guardando...",
      success: () => {
        setNewRecibo(empty(result.data.fecha));
        return "Guardado correctamente";
      },
      error: (err) =>
        err instanceof Error ? err.message : "No se pudo guardar",
    });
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
    <section className="w-full">
      <form
        className="space-y-7 rounded-xl border border-border/70 bg-card p-5 shadow-sm sm:p-6 lg:p-7"
        onSubmit={(e) => {
          e.preventDefault();
          handleSave(newRecibo);
        }}
      >
        {/* Encabezado */}
        <div className="space-y-1">
          <h2 className="text-lg font-semibold tracking-tight">Nuevo pago</h2>

          <p className="text-sm text-muted-foreground">
            Completa la información del recibo que deseas registrar.
          </p>
        </div>

        {/* Campos */}
        <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Concepto */}
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="tipo">
              ¿Qué pagaste?
            </label>

            <Input
              className="h-11 rounded-lg bg-background shadow-none transition-colors"
              id="tipo"
              type="text"
              placeholder="Ej. Agua, luz, internet"
              value={newRecibo.tipo}
              aria-invalid={!!errors.tipo}
              onChange={(e) => {
                handleChange("tipo", e.currentTarget.value);
              }}
            />

            <ErrorMessage message={errors.tipo} />
          </div>

          {/* Monto */}
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="monto">
              Monto
            </label>

            <NumericFormat
              className="h-11 w-full rounded-lg bg-background tabular-nums shadow-none"
              id="monto"
              customInput={Input}
              inputMode="decimal"
              prefix="₡"
              thousandSeparator=","
              decimalSeparator="."
              allowNegative={false}
              fixedDecimalScale
              decimalScale={2}
              placeholder="₡0.00"
              aria-invalid={!!errors.monto}
              value={Number.isNaN(newRecibo.monto) ? "" : newRecibo.monto}
              onValueChange={(values) => {
                handleChange("monto", values.floatValue ?? NaN);
              }}
            />

            <ErrorMessage message={errors.monto} />
          </div>

          {/* Fecha */}
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="fecha">
              Fecha de pago
            </label>

            <Input
              className="h-11 rounded-lg bg-background shadow-none"
              id="fecha"
              type="date"
              aria-invalid={!!errors.fecha}
              value={newRecibo.fecha}
              onChange={(e) => handleChange("fecha", e.currentTarget.value)}
            />

            <ErrorMessage message={errors.fecha} />
          </div>

          {/* Estado */}
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="estado">
              Estado
            </label>

            <select
              id="estado"
              aria-invalid={!!errors.estado}
              value={newRecibo.estado}
              onChange={(e) =>
                handleChange(
                  "estado",
                  e.currentTarget.value as PaymentInputForm["estado"],
                )
              }
              className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm shadow-none outline-none transition-colors hover:border-ring/50 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
            >
              <option value="pagado">Pagado</option>
              <option value="pendiente">Pendiente</option>
              <option value="vencido">Vencido</option>
            </select>

            <ErrorMessage message={errors.estado} />
          </div>
        </div>

        {/* Acciones */}
        <div className="flex flex-col-reverse gap-3 border-t border-border/70 pt-5 sm:flex-row sm:justify-end">
          <Button
            disabled={createMutation.isPending}
            type="submit"
            className="h-10 w-full min-w-36 rounded-lg shadow-sm sm:w-auto"
          >
            {createMutation.isPending ? (
              <Loader2 className="mr-2 size-4 animate-spin" />
            ) : (
              <Save className="mr-2 size-4" />
            )}

            {createMutation.isPending ? "Guardando..." : "Guardar pago"}
          </Button>
        </div>
      </form>
    </section>
  );
}

export default RegistrarForm;
