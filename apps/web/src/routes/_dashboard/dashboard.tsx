import { createFileRoute } from "@tanstack/react-router";
import AuthGuard from "@/components/auth-guard";

export const Route = createFileRoute("/_dashboard/dashboard")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <AuthGuard requireAuth={true}>
      <div className='min-h-screen bg-background p-6'>
        <h1 className='text-3xl font-bold mb-6'>Dashboard</h1>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
          <div className='bg-card p-6 rounded-lg border'>
            <h3 className='font-semibold mb-2'>Veículos Ativos</h3>
            <p className='text-2xl font-bold text-primary'>3</p>
            <p className='text-sm text-muted-foreground'>+1 desde o mês passado</p>
          </div>
          <div className='bg-card p-6 rounded-lg border'>
            <h3 className='font-semibold mb-2'>Combustível Médio</h3>
            <p className='text-2xl font-bold text-primary'>75%</p>
            <p className='text-sm text-muted-foreground'>-5% desde ontem</p>
          </div>
          <div className='bg-card p-6 rounded-lg border'>
            <h3 className='font-semibold mb-2'>Manutenções Pendentes</h3>
            <p className='text-2xl font-bold text-primary'>2</p>
            <p className='text-sm text-muted-foreground'>Próximas 2 semanas</p>
          </div>
          <div className='bg-card p-6 rounded-lg border'>
            <h3 className='font-semibold mb-2'>Gastos do Mês</h3>
            <p className='text-2xl font-bold text-primary'>R$ 450</p>
            <p className='text-sm text-muted-foreground'>+12% desde o mês passado</p>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
