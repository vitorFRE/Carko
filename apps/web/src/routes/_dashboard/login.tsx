import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import SignInForm from "@/modules/auth/components/sign-in-form";
import SignUpForm from "@/modules/auth/components/sign-up-form";
import AuthGuard from "@/components/auth-guard";

export const Route = createFileRoute("/_dashboard/login")({
  component: LoginPage,
});

function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <AuthGuard requireAuth={false} redirectTo='/dashboard'>
      <div className='min-h-screen flex items-center justify-center bg-background'>
        {isSignUp ? (
          <SignUpForm onSwitchToSignIn={() => setIsSignUp(false)} />
        ) : (
          <SignInForm onSwitchToSignUp={() => setIsSignUp(true)} />
        )}
      </div>
    </AuthGuard>
  );
}
