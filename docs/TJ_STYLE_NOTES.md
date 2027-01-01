# Trader Joe's style study → Vice Versa signage fix

User asked to study traderjoes.com plus two videos and fix the "weird" bordered banners on the walls and table.

## Sources reviewed
- `https://www.traderjoes.com/home` — site styling and product-notes tone.
- `https://www.youtube.com/watch?v=sXc7rRsEomU` — "We Come Bearing Fall | Fall Product Round-Up" (76 s).
- `https://www.youtube.com/watch?v=ZyW12R0Z0aU` — "How to Make a Neighborhood Trader Joe's" (211 s).
- PRINT Magazine interview on TJ sign art; Curio hand-lettered style guide; Fearless Flyer copywriting analyses; interviews with TJ sign artists; in-store signage photo essays.

## What the reference actually does
1. **Signs are hand-made, not framed.** In-house artists paint every sign — small shelf tags to huge endcaps. Chalk / paint markers, lettering that wanders, varied styles. There is no house frame; signs are ephemeral and replaced constantly.
2. **Illustration over decoration.** The Fall video is Victorian woodcut bears, chefs and shoppers composited over real store footage, framed by hand-drawn wooden crates. Old engravings, nautical/tropical motifs (waves, ships, palms, leaves), goofy captions.
3. **Tight palette, warm grounds:** cream, red for prices/emphasis, tropical emerald, warm gold. Chalkboards are *cream*, not black — softer and warmer.
4. **Copy tells a story.** Fearless Flyer uses puns, tongue-in-cheek asides, sensory detail and "hook and drag" — product stories, not name-price blocks. Even the cookie banner uses a hand-drawn bear and big marker lettering.
5. **Storefronts use simple geometry:** cream stucco, red serif lettering, wood-beam trim — not ornate signage.

## What was wrong in Vice Versa
Every 3D sign used a uniform rectangular ink frame and centered block lettering (`chalkSign` in `textures.js`, `labelTexture` in `props.js`), and the table mat was a bordered rectangle. That read as generic UI stuck onto the world rather than printed/painted matter in the store.

## Changes made
- `src/textures.js` — `chalkSign()` no longer draws a frame. It now renders chalk smears, hand-lettered words with wandering baselines/rotations, a wavy chalk underline, and small doodles (waves, circles, stars).
- `src/props.js` — sign cards are torn kraft paper with tape strips, marker lettering and a star doodle; no rectangular border.
- `src/signage.js` (new) — `chalkBoardTexture()`, `paperCardTexture()` and `tableMatTexture()`: borderless chalk/paper signs plus a **transparent hand-painted table mat** with a dashed chalk ring instead of a framed rectangle.
- `src/market.js` — the central mat now uses `tableMatTexture()` with a transparent material.
- `src/main.js` — wait for `document.fonts.ready` before drawing canvas textures so the hand-lettered font is actually used.

## IP guardrail
Only generic techniques borrowed: marker lettering, doodles, paper/tape, cream-red-emerald-gold palette, playful product-story voice. No Trader Joe's logo, name, slogans, specific illustrations, or storefront mimicry in the game. Vice Versa keeps its own cheese-wheel Banker and card-game jokes.

## Status
Build passes. Visual smoke test pending — the paired browser went offline during verification; the next autonomous run will re-check when it reconnects.
