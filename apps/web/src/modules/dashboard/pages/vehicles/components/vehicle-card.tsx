import type { Car } from "../types/car";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  IconCar,
  IconCalendar,
  IconGasStation,
  IconGauge,
  IconPalette,
  IconSettings,
  IconEdit,
  IconTrash,
  IconDotsVertical,
} from "@tabler/icons-react";
import { useState } from "react";
import { DeleteVehicleDialog } from "./delete-vehicle-dialog";
import { EditVehicleDialog } from "./edit-vehicle-dialog";

interface VehicleCardProps {
  vehicle: Car;
  onEdit?: (vehicle: Car, data: any) => void;
  onDelete?: (vehicle: Car) => void;
  isDeleting?: boolean;
  isEditing?: boolean;
}

export const VehicleCard = ({
  vehicle,
  onEdit,
  onDelete,
  isDeleting,
  isEditing,
}: VehicleCardProps) => {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);

  const handleDeleteClick = () => {
    setShowDeleteDialog(true);
  };

  const handleDeleteConfirm = () => {
    if (onDelete) {
      onDelete(vehicle);
    }
    setShowDeleteDialog(false);
  };

  const handleDeleteCancel = () => {
    setShowDeleteDialog(false);
  };

  const handleEditClick = () => {
    setShowEditDialog(true);
  };

  const handleEditClose = () => {
    setShowEditDialog(false);
  };

  const handleEditConfirm = (data: any) => {
    if (onEdit) {
      onEdit(vehicle, data);
    }
    setShowEditDialog(false);
  };

  const formatPrice = (price: number | null) => {
    if (!price) return "Preço não informado";
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price);
  };

  const formatMileage = (mileage: number | null) => {
    if (!mileage) return "KM não informado";
    return `${mileage.toLocaleString("pt-BR")} km`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR");
  };

  return (
    <div className='relative w-full overflow-hidden'>
      <Card
        className={`w-full hover:shadow-lg transition-all duration-200  ${
          isDeleting || isEditing ? "blur-sm opacity-60" : ""
        }`}
      >
        <CardHeader>
          <div className='flex items-start justify-between gap-3'>
            <div className='flex items-center gap-3 min-w-0 flex-1'>
              <div className='p-2 bg-primary/10 rounded-lg flex-shrink-0'>
                <IconCar className='w-6 h-6 text-primary' />
              </div>
              <div className='min-w-0 flex-1'>
                <CardTitle className='text-lg font-bold break-words leading-tight'>
                  {vehicle.make} {vehicle.model}
                </CardTitle>
                <CardDescription className='text-sm truncate'>
                  ID: {vehicle.id.slice(0, 8)}...
                </CardDescription>
              </div>
            </div>

            {/* Dropdown de ações */}
            {!isDeleting && !isEditing && (onEdit || onDelete) && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant='ghost'
                    size='sm'
                    className='h-8 w-8 p-0 hover:bg-muted'
                  >
                    <IconDotsVertical className='w-4 h-4' />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align='end' className='w-40'>
                  {onEdit && (
                    <DropdownMenuItem
                      onClick={handleEditClick}
                      className='cursor-pointer'
                    >
                      <IconEdit className='w-4 h-4 mr-2' />
                      Editar
                    </DropdownMenuItem>
                  )}
                  {onDelete && (
                    <DropdownMenuItem
                      onClick={handleDeleteClick}
                      className='cursor-pointer text-destructive focus:text-destructive'
                    >
                      <IconTrash className='w-4 h-4 mr-2' />
                      Excluir
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </CardHeader>

        <CardContent className='space-y-4'>
          <div className='grid grid-cols-2 gap-4'>
            <div className='flex items-center gap-2 min-w-0'>
              <IconCalendar className='w-4 h-4 text-muted-foreground flex-shrink-0' />
              <span className='text-sm font-medium truncate'>{vehicle.year}</span>
            </div>
            <div className='flex items-center gap-2 min-w-0'>
              <IconPalette className='w-4 h-4 text-muted-foreground flex-shrink-0' />
              <span className='text-sm font-medium truncate'>{vehicle.color}</span>
            </div>
          </div>

          {vehicle.fuelType && (
            <div className='flex items-center gap-2 min-w-0'>
              <IconGasStation className='w-4 h-4 text-muted-foreground flex-shrink-0' />
              <span className='text-sm truncate'>{vehicle.fuelType}</span>
            </div>
          )}

          {vehicle.transmission && (
            <div className='flex items-center gap-2 min-w-0'>
              <IconSettings className='w-4 h-4 text-muted-foreground flex-shrink-0' />
              <span className='text-sm truncate'>{vehicle.transmission}</span>
            </div>
          )}

          {vehicle.mileage && (
            <div className='flex items-center gap-2 min-w-0'>
              <IconGauge className='w-4 h-4 text-muted-foreground flex-shrink-0' />
              <span className='text-sm truncate'>{formatMileage(vehicle.mileage)}</span>
            </div>
          )}

          <div className='pt-2 border-t'>
            <p className='text-sm text-muted-foreground overflow-hidden text-ellipsis whitespace-nowrap'>
              {vehicle.description ?? "Sem descrição"}
            </p>
          </div>
        </CardContent>

        <CardFooter className='flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-4 border-t'>
          <div className='text-left w-full sm:w-auto'>
            <p className='text-xs text-muted-foreground'>Preço</p>
            <p className='text-lg font-bold text-primary break-words'>
              {formatPrice(vehicle.price)}
            </p>
          </div>
          <div className='text-right w-full sm:w-auto'>
            <p className='text-xs text-muted-foreground'>Adicionado em</p>
            <p className='text-sm'>{formatDate(vehicle.createdAt)}</p>
          </div>
        </CardFooter>
      </Card>

      {/* Overlay de Deleção */}
      {isDeleting && (
        <div className='absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm rounded-xl border-2 border-destructive/20'>
          <div className='text-center space-y-3'>
            <div className='mx-auto w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center'>
              <IconTrash className='w-8 h-8 text-destructive animate-pulse' />
            </div>
            <div className='space-y-1'>
              <p className='text-lg font-semibold text-destructive'>Deletando...</p>
              <p className='text-sm text-muted-foreground'>
                Aguarde enquanto removemos o veículo
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Overlay de Edição */}
      {isEditing && (
        <div className='absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm rounded-xl border-2 border-primary/20'>
          <div className='text-center space-y-3'>
            <div className='mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center'>
              <IconEdit className='w-8 h-8 text-primary animate-pulse' />
            </div>
            <div className='space-y-1'>
              <p className='text-lg font-semibold text-primary'>Editando...</p>
              <p className='text-sm text-muted-foreground'>
                Aguarde enquanto atualizamos o veículo
              </p>
            </div>
          </div>
        </div>
      )}

      <DeleteVehicleDialog
        vehicle={vehicle}
        isOpen={showDeleteDialog}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        isDeleting={isDeleting ?? false}
      />

      <EditVehicleDialog
        vehicle={vehicle}
        isOpen={showEditDialog}
        onClose={handleEditClose}
        onConfirm={handleEditConfirm}
      />
    </div>
  );
};
