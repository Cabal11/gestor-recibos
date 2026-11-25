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
import { Payment } from "@/types/payment";
import {
  PaymentInputForm,
  UpdatePago,
  updatePagoSchema,
} from "@/shared/pago.schema";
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

  const handleChange = <K extends keyof Payment>(
    field: K,
    value: Payment[K],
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

    toastPromise(await updateMutation.mutateAsync(result.data), {
      loading: "Actualizando...",
      error: "No se pudo actualizar",
      success: () => {
        handleOpenChange(false);
        return "Actualizado correctamente";
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-sm p-0 gap-0 overflow-hidden bg-card text-card-foreground">
        <form
          className="flex flex-col"
          onSubmit={(event) => {
            event.preventDefault();
            handleSave(payment);
          }}
        >
          <DialogHeader className="p-6 pb-5 space-y-2">
            <DialogTitle className="text-lg font-semibold tracking-tight">
              Actualizar registro
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground leading-relaxed">
              Realiza los cambios necesarios en el recibo y haz clic en guardar
              cuando hayas terminado.
            </DialogDescription>
          </DialogHeader>

          <FieldGroup className="px-6 pb-6 gap-5">
            {/* Tipo de recibo */}
            <Field>
              <Label
                className="text-sm font-medium text-foreground"
                htmlFor="tipo-1"
              >
                Tipo
              </Label>
              <Input
                className="w-full h-10 bg-background"
                id="tipo-1"
                name="tipo"
                value={formData.tipo}
                aria-invalid={!!error.tipo}
                onChange={(event) =>
                  handleChange("tipo", event.currentTarget.value)
                }
              />
              {/* Mensaje de error */}
              <ErrorMessage message={error.tipo} />
            </Field>
            {/* Fecha del recibo */}
            <Field>
              <Label
                className="text-sm font-medium text-foreground"
                htmlFor="fecha-1"
              >
                Fecha
              </Label>
              <Input
                className="w-full h-10 bg-background"
                id="fecha-1"
                name="fecha"
                type="date"
                value={formData.fecha}
                aria-invalid={!!error.fecha}
                onChange={(event) =>
                  handleChange("fecha", event.currentTarget.value)
                }
              />
              {/* Mensaje de error */}
              <ErrorMessage message={error.fecha} />
            </Field>
            {/* Campo para el monto */}
            <Field>
              <Label
                className="text-sm font-medium text-foreground"
                htmlFor="monto-1"
              >
                Monto
              </Label>
              <NumericFormat
                className="w-full h-10 bg-background tabular-nums"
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
                  handleChange("monto", values.floatValue);
                }}
              />
              {/* Mensaje de error */}
              <ErrorMessage message={error.monto} />
            </Field>
            {/* Estado del recibo */}
            <Field>
              <FieldLabel htmlFor="estado-1">Estado</FieldLabel>
              <select
                className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground shadow-sm outline-none transition-colors hover:border-ring/50 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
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
              {/* Mensaje de error */}
              <ErrorMessage message={error.estado} />
            </Field>
          </FieldGroup>
          
          <DialogFooter className="border-t border-border bg-muted/30 px-6 py-5 space-y-3 flex-row justify-end gap-3">
            <DialogClose asChild>
              <Button
                type="button"
                variant="outline"
                className="flex-1 sm:flex-none"
              >
                Cancelar
              </Button>
            </DialogClose>

            <Button
              disabled={updateMutation.isPending}
              type="submit"
              variant="default"
              className="flex-1 sm:flex-none min-w-32"
            >
              <span className="inline-flex items-center gap-2">
                {updateMutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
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
