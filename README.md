# ARMA Reforger Server Config Editor

A browser-based editor for Arma Reforger dedicated server `config.json` files. Upload an existing config (or start a new one), edit it with validation and links to the official documentation, then download the result.

Live site: **https://reforger.jallison.co.uk**

The editor follows the official [Server Config](https://community.bistudio.com/wiki/Arma_Reforger:Server_Config) reference, and every field has a help button that opens the matching section of that page. The game version the editor targets is set in [`types/Version.ts`](types/Version.ts).

## Editor sections

The sections are listed in the same order as the wiki. On desktop they appear as tabs. On mobile they appear as a dropdown with previous and next buttons.

| Section | Config path | Contents |
| --- | --- | --- |
| Network | root | `bindAddress`, `bindPort`, `publicAddress`, `publicPort` |
| A2S | `a2s` | Steam query address and port |
| RCON | `rcon` | Address, port, password, `maxClients`, permission, black/whitelist |
| Game | `game` | Name, passwords, scenario, max players, visibility, `crossPlatform`, `modsRequiredByDefault` |
| Admins | `game.admins` | Up to 20 IdentityIds / SteamIds, with optional name lookup |
| Mods | `game.mods` | `modId`, `name`, optional `version`, `required` |
| Game Properties | `game.gameProperties` | View distances, third person, BattlEye, VON, `missionHeader` (JSON) |
| Persistence | `game.gameProperties.persistence` | `autoSaveInterval`, `saveRetention`, `loadSessionSave`, `keepSessionSave`, `hiveId`, `databases`, `storages` |
| Operating | `operating` | Lobby sync, navmesh streaming, shutdown, crash reporter, AI, save time, AI limit, slot reservation, `joinQueue.maxSize` |

When you upload a config written by an older version of this editor, it is upgraded automatically:

- `"joinQueue": <number>` and `"maxSize": <number>` are converted to `"joinQueue": { "maxSize": <number> }`.
- A string `missionHeader` is parsed into a JSON object.

[`test.json`](test.json) is a complete example config. Use it to try the editor.

## Development

Requires a current Node.js LTS release.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (static export to out/)
npx tsc --noEmit
```

There is no linter. Next.js 16 removed `next lint`, so `next build` and `tsc` are the checks.

### Environment variables

Create a `.env.local` file to set these:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key. You must complete the CAPTCHA before editing. |
| `NEXT_PUBLIC_USE_ADMIN_SERVICE` | Set to `true` to resolve admin IDs to player names. |
| `NEXT_PUBLIC_NAME_RESOLVER_URL` | Base URL of the admin name resolver service. |

### Stack

- [Next.js](https://nextjs.org/) 16 (App Router, Turbopack) with React 19 and TypeScript 7
- [shadcn/ui](https://ui.shadcn.com/) (new-york style, zinc) on [Radix UI](https://www.radix-ui.com/), with Tailwind CSS 4
- [CodeMirror](https://uiwjs.github.io/react-codemirror/) for the JSON fields

To update or add shadcn components:

```bash
npx shadcn@latest add <component> --overwrite
```

## Updating for a new game version

1. Compare [`types/Config.ts`](types/Config.ts) with the [wiki](https://community.bistudio.com/wiki/Arma_Reforger:Server_Config) and add or change fields and defaults.
2. Add the matching inputs to the table in `components/tables/`.
3. Update [`types/OfficialScenarios.ts`](types/OfficialScenarios.ts) from the wiki's scenario list.
4. Update `UpdateVersion` and `CurrentVersion` in [`types/Version.ts`](types/Version.ts).

## License

See [LICENSE](LICENSE).
