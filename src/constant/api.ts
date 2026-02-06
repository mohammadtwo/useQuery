import type { User } from "../Service/creatContext";
import { http } from "./http";

export async function getUsers(): Promise<User[]> {
  const response = await http.get<User[]>("/login/users");
  return response.data;
}

export async function getUserById(id: string): Promise<User> {
  const response = await http.get<User>(`/login/users/${id}`);
  return response.data;
}

export async function post(params:User) {
  const response = await http.post("/login/users",params);
  return response.data
}
