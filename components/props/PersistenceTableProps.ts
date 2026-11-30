import { Config } from "@/types/Config";
export interface PersistenceTableProps
{
  config: Config;
  setConfig: ( c: Config ) => void;
}
