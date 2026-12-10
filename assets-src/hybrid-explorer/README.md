# Hybrid Explorer hero images

Made with Nano Banana 3 (`gemini-nano-banana-3`) for the mood scene at the
top of the case study (`src/components/race/HeroShoes.astro`). The shoes are
invented: no logos, nothing from On's product line.

| Image | Prompt | Reference | Options |
| --- | --- | --- | --- |
| trail (base for the parts) | trail.txt | none | 2K, 16:9, transparent |
| tennis | tennis.txt | trail.png | 2K, 16:9, transparent |
| lifestyle | lifestyle.txt | trail.png | 2K, 16:9, transparent |
| trail-upper, trail-midsole, trail-midsole-rfid, trail-outsole | matching .txt | trail.png | 2K, 16:9, transparent |
| granite | granite-wide.txt | none | 2K, 16:9, opaque |
| granite-tall (phones) | granite-tall.txt | none | 2K, 9:16, opaque |

Run from the repo root, e.g.
`python3 assets-src/hybrid-explorer/gen.py trail-upper assets-src/hybrid-explorer/trail-upper.txt --ref assets-src/hybrid-explorer/trail.png`

Shoe images are cropped to one shared box (so the parts stack back into the
whole shoe exactly), cropped to one box (x 181 to 2540, y 222 to 1310 of the 2720 × 1530 renders), scaled to 1000 px wide and saved as WebP in
`public/images/projects/hybrid-explorer/`. The granite backgrounds get a depth blur before export: everything above the
slab is blurred (width / 240), fading to sharp over 6% of the height at the
slab edge (69% down on the wide one, 70% on the tall one). The 2K PNGs are not committed.
