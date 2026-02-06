import axios from "axios";
 const BASE_URL = "https://690499286b8dabde49645d90.mockapi.io";

export const http = axios.create({ baseURL:BASE_URL, timeout: 10000 });