import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { IconEdit } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateCarSchema, type UpdateCarFormData } from "../validation/car";
import { toast } from "sonner";
import { trpc } from "@/utils/trpc";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Car } from "../types/car";

interface EditVehicleDialogProps {
  vehicle: Car | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (data: UpdateCarFormData) => void;
}

export function EditVehicleDialog({
  vehicle,
  isOpen,
  onClose,
  onConfirm,
}: EditVehicleDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const queryClient = useQueryClient();

  const { mutate: updateCar, isPending } = useMutation(
    trpc.vehicles.car.update.mutationOptions()
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdateCarFormData>({
    resolver: zodResolver(updateCarSchema),
  });

  // Preencher o formulário quando o veículo mudar
  useEffect(() => {
    if (vehicle && isOpen) {
      reset({
        make: vehicle.make,
        model: vehicle.model,
        year: vehicle.year,
        color: vehicle.color,
        price: vehicle.price || undefined,
        mileage: vehicle.mileage || undefined,
        fuelType: (vehicle.fuelType as any) || undefined,
        transmission: (vehicle.transmission as any) || undefined,
        description: vehicle.description || undefined,
      });
    }
  }, [vehicle, isOpen, reset]);

  const onSubmit = async (data: UpdateCarFormData) => {
    if (!vehicle) return;

    try {
      setIsSubmitting(true);
      onConfirm(data);
      reset();
      onClose();
    } catch (error) {
      toast.error("Erro ao atualizar veículo");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      reset();
      onClose();
    }
  };

  if (!vehicle) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className='sm:max-w-[600px]'>
        <DialogHeader>
          <DialogTitle className='flex items-center gap-2'>
            <IconEdit className='h-5 w-5' />
            Editar Veículo
          </DialogTitle>
          <DialogDescription>
            Atualize as informações do veículo {vehicle.make} {vehicle.model}.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
          <div className='grid grid-cols-2 gap-4'>
            <div className='space-y-2'>
              <Label htmlFor='make'>Marca *</Label>
              <Input
                id='make'
                {...register("make")}
                placeholder='Ex: Toyota'
                className={errors.make ? "border-red-500" : ""}
              />
              {errors.make && (
                <p className='text-sm text-red-500'>{errors.make.message}</p>
              )}
            </div>

            <div className='space-y-2'>
              <Label htmlFor='model'>Modelo *</Label>
              <Input
                id='model'
                {...register("model")}
                placeholder='Ex: Corolla'
                className={errors.model ? "border-red-500" : ""}
              />
              {errors.model && (
                <p className='text-sm text-red-500'>{errors.model.message}</p>
              )}
            </div>
          </div>

          <div className='grid grid-cols-2 gap-4'>
            <div className='space-y-2'>
              <Label htmlFor='year'>Ano *</Label>
              <Input
                id='year'
                type='number'
                {...register("year", { valueAsNumber: true })}
                placeholder='2024'
                min='1900'
                max={new Date().getFullYear() + 1}
                className={errors.year ? "border-red-500" : ""}
              />
              {errors.year && (
                <p className='text-sm text-red-500'>{errors.year.message}</p>
              )}
            </div>

            <div className='space-y-2'>
              <Label htmlFor='color'>Cor *</Label>
              <Input
                id='color'
                {...register("color")}
                placeholder='Ex: Prata'
                className={errors.color ? "border-red-500" : ""}
              />
              {errors.color && (
                <p className='text-sm text-red-500'>{errors.color.message}</p>
              )}
            </div>
          </div>

          <div className='grid grid-cols-2 gap-4'>
            <div className='space-y-2'>
              <Label htmlFor='price'>Preço</Label>
              <Input
                id='price'
                type='number'
                step='0.01'
                {...register("price", { valueAsNumber: true })}
                placeholder='0.00'
                className={errors.price ? "border-red-500" : ""}
              />
              {errors.price && (
                <p className='text-sm text-red-500'>{errors.price.message}</p>
              )}
            </div>

            <div className='space-y-2'>
              <Label htmlFor='mileage'>Quilometragem</Label>
              <Input
                id='mileage'
                type='number'
                {...register("mileage", { valueAsNumber: true })}
                placeholder='0'
                className={errors.mileage ? "border-red-500" : ""}
              />
              {errors.mileage && (
                <p className='text-sm text-red-500'>{errors.mileage.message}</p>
              )}
            </div>
          </div>

          <div className='grid grid-cols-2 gap-4'>
            <div className='space-y-2'>
              <Label htmlFor='fuelType'>Tipo de Combustível</Label>
              <select
                id='fuelType'
                {...register("fuelType")}
                className='flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
              >
                <option value=''>Selecione o combustível</option>
                <option value='gasolina'>Gasolina</option>
                <option value='diesel'>Diesel</option>
                <option value='eletrico'>Elétrico</option>
                <option value='hibrido'>Híbrido</option>
                <option value='flex'>Flex</option>
              </select>
            </div>

            <div className='space-y-2'>
              <Label htmlFor='transmission'>Transmissão</Label>
              <select
                id='transmission'
                {...register("transmission")}
                className='flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
              >
                <option value=''>Selecione a transmissão</option>
                <option value='manual'>Manual</option>
                <option value='automatico'>Automático</option>
              </select>
            </div>
          </div>

          <div className='space-y-2'>
            <Label htmlFor='description'>Descrição</Label>
            <textarea
              id='description'
              {...register("description")}
              placeholder='Descrição adicional do veículo...'
              rows={3}
              maxLength={500}
              className={`flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${errors.description ? "border-red-500" : ""}`}
            />
            {errors.description && (
              <p className='text-sm text-red-500'>{errors.description.message}</p>
            )}
          </div>

          <div className='flex justify-end gap-2 pt-4'>
            <Button
              type='button'
              variant='outline'
              onClick={onClose}
              disabled={isSubmitting || isPending}
            >
              Cancelar
            </Button>
            <Button type='submit' disabled={isSubmitting || isPending}>
              {isSubmitting || isPending ? "Atualizando..." : "Atualizar Veículo"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
