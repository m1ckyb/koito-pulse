import type { ReactNode } from "react";
import { Lock } from "lucide-react";
import { siteTitle } from "~/branding";
import { useAppContext } from "~/providers/AppProvider";
import LoginForm from "./modals/LoginForm";
import Footer from "./Footer";

export function LoginGate() {
  return (
    <div className="min-h-screen w-full flex flex-col justify-between items-center px-4">
      <title>{`Log In - ${siteTitle}`}</title>
      <main className="flex-1 flex flex-col items-center justify-center w-full max-w-md py-12">
        <div className="flex items-center gap-2 mb-6 text-(--color-fg-secondary)">
          <Lock size={20} />
          <span className="text-lg font-semibold text-(--color-fg)">
            {siteTitle}
          </span>
        </div>
        <div className="w-full rounded-(--border-radius) bg-(--color-bg-secondary) border border-(--color-bg-tertiary) p-6 sm:p-8 flex flex-col items-center gap-4">
          <LoginForm description="Sign in to view listening history and statistics." />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function LoginGateGuard({ children }: { children: ReactNode }) {
  const { user, loginGate } = useAppContext();
  if (loginGate && !user) {
    return <LoginGate />;
  }
  return <>{children}</>;
}
