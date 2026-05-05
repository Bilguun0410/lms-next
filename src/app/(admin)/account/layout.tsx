import { type Metadata } from "next/types";

export const metadata: Metadata = {
  title: 'Account',
  description: 'Account',
}

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
    </>
  )
}