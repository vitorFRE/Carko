import { VehiclesHeader, VehiclesGrid } from "./components";
import { useVehicles } from "./hooks";

export const VehiclesPage = () => {
  const {
    vehicles,
    isLoading,
    deletingVehicleId,
    editingVehicleId,
    totalVehicles,
    totalValue,
    averageYear,
    handleAddVehicle,
    handleEditVehicle,
    handleDeleteVehicle,
  } = useVehicles();

  return (
    <div className='container mx-auto py-6 space-y-8 px-4'>
      <VehiclesHeader
        totalVehicles={totalVehicles}
        totalValue={totalValue}
        averageYear={averageYear}
        onAddVehicle={handleAddVehicle}
      />

      <VehiclesGrid
        vehicles={vehicles}
        isLoading={isLoading}
        onEdit={handleEditVehicle}
        onDelete={handleDeleteVehicle}
        deletingVehicleId={deletingVehicleId}
        editingVehicleId={editingVehicleId}
      />
    </div>
  );
};
