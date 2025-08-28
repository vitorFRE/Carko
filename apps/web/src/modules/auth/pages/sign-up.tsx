import { useState, useEffect } from "react";
import SignUpForm from "../components/sign-up-form";
import { authClient } from "@/lib/auth-client";
import { useNavigate } from "@tanstack/react-router";

export default function SignUpPage() {
  const { data: session, isPending } = authClient.useSession();
  const navigate = useNavigate();

  useEffect(() => {
    // Se o usuário já está logado, redireciona para o dashboard
    if (session && !isPending) {
      navigate({
        to: "/dashboard",
        replace: true,
      });
    }
  }, [session, isPending, navigate]);

  // Se está carregando ou já logado, mostra loading
  if (isPending || session) {
    return (
      <div className='min-h-screen flex items-center justify-center bg-background'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4'></div>
          <p className='text-muted-foreground'>Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-background'>
      <SignUpForm onSwitchToSignIn={() => {}} />
    </div>
  );
}
