export class Config
{
  bindAddress: string = "";
  bindPort: number = 2001;
  publicAddress: string = "";
  publicPort: number = 2001;
  a2s: A2s = new A2s();
  rcon: Rcon = new Rcon();
  game: Game = new Game();
  operating: Operating = new Operating();
}

export class JoinQueue
{
  maxSize: number = 0;
}

export class Operating
{
  lobbyPlayerSynchronise: boolean = true;
  disableNavmeshStreaming: string[] | null = null;
  disableServerShutdown: boolean = false;
  disableCrashReporter: boolean = false;
  disableAI: boolean = false;
  playerSaveTime: number = 120;
  aiLimit: number = -1;
  slotReservationTimeout: number = 60;
  joinQueue: JoinQueue = new JoinQueue();
}

export const MaxAdmins = 20;

export class Game
{
  name: string = "";
  password: string = "";
  passwordAdmin: string = "";
  admins: string[] = [];
  scenarioId: string = "";
  maxPlayers: number = 64;
  visible: boolean = true;
  crossPlatform: boolean = false;
  modsRequiredByDefault: boolean = true;
  supportedPlatforms: Platform[] = [ Platform.PLATFORM_PC ];
  gameProperties: GameProperties = new GameProperties();
  mods: Mod[] = [];
}

export enum Platform
{
  PLATFORM_PC = "PLATFORM_PC",
  PLATFORM_XBL = "PLATFORM_XBL",
  PLATFORM_PSN = "PLATFORM_PSN"
}

/** The only valid supportedPlatforms value for each crossPlatform setting. */
export const platformsFor = ( crossPlatform: boolean ): Platform[] =>
  crossPlatform
    ? [ Platform.PLATFORM_PC, Platform.PLATFORM_XBL, Platform.PLATFORM_PSN ]
    : [ Platform.PLATFORM_PC ];

export class Mod
{
  modId: string = "";
  name: string = "";
  version?: string;
  required: boolean = true;
}

export interface PersistenceDatabase
{
  preset?: string;
  options?: Record<string, unknown>;
}

export interface PersistenceStorage
{
  database?: string;
}

export class Persistence
{
  autoSaveInterval: number = 10;
  saveRetention: number = 10;
  loadSessionSave: boolean = true;
  keepSessionSave: boolean = false;
  hiveId: number = 0;
  databases?: Record<string, PersistenceDatabase>;
  storages?: Record<string, PersistenceStorage>;
}

export class GameProperties
{
  serverMaxViewDistance: number = 1600;
  serverMinGrassDistance: number = 0;
  networkViewDistance: number = 1500;
  disableThirdPerson: boolean = false;
  fastValidation: boolean = true;
  battlEye: boolean = true;
  VONDisableUI: boolean = false;
  VONDisableDirectSpeechUI: boolean = false;
  VONCanTransmitCrossFaction: boolean = false;
  missionHeader: Record<string, unknown> = {};
  persistence: Persistence = new Persistence();
}

export class Rcon
{
  address: string = "";
  port: number = 19999;
  password: string = "";
  maxClients: number = 16;
  permission: "admin" | "monitor" = "admin";
  blacklist: string[] = [];
  whitelist: string[] = [];
}

export class A2s
{
  address: string = "";
  port: number = 17777;
}

/**
 * Brings an uploaded config in line with the current schema:
 * - `operating.joinQueue` as a number and a top-level `operating.maxSize`
 *   (written by older versions of this editor) become `joinQueue: { maxSize }`.
 * - A string `missionHeader` is parsed into an object when possible.
 */
export const normalizeConfig = ( config: Config ): Config =>
{
  const operating = config.operating as unknown as Record<string, unknown> & { joinQueue?: unknown; maxSize?: unknown };
  if ( operating )
  {
    if ( typeof operating.joinQueue !== "object" || operating.joinQueue === null )
    {
      const legacyMaxSize = typeof operating.maxSize === "number" ? operating.maxSize : undefined;
      operating.joinQueue = { maxSize: legacyMaxSize ?? new JoinQueue().maxSize };
    }
    delete operating.maxSize;
  }

  const gameProperties = config.game?.gameProperties as unknown as { missionHeader?: unknown } | undefined;
  if ( gameProperties && typeof gameProperties.missionHeader === "string" )
  {
    try
    {
      const header = gameProperties.missionHeader;
      gameProperties.missionHeader = header.trim() === ""
        ? {}
        : JSON.parse( header );
    }
    catch
    {
      gameProperties.missionHeader = {};
    }
  }

  return config;
};
