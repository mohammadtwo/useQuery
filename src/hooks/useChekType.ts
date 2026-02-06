import { useUsers } from "./useUsers";

export function useChekType() {
  const { data = [], isLoading} = useUsers();

  return {
    user: data,
    isLoading,
  
  };
}
