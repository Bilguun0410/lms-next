"use client";

import { useMutation } from "@apollo/client/react";
import { UPDATE_USER } from "../graphql/mutations";
import { toast } from "sonner";
import { GET_CURRENT_USER } from "../graphql";
import { TUpdateUser } from "../types";

export const useUpdateUser = () => {
  const [updateUser, { loading, error }] = useMutation(UPDATE_USER, {
    refetchQueries: [GET_CURRENT_USER],
    onCompleted: () => {
      toast.success("User updated successfully");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleUpdateUser = (data: TUpdateUser & { id: string | undefined }) => {
    if (!data.id) return;
    updateUser({
      variables: {
        id: data.id,
        name: data.name,
        email: data.email,
      },
    });
  };

  return { handleUpdateUser, loading, error };
};
