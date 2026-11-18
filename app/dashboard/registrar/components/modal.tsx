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
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { NumericFormat } from "react-number-format";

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
      console.error(error);
      //
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            handleSave();
          }}
        >
          <DialogHeader>
            <DialogTitle>Actualizar datos</DialogTitle>
            <DialogDescription>
              Realiza los cambios necesarios en el formulario y haz clic en
              guardar cuando hayas terminado.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            {/* Tipo de concepto */}
            <Field>
              <Label htmlFor="tipo-1">Tipo</Label>
              <Input
                id="tipo-1"
                name="tipo"
                value={formData.tipo}
                onChange={(event) =>
                  handleChange("tipo", event.currentTarget.value)
                }
              />
              <ErrorMessage message={error.tipo} />
            </Field>

            {/* Fecha de concepto */}
            <Field>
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
                value={formData.fecha}
                onChange={(e) => handleChange("fecha", e.currentTarget.value)}
              />
              <ErrorMessage message={error.fecha} />
            </Field>

            {/* Monto del concepto */}
            <Field>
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
                value={formData.monto}
                onValueChange={(values) => {
                  setFormData((prev) => ({
                    ...prev,
                    monto: Number(values),
                  }));
                  // if (values.floatValue !== undefined) {
                  //   setError((prev) => ({ ...prev, monto: undefined }));
                  // }
                }}
              />
              <ErrorMessage message={error.monto} />
            </Field>

            {/* Estado del concepto */}
            <Field>
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="estado"
              >
                Estado
              </label>
              <Select
                value={formData.estado}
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
              {/* <Combobox
              id="estado"
                items={estados}
                value={formData.estado}
                onValueChange={(value) =>
                  handleChange("estado", value)
                }
              >
                <ComboboxInput
                  className="h-10 w-full shadow appearance-none border rounded py-2 px-1 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  placeholder="Seleccionar estado"
                />
                <ComboboxContent>
                  <ComboboxEmpty>Elementos no encontrados</ComboboxEmpty>
                  <ComboboxList>
                    {(item) => (
                      <ComboboxItem key={item} value={item}>
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox> */}
              <ErrorMessage message={error.estado} />
            </Field>
          </FieldGroup>
          <DialogFooter className="flex-row justify-end gap-2">
            <DialogClose asChild>
              <Button variant="outline">Cancelar</Button>
            </DialogClose>

            <Button
              disabled={updateMutation.isPending}
              type="submit"
              className="bg-green-600 text-white shadow-sm
      transition-all duration-200
      hover:bg-green-700 hover:shadow-md
      active:scale-[0.98]
      disabled:cursor-not-allowed disabled:opacity-70"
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
