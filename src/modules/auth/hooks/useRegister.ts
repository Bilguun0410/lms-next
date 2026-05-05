import { SIGNUP_USER } from "../graphql";
import { useMutation } from "@apollo/client/react";
import { TSignupForm } from "../types";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export const useRegister = () => {
  const navigate = useRouter();
  const [registerUser, { loading }] = useMutation(SIGNUP_USER, {
    onCompleted() {
      toast.success("User registered successfully");
      navigate.push("/login");
    },
    onError(error) {
      toast.error(error.message || "An error occurred during registration.");
    },
  });

  const handleRegister = (data: Omit<TSignupForm, "reTypePassword">) => {
    registerUser({
      variables: {
        name: data.name,
        email: data.email,
        password: data.password,
        role: data.role,
      },
    });
  };

  return {
    handleRegister,
    loading,
  };
};
