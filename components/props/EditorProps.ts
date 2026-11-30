import { Config } from "@/types/Config";
import { Route } from "@/types/Routes";
import { Dispatch, SetStateAction } from "react";

export interface EditorProps
{
  config: Config;
  fileName: string;
  setConfig: Dispatch<SetStateAction<Config>>;
  current: Route;
}
