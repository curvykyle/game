# game

Pixel art game. Phaser 4 + TypeScript + Vite.

## Run

```sh
npm install
npm run dev      # dev server with hot reload
npm run build    # typecheck + production build into dist/
```

## Layout

```
art/                  Source art. Never shipped, never loaded by the game.
  sprites/            .aseprite files for characters, items, fx
  tilesets/           .aseprite tileset sources
  maps/               Tiled projects (.tmx / .tsx)
  ui/                 UI source art
  palettes/           Shared color palettes (.gpl / .hex)
  audio/              DAW projects, uncompressed sound sources
  reference/          Mood boards, mockups, concept art

public/assets/        Exported, game-ready files. Only this ships.
  sprites/            Sprite sheets (.png) + atlas data (.json)
  tilesets/           Tileset images
  maps/               Exported Tiled maps (.json)
  ui/                 UI images
  fonts/              Bitmap fonts
  audio/music/        Looping tracks (.ogg)
  audio/sfx/          Sound effects (.ogg / .wav)

src/
  main.ts             Phaser game config and entry point
  config.ts           Resolution, tile size, global constants
  scenes/             One file per scene (Boot, Menu, Game, ...)
  entities/           Player, enemies, NPCs, pickups
  systems/            Cross-cutting logic: input, save, audio, combat
  ui/                 HUD, menus, dialog boxes
  data/               Static game data: item tables, enemy stats, dialog
  utils/              Small pure helpers

tools/                Asset pipeline scripts (export, pack, validate)
tests/                Unit tests for systems and data
docs/design/          Game design notes
dist/                 Build output (gitignored)
```

## Rules

- `art/` holds what you edit; `public/assets/` holds what gets exported from it.
  Mirror the subfolder names so a file's source is always easy to find.
- Asset file names are lowercase kebab-case: `player-run.png`, `forest-01.json`.
- Import code with the `@/` alias (`@/scenes/BootScene`), which maps to `src/`.
- Base resolution is 320x180 with 16px tiles, set in `src/config.ts`.
