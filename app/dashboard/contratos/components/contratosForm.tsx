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
import { createContrato } from "@/app/services/contratos/contratoService";
import { useQueryClient, useMutation } from "@tanstack/react-query";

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

  //Definir useQueryClient para enviar e invalidar los datos en caso de success
  const query = useQueryClient();

  const mutation = useMutation({
    //Envia los datos al server
    mutationFn: createContrato,
    //Invalida y refresca los datos si fue success
    onSuccess: () => {
      setFormData(emptyContrato);
      return query.invalidateQueries({ queryKey: ["contratos"] });
    },
  });

  const handleChange = <K extends keyof ContratoInputForm>(
    field: K,
    value: ContratoInputForm[K],
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <>
      <section className="bg-gray-100 max-sm:w-sm lg:w-lg mx-auto mt-5 rounded-xl p-4">
        <div>
          <h2 className="text-xl font-bold mb-4 text-center">
            Registrar contratos, planes, servicios, otros..
          </h2>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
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
                    await mutation.mutateAsync(result.data);
                  },
                  {
                    loading: "Enviando...",
                    success: () => `${formData.tipo} fue guardado`,
                    error: "No se pudo guardar la información",
                  },
                );
                // toast.success("información guardada correctamente", {
                //   description: "La información se ha registrado correctamente.",
                // });
              } catch (error) {
                console.error(error);
                toast.error("No se pudo guardar la información", {
                  description:
                    "Ocurrió un error al intentar guardar la información.",
                });
              }
            }}
            className="flex flex-col gap-1 items-center"
          >
            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="tipo"
              >
                Ingrese la categoría
              </label>
              <Input
                className="shadow appearance-none border rounded max-w-80 min-w-60 py-2 px-6 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                id="tipo"
                type="text"
                placeholder="Ej. NISE, celular, AYA, etc."
                value={formData.tipo}
                onChange={(e) => handleChange("tipo", e.currentTarget.value)}
              />
              <ErrorMessage message={errors.tipo} />
            </div>
            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="numero"
              >
                Número de la categoría
              </label>
              <Input
                className="shadow appearance-none border rounded max-w-80 min-w-60 py-2 px-6 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                id="numero"
                placeholder="0"
                value={formData.numero}
                onChange={(e) => {
                  handleChange("numero", e.currentTarget.value);
                }}
              />
              <ErrorMessage message={errors.numero} />
            </div>

            <Button
              disabled={mutation.isPending}
              type="submit"
              className="mt-6 bg-green-600 text-white shadow-sm
    transition-all duration-200
    hover:bg-green-700 hover:shadow-md
    active:scale-[0.98]
    disabled:cursor-not-allowed disabled:opacity-70"
            >
              
              {mutation.isPending ? 
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
               : 
             
                  <Save className="mr-2 h-4 w-4" />
                
              }
              {
                <span>
                  {mutation.isPending ? "Guardando..." : "Guardar"}
                </span>
              }
            </Button>
          </form>
        </div>
      </section>
    </>
  );
}
