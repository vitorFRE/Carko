import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IconPlus, IconCar, IconCurrencyDollar, IconCalendar } from "@tabler/icons-react";
import { CreateCarDialog } from "./create-car-dialog";

interface VehiclesHeaderProps {
  totalVehicles: number;
  totalValue: number;
  averageYear: number;
  onAddVehicle: () => void;
}

export const VehiclesHeader = ({
  totalVehicles,
  totalValue,
  averageYear,
  onAddVehicle,
}: VehiclesHeaderProps) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  return (
    <div className='space-y-6'>
      <div className='flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4'>
        <div className='min-w-0 flex-1'>
          <h1 className='text-2xl sm:text-3xl font-bold tracking-tight break-words'>
            Veículos
          </h1>
          <p className='text-muted-foreground text-sm sm:text-base'>
            Gerencie sua frota de veículos de forma organizada
          </p>
        </div>
        <CreateCarDialog>
          <Button className='gap-2 w-full sm:w-auto'>
            <IconPlus className='w-4 h-4' />
            <span className='hidden sm:inline'>Adicionar Veículo</span>
            <span className='sm:hidden'>Adicionar</span>
          </Button>
        </CreateCarDialog>
      </div>

      <div className='grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'>
        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Total de Veículos</CardTitle>
            <IconCar className='h-4 w-4 text-muted-foreground flex-shrink-0' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>{totalVehicles}</div>
            <p className='text-xs text-muted-foreground'>veículos cadastrados</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Valor Total</CardTitle>
            <IconCurrencyDollar className='h-4 w-4 text-muted-foreground flex-shrink-0' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold break-words'>
              {formatCurrency(totalValue)}
            </div>
            <p className='text-xs text-muted-foreground'>valor da frota</p>
          </CardContent>
        </Card>

        <Card className='sm:col-span-2 lg:col-span-1'>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Ano Médio</CardTitle>
            <IconCalendar className='h-4 w-4 text-muted-foreground flex-shrink-0' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>{averageYear}</div>
            <p className='text-xs text-muted-foreground'>ano médio da frota</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
