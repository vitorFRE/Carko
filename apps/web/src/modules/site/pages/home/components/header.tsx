import { Link } from "@tanstack/react-router";
import { ModeToggle } from "../../../../../components/mode-toggle";
import { Button } from "../../../../../components/ui/button";
import UserMenu from "../../../../../components/user-menu";
import { Car } from "lucide-react";

export default function Header() {
  return (
    <header className='sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60'>
      <div className='container mx-auto px-4'>
        <div className='flex h-16 items-center justify-between'>
          <div className='flex items-center gap-2'>
            <Link
              to='/'
              className='w-8 h-8 bg-primary rounded-lg flex items-center justify-center hover:bg-primary/90 transition-colors'
            >
              <Car className='w-5 h-5 text-primary-foreground' />
            </Link>
            {/*  <span className='font-semibold text-lg text-foreground'>Meu Carrinho</span> */}
          </div>

          <div className='flex items-center gap-2'>
            <ModeToggle />
            <UserMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
