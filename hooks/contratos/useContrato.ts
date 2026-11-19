import { getContratos, createContrato, editContrato, deleteContrato } from "@/app/services/contratos/contratoService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useGetContratos() {
  const useMutationContratos = useQuery({
    queryKey: ["contratos"],
    queryFn: getContratos,
  });
  return useMutationContratos;
}

export function useCreateContrato() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createContrato,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contratos"] });
    },
  });
}
export function useUpdateContrato() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: editContrato,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contratos"] });
    },
  });
}
export function useDeleteContrato() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteContrato,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contratos"] });
    },
  });
}
