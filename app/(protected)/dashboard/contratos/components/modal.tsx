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
} from "@/types/contrato.schema";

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
      <DialogContent className="max-h-[90dvh] overflow-y-auto overflow-x-hidden rounded-xl border-border/70 bg-card p-0 shadow-xl sm:max-w-md">
        <form
          className="flex flex-col"
          onSubmit={(event) => {
            event.preventDefault();
            handleSave();
          }}
        >
          <DialogHeader className="space-y-2 border-b border-border/70 px-6 py-5 text-left">
            <DialogTitle className="text-lg font-semibold tracking-tight">
              Actualizar datos
            </DialogTitle>

            <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
              Realiza los cambios necesarios en el formulario y haz clic en
              guardar cuando hayas terminado.
            </DialogDescription>
          </DialogHeader>

          <FieldGroup className="gap-5 px-6 py-6">
            {/* Tipo de servicio o contrato */}
            <Field className="min-w-0 gap-2">
              <Label className="text-sm font-medium" htmlFor="tipo-1">
                Tipo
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

            {/* Número del servicio o contrato */}
            <Field className="min-w-0 gap-2">
              <Label className="text-sm font-medium" htmlFor="numero-1">
                Número
              </Label>

              <Input
                className="h-11 rounded-lg bg-background shadow-none"
                id="numero-1"
                name="numero"
                type="text"
                aria-invalid={!!error.numero}
                value={formData.numero}
                onChange={(e) => handleChange("numero", e.currentTarget.value)}
              />

              <ErrorMessage message={error.numero} />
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
              className="h-10 w-full min-w-32 rounded-lg shadow-sm sm:w-auto"
            >
              <span className="inline-flex items-center gap-2">
                {updateMutation.isPending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Save className="size-4" />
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
