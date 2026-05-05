import type { Metadata } from "next";
import "./globals.css";
import { ApolloWrapper } from "@/lib/apolloWrapper";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/modules/auth/providers/AuthProvider";

export const metadata: Metadata = {
  title: {
    template: '%s | Erxes academy',
    default: 'Erxes academy',
  },
  description: "Erxes academy",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="hide-scroll styled-scroll">
      <body
        className={`antialiased`}
      >
        <ApolloWrapper>
          <AuthProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange
            >
              <main>
                {children}
              </main>
              <Toaster />
            </ThemeProvider>
          </AuthProvider>
        </ApolloWrapper>
      </body>
    </html>
  );
}
