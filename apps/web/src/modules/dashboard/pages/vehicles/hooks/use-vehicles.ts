import { trpc } from "@/utils/trpc";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import type { Car } from "../types/car";

export const useVehicles = () => {
  const queryClient = useQueryClient();
  const [deletingVehicleId, setDeletingVehicleId] = useState<string | null>(null);
  const [editingVehicleId, setEditingVehicleId] = useState<string | null>(null);

  const { data: vehicles, isLoading } = useQuery(
    trpc.vehicles.car.findAll.queryOptions()
  );

  const { mutate: deleteVehicle, isPending: isDeleting } = useMutation(
    trpc.vehicles.car.delete.mutationOptions()
  );

  const { mutate: updateVehicle, isPending: isUpdating } = useMutation(
    trpc.vehicles.car.update.mutationOptions()
  );

  const handleAddVehicle = () => {
    // O modal será aberto pelo componente CreateCarDialog
    // Esta função pode ser usada para lógica adicional se necessário
  };

  const handleEditVehicle = (vehicle: Car, data: any) => {
    setEditingVehicleId(vehicle.id);
    updateVehicle(
      { id: vehicle.id, data },
      {
        onSuccess: () => {
          toast.success("Veículo atualizado com sucesso!");
          queryClient.invalidateQueries(trpc.vehicles.car.findAll.queryOptions());
          setEditingVehicleId(null);
        },
        onError: () => {
          toast.error("Erro ao atualizar veículo");
          setEditingVehicleId(null);
        },
      }
    );
  };

  const handleDeleteVehicle = (vehicle: Car) => {
    setDeletingVehicleId(vehicle.id);

    deleteVehicle(
      { id: vehicle.id },
      {
        onSuccess: () => {
          toast.success("Veículo excluído com sucesso");
          queryClient.invalidateQueries(trpc.vehicles.car.findAll.queryOptions());
          setDeletingVehicleId(null);
        },
        onError: () => {
          toast.error("Erro ao excluir veículo");
          setDeletingVehicleId(null);
        },
      }
    );
  };

  // Calcular estatísticas
  const totalVehicles = vehicles?.length || 0;
  const totalValue =
    vehicles?.reduce((sum, vehicle) => sum + (vehicle.price || 0), 0) || 0;
  const averageYear = vehicles?.length
    ? Math.round(
        vehicles.reduce((sum, vehicle) => sum + vehicle.year, 0) / vehicles.length
      )
    : 0;

  return {
    vehicles,
    isLoading,
    deletingVehicleId,
    editingVehicleId,
    isDeleting,
    isUpdating,
    totalVehicles,
    totalValue,
    averageYear,
    handleAddVehicle,
    handleEditVehicle,
    handleDeleteVehicle,
  };
};
