import {
  createPago,
  deletePagos,
  getAllPagos,
  updatePagos,
  totalMontoMeses,
  topRecibosActuales,
} from "@/app/services/registrar/pagoService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useGetPagos() {
  const useMutationPagos = useQuery({
    queryKey: ["pagos", "list"],
    queryFn: getAllPagos,
  });
  return useMutationPagos;
}

export function useGetMontoMeses() {
  const useMutationPagos = useQuery({
    queryKey: ["pagos", "montoMeses"],
    queryFn: totalMontoMeses,
  });
  return useMutationPagos;
}

export function useGetTopRecibos() {
  const useMutationPagos = useQuery({
    queryKey: ["pagos", "topRecibos"],
    queryFn: topRecibosActuales,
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
