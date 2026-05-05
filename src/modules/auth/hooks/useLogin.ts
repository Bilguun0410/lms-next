import { useMutation, useApolloClient } from "@apollo/client/react";
import { LoginUserData, TLoginUser } from "../types";
import { LOGIN_USER, GET_CURRENT_USER } from "../graphql";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useToken } from "./useToken";

export const useLogin = () => {
  const router = useRouter();
  const client = useApolloClient();
  const { setToken } = useToken();

  const [loginUser, { loading }] = useMutation<LoginUserData, TLoginUser>(
    LOGIN_USER,
    {
      onCompleted: async (data) => {
        const token = data?.loginUser?.token;

        if (token) {
          setToken(token);
          await client.refetchQueries({ include: [GET_CURRENT_USER] });
          toast.success("Login successful");
          router.push("/dashboard");
        }
      },
      onError: (error) => {
        toast.error(error.message || "An error occurred during login.");
      },
    },
  );

  const handleLogin = (data: TLoginUser) => {
    loginUser({
      variables: {
        email: data.email,
        password: data.password,
      },
    });
  };

  return {
    handleLogin,
    loading,
  };
};
