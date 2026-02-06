import { useQuery } from "@tanstack/react-query";
import { getUser } from "../constant/api";

export function useUsers() {
  const { data,error,isLoading, } = useQuery({
    queryKey: ["users"],
    queryFn: () => getUser()
  });

     return {data,error,isLoading}

}