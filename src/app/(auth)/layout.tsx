import { BackgroundRippleEffect } from "@/components/background-ripple-effect";
import { TypewriterEffectLoop } from "@/components/typewriter-effect";
import { ErxesLogoIcon } from "@/components/ui";
import Link from "next/link";
import { type Metadata } from "next/types";

export const metadata: Metadata = {
  title: {
    template: '%s | Erxes academy',
    default: 'Authentication',
  },
  description: 'Secure access to your dashboard.',
  robots: { index: false, follow: false },
};


export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10 relative overflow-hidden">
      <BackgroundRippleEffect rows={18} cols={35} />
      <div className="flex w-full max-w-sm flex-col gap-6 z-3">
        <Link href="/" className="flex items-center gap-2 self-center font-medium">
          <div className="flex size-8 rounded-lg bg-background items-center justify-center overflow-hidden flex-none shadow-xs">
            <ErxesLogoIcon className="size-7 flex-none text-primary" />
          </div>
          <TypewriterEffectLoop
            prefix="Erxes"
            words={[
              { text: "Academy" },
              { text: "Inc." },
            ]}
            className="text-base"
            waitTime={2000}
          />
        </Link>
        {children}
      </div>
    </div>
  )
}