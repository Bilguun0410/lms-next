import { LoginForm } from "@/modules/auth/components/login-form";
import { type Metadata } from "next/types";

export const metadata: Metadata = {
  title: 'Login',
  description: 'Login to your account',
}

export default function LoginPage() {
  return (
    <LoginForm />
  );
}