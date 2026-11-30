import { Route } from "@/types/Routes";

export interface NavigatorProps
{
  current: Route;
  setCurrent: ( r: Route ) => void;
}
