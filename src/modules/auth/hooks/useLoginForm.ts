import { useForm } from "react-hook-form";
import { TLoginUser } from "../types";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../schema";

export const useLoginForm = () => {
  const form = useForm<TLoginUser>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  return {
    form,
  };
};
