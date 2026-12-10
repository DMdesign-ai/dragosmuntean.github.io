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
| alps | alps.txt | none | 2K, 21:9, opaque |
| alps-grass | alps-grass.txt | none | 2K, 21:9, transparent |

Run from the repo root, e.g.
`python3 assets-src/hybrid-explorer/gen.py trail-upper assets-src/hybrid-explorer/trail-upper.txt --ref assets-src/hybrid-explorer/trail.png`

Shoe images are cropped to one shared box (so the parts stack back into the
whole shoe exactly), scaled to 1000 px wide and saved as WebP in
`public/images/projects/hybrid-explorer/`. The alps are blurred before export
(7 px, grass 3 px), which keeps them small. The 2K PNGs are not committed.
