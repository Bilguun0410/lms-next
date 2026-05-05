"use client"

import { usePathname } from "next/navigation";
import { Sidebar } from "../ui/sidebar";
import { AppSidebar } from "./admin-sidebar";
import PageHeader from "./page-header";
import { PageContainer } from "./page-container";
import { getTitleFromPath } from "@/lib/utils";

export const AdminLayoutProvider = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  return (
    <Sidebar.Provider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <Sidebar.Inset>
        <PageHeader>
          <PageHeader.Start title={getTitleFromPath(pathname) || 'Dashboard'} />
        </PageHeader>
        <PageContainer>
          {children}
        </PageContainer>
      </Sidebar.Inset>
    </Sidebar.Provider>
  )
}