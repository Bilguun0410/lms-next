"use client";

import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { usePathname, useRouter } from "next/navigation";
import ErxesAcademyLogo from "@/components/erxes-academy-logo";
import { useToken } from "../hooks/useToken";
import { TypewriterEffectLoop } from "@/components/typewriter-effect";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  const { token } = useToken();
  const router = useRouter();
  const pathname = usePathname();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!loading) {
      if (user) {
        if (pathname === "/login" || pathname === "/signup") {
          router.replace("/dashboard");
        }
      } else if (!token) {
        if (pathname.startsWith("/dashboard")) {
          router.replace("/login");
        }
      }
      setIsReady(true);
    }
  }, [user, loading, token, pathname, router]);

  if (loading || !isReady) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-background gap-y-4">
        <div className="bg-background text-primary flex size-8 items-center justify-center rounded-md animate-bounce shadow-xs">
          <ErxesAcademyLogo className="size-6" />
        </div>
        <div className="flex gap-1 items-center">
          <div className="text-sm font-medium">
            Welcome to
          </div>
          <TypewriterEffectLoop
            prefix="Erxes"
            words={[{ text: "Academy" }, { text: "Inc." }]}
            className="text-sm"
            waitTime={2000}
          />
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
