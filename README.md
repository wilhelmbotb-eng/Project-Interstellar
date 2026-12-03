# INTERSTELLAR

**A Chapter One preservation project.** An independent community project exploring authorised ways to revisit the original Fortnite Chapter One era.

> This repository is an early development foundation. It does not contain Fortnite game files, proprietary assets, authentication bypasses, matchmaking emulation, or custom game servers.

## Current build

The first desktop-launcher foundation includes:

- React + TypeScript interface
- Tauri 2 desktop wrapper for Windows
- Overview dashboard and Chapter One season archive
- Development log and community placeholder
- Explicit project-status messaging and disabled gameplay actions until an authorised integration exists

## Requirements

- Node.js 20+
- Rust stable toolchain
- Windows 10/11 with Microsoft C++ Build Tools and WebView2 (for Windows desktop builds)

## Run the interface

```bash
npm install
npm run dev
```

## Build the Windows desktop app

Install the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/), then run:

```bash
npm install
npm run tauri dev
```

Create an installer:

```bash
npm run tauri build
```

The installer output is generated under `src-tauri/target/release/bundle/`.

## Project boundaries

INTERSTELLAR does not distribute or modify Fortnite clients, use leaked builds, bypass Epic authentication or anti-cheat, or impersonate Epic services. Any future game integration must use a route explicitly authorised by the relevant rights holders and platform rules.

The season archive is a historical reference interface, not a claim that legacy builds are available to download or play.

## Roadmap

- [x] Initial launcher interface
- [x] Season archive foundation
- [x] Tauri desktop wrapper
- [ ] Real project news and community links
- [ ] Secure account system (only if genuinely needed)
- [ ] Authorised gameplay integration, if permission and a supported route become available

## Disclaimer

INTERSTELLAR is an independent project and is not affiliated with, endorsed by, or sponsored by Epic Games. Fortnite is a trademark of Epic Games, Inc.
