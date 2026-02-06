import type { JSX } from "react";
import { Home } from "../components/home/home";

export const ROUTES={home:"/"}
export const routesArray: { path: string; element: JSX.Element }[] =[
{path:ROUTES.home, element:<Home/>}
]