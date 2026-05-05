import { AdminLayoutProvider } from "@/components/layout-modules/admin-layout";
import { type Metadata } from "next/types";

export const metadata: Metadata = {
  title: {
    template: '%s | Erxes academy',
    default: 'Dashboard',
  },
  description: 'Secure access to your dashboard.',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminLayoutProvider>
      {children}
    </AdminLayoutProvider>
  )
}