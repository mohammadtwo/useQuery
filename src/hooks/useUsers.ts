import { useQuery } from "@tanstack/react-query";
import { getUserById, getUsers } from "../constant/api";

export function useUsers() {
  const { data, error, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: () => getUsers(),
  });

  return { data, error, isLoading };
}
export function useUser(id: string) {
  const { data, error, isLoading } = useQuery({
    queryKey: ["users", id],
    queryFn: () => getUserById(id!),
    enabled: !!id, // ✅ فقط وقتی id وجود دارد
  });

  return { data, error, isLoading };
}
