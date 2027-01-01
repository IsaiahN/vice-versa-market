# Vice Versa — Wedge & Whim Market (Web Prototype)

**Play the current build:** https://isaiahn.github.io/vice-versa-market/
**Source:** https://github.com/IsaiahN/vice-versa-market

![Vice Versa — gameplay in the Wedge & Whim Market](docs/screenshots/market.png)

### More gameplay
| Ice Cream Shop | Crystal & Reiki Shop | Taco Truck (stadium) | Bookstore |
|---|---|---|---|
| ![Ice Cream Shop](docs/screenshots/icecream.png) | ![Crystal Shop](docs/screenshots/crystals.png) | ![Taco Truck at the ballpark](docs/screenshots/stadium-taco.png) | ![Bookstore](docs/screenshots/bookstore.png) |

A web-first voxel hand-race card game based on Isaiah Nwukor's *Vice Versa*, set in an original quirky neighborhood market and played against **The Cheese-Wheel Banker**.

## Run
```bash
npm install
npm run dev
```
Open the URL Vite prints (default `http://localhost:5173`). Click **Enter the Market**.

## Controls
- **Click a hand card** (or keys `1`–`9`) — slap it onto the center pile and call the active word.
- **Space** or **SLAM PILE** button (or click the center mat) — slam the pile during a MATCH / WILD window.
- **Click glowing props** around the central island — complete live Job tasks (stock jars, pack bag, serve samples) for a **Shield** or **Bonus Slam**.
- **Drag** to look around slightly; **WASD** to nudge the camera; click the Banker for a taunt.
- Left panel switches **Tier 1–4**, toggles **CC0 music**, and swaps **118-card master / 58-card Deck 1**.

## Design decisions (from research + your answers)
- **Hand-race reflex loop** (2026 Gmail idea): rotating call cycle `Fortune → Vice → Bad Break → Lifestyle → Wild`; match or wild opens a slam window; winner takes the pile, loser draws. Life Balance score + fewest-negative-cards tie-break retained from the original rules.
- **The Cheese-Wheel Banker**: original voxel cheddar-wheel rival with brass cash-register belly, bow tie, cheese-wedge crown, cartoon gloves, taunts, and tier-scaled slap reflexes — no Monopoly/Dr. Seuss/Job Simulator IP.
- **Ten playable environments**: Market → Backroom → Town → Life (original four) plus Scoop & Smile Ice Cream, Moon & Mantle Crystals/Reiki, Sweet Peach Cake Shop, The Wheel & Wrap Taco Truck, Fresh Squeeze Juice Van, and The Reading Nook Bookstore. Each has its own geometry, signage, job stations, palette, music and Banker uniform. The full **48-concept store-layout catalog** is in `docs/ENVIRONMENT_CATALOG.md`, with public-domain reference photos in `public/assets/inspiration/`.
- **118-card master deck** imported verbatim from the published PDF/docx with corrected type counts (53 Lifestyle, 25 Vices, 15 Fortune, 15 Bad Break, 10 Action), plus the **58-card Deck 1** draft from the older docx.
- **Card art**: real GIMP/XCF templates from all 8 Vice Versa card files found on D: — Vice −20 & −10, Bad Break, Lifestyle (+25/+20/+10/−10/−15), Fortune, and all 5 finished Wild/Action cards. Each card's point banner and text are re-rendered onto its original frame with sampled colors; cards are now 152×228 px with a 250×375 hover preview.
- **Physics**: three.js rendering + `box3d-wasm` (Erin Catto's Box3D) rigid bodies, with a custom solver for parabolic card flights, job placement tweens, and slap impulses. Automatic fallback to the custom solver if WASM fails.
- **Two modes**: the default hand race (empty your hand, Life Balance scoring) and **Rush Hour Racers** (win piles to move a pawn around the five-station board, first to 15 tiles wins). Toggle with the "Mode" button.
- **Stylized UI**: the HUD is now a paper/ticket/ledger system on a wood tabletop — hanging shop sign, ruled ledger stats, folder-tab call cycle, notched ribbon banner, admission-ticket SLAM button, clipboard tier panel, receipt-tape chatter, and a stamped rulebook modal. Research in `docs/UI_STYLING_RESEARCH.md`.
- **Detail passes (all four implemented)**: economical prop density (~18 objects + 5 big signs per shop, using the Job Simulator "Slush-E Mart" reference in `docs/reference-screenshots/`), micro-text humor in the card game's voice, reward VFX (instanced coin/card bursts flying to the HUD, confetti, flash, screen shake), and a **Tycoon Files** meta layer with sticker album, 48-shop map, 5 landmarks × 6 levels that drop houses on the table, and a daily prize wheel (localStorage).
- **VR-ready input**: pointer input is converted to `{ origin, direction, action }` rays via `pointerRay()`, the same contract a WebXR controller can feed later.
- **Music**: CC0 1.0 tracks downloaded from nullrights.com into `public/assets/audio/` (credits and catalog IDs in `docs/RESEARCH_BRIEF.md`).

## Project layout
- `src/main.js` — renderer, camera, VR-ready input abstraction, HUD
- `src/game.js` — hand-race state machine, jobs, action effects, tier progression
- `src/market.js` / `src/environments.js` / `src/props.js` — 10 shop layouts + economical instanced detail & signage
- `src/banker.js` — Cheese-Wheel Banker character + AI
- `src/physics.js` — Box3D WASM + custom solver
- `src/cardTextures.js` — XCF-template + procedural card texture generator
- `src/audio.js` / `src/vfx.js` — CC0 music, WebAudio SFX, instanced reward particles
- `src/meta.js` — Tycoon Files (album / map / landmarks / daily wheel)
- `src/data/decks.json` — all 118 + 58 cards
- `public/assets/` — templates, card art reference, CC0 audio, `box3d.wasm`
- `docs/` — research brief, full card list, design spec, environment catalog, visual detail research, trailer frame breakdown, Monopoly board research; reference screenshots (Job Simulator trailer frames, Monopoly short frames, 15 board thumbnails) under `docs/reference-screenshots/`

## Known next steps
1. Add the remaining Gmail mechanics as visible events: **Pass Your Hand to the Right**, **Spin-the-Wheel specialty deck with x2**, and **Vice→Virtue flip** on Fortune/jackpot beats (currently Vice→Virtue is in Bury the Past / Virtue Signal).
2. Build more of the 38 spec'd catalog shops (Aisle / Counter / Perimeter / Stall kits make these fast).
3. Warm mid-tone lighting + dark outlines — the one remaining gap in `docs/VISUAL_DETAIL_RESEARCH.md`.
4. Add WebXR controller + Quest port once the desktop loop feels right.
