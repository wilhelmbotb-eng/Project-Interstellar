# INTERSTELLAR

An independent community project exploring preservation of the Fortnite Chapter 1 era through authorised experiences.

> INTERSTELLAR is not affiliated with, endorsed by, or sponsored by Epic Games. Fortnite is a trademark of Epic Games, Inc.

## Current status

**Early development — desktop client foundation (0.1.0).**

The repository currently contains a Tauri 2 + React + TypeScript desktop interface with an archive/library, project information and community-facing screens.

### Important

This client does not currently launch Fortnite or connect to legacy game servers. It does not include Fortnite game files, proprietary assets, credentials, authentication workarounds or anti-cheat bypasses. A season shown in the library is an archive entry, not a playable build.

Any future game integration depends on a legitimate, authorised source and all permissions required for its use. The project will not distribute Epic-owned game content or circumvent Epic services.

## Tech stack

- Tauri 2 — Windows desktop shell
- React 18 + TypeScript — user interface
- Vite — development server and frontend build
- Lucide React — interface icons
- Rust — native desktop host

## Requirements

- Windows 10 or 11
- Node.js 20 or newer and npm
- Rust stable toolchain
- Microsoft C++ Build Tools
- Microsoft Edge WebView2 Runtime

## Run the frontend

```bash
npm install
npm run dev
```

Open the local Vite address printed in the terminal.

## Run the desktop application

```bash
npm install
npm run tauri dev
```

## Build Windows installers

```bash
npm install
npm run tauri build
```

The NSIS/MSI bundles are produced under `src-tauri/target/release/bundle/`.

## Roadmap

- [x] Initial Tauri + React desktop project
- [x] Chapter 1 season archive interface
- [x] Overview and project-status messaging
- [ ] Finish archive timeline and season detail content
- [ ] Local preferences and configuration
- [ ] Project news and community links
- [ ] Release metadata and safe update workflow
- [ ] Research official permissions and supported game access
- [ ] Implement only authorised and technically supported integrations

## Contributing

Issues and pull requests are welcome. Please do not submit leaked game files, proprietary Fortnite assets, credentials, authentication bypasses or anti-cheat circumvention.

## License

No open-source license has been added yet. Unless a license is added, all rights are reserved by the repository owner.
