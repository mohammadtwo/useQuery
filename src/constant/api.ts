import type { User } from "../Service/creatContext";
import { http } from "./http";

export async function getUser(): Promise<User[]> {
  const response = await http.get<User[]>("/login/users");
  return response.data;
}
