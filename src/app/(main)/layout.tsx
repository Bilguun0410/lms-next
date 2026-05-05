import { SiteHeader } from "@/components/layout-modules";
import { LayoutProvider } from "@/components/layout-modules/layout-context";
import { MainContentWrapper } from "@/components/layout-modules/main-content-wrapper";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LayoutProvider>
      <main>
        <SiteHeader />
        <MainContentWrapper>
          {children}
        </MainContentWrapper>
      </main>
    </LayoutProvider>
  );
}