# UI styling research — making the interface belong to the game

User note: the previous HUD felt "standard" and should be highly stylized to fit the game and genre. Source image supplied: `game.jpg` (Cashflow digital board game — paper financial statement on a wood table, purple ink, typewriter serif, ledger lines, rubber-stamp icons, "WON THE GAME" paper card).

## References studied

| Source | What it teaches | Applied here |
|---|---|---|
| **Cashflow (game.jpg / MobyGames / Rich Dad)** | The UI is a *physical document*: cream paper sheet, ruled ledger lines, purple section bar, typewriter serif, stamp icons, progress meter, big "CASH" at the bottom. A second paper card announces the win. | Ledger-stat HUD cards, typewriter font, stamped numbers, paper "OFFICIAL RULES" modal with a red stamp ribbon. |
| **Inscryption (Gamelooks)** | "The table is the screen" — no flat menu floating over the picture; in-world bold condensed letters; a scale on the table shows who's winning instead of a life number. | Wood-grain table border around the viewport; ribbon banner and ticket controls sit on the table like printed matter; Balance stat stamped like a ledger total. |
| **Slay the Spire (Curio / Artstyle)** | Consistent card anatomy (cost, name, art, type, rule always in the same place); ribbon for rarity; thin persistent top bar; bold gold keywords; ornate frames over dark rooms. | Consistent hand-card label sticker on every card; folder-tab call cycle; single persistent stats strip. |
| **Balatro (Game Design Lab / StyleDex)** | One typeface everywhere; large readable numbers; strict color roles (blue chips, red mult, gold money); chunky rounded panels; virtual grid layout. | One display face (`Bowlby One SC`) for numbers/headings, one typewriter face (`Special Elite`) for labels, one handwriting face (`Patrick Hand`) for Banker speech; color roles by card type. |
| **Ticket to Ride (Gamelooks / case study)** | Flat modern *paper* UI over a painterly world; player plates with color bars; face-up card column at the edge; color + shape coding, not color alone. | Paper clipboard panels over the 3D shop; active call tab changes both color and raised shape. |
| **Paper UI systems (Ephemera)** | Cream/kraft/ledger papers, typewriter buttons, folder tabs, label-maker badges, perforated tickets, receipts, ruled lines, tear-here edges. | Clipboard with binder clip, notched ticket `SLAM PILE` button, folder-tab call cycle, receipt-tape chatter log, ribbon banner with notched ends. |

## Implemented language (Vice Versa)

- **Table frame:** wood-grain border with inset vignette — the play field reads as a tabletop.
- **Shop sign:** hanging kraft sign with rope, chunky outlined title, tier name in typewriter caps.
- **Stats:** five ledger cards with ruled lines, clipped corners, stamped numbers (Balance in purple).
- **Call cycle:** five manila folder tabs; active tab lifts and takes the card-family color (Fortune yellow, Vice purple, Bad Break grey, Lifestyle salmon, Wild blue).
- **Banner:** notched paper ribbon, purple for MATCH, with a pop/stamp animation.
- **Slam button:** oversized notched admission ticket, salmon + pulsing during a slam window.
- **Tier panel:** clipboard with metal binder clip, paper tag buttons, dashed job slip.
- **Chatter:** adding-machine receipt tape in mono type.
- **Hand:** original card art preserved, plus a label-maker sticker showing key number / type / points; hover enlarges.
- **Rulebook modal:** notched paper sheet with a diagonal `OFFICIAL RULES` stamp and a red rubber-stamp start button.
- **Tycoon Files:** manila folder with tabbed sections and an inner ledger page.

Fonts are loaded from Google Fonts with local fallbacks, so the UI survives offline.

## Guardrails
- No third-party game logos, fonts with restricted licenses, or trademarked layouts copied — these are generic paper/ticket/chalkboard patterns, and all card art remains Isaiah's own XCF-derived work.
