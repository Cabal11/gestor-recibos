"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";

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
    await updateMutation.mutateAsync(result.data);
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
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancelar</Button>
            </DialogClose>
            <Button type="submit">Guardar cambios</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
