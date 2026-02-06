import { createContext} from "react";

export type User = {
  name:string;
  phoneNumber:number;
  id: string;
};

type UserContextType = {
  user: User[] | null;
} | null;

export const UserContext = createContext<UserContextType>(null);

