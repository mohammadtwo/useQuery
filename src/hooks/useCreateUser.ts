import { useMutation, useQueryClient } from "@tanstack/react-query";
import { post } from "../constant/api";
import type { User } from "../Service/creatContext";

export function useCreateUser() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (user: User) => post(user),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  return mutation;
}
