# Trailer Frame Breakdown — Job Simulator Quest Launch Trailer

Source: `https://www.youtube.com/watch?v=ULLB0zend8A` — "Job Simulator Oculus Quest Launch Trailer" (Owlchemy Labs, 70.1 s, 30 fps).

15 frames sampled at equidistant intervals (t = 70.1 × i/15, i = 0…14). Full frames in `docs/reference-screenshots/trailer-frames/` (`frame_01_000.0s.jpg` … `frame_15_065.4s.jpg`), plus `CONTACT_SHEET.jpg` for the overview.

---

## Frame-by-frame

| # | Time | What's on screen | Layout / styling lesson |
|---|---|---|---|
| 1 | 00.0 s | Office/workshop desk: CRT monitor, green-faced robot, white gloves, warm brown walls, posters, small props | **Workstation vignette.** First-person seated framing; everything useful is within arm's reach. Flat shading, warm mid-tone, dark outlines. |
| 2 | 04.7 s | Same desk, slight movement | The scene holds up because of prop placement, not camera motion. |
| 3 | 09.3 s | **Auto garage:** "OIL CHANGE WHEN READY!" board, giant hanging chain in foreground, checkered floor, blue/white bay, robot with goggles, safety sign | **Huge color blocks** (blue walls, grey floor, yellow bollards). One massive overhead object frames the shot. A graphic floor pattern does visual work with zero texture cost. |
| 4 | 14.0 s | Close-up: purple bottle pouring goo, tools | Interaction is always a visible physical verb (pour, hold, aim). |
| 5 | 18.7 s | Hand points at a framed "PROUDLY …" certificate on corkboard | **Readable text as a joke.** The gag is the sign, not geometry. |
| 6 | 23.4 s | **Bright pink "JUST MARRIED" car** in the garage | One absurd, highly saturated hero prop is the comedy anchor against the muted bay. |
| 7 | 28.0 s | Store counter: monitor, stickers, magazines, boxed goods, robot customers | **Clutter concentrated in arm's reach**; background stays calmer. Counter is the whole game surface. |
| 8 | 32.7 s | **Slush-E Mart:** red counter, green stripe, slushie machine glowing rainbow, hanging flags, sun flare | Storefront identity from **two colors + one sign**. The hero machine is a light source — it draws the eye and says "interact with me." |
| 9 | 37.4 s | Restaurant: red grill box with **burning food + steam**, blue cup pouring into it | **State change is the feedback.** Smoke/fire tells you the task is going wrong without a UI warning. Saturated orange/red kitchen. |
| 10 | 42.1 s | "unity awards — Best VR Experience Nominee" certificate | Another readable prop; the joke wall repeats. |
| 11 | 46.7 s | Office: "BURGERS OR BYTES" poster, "JOB CITY" postcard, monitor with task icons, "HUMAN" label | Micro-text density: 5+ readable gags in one shot, all flat planes. |
| 12 | 51.4 s | **Coffee cup stuck to the ceiling tile grid**, camera looking up | Physics as content — objects can end up anywhere. The ceiling grid is a recurring cheap "workplace" signal. |
| 13 | 56.1 s | Garage with "AUTOMOBILE" sign, tool walls | Wayfinding signs sit above eye level; work surfaces below. |
| 14 | 60.8 s | Office desk: "KEEP CALM" book, tissue box, mug, papers | Foreground layer again — small personal objects give scale. |
| 15 | 65.4 s | End card: JOB SIMULATOR logo, Owlchemy + Oculus | Branding is a flat neon sign; no 3D needed. |

---

## Cross-cutting patterns

1. **Economical palette:** 4–6 colors per scene (garage = blue/grey/yellow; store = red/green/teal; kitchen = red/orange/tan). No photoreal textures anywhere.
2. **Three depth layers, every shot:** background signs + ceiling grid → midground fixtures/counters → foreground arm's-reach props.
3. **One hero appliance per scene** with an obvious affordance: chain hoist, slushie machine, grill, Sale-O-Matic register. It is bigger, brighter and more saturated than everything around it.
4. **Signs do the storytelling.** Large, high-contrast, punning text on flat planes: "OIL CHANGE WHEN READY", "SLUSH-E MART 24HR", "BURGERS OR BYTES", "JUST MARRIED".
5. **White four-finger gloves** are the player's hands — the same visual language as the pointing gloves on your Vice Versa card art. Strong style bridge.
6. **Robot customers with single-screen faces** (green, pink, sunglasses) give life cheaply — one textured quad plus a body.
7. **Physics is the joke:** burning food, exploding soda, coffee on the ceiling, giant objects. Every prop has a reaction.
8. **Ceiling tile grid + fluorescent panels** appear in nearly every interior — an instant "workplace" read for almost no geometry.

---

## Translation to Vice Versa — what to adopt

| Trailer lesson | Vice Versa action | Status |
|---|---|---|
| Hero appliance brighter than surroundings | `props.js` hero machine (face + 3 buttons) in all 10 shops | ✅ done |
| Big punning signs | Joke sign band + price board + `ORDER UP!` board | ✅ done |
| White gloves as hands | Card art gloves; could add floating glove cursors in VR later | 🟡 partial |
| Three depth layers | Back signs / mid fixtures / front counter props | ✅ done |
| Ceiling tile grid + fluorescents | Add a tiled ceiling plane and light panels to the 8 interior shops | ⬜ next |
| Overhead framing object per shop | Hanging chain (garage) equivalent: meat hook / pendant rack / banner rope per shop | ⬜ next |
| Robot shoppers with screen faces | Add 2–3 ambient robot shoppers with simple emissive face planes, idle-bobbing | ⬜ next |
| Visible state change on hero props | Hero machine reacts when used: glow pulse, steam puff, button depress | ⬜ next |
| Physics comedy | Box3D already enables knock-over props, rolling cart, card overshoot — lean into it | 🟡 partial |

**Not to copy:** the specific Job Simulator gags, character designs, and sign text — those are Owlchemy IP. The patterns above are generic design lessons; our versions keep Vice Versa's cheese-wheel Banker and card-game humor.

---

## Suggested next pass (from this breakdown)
1. **Interior ceiling kit** — tiled planes + fluorescent panels for the 8 indoor shops; open sky/awning for the 2 vans. Cheap, huge "workplace" read.
2. **Ambient robot shoppers** — 2 per shop with emissive face quads and idle bob, no AI; pure life.
3. **Hero machine state feedback** — emissive pulse + a tiny steam particle on job completion.
4. **One physics gag per shop** — e.g., the juice van's fruit crate can be knocked over; the bookstore's stack of books wobbles; the taco truck's salsa jars tip. Uses the Box3D world already in place.
