# Vice Versa — Prototype Design Spec (v0.1)

## Chosen direction
| Decision | Choice |
|---|---|
| Core loop | Hand-race reflex game (Gmail 2026), retaining Life Balance scoring + fewest-negative-cards tie-break |
| Opponent | The Cheese-Wheel Banker (original non-human character) |
| Tiers | Store → Backroom → Town → Life |
| Physics | Interactive props + cards (Box3D WASM + custom solver) |
| Deck | All 118 listed cards, header counts corrected |
| Target | Desktop mouse+KB, VR-ready interaction abstraction |
| Card art | Real XCF templates for all 5 card families (Vice −20/−10, Bad Break, Lifestyle +25/+20/+10/−10/−15, Fortune, 5 Wild cards) |
| Environments | 10 built: Market / Backroom / Town / Life + Ice Cream / Crystals / Cake Shop / Taco Truck / Juice Van / Bookstore. Full 48-concept catalog in `ENVIRONMENT_CATALOG.md` |
| Banker | Round Swiss-cheese wheel with through-holes; 4 uniforms (deli / hi-vis / robber-baron / gilded tycoon) cycling across the 10 shops |

## Hand-race rules (implemented)
- Call cycle: `FORTUNE → VICE → BAD BREAK → LIFESTYLE → WILD`, shown in HUD.
- Players hold 5 cards; 108 remain in draw pile. Active player plays 1 card face-up onto the center pile while the active call word is shown.
- **Match** (card type == call word) or **Wild** (Action card): 1.35 s slap window. First to slam (human: Space / button / click center mat; Banker: reaction timer by tier) takes all cards in the pile; Life Balance changes by their summed points; loser draws 1–2 cards (blocked by a Shield).
- **No match**: call advances, turn passes, pile grows.
- **Jobs** (concurrent, every 3–4 plays): 3 glowing props around the central island, with tier-specific stations/labels (stock/bag/sample → sort/scan/conveyor → deliver/tips/flyers → weigh/balance/jackpot). Complete all 3 within 12 s for Shield (block next penalty draw) or Bonus Slam (auto-win next match).
- **Action effects**: Swap Lives, Fortune Hijack, Pass Misfortune, Bury the Past (Vice buried → Virtue), Virtue Signal (Vice → Virtue).
- **Tier end**: Life Balance score wins; tie broken by fewest negative-point cards (original rulebook).

## Environment research & catalog
- `docs/ENVIRONMENT_CATALOG.md` lists **48 store/business layouts** across six families (Food & Grocery, Sweet Treats & Bakeries, Wellness & Mystical, Retail & Hobbies, Services & Civic, Street/Mobile/Market). Each entry has a layout pattern, signature props, three job stations, and a palette, all derived from real retail-design sources (Trader Joe's, ALDI, pastel gelaterias, crystal shops, food trucks, stadium concessions, book/vinyl shops, night markets).
- Public-domain Pexels reference photos are in `public/assets/inspiration/` (`grocery_aisle.jpg`, `produce_display.jpg`, `grocery_vegetable.jpg`, `supermarket_produce.jpg`).
- All 48 concepts map to four reusable kit types: Aisle, Counter, Perimeter, Stall/Vehicle — so any catalog entry can become a tier without touching game logic.
- Built heroes: #1 Market, #11 Ice Cream, #15 Cake Shop, #19 Crystals, #26 Bookstore, #41 Taco Truck, #42 Juice Van, plus warehouse/street/showroom variants.

## Sources & IP hygiene
- No Trader Joe's, Dr. Seuss, Monopoly Guy, or Job Simulator names, marks, or character likeness appear in the game. Store is "Wedge & Whim Market"; tagline used only in the start/lore copy as user's own wording (the in-game original equivalent avoids third-party names).
- All card wording and blank templates are Isaiah Nwukor's own files (PDF, docx, XCF).

## Asset provenance
All XCF sources are on `D:\Old Surface Laptop\`, decoded with `xcf_extract.py` (custom XCF v11 RLE reader), downscaled 0.25×.
- `badbreak_blank.png` — `vice-template-UPPERCASE.xcf` layer 12 (Bad Break −10 frame).
- `vice_blank.png` — `vice-template.xcf` layer 4 (Vice −20 frame).
- `vice_n10.png` — `-10pts-vice-template.xcf` layer 6 (Vice −10 frame).
- `fortune_blank.png` — `fortune-template.xcf` layer 19 (Fortune +25 frame).
- `lifestyle_p25/p20/p10/n10/n15.png` — `lifestyle-UPPERCASE.xcf` layers 36/30/24/10/5.
- `wild_trade/hijack/pass/virtue/bury.png` — `WILD CARDS.xcf` layers 1–5 (finished Action cards).
- `docx_image1..6.png` — 6 card art images from `Vice Versa - The Card Game.docx`.
- `public/assets/audio/*` — CC0 1.0 downloads from nullrights.com; catalog IDs in `docs/RESEARCH_BRIEF.md`.
- `public/assets/box3d.wasm` — from `box3d-wasm@0.2.0` (MIT, Erin Catto's Box3D).
