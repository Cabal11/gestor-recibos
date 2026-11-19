"use client";
import React from "react";
import { useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { Save, Loader2 } from "lucide-react";

import { NumericFormat } from "react-number-format";
import { Button } from "@/components/ui/button";
import ErrorMessage from "../../components/error-message";
import { Input } from "@/components/ui/input";

import { PaymentInputForm, pagoInputSchema } from "@/shared/pago.schema";

import { useCreatePagos } from "@/hooks/pagos/usePago";
import { toastPromise } from "@/lib/notifications/toast";

function RegistrarForm() {
  const [date, setDate] = useState<Date>();
  const [open, setOpen] = useState(false);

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
            <div className="space-y-2">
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
                onChange={(e) => handleChange("tipo", e.currentTarget.value)}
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
                value={newRecibo.fecha}
                onChange={(e) => handleChange("fecha", e.currentTarget.value)}
              />

              {/* <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <Button
                  id="fecha"
                  
                    variant="outline"
                    data-empty={!date}
                    className="w-full h-10 justify-start text-left font-normal data-[empty=true]:text-muted-foreground"
                  >
                    <CalendarIcon />
                    {date ? (
                      // format(date, "PPP")
                      date.toLocaleDateString()
                    ) : (
                      <span>Seleccione la fecha</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="start" side="bottom" className="w-auto p-0">
                  <Calendar
                  
                    mode="single"
                    captionLayout="dropdown"
                    selected={date}
                    onSelect={(date) => {
                      setDate(date);
                      handleChange("fecha", date?.toLocaleDateString() ?? "");
                      setOpen(false);
                    }}
                  />
                </PopoverContent>
              </Popover> */}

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

              <Select
                value={newRecibo.estado}
                onValueChange={(value) =>
                  handleChange("estado", value as PaymentInputForm["estado"])
                }
              >
                <SelectTrigger className="h-10 w-full" id="estado">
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
