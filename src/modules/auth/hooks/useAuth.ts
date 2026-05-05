import { useQuery } from "@apollo/client/react";
import { GET_CURRENT_USER } from "../graphql";
import { IUser } from "../types";

type TUseAuth = {
  currentUser: IUser | null;
  loading: boolean;
  error: Error | null;
};

export const useAuth = () => {
  const { data, loading, error } = useQuery<TUseAuth>(GET_CURRENT_USER, {
    fetchPolicy: "network-only",
    nextFetchPolicy: "cache-first",
  });

  return {
    user: data?.currentUser,
    loading,
    error,
  };
};
