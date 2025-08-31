import { type Car } from "../types/car";
import { VehicleCard } from "./vehicle-card";
import { Skeleton } from "@/components/ui/skeleton";

interface VehiclesGridProps {
  vehicles?: Car[];
  isLoading: boolean;
  onEdit?: (vehicle: Car, data: any) => void;
  onDelete?: (vehicle: Car) => void;
  deletingVehicleId?: string | null;
  editingVehicleId?: string | null;
}

export const VehiclesGrid = ({
  vehicles,
  isLoading,
  onEdit,
  onDelete,
  deletingVehicleId,
  editingVehicleId,
}: VehiclesGridProps) => {
  if (isLoading) {
    return (
      <div className='grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'>
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className='space-y-4'>
            <Skeleton className='h-64 w-full rounded-xl' />
            <div className='space-y-2'>
              <Skeleton className='h-4 w-3/4' />
              <Skeleton className='h-4 w-1/2' />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!vehicles || vehicles.length === 0) {
    return (
      <div className='text-center py-12'>
        <div className='mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4'>
          <svg
            className='w-12 h-12 text-muted-foreground'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10'
            />
          </svg>
        </div>
        <h3 className='text-lg font-semibold mb-2'>Nenhum veículo encontrado</h3>
        <p className='text-muted-foreground mb-4'>
          Comece adicionando seu primeiro veículo à frota.
        </p>
      </div>
    );
  }

  return (
    <div className='grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'>
      {vehicles.map((vehicle) => (
        <VehicleCard
          key={vehicle.id}
          vehicle={vehicle}
          onEdit={onEdit}
          onDelete={onDelete}
          isDeleting={deletingVehicleId === vehicle.id}
          isEditing={editingVehicleId === vehicle.id}
        />
      ))}
    </div>
  );
};
