// Editor pages, in the same order as the sections of
// https://community.bistudio.com/wiki/Arma_Reforger:Server_Config
export const Routes = [
  "Network",
  "A2S",
  "RCON",
  "Game",
  "Admins",
  "Mods",
  "Game Properties",
  "Persistence",
  "Operating",
] as const;

export type Route = (typeof Routes)[number];
