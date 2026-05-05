"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema } from "../schema";
import { TSignupForm } from "../types";

export const useSignUpForm = () => {
  const form = useForm<TSignupForm>({
    resolver: zodResolver(signupSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      reTypePassword: "",
      role: "student",
    },
  });

  return {
    form,
  };
};
