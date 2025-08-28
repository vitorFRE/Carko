import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";

export default function Footer() {
  return (
    <footer className='bg-muted py-12 border-t'>
      <div className='container mx-auto px-4'>
        <div className='max-w-4xl mx-auto text-center space-y-8'>
          <div className='space-y-4'>
            <h3 className='text-2xl font-bold text-foreground'>
              Comece a gerenciar seu carro hoje mesmo
            </h3>
            <p className='text-muted-foreground'>
              Junte-se a milhares de motoristas que já confiam na nossa IA
            </p>
          </div>

          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <Button asChild size='lg'>
              <Link to='/dashboard'>Começar Grátis</Link>
            </Button>
            <Button variant='outline' size='lg'>
              Saiba Mais
            </Button>
          </div>

          <div className='pt-8 border-t border-border'>
            <div className='flex flex-col sm:flex-row justify-between items-center gap-4'>
              <div className='text-sm text-muted-foreground'>
                © 2024 Meu Carrinho. Todos os direitos reservados.
              </div>
              <div className='flex gap-6 text-sm text-muted-foreground'>
                <Link to='/privacy' className='hover:text-foreground transition-colors'>
                  Privacidade
                </Link>
                <Link to='/terms' className='hover:text-foreground transition-colors'>
                  Termos
                </Link>
                <Link to='/support' className='hover:text-foreground transition-colors'>
                  Suporte
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
