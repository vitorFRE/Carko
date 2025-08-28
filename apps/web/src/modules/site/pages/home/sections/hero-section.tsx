import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";

export default function HeroSection() {
  return (
    <section className='py-20 bg-background'>
      <div className='container mx-auto px-4 text-center'>
        <div className='max-w-3xl mx-auto space-y-8'>
          <div className='space-y-4'>
            <h1 className='text-4xl lg:text-6xl font-bold tracking-tight text-foreground'>
              Gerencie seu carro com{" "}
              <span className='text-primary'>Inteligência Artificial</span>
            </h1>

            <p className='text-xl text-muted-foreground'>
              Controle completo do seu veículo através de IA avançada. Monitore
              manutenções, combustível e despesas, tudo integrado ao WhatsApp.
            </p>
          </div>

          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <Button asChild size='lg' className='text-lg px-8 py-6'>
              <Link to='/dashboard'>Começar Agora</Link>
            </Button>
            <Button variant='outline' size='lg' className='text-lg px-8 py-6'>
              Conectar WhatsApp
            </Button>
          </div>

          <div className='flex items-center justify-center gap-6 text-sm text-muted-foreground'>
            <div className='flex items-center gap-2'>
              <div className='w-2 h-2 bg-green-500 rounded-full'></div>
              <span>100% Gratuito</span>
            </div>
            <div className='flex items-center gap-2'>
              <div className='w-2 h-2 bg-blue-500 rounded-full'></div>
              <span>
                IA Integrada <strong>(PRO)</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
