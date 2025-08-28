import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

export default function PricingSection() {
  return (
    <section className='py-20 bg-muted/50'>
      <div className='container mx-auto px-4'>
        <div className='max-w-4xl mx-auto text-center space-y-12'>
          <div className='space-y-4'>
            <h2 className='text-3xl lg:text-4xl font-bold text-foreground'>
              Planos simples e transparentes
            </h2>
            <p className='text-lg text-muted-foreground'>
              Comece gratuitamente e evolua conforme suas necessidades
            </p>
          </div>

          <div className='grid md:grid-cols-2 gap-8'>
            <Card className='border-2 border-border hover:border-primary/50 transition-colors'>
              <CardHeader className='text-center'>
                <CardTitle className='text-2xl font-bold text-foreground'>
                  Gratuito
                </CardTitle>
                <div className='text-3xl font-bold text-primary'>R$ 0</div>
                <p className='text-sm text-muted-foreground'>Para sempre</p>
              </CardHeader>
              <CardContent className='space-y-4'>
                <ul className='space-y-2 text-left'>
                  <li className='flex items-center gap-2'>
                    <Check className='w-4 h-4 text-green-500' />
                    <span className='text-sm'>1 veículo</span>
                  </li>
                  <li className='flex items-center gap-2'>
                    <Check className='w-4 h-4 text-green-500' />
                    <span className='text-sm'>Cadastro de veículos</span>
                  </li>
                  <li className='flex items-center gap-2'>
                    <Check className='w-4 h-4 text-green-500' />
                    <span className='text-sm'>Relatórios de consumo</span>
                  </li>
                </ul>
                <Button className='w-full' variant='outline'>
                  Começar Grátis
                </Button>
              </CardContent>
            </Card>

            <Card className='border-2 border-primary relative'>
              <div className='absolute -top-3 left-1/2 transform -translate-x-1/2'>
                <div className='bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium'>
                  Mais Popular
                </div>
              </div>
              <CardHeader className='text-center'>
                <CardTitle className='text-2xl font-bold text-foreground'>Pro</CardTitle>
                <div className='text-3xl font-bold text-primary'>R$ 29,90</div>
                <p className='text-sm text-muted-foreground'>por mês</p>
              </CardHeader>
              <CardContent className='space-y-4'>
                <ul className='space-y-2 text-left'>
                  <li className='flex items-center gap-2'>
                    <Check className='w-4 h-4 text-green-500' />
                    <span className='text-sm'>Até 5 veículos</span>
                  </li>
                  <li className='flex items-center gap-2'>
                    <Check className='w-4 h-4 text-green-500' />
                    <span className='text-sm'>IA Integrada</span>
                  </li>
                  <li className='flex items-center gap-2'>
                    <Check className='w-4 h-4 text-green-500' />
                    <span className='text-sm'>WhatsApp integrado</span>
                  </li>
                  <li className='flex items-center gap-2'>
                    <Check className='w-4 h-4 text-green-500' />
                    <span className='text-sm'>Relatórios detalhados</span>
                  </li>
                </ul>
                <Button className='w-full'>Começar Agora</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
