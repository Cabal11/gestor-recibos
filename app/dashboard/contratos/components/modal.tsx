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
import { Contratos } from "@/types/contrato";
import {
  ContratoInputForm,
  ContratoUpdate,
  contratoUpdateSchema,
} from "@/shared/contrato.schema";

import { useUpdateContrato } from "@/hooks/contratos/useContrato";

interface EditContrato {
  contrato: ContratoUpdate;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EditModal({ contrato, open, onOpenChange }: EditContrato) {
  //Llamar mutation para actualizar y queryclient

  const updateMutation = useUpdateContrato();

  const [formData, setFormData] = useState<ContratoInputForm>({
    tipo: contrato.tipo,
    numero: contrato.numero,
  });
  const [error, setError] = useState<
    Partial<Record<keyof ContratoInputForm, string>>
  >({});

  const handleChange = <K extends keyof Contratos>(
    field: K,
    value: Contratos[K],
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
      const data: ContratoUpdate = {
        id: contrato.id,
        tipo: formData.tipo,
        numero: formData.numero,
      };

      const result = contratoUpdateSchema.safeParse(data);

      if (!result.success) {
        const fieldErrors = result.error.flatten().fieldErrors;
        setError({
          tipo: fieldErrors.tipo?.[0],
          numero: fieldErrors.numero?.[0],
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
          success: () => {
            onOpenChange(false);
            return "Actualizado correctamente";
          },
          error: "No se pudo actualizar",
        },
      );
    } catch (error) {
      console.error(error);
      toast.error("No se pudo actualizar la información", {
        description: "Ocurrió un error al intentar actualizar la información.",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-sm p-0 gap-0 overflow-hidden bg-card text-card-foreground">
        <form
          className="flex flex-col"
          onSubmit={(event) => {
            event.preventDefault();
            handleSave();
          }}
        >
          <DialogHeader className="p-6 pb-5 space-y-2">
            <DialogTitle className="text-lg font-semibold tracking-tight">
              Actualizar datos
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground leading-relaxed">
              Realiza los cambios necesarios en el formulario y haz clic en
              guardar cuando hayas terminado.
            </DialogDescription>
          </DialogHeader>

          <FieldGroup className="px-6 pb-6 gap-5">
            {/* Tipo de servicio o contrato */}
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
                aria-invalid={!!error.tipo}
                value={formData.tipo}
                onChange={(event) =>
                  handleChange("tipo", event.currentTarget.value)
                }
              />
              <ErrorMessage message={error.tipo} />
            </Field>

            {/* Numero del servicio o contrato */}
            <Field>
              <Label
                className="text-sm font-medium text-foreground"
                htmlFor="numero-1"
              >
                Numero
              </Label>
              <Input
                className="w-full h-10 bg-background"
                id="numero"
                name="numero"
                type="text"
                aria-invalid={!!error.numero}
                value={formData.numero}
                onChange={(e) => handleChange("numero", e.currentTarget.value)}
              />
              <ErrorMessage message={error.numero} />
            </Field>
          </FieldGroup>

          <DialogFooter className="border-t border-border bg-muted/30 px-6 py-5 space-y-3 flex-row justify-end gap-3">
            <DialogClose asChild>
              <Button className="flex-1 sm:flex-none" variant="outline">
                Cancelar
              </Button>
            </DialogClose>

            <Button
              disabled={updateMutation.isPending}
              type="submit"
              className="flex-1 sm:flex-none min-w-32"
            >
              <span className="inline-flex items-center gap-2">
                {updateMutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}

                <span>
                  {updateMutation.isPending ? "Guardando..." : "Guardar"}
                </span>
              </span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
