"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { NumericFormat } from "react-number-format";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ErrorMessage from "../../components/error-message";

import {
  PaymentInputForm,
  UpdatePago,
  updatePagoSchema,
} from "@/types/pago.schema";
import { useUpdatePagos } from "@/hooks/pagos/usePago";

import { toastPromise } from "@/lib/notifications/toast";
import { Loader2, Save } from "lucide-react";

interface EditRecibo {
  payment: UpdatePago;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  // onSave: (updatedPayment: Payment) => void;
}

const estados = ["pagado", "pendiente", "vencido"];

export function EditModal({ payment, open, onOpenChange }: EditRecibo) {
  const updateMutation = useUpdatePagos();

  const [formData, setFormData] = useState<UpdatePago>({
    id: payment.id,
    tipo: payment.tipo,
    fecha: payment.fecha,
    monto: payment.monto,
    estado: payment.estado,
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
      setError({});
    }
    onOpenChange(nextOpen);
  }

  const handleSave = async (
    payment: UpdatePago,

    // onSave: (updatedPayment: Payment) => void,
  ) => {
    const updatedPayment: UpdatePago = {
      id: payment.id,
      tipo: formData.tipo,
      fecha: formData.fecha,
      monto: formData.monto,
      estado: formData.estado,
    };

    const result = updatePagoSchema.safeParse(updatedPayment);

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

    toastPromise(
      updateMutation.mutateAsync(result.data).then((data) => {
        handleOpenChange(false);
        return data;
      }),
      {
        loading: "Actualizando...",
        error: "No se pudo actualizar",
        success: "Actualizado correctamente",
      },
    );

    
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto overflow-x-hidden rounded-xl border-border/70 bg-card p-0 shadow-xl sm:max-w-md">
        <form
          className="flex flex-col"
          onSubmit={(event) => {
            event.preventDefault();
            handleSave(payment);
          }}
        >
          <DialogHeader className="space-y-2 border-b border-border/70 px-6 py-5 text-left">
            <DialogTitle className="text-lg font-semibold tracking-tight">
              Actualizar registro
            </DialogTitle>

            <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
              Realiza los cambios necesarios en el recibo y haz clic en guardar
              cuando hayas terminado.
            </DialogDescription>
          </DialogHeader>

          <FieldGroup className="gap-5 px-6 py-6">
            {/* Tipo de recibo */}
            <Field className="min-w-0 gap-2">
              <Label className="text-sm font-medium" htmlFor="tipo-1">
                Tipo
              </Label>

              <Input
                className="h-11 rounded-lg bg-background shadow-none"
                id="tipo-1"
                name="tipo"
                value={formData.tipo}
                aria-invalid={!!error.tipo}
                onChange={(event) =>
                  handleChange("tipo", event.currentTarget.value)
                }
              />

              <ErrorMessage message={error.tipo} />
            </Field>

            {/* Fecha del recibo */}
            <Field className="min-w-0 gap-2">
              <Label className="text-sm font-medium" htmlFor="fecha-1">
                Fecha
              </Label>

              <Input
                className="h-11 rounded-lg bg-background shadow-none"
                id="fecha-1"
                name="fecha"
                type="date"
                value={formData.fecha}
                aria-invalid={!!error.fecha}
                onChange={(event) =>
                  handleChange("fecha", event.currentTarget.value)
                }
              />

              <ErrorMessage message={error.fecha} />
            </Field>

            {/* Monto */}
            <Field className="min-w-0 gap-2">
              <Label className="text-sm font-medium" htmlFor="monto-1">
                Monto
              </Label>

              <NumericFormat
                className="h-11 w-full rounded-lg bg-background tabular-nums shadow-none"
                id="monto"
                name="monto"
                prefix="₡"
                customInput={Input}
                allowNegative={false}
                thousandSeparator=","
                placeholder="₡ 0,00"
                min="0"
                step="0.01"
                aria-invalid={!!error.monto}
                value={formData.monto ?? 0}
                onValueChange={(values) => {
                  handleChange("monto", Number(values.floatValue));
                }}
              />

              <ErrorMessage message={error.monto} />
            </Field>

            {/* Estado */}
            <Field className="min-w-0 gap-2">
              <FieldLabel htmlFor="estado-1">Estado</FieldLabel>

              <select
                id="estado-1"
                className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm shadow-none outline-none transition-colors hover:border-ring/50 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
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
              variant="default"
              className="h-10 w-full min-w-32 rounded-lg shadow-sm sm:w-auto"
            >
              <span className="inline-flex items-center gap-2">
                {updateMutation.isPending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Save className="size-4" />
                )}

                <span>
                  {updateMutation.isPending ? "Actualizando..." : "Actualizar"}
                </span>
              </span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
