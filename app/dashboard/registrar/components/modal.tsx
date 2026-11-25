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
} from "@/shared/pago.schema";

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
      toastError()
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md p-0 gap-0 overflow-hidden bg-card text-card-foreground">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            handleSave();
          }}
          className="flex flex-col"
        >
          {/* Encabezado */}
          <DialogHeader className="p-6 pb-5 space-y-2">
            <DialogTitle className="text-lg font-semibold tracking-tight">
              Actualizar registro
            </DialogTitle>

            <DialogDescription className="text-sm text-muted-foreground leading-relaxed">
              Realiza los cambios necesarios y guarda cuando hayas terminado.
            </DialogDescription>
          </DialogHeader>

          {/* Campos */}
          <FieldGroup className="px-6 pb-6 gap-5">
            {/* Tipo */}
            <Field>
              <Label
                className="text-sm font-medium text-foreground"
                htmlFor="tipo-1"
              >
                Tipo
              </Label>

              <Input
                className="h-10 w-full bg-background"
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
            <Field>
              <Label
                className="text-sm font-medium text-foreground"
                htmlFor="fecha"
              >
                Fecha de pago
              </Label>

              <Input
                className="h-10 w-full bg-background"
                id="fecha"
                type="date"
                aria-invalid={!!error.fecha}
                value={formData.fecha}
                onChange={(e) => handleChange("fecha", e.currentTarget.value)}
              />

              <ErrorMessage message={error.fecha} />
            </Field>

            {/* Monto */}
            <Field>
              <Label
                className="text-sm font-medium text-foreground"
                htmlFor="monto"
              >
                Monto
              </Label>

              <NumericFormat
                className="h-10 w-full bg-background tabular-nums"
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
            <Field>
              <Label
                className="text-sm font-medium text-foreground"
                htmlFor="estado"
              >
                Estado
              </Label>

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

              <ErrorMessage message={error.estado} />
            </Field>
          </FieldGroup>

          {/* Acciones */}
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
