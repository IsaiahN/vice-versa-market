# Monopoly GO Board & Shorts Research

Sources:
- Short 1 — `https://www.youtube.com/shorts/343geSmFcSI` — "Monopoly Go: Board 171 – Pleasantville Nights" (30 s)
- Short 2 — `https://youtube.com/shorts/Ci4ybi1EAPA` — "Tycoon Racers How To Race" (21 s)
- Short 3 — `https://youtube.com/shorts/Bq7KKphQvl0` — "Looney Tunes High Roller" (39 s)
- Channel search — `https://www.youtube.com/@MonopolyGoLife/search?query=board` — 15 board-thumbnail results

Saved material:
- `docs/reference-screenshots/mogo-shorts/` — 6 equidistant frames per short + `*_SHEET.jpg` contact sheets.
- `docs/reference-screenshots/mogo-board-thumbnails/` — 15 individual board thumbnails + `BOARDS_CONTACT_SHEET.jpg`.

---

## The 15 boards from the channel search

| Board | Theme axis | What the diorama shows |
|---|---|---|
| 522 Critter Clinic | place + subject | vet clinic with animal pens, exam tables, bright turquoise/green |
| 526 Playland Plaza | place | amusement plaza: ferris wheel, candy stalls, balloons, pastel brights |
| 529 Multicolor Era | time period | retro 70s/80s arcade, magenta/purple, neon |
| 453 Roaring Row | time period | 1920s city block, art-deco, green/gold |
| 524 Atlantis | environment | underwater city, domes, coral, teal/cyan |
| 431 Little M's Room | room scale | a child's bedroom — giant toys, red rug, bookshelf, warm orange |
| 469 Agent M's Office | genre | spy noir office, dark wood, lamps, shadows |
| 501 M. General | character | military base, khaki, trucks, parade ground |
| 495 Fuzzball Falls | environment | waterpark — slides, pools, bright green/cyan |
| 508 Tucson | place | desert town, adobe, cacti, warm peach |
| 99 La Mancha | place | Spanish village, windmills, yellow earth |
| 516 La Taqueria | food | taco street market, warm reds/yellows |
| 414 Paris In The Rain | place + weather | Paris streets, wet cobble reflections, blue-grey |
| 476 Camp Greenback | activity | campground, tents, fire, pine trees, orange sunset |
| 512 Portland | place | food-cart city, grey/pink, bridges |

**The pattern:** the board skeleton never changes — a ~40-tile rectangular loop with 4 corner tiles, railroads, utilities and a center area — but **every board is a completely different 3D diorama**. Themes vary along: place/city, time period, environment (underwater/waterpark), room-scale (bedroom/office), genre (spy/military), weather, food, and licensed character.

---

## Short 1 — Pleasantville Nights (Board 171)
- A **night-time suburban town** in deep blue/purple: glowing neon "M" marquee, ferris wheel, a UFO-like glass dome, a little theatre, street grid with houses, trees, and warm lampposts.
- The tile loop is not a floating board — it is **embedded in the town streets**. Properties sit along roads; landmarks rise above the skyline.
- A **pink ribbon banner** with `171 – PLEASANTVILLE NIGHTS` is pinned at the top of every frame — the only constant UI element.
- Lesson: night lighting + a few emissive landmarks does enormous thematic work with simple geometry.

## Short 2 — Tycoon Racers (mode reskin)
- The board perimeter becomes an **oval race track** with a red lane, three cartoon racers, a traffic light, and checkered accents; the center keeps a miniature board scene.
- A dice tray with two purple dice sits at the bottom; top bar shows race positions and flags.
- Lesson: **reuse the board as a track** → a whole new mode without new underlying logic. This is exactly the "event mode" layer Monopoly GO runs.

## Short 3 — Looney Tunes High Roller (event reskin)
- The same isometric board is dressed with Looney Tunes characters and a huge event UI: side rails of prize timers, a "Richies" progress bar, and a giant **floating `+26,900,000,000`** reward number.
- Rent deed card shows a long ladder of escalating rents; GO is a big physical red button.
- Lesson: **spectacle scaling** — reward numbers, glowing dice, and oversized buttons make the same loop feel like a jackpot event.

---

## Design patterns to steal (not copy)

1. **One skeleton, infinite skins.** Keep the tile loop, 4 corners, 5 landmarks and camera angle fixed; vary palette, set dressing, landmark models, backdrop and audio. 500+ boards came from this.
2. **Board = diorama, not a flat map.** Tiles live on streets, tracks, riverbeds or floors inside a larger scene. The player feels they are inside a place.
3. **Landmarks are the verticality.** 5 buildings per board, each growing over 6 levels; neon-lit silhouettes (marquee, wheel, dome) are the skyline.
4. **Persistent frame, reskinned world.** Pink ribbon with board number/name at top, dice at bottom, resources at top — UI skeleton stays, world changes.
5. **Mode reskins are cheap and frequent.** Racers = perimeter track; High Roller = event rails + giant numbers; Bank Heist/Shutdown = minigames on railroad tiles.
6. **Theme axes are combinatorial.** place × time period × weather × room-scale × genre × franchise × food — you can generate dozens of boards from a small kit of parts.

---

## Translation to Vice Versa

| Monopoly GO element | Vice Versa equivalent | Status |
|---|---|---|
| 40-tile board loop | Tile loop of the 5 call words around the central island (currently only a mat, no loop) | ⬜ opportunity |
| 5 landmarks × 6 levels | Tycoon Files "Landmarks" (5 upgrades × 6 levels, houses on table) | ✅ done |
| Board number + name ribbon | Pink ribbon banner per shop | 🟡 have brand/tier label, not ribbon |
| Board map of 500+ | Tycoon Files 48-shop map | ✅ done |
| Board dioramas | 10 built + 38 spec'd shops | 🟡 growing |
| Mode reskins (Racers, High Roller) | New event modes on the same hand-race loop | ⬜ opportunity |
| Giant reward numbers + glowing dice | Coin/card burst VFX + HUD pulse | 🟡 partial |

### Suggested next pass (board-study driven)
1. **Perimeter tile loop around the island** — 5 physical tile stations (Fortune / Vice / Bad Break / Lifestyle / Wild) with the call marker traveling around them; houses from landmark upgrades land on these tiles, like Monopoly GO.
2. **Pink ribbon shop banner** — a consistent 3D ribbon over each shop with `SHOP 05 · SCOOP & SMILE` styling; reinforces "board" identity across themes.
3. **Landmark skyline per shop** — give each shop 5 themed landmark silhouettes (e.g., ice cream: cone tower, freezer dome, dipping counter, neon sign, wafer gate) that grow with upgrades.
4. **One mode reskin** — "Rush Hour Racers": the call cycle becomes a race around the store perimeter, converting the hand-race into a position race with the Banker. Reuses the same card logic.
5. **Reward spectacle** — floating point numbers over the pile on a win (like High Roller's giant number), scaling with the pile size.

**IP guardrail:** borrow structure and framing only. No Monopoly board layout copy verbatim, no real board names, no pink-font brand mimicry beyond a generic ribbon — Vice Versa keeps its own card-game humor and palette.
