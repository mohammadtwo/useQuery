import { UserContext} from "./creatContext";
import { useUsers } from "../hooks/useUsers";
export function Context({ children }: { children: React.ReactNode }) {
  const { data } = useUsers();
  let user =null
    if(data!==undefined)
        user=data
  return (
    <UserContext.Provider value={{ user }}>{children}</UserContext.Provider>
  );
}


