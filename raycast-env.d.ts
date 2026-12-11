/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** Language - Language of the legaseriea.it pages the extension opens. */
  "language": "en" | "it",
  /** Favorite Club - The club the League Table and My Club widgets follow. */
  "club": "all" | "b5846a2413804c2e8cab8b773b18370a" | "4af71b35aab34ad5a7d06148abe66ad6" | "25aecd0eda3e4453aabd9a9d5e7fba0d" | "367e70bf50b346209f8a0f16429850cb" | "5bce12d5bd864c2297695d970f92576d" | "b283fcc0aeda401bb081fcd764e290db" | "8c7aa94d22f44738951748e2ccdf319a" | "b7421caff23448c49134fa4f9095ee09" | "0ae9210dce6f4f9b9d50aeeb19b0d371" | "fe6490f2b16e45be9956a1cd04aaf3a2" | "ced7bf0df3a140dfa48138311122133b" | "d0867ddf777c41789ca282b8276002b0" | "9ba470f39580450fac7654956ba574fa" | "f791dab8f0e4449e9884dd8dbd42dbcc" | "3294993c79b14d918ccdc78da0fb90c5" | "8ddc09c1aa73448da2dff953edd95d82" | "b70390ba4e3c4bc2947a37617d53e8a3" | "a55dcc2058e94976b572262fc564a74c" | "630b1e3631db42498d1b7bc94595c5e0" | "a28236708d214df3a2e2e04ceb7e5c54"
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `table` command */
  export type Table = ExtensionPreferences & {}
  /** Preferences accessible in the `result` command */
  export type Result = ExtensionPreferences & {}
  /** Preferences accessible in the `club` command */
  export type Club = ExtensionPreferences & {}
  /** Preferences accessible in the `coppa` command */
  export type Coppa = ExtensionPreferences & {}
}

declare namespace Preferences {
  namespace Widgets {
    export type NextMatch = ExtensionPreferences & {
  /** Club - The club whose next match the widget shows, or All Clubs for the next match of the league. */
  "club": "all" | "b5846a2413804c2e8cab8b773b18370a" | "4af71b35aab34ad5a7d06148abe66ad6" | "25aecd0eda3e4453aabd9a9d5e7fba0d" | "367e70bf50b346209f8a0f16429850cb" | "5bce12d5bd864c2297695d970f92576d" | "b283fcc0aeda401bb081fcd764e290db" | "8c7aa94d22f44738951748e2ccdf319a" | "b7421caff23448c49134fa4f9095ee09" | "0ae9210dce6f4f9b9d50aeeb19b0d371" | "fe6490f2b16e45be9956a1cd04aaf3a2" | "ced7bf0df3a140dfa48138311122133b" | "d0867ddf777c41789ca282b8276002b0" | "9ba470f39580450fac7654956ba574fa" | "f791dab8f0e4449e9884dd8dbd42dbcc" | "3294993c79b14d918ccdc78da0fb90c5" | "8ddc09c1aa73448da2dff953edd95d82" | "b70390ba4e3c4bc2947a37617d53e8a3" | "a55dcc2058e94976b572262fc564a74c" | "630b1e3631db42498d1b7bc94595c5e0" | "a28236708d214df3a2e2e04ceb7e5c54"
}
    export type LeagueTable = ExtensionPreferences & {}
    export type Matchday = ExtensionPreferences & {}
    export type MyClub = ExtensionPreferences & {}
  }
}

declare namespace Arguments {
  /** Arguments passed to the `table` command */
  export type Table = {}
  /** Arguments passed to the `result` command */
  export type Result = {}
  /** Arguments passed to the `club` command */
  export type Club = {}
  /** Arguments passed to the `coppa` command */
  export type Coppa = {}
}

