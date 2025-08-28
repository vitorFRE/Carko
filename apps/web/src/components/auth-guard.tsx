import { authClient } from "@/lib/auth-client";
import { useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import Loader from "./loader";

interface AuthGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean; // true = precisa estar logado, false = precisa estar deslogado
  redirectTo?: string;
}

export default function AuthGuard({
  children,
  requireAuth = true,
  redirectTo = "/dashboard",
}: AuthGuardProps) {
  const { data: session, isPending } = authClient.useSession();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isPending) {
      if (requireAuth && !session) {
        // Precisa estar logado mas não está
        navigate({
          to: "/login",
          replace: true,
        });
      } else if (!requireAuth && session) {
        // Precisa estar deslogado mas está logado
        navigate({
          to: redirectTo,
          replace: true,
        });
      }
    }
  }, [session, isPending, requireAuth, redirectTo, navigate]);

  // Mostra loading enquanto verifica autenticação
  if (isPending) {
    return <Loader />;
  }

  // Se precisa estar logado e não está, não renderiza nada
  if (requireAuth && !session) {
    return null;
  }

  // Se precisa estar deslogado e está logado, não renderiza nada
  if (!requireAuth && session) {
    return null;
  }

  // Renderiza o conteúdo se as condições de autenticação forem atendidas
  return <>{children}</>;
}
