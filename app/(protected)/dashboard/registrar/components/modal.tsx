"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Save, Loader2 } from "lucide-react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

import ErrorMessage from "../../components/error-message";
import {
  PaymentInputForm,
  updatePagoSchema,
  UpdatePago,
} from "@/types/pago.schema";

import { useUpdatePagos } from "@/hooks/pagos/usePago";

import { NumericFormat } from "react-number-format";

import { toastError } from "@/lib/notifications/toast";

interface PagoModal {
  pago: UpdatePago;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EditModal({ pago, open, onOpenChange }: PagoModal) {
  //Mutation para actualizar

  const updateMutation = useUpdatePagos();
  const estados = ["pagado", "pendiente", "vencido"];

  const [formData, setFormData] = useState<PaymentInputForm>({
    tipo: pago.tipo,
    monto: pago.monto,
    fecha: pago.fecha,
    estado: pago.estado,
  });
  const [error, setError] = useState<
    Partial<Record<keyof PaymentInputForm, string>>
  >({});

  const handleChange = <K extends keyof PaymentInputForm>(
    field: K,
    value: PaymentInputForm[K],
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    setError((prev) => ({ ...prev, [field]: undefined }));
  };

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      //Limpiar errores
      setError({});
    }
    //Cerrar modal si es falso
    onOpenChange(nextOpen);
  }

  const handleSave = async () => {
    try {
      const data: UpdatePago = {
        id: pago.id,
        tipo: formData.tipo,
        monto: formData.monto,
        fecha: formData.fecha,
        estado: formData.estado,
      };
      console.log("Estoy en handlesave ", data.monto);
      const result = updatePagoSchema.safeParse(data);
      console.log("parse", result.data);

      if (!result.success) {
        const fieldErrors = result.error.flatten().fieldErrors;
        setError({
          tipo: fieldErrors.tipo?.[0],
          monto: fieldErrors.monto?.[0],
          fecha: fieldErrors.fecha?.[0],
          estado: fieldErrors.estado?.[0],
        });
        return;
      }
      //Enviar al server

      toast.promise(
        async () => {
          await updateMutation.mutateAsync(result.data);
        },
        {
          loading: "Actualizando....",
          error: "No se pudo actualizar",
          success: () => {
            handleOpenChange(false);
            return "Actualizado correctamente";
          },
        },
      );
    } catch (error) {
      toastError();
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto overflow-x-hidden rounded-xl border-border/70 bg-card p-0 shadow-xl sm:max-w-md">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            handleSave();
          }}
          className="flex flex-col"
        >
          {/* Encabezado */}
          <DialogHeader className="border-b border-border/70 px-6 py-5 text-left">
            <DialogTitle className="text-lg font-semibold tracking-tight">
              Actualizar pago
            </DialogTitle>

            <DialogDescription className="text-sm leading-relaxed">
              Modifica la información del recibo y guarda los cambios.
            </DialogDescription>
          </DialogHeader>

          {/* Campos */}
          <FieldGroup className="gap-5 px-6 py-6">
            {/* Tipo */}
            <Field className="gap-2">
              <Label className="text-sm font-medium" htmlFor="tipo-1">
                Concepto
              </Label>

              <Input
                className="h-11 rounded-lg bg-background shadow-none"
                id="tipo-1"
                name="tipo"
                aria-invalid={!!error.tipo}
                value={formData.tipo}
                onChange={(event) =>
                  handleChange("tipo", event.currentTarget.value)
                }
              />

              <ErrorMessage message={error.tipo} />
            </Field>

            {/* Fecha */}
            <Field className="gap-2">
              <Label className="text-sm font-medium" htmlFor="fecha">
                Fecha de pago
              </Label>

              <Input
                className="h-11 rounded-lg bg-background shadow-none"
                id="fecha"
                type="date"
                aria-invalid={!!error.fecha}
                value={formData.fecha}
                onChange={(e) => handleChange("fecha", e.currentTarget.value)}
              />

              <ErrorMessage message={error.fecha} />
            </Field>

            {/* Monto */}
            <Field className="gap-2">
              <Label className="text-sm font-medium" htmlFor="monto">
                Monto
              </Label>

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
                aria-invalid={!!error.monto}
                value={formData.monto}
                onValueChange={(values) => {
                  setFormData((prev) => ({
                    ...prev,
                    monto: values.floatValue ?? 0,
                  }));
                }}
              />

              <ErrorMessage message={error.monto} />
            </Field>

            {/* Estado */}
            <Field className="gap-2">
              <Label className="text-sm font-medium" htmlFor="estado">
                Estado
              </Label>

              <select
                id="estado"
                className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none transition-colors hover:border-ring/50 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
                aria-invalid={!!error.estado}
                value={formData.estado}
                onChange={(e) =>
                  handleChange(
                    "estado",
                    e.currentTarget.value as PaymentInputForm["estado"],
                  )
                }
              >
                {estados.map((estado, id) => (
                  <option key={id} value={estado}>
                    {estado}
                  </option>
                ))}
              </select>

              <ErrorMessage message={error.estado} />
            </Field>
          </FieldGroup>

          {/* Acciones */}
          <DialogFooter className="flex-col-reverse gap-2 border-t border-border/70 bg-muted/20 px-6 py-5 sm:flex-row sm:justify-end">
            <DialogClose asChild>
              <Button
                type="button"
                variant="outline"
                className="h-10 w-full rounded-lg sm:w-auto"
              >
                Cancelar
              </Button>
            </DialogClose>

            <Button
              disabled={updateMutation.isPending}
              type="submit"
              className="h-10 w-full min-w-32 rounded-lg shadow-sm sm:w-auto"
            >
              {updateMutation.isPending ? (
                <Loader2 className="mr-2 size-4 animate-spin" />
              ) : (
                <Save className="mr-2 size-4" />
              )}

              {updateMutation.isPending ? "Actualizando..." : "Actualizar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
