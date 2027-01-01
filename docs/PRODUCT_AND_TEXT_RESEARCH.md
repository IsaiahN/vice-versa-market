# Text sharpness & shelf merchandising research (2027-01-01)

## 1. Why canvas text looked blurry
Findings from three.js docs, StackOverflow and three.js forum:
- `CanvasTexture` defaults to `minFilter = LinearMipmapLinearFilter`; mipmaps average text into mush at distance, but **disabling mipmaps breaks anisotropy** and causes minification aliasing/shimmer (confirmed by testing — the first fix made text worse).
- The working recipe: **high-resolution canvas + mipmaps ON + `LinearMipmapLinearFilter` + max anisotropy (16) + `needsUpdate = true`**.
- Text-bearing `MeshBasicMaterial` should set `toneMapped: false` so scene exposure doesn't wash it out.
- Anisotropy only helps when the texture is viewed obliquely and mipmaps exist.

Applied to `src/textures.js`, `src/signage.js`, `src/cardTextures.js`, and all `MeshBasicMaterial({ map: ... })` sign materials. Also enlarged sign canvases (chalk signs 2048×384, shelf talkers 1024×288) and increased marker font sizes.

## 2. How a real store shelf is stocked
Sources: grocery planogram guides (GoPlanogram, Mindpera), retail merchandising PDF (Columinate), end-cap guides (NCPA, Sidely), Umbrex planogram playbook.

Key rules translated into the grocery shelves:
- **Eye/hand level sells** — best sellers and impulse items in the middle; **heavy/bulky low** (milk jugs, oils), **light high** (bread, snacks).
- **Brand blocks** — group a brand into a block, then order flavors/sizes consistently inside it.
- **Size ladder** — small → large left-to-right in the direction of traffic; family-size packs grouped, not scattered.
- **Facings** — a single facing is invisible at walking speed; 2–3 identical facings per SKU, plus back-stock depth, make a shelf read as "in stock". "1 + 3" case-plus-three is the classic allocation.
- **Color breaks** — separate similar colors so flavors are distinguishable and colorblind shoppers can shop; alternate warm/cool blocks.
- **Shelf talkers** — handwritten price tags at the shelf edge; end caps carry a sign, 2–4 featured SKUs, multiple facings and repeated items.

Applied in `market.js`:
- Cereal aisle: six-brand blocks with alternating warm/cool order, four-size ladder, two facings per SKU, extra back-stock depth on low shelves, price talkers every block, stacked promotional endcap with SALE sign.
- Pantry aisle: explicit three-level planogram (milk/oil low, cans/jars at hand level, bread high), three facings per block, color-blocked cans/jars, price talkers.

## IP guardrail
All brand names on packages are original or generic ("Holey O's", "Cran Whims", "Tomato", "Milk") — no third-party trademarks.
