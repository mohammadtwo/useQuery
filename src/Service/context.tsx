import { useChekType } from "../hooks/useChekType";
import { UserContext} from "./creatContext";
export function Context({ children }: { children: React.ReactNode }) {
  const  {user}  = useChekType()

   
  return (
    <UserContext.Provider value={{user }}>{children}</UserContext.Provider>
  );
}


