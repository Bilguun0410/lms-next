import { useApolloClient, useMutation } from "@apollo/client/react";
import { GET_CURRENT_USER, LOGOUT_USER } from "../graphql";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useToken } from "./useToken";

export const useLogout = () => {
  const router = useRouter();
  const client = useApolloClient();
  const { clearToken } = useToken();

  const [logout, { loading }] = useMutation(LOGOUT_USER, {
    onCompleted: async () => {
      clearToken();
      await client.clearStore();
      toast.success("Logout successful");
      router.push("/");
    },
    onError: (error) => {
      toast.error(error.message || "An error occurred during logout.");
    },
  });

  const handleLogout = () => {
    logout();
  };

  return {
    handleLogout,
    loading,
  };
};
