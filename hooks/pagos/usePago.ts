import {
  createPago,
  deletePagos,
  getAllPagos,
  updatePagos,
} from "@/app/services/registrar/pagoService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useGetPagos() {
  const useMutationPagos = useQuery({
    queryKey: ["pagos"],
    queryFn: getAllPagos,
  });
  return useMutationPagos;
}

export function useCreatePagos() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createPago,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pagos"] });
    },
  });
}
export function useUpdatePagos() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updatePagos,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pagos"] });
    },
  });
}
export function useDeletePagos() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deletePagos,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pagos"] });
    },
  });
}
