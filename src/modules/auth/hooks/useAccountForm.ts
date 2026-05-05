import { useForm } from "react-hook-form";
import { TUpdateUser } from "../types";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateProfileSchema } from "../schema";

export const useAccountForm = () => {
  const form = useForm<TUpdateUser>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  return form;
};
