"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Save, Loader2 } from "lucide-react";
import { toast } from "sonner";

import {
  ContratoInputForm,
  contratoInputSchema,
} from "@/shared/contrato.schema";
import ErrorMessage from "../../components/error-message";

import { useCreateContrato } from "@/hooks/contratos/useContrato";

//----------Form para guardar contrato-----------
export default function ContratosForm() {
  const emptyContrato = (): ContratoInputForm => ({
    tipo: "",
    numero: "",
  });
  //Inicializar contrato, loading y errores
  const [formData, setFormData] = useState<ContratoInputForm>(emptyContrato);

  //Definir errores
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContratoInputForm, string>>
  >({});

  //LLamar la mutacion

  const createContratoMutation = useCreateContrato();

  const handleChange = <K extends keyof ContratoInputForm>(
    field: K,
    value: ContratoInputForm[K],
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSave = () => {
    //Validar el objeto
    const result = contratoInputSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        tipo: fieldErrors.tipo?.[0],
        numero: fieldErrors.numero?.[0],
      });

      return;
    }
    //Enviar si todo esta bien
    try {
      toast.promise(
        async () => {
          await createContratoMutation.mutateAsync(result.data);
        },
        {
          loading: "Enviando...",
          success: () => {
            setFormData(emptyContrato());
            return `${formData.tipo} fue guardado`;
          },
          error: "No se pudo guardar la información",
        },
      );
    } catch (error) {
      console.error(error);
      toast.error("No se pudo guardar la información", {
        description: "Ocurrió un error al intentar guardar la información.",
      });
    }
  };

  return (
    <>
      <section className="mx-auto mt-6 w-full max-w-2xl rounded-xl border border-border bg-card text-card-foreground shadow-sm">
        <form
          className="flex flex-col gap-6 p-5 sm:p-6"
          onSubmit={async (e) => {
            e.preventDefault();
            handleSave();
          }}
        >
          {/* Encabezado */}
          <div className="space-y-1 border-b border-border pb-5">
            <h2 className="text-lg font-semibold tracking-tight">
              Registrar categoría
            </h2>

            <p className="text-sm text-muted-foreground">
              Agrega un contrato, plan o servicio para identificarlo fácilmente
              en tus registros.
            </p>
          </div>

          {/* Campos */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="tipo" className="text-sm font-medium">
                Nombre de la categoría
              </label>

              <Input
                className="h-11"
                id="tipo"
                type="text"
                placeholder="Ej. NISE, celular, AYA"
                value={formData.tipo}
                onChange={(e) => handleChange("tipo", e.currentTarget.value)}
                aria-invalid={!!errors.tipo}
              />

              <ErrorMessage message={errors.tipo} />
            </div>

            <div className="space-y-2">
              <label htmlFor="numero" className="text-sm font-medium">
                Número de referencia
              </label>

              <Input
                className="h-11"
                id="numero"
                type="number"
                min="0"
                step="1"
                placeholder="Ej. 312"
                value={formData.numero}
                onChange={(e) => handleChange("numero", e.currentTarget.value)}
                aria-invalid={!!errors.numero}
              />

              <ErrorMessage message={errors.numero} />
            </div>
          </div>

          {/* Acciones */}
          <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
            <Button
              className="w-full sm:w-auto sm:min-w-36"
              disabled={createContratoMutation.isPending}
              type="submit"
            >
              {createContratoMutation.isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Save className="mr-2 h-4 w-4" />
              )}

              <span>
                {createContratoMutation.isPending
                  ? "Guardando..."
                  : "Guardar categoría"}
              </span>
            </Button>
          </div>
        </form>
      </section>
    </>
  );
}
