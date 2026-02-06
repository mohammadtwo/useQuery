import type { JSX } from "react";
import { Home } from "../components/home/home";
import { UserPage } from "../components/user/user";

export const ROUTES={home:"/",user:"/user/:id"}
export const routesArray: { path: string; element: JSX.Element }[] =[
{path:ROUTES.home, element:<Home/>},{path:ROUTES.user ,element:<UserPage/>}
]