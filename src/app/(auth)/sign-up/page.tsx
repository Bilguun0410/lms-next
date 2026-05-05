import { SignupForm } from "@/modules/auth/components/signup-form";
import { type Metadata } from "next/types";

export const metadata: Metadata = {
  title: 'Sign Up',
  description: 'Sign up to create an account',
}

export default function SignUpPage() {
  return (
    <SignupForm />
  )
}