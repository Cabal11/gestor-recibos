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

import { editContrato } from "@/app/services/contratos/contratoService";
import { useMutation, useQueryClient } from "@tanstack/react-query";

interface EditContrato {
  contrato: ContratoUpdate;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EditModal({ contrato, open, onOpenChange }: EditContrato) {
  //Mutation para actualizar y queryclient
  const queryClient = useQueryClient();
  const updateMutation = useMutation({
    mutationFn: editContrato,
    onSuccess: () => {
      handleOpenChange(false);
      return queryClient.invalidateQueries({ queryKey: ["contratos"] });
    },
  });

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
          success: "Actualizado correctamente",
          error: "No se pudo actualizar",
        },
      );
      // toast.success("Información actualizada correctamente", {
      //   description: "La información se ha registrado correctamente.",
      // });
    } catch (error) {
      console.error(error);
      toast.error("No se pudo actualizar la información", {
        description: "Ocurrió un error al intentar actualizar la información.",
      });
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
            {/* Tipo de servicio o contrato */}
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

            {/* Numero del servicio o contrato */}
            <Field>
              <Label htmlFor="numero-1">Numero</Label>
              <Input
                id="numero"
                name="numero"
                type="text"
                value={formData.numero}
                onChange={(e) => handleChange("numero", e.currentTarget.value)}
              />
              <ErrorMessage message={error.numero} />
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
