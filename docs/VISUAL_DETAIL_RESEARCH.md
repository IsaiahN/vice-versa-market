# Visual & Layout Detail Research — Monopoly GO / Coin Master / Job Simulator

Reference screenshots and key art saved locally in `docs/reference-screenshots/` (internal research only — not shipped in the web build):
- `monopoly_*.jpg` — Monopoly GO key art & UX case-study images (board, tokens, dice, cash VFX, UI cards).
- `coinmaster_00.webp` / `coinmaster_01.webp` — Coin Master slot & prize-wheel event screens.
- `jobsim_screen_*.jpg` — Job Simulator official Steam screenshots (office, store, garage).
- Source articles: Monopoly GO Help Center (Board / Gameplay), "A Design Deep Dive" (The Why of Play), Brittany Schlunt's UX revamp case study, Ludocious live-ops analysis; Coin Master academic teardown (DiVA), Gamelooks art-style review, Frames.gg clip library; Job Simulator wiki (Store Clerk utilities/tasks), walkthrough transcript, Ludo.guide boss guides.

---

## 1. MONOPOLY GO — detail lives in **systems, reward VFX, and UI layering**

**Board / level structure**
- A board has ~40 tiles: Properties (most common), 4 Corners (GO / Just Visiting / Free Parking / Go to Jail), 4 Railroads, 2 Utilities, Community Chest, Chance, 2 Tax, Shield tiles and event Pickups.
- Each board has **5 unique Landmarks × 6 upgrade levels**. Every upgrade drops a green house on a random property tile; 4 houses → Hotel; completing all Hotels in a color group triggers a Color Wheel.
- Railroad tiles launch **minigames**: Bank Heist (match 3 treasures) and Shutdown (attack another player's Landmark); Go to Jail starts a doubles-roll minigame. Community Chest links colored partner chests.
- Progression: complete all Landmarks → next board on the Map; every 10 boards → Bank of Monopoly.
- Live-ops runs **4 simultaneous event slots** (Main, Leaderboard, Minigame, Flash) with milestones, sticker packs, and roll rewards. Bad tiles (Tax/Jail/Free Parking) are repurposed as event-progress pickups so no roll feels wasted.

**Visual / UX lessons from the images and case study**
- Chunky, rounded, high-saturation 3D characters with simple readable silhouettes; clean pastel city backdrop; dice and cash as physical objects in the scene.
- Strict **saturation hierarchy**: gameplay board is moderately saturated, UI overlay is quieter, VFX win moments are the only place for maximum splash. This is what makes rewards feel special instead of monotonous.
- Menus and shop screens use **game-card frames** — the board stays visible behind blurred/desaturated overlays so you never lose the feeling of playing a board game.
- Token Showroom: glass display domes on shelves; opening a case is a "WOW" reveal; completing a shelf unlocks the next with escalating reward animation.

**Transfer to Vice Versa:** our "board" is the hand-race table; the call cycle is the tile loop. Add an equivalent of Landmarks (shop upgrades), a board-map of shops, event pickups on the table, and a sticker/trophy case for cards.

---

## 2. COIN MASTER — detail lives in **thematic reskins and cause→effect reward VFX**

**Village / level structure**
- Each village level starts as an **empty square** and fills with **5 structures: house, animal, statue, tree/garden, vehicle**, each upgradeable to **5 stars**. Completing all five unlocks the next village (new theme).
- Slot machine is the one-button core: outcomes are Coins, Raid, Attack, Shield, or Extra Spins; bet multiplier trades spins for bigger rewards.
- Raid: opponent village with **4 dig markers, 3 shovel picks, 1 dummy**; finding all 3 real ones = Perfect Raid. Fox pet digs the 4th.
- Attack: pick a marked structure; Shield or Rhino blocks it; Tiger increases coin yield; damaged structures smoke and can be downgraded.
- Card sets of **9** unlock pets and grant spins; duplicate stars convert to chests.

**Visual lessons from the screenshots**
- **Every screen is fully themed.** The Dracula event reskins the slot machine into a bat-crested arch, the prize wheel into a castle wheel, the floor into cobblestones, and the pig into a vampire — same UI, completely new world. Costumes, lanterns, pumpkins, cobwebs, and glowing purple frames carry the theme.
- **Reward VFX connect cause to effect on screen:** winning symbols get an electric frame, coins physically stream from the reels up to the coin counter, the jackpot chest bursts with light rays. The player sees exactly what they won and where it went.
- One enormous, unmistakable **SPIN** button; everything else is resource bars and event timers. A single focal action keeps the loop frictionless.
- Glossy, ornate gold/purple frames, thick outlines, soft gradients, big friendly character mascot.

**Transfer to Vice Versa:** our shops need per-tier thematic dressing *beyond* palette swaps (signage shapes, floor materials, mascot costume, UI frame), and slam wins need a coin/card burst that flies to the score HUD.

---

## 3. JOB SIMULATOR — detail lives in **prop density, readable micro-text, and physical comedy**

**Level structure**
- Four jobs (Office Worker, Gourmet Chef, Store Clerk, Auto Mechanic); the Store Clerk job alone has **17 task levels** ("Open for Business", "Maximum Sugar Intake", "Jumbo sizing", "Stick 'Em Up!", "Whodunnit", …).
- Store Clerk is a single small room with a **task board**, a queue of robot customers, and a chain of physical verbs: fetch item from freezer/shelf → cook or prepare → scan → bag → hand over → take money → put money in register.
- Signature interactables: Hot Dog Grill (burns if left too long), Slush-E machine (4 flavors, 2 levers), Display Case (items float when placed), Jumbo Sizer (expands any item, irreversible), Scanner, Sale-O-Matic register (discount / double / random-price buttons), Freezer, Fridge (shake soda → explodes), Snacks, Safe (cheese).
- Physics gags are the content: scan your own head for "$9999.99", grow a sausage bigger than the bun, ATM spews bills when hit, scratch tickets, cleaning microbot.

**Visual lessons from the screenshots**
- **Prop soup on every surface.** The office desk alone has: phone with green buttons, desk lamp, mug "I ❤️ JOB?", donut and half-eaten bagel, pink scissors, blue "BEST TEMP WORKER" book, sticky note "PASSWORD: 101", floppy disk, paper airplane, cactus, monitor, in/out trays, desk signing, potted plant, books with readable titles.
- **Environmental storytelling through micro-text:** wall posters ("BURGERS FOR BYTES", "JOB-TEMBER" calendar with crossed-off days, "Greetings from JOB CITY"), wayfinding signs ("MAIN LOBBY / MEETING ROOM 1110"), LED ticker, "Who needs sleep?" mug, "World's Most Average Worker" mug.
- **Three depth layers** are always present: background (wall posters, windows, neon, signage), midground (shelves, counters, equipment), foreground (small props on the counter within arm's reach).
- Art style: flat-shaded, slightly chunky low-poly with dark outlines and warm mid-tone lighting — *not* blown-out white. White cartoon gloves are the player's hands (same visual language as Vice Versa's card art pointing gloves!).
- The task list is **in the world** (monitor / ticket board), not a detached HUD, so you always know the next verb.

**Transfer to Vice Versa:** this is our biggest gap. Our shops are legible but sparse — large blocks with few small props, almost no readable text, and no in-world task board.

---

## 4. GAP ANALYSIS — current Vice Versa vs. the benchmarks

| Dimension | Job Sim / MoGo / CM target | Our current prototype | Gap |
|---|---|---|---|
| Distinct props per room | ~18 characterful (Job Sim) | ~12–20 | **Closed** (added hero machine + grouped clutter) |
| Big readable signs | 5 with humor | 2–4 sign strings | **Closed** (joke band + price board + task board) |
| Depth layers (back/mid/front) | 3, all populated | 2 (walls + island) | **Closed** |
| Reward VFX flying to HUD | coin/card showers, light bursts | banner text + tone | **Closed** (instanced coin/card bursts + confetti + flash + shake) |
| In-world task board / ticket | always visible | HUD panel only | **Closed** (`ORDER UP!` board) |
| Per-tier thematic reskin | full costume + set dressing | palette + sign text | **Partial** (signs, hero machine color, Banker uniform; floor/counter shapes still shared) |
| Meta progression | landmarks / villages / albums | tier buttons | **Closed** (Tycoon Files: album, map, landmarks, daily wheel) |
| Lighting | warm mid-tone, dark outlines | bright, sometimes washed out | **Open** |

---

## 5. CONCRETE DETAIL TARGET for Vice Versa shops (per environment)

**Prop density — ECONOMICAL (corrected after studying `jobsim_screen_08.jpg`, the Slush-E Mart)**
- **~18 well-chosen objects per shop, not 40+ tiny ones.** Job Simulator's store reads as detailed because a few big things are *characterful*, not because there are many things.
- 3–4 large color-block fixtures already come from the environment builder (shelves, counters, freezers).
- 1 hero machine silhouette per shop with obvious affordances (a face screen + 3 colored buttons — our `SLUSH-E / AURA-CAM / STAMP-O-MATIC` family).
- 6 countertop objects, 5 tickets, 4 floor crates — instanced, pushed to edges, play path kept clear.
- **Correction:** an earlier draft of this doc proposed 40+ scattered instances; that produces noise, not the readable "prop soup" Job Simulator has. Replaced.

**Readable micro-text & humor**
- 3 big joke signs in the empty wall band between the small aisle signs and the main sign, plus 1 price board and 1 in-world `ORDER UP!` task board — 5 signs per shop, each large (3.3 world units wide) and high-contrast (66 px font on a 640 px canvas).
- Jokes reuse the original Vice Versa card text ("Lost Socks Detective Agency", "Professional Couch Potato", "No Bad Decisions"), matching the Dr. Seuss × Monopoly brief.

**Three depth layers**
- Back: wall band of big signs (now populated) + environment murals/awnings.
- Mid: hero machine + environment shelving/counters/freezers.
- Front: countertop objects, job-station props, the pile, the hand cards (UI).

**Juice / reward VFX**
- On slam win: 3D coin/card burst from the pile arcing to the Balance HUD, brief screen-space flash, banner pop, and a distinct stinger. On job complete: confetti + register "cha-ching".
- On Banker taunt: small particle puff at the cheese wheel + speech bubble (already partly done).

**Thematic system per tier**
- Floor material, wall treatment, signage shape, counter shape, signature hero prop, mascot accessory (Banker uniform), and UI accent color all change together — not just wall color.

**Meta layer (optional, if we want MoGo/CM-style retention)**
- Sticker album for completed card sets, a "shop map" of the 48 catalog environments, landmarks that upgrade with points, and a daily wheel — all of which can feed the same hand-race loop instead of replacing it.

---

## 6. Recommended build order
1. **Prop-density pass** on the 10 built shops using reusable prop libraries (counter kit, shelf kit, wall kit) — biggest visual win.
2. **Micro-text + humor pass** — cheap, high personality, matches the Dr. Seuss × Monopoly brief.
3. **Juice pass** — coin/card burst VFX, screen shake, stinger layering.
4. **Meta layer** — sticker album / shop map / upgrades, only if the core loop feels good first.
