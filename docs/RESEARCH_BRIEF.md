# Vice Versa — Research Brief (web-game prototype)

## Sources reviewed
- Attached `Vice Versa - The Card Game (2).pdf` (5 pages) and the matching `Vice Versa - The Card Game.docx` from Google Drive (`1mzzV8-27Cx3EZcy9D0boxBa3Rt6xy2eh`).
- 6 full-resolution card-art PNGs from the docx → `assets/reference/card_image1..6.png`.
- GIMP XCF templates discovered on D: (all 3294×4955, XCF v11 RLE) and decoded via a custom Python XCF reader:
  - `vice-template.xcf` (6/14) — Vice −20 pts + text layers
  - `vice-template-UPPERCASE.xcf` (6/12) — clean Vice −20 pts frame + Bad Break −10 frame
  - `-10pts-vice-template.xcf` (6/4) — **Vice −10 pts** variant
  - `bad break.xcf` (6/8) — Bad Break frames (earlier duplicate)
  - `lifestyle.xcf` (6/8) + `lifestyle-UPPERCASE.xcf` (6/10) — Lifestyle templates at +25/+20/+10/−10/−15 pts
  - `fortune-template.xcf` (6/11) — Fortune +25/+15/+5 frames & finished cards
  - `WILD CARDS.xcf` (6/14) — 5 finished Action cards (Trade Lives, Fortune Hijack, Pass Misfortune, Virtue Signal, Bury the Past)
- YouTube demo `https://youtu.be/M5zHXAqA_tg` — "Vice Versa Card Game Demonstration" by Isaiah Nwukor (thumbnail saved).
- Gmail (sent + received) concepts and feedback, including 3 printed-card photos → `assets/reference/printed_gmail_*.jpg`.
- nullrights.com (CC0 1.0 public-domain music catalog).
- Tech references: three.js, Box3D by Erin Catto (`box3d` / `box3d-wasm`, `three-box3d`).

## The card game as published
Tagline: "Daring Decisions, Surprising Turns, and Memorable Delight."
"If Dr.Seuss and the Monopoly Guy were trapped inside of a Trader Joe's, this is the game they would play together."
Objective: accumulate the most points by the end = "a successful and balanced life."

Rulebook: shuffle, deal 5 each, draw pile in center; on your turn draw 1 + play 1, resolve immediately, discard; clockwise turns; game ends when draw pile is empty; highest points wins, tie broken by fewest negative-point cards. Quick Play: remove half of each type.

**Important count discrepancies in the source docs** (header counts vs. actual lists):
| Type | Document says | Actually listed |
|---|---|---|
| Choice: Lifestyle | 50 | 53 (40 positive + 13 silly negative) |
| Choice: Vices | 25 | 25 |
| Fortune | 15 | 15 |
| Bad Break | 5 (header) | 15 |
| Action | 10 | 10 (5 types × 2) |
| **Total** | "60 cards in total" | **118** |

Full text list is in `docs/Vice_Versa_Card_List.txt`.

## Card visual language (from docx + printed photos)
- Kraft-paper tan / cream / charcoal chalkboard backgrounds with subtle paper grain; dark ink outlines; rounded notched "ticket" card frame with a white cartoon pointing glove.
- Typeface personality: chunky outlined display titles (FORTUNE, BAD BREAK, VICE, LIFESTYLE, TRADE LIVES), bubbly hand-lettered "Vice Versa" logo, clean uppercase body copy.
- Color families:
  - **Fortune** — tan + butter-yellow ribbon, "+25 pts", treasure-chest icon.
  - **Bad Break** — pale grey/lavender + grey ribbon, "-5/-10 pts", skull playing cards.
  - **Vice** — dark chalkboard + purple/magenta ribbon, "-5/-20 pts", little wings.
  - **Lifestyle** — golden kraft + salmon ribbons, "+5/+25 pts", pocket-watch icon.
  - **Action / Wild** — cream + blue horizontal band, "???", "TRADE LIVES".
  - **Card back** — two pointing gloves, diagonal dark bands, "VICE VERSA".
- Printed photos also show magenta "-20 pts" vices and green "+20 pts" bands — the art set is a template family, not one fixed layout.

## Gmail design notes (extra content not in the PDF)
- 2023-07-02 / 07-28 "Vice versa feedback" (Isaiah's own notes):
  - "You dont always get to play the hand youre dealt" → **Pass your hand to the right**.
  - **Share card**: next player who plays must share a card with the group.
  - **Steal their fortune**; color tuning (-20 orange, lifestyle yellow → different color); balanced 10-pt cards, odd/even numbers, +25/-25; a **jackpot**; hand limit 5–6.
  - **Spin a wheel** if a card prompts it, drawing from a **specialty deck** (50+ cards, includes an **x2** card).
  - **A card that flips vice cards into virtues**.
  - Hand structure: "People hoard their hand / Face up hand / Playing hand — Chinese poker style."
  - "Vice versa play with the light and dark side opposing forces."
- 2024 pitch emails ("A Game of Tradeoffs", "A Game About Nothing", "situational, educational card game"): positioning as a family-friendly game that teaches tradeoffs and decision-making. Mary Couzin (People of Play) specifically praised the tagline.
- 2024-04-30 licensing feedback (Andrew, Excel Development): "decision making element requires greater interaction" and competes with mass-market cards — **directly motivates making the physical, interactive 3D job minigames the core of the digital version**.
- 2026-03-09 "Vice versa gameplay" (SuPerNal Essence): "Actually give all users cards of the whole deck then the goal is to use up all the cards in the deck ... like Taco Cat Goat Cheese Pizza. Points don't matter, turn them into draw 6."
- Original 2023-06-29 thread contains the tagline/concept; 2023-06-30 thread has 4 printed-card photos.

## IP / non-infringement guardrails
- Trader Joe's, Dr. Seuss, Monopoly / the Monopoly Guy, and Job Simulator are third-party IP. Use them only as *vibe references* in internal docs, never in game text, logos, signage, or character design.
- In-game: an original quirky neighborhood market (chalkboard specials, narrow aisles, sample counter, oil-and-vinegar wall, tight checkout, friendly nautical/market palette) and a wholly original non-human opponent character.
- Original card art from the docx is usable as the game's card texture base (Isaiah's own work).

## Selected CC0 music (nullrights.com — all CC0 1.0, commercial OK, no attribution required)
| Slot | Track | Artist | Length | Catalog |
|---|---|---|---|---|
| Main grocery / market loop | "whimsical wanderlust demo" (happy chiptune, 126 BPM) | IndieDevs | 2:22 | `wu20y088l9` |
| Alternate upbeat tier loop | "Slime Hero" (happy game chiptune, 165 BPM) | Louswan | 0:51 | `qbj6udd0ny` |
| Vice / mischief / dark-side tension | "Wacky Wobblings" (quirky funk, 88 BPM) | Fupi | 0:46 | `rpbr2pyd74` |
| Short vendor/stall sting or menu loop | "quirky vendor" (RPG, 140 BPM) | Bobjt | 0:14 | `duqznaetnp` |
| Fortune / jackpot sting | "Icy Level Up" (0:07) or "victories" (2:14) | Sudocolon / Zane Little Music | 0:07 / 2:14 | `13...` / `0svynzc331` |
| Card flip / UI ambience | "Quirky Little March" (119 BPM) | Ondrosik | 1:30 | `k8ptgl3pml` |

Download URL pattern: `https://nullrights.com/download/<catalog-id>`.

## Technical stack notes
- Web-first: three.js for rendering; Box3D (Erin Catto) compiled to WASM via `box3d` / `box3d-wasm`, with `three-box3d` as a three.js integration layer; a custom solver layer for voxel damage / job-task constraints / card effects on top of the rigid-body sim.
- Box3D WASM is ~320 KB minzipped, SIMD + threads capable — promising for browser, but voxel destruction at scale is expensive; scope the first prototype to a small set of interactive rigid-body props + instanced voxel chunks rather than a fully destructible store.
- WebXR can be added later on top of the same three.js scene; keep interaction abstracted (ray/poke/grab) so desktop and VR share one gameplay layer.
