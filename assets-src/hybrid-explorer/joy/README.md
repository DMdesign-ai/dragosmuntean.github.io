# Hybrid Explorer hero, version 2 ("joy")

Images for `src/components/race/HeroShoes.astro`, made with Nano Banana 3
(`gemini-nano-banana-3`) using `../gen.py`. The shoes are invented: no logos,
no sole pods, nothing from On's product line.

| Image | Prompt | Reference | Options |
| --- | --- | --- | --- |
| trail (base for the parts) | trail.txt | none | 2K, 4:3, transparent |
| trail-laces, -upper, -insole, -rfid, -midsole, -outsole | matching .txt | trail.png | 2K, 4:3, transparent |
| tennis | tennis.txt | trail.png | 2K, 4:3, transparent |
| lifestyle | lifestyle.txt | trail.png | 2K, 4:3, transparent |
| far (the whole scene, softened) | scene.txt | none | 2K, 16:9, opaque |
| mid (valley and lake) | mid.txt | scene.png | 2K, 16:9, transparent |
| near (meadow) | near.txt | scene.png | 2K, 16:9, transparent |
| store base (lit footprints, first pass) | store-wide.txt, store-tall.txt | none | 2K, 16:9 and 9:16, opaque |
| store with shoes (footprints redrawn under each sole) | store-shoes.txt | the base, trail.png, tennis.png, lifestyle.png | same |
| store-wide-lit, store-tall-lit (shoes removed) | store-empty.txt | store with shoes | same |
| store-wide, store-tall (footprints unlit) | store-unlit.txt | store-*-lit | same |
| store-shoe-0..2-wide/-tall (shoes cut out, same framing) | store-shoes-only.txt | store with shoes | same, transparent |

Shoe images share one crop box (x 200 to 2140, y 290 to 1500 of the
2336 x 1752 renders), so the parts stack back into the shoe exactly; they are
exported 1200 px wide. The far layer is the full scene with a 2.5 px blur, so
whatever the nearer layers uncover as they move is the right content. The
near layer gets a 5 px blur (it is close to the camera). A generated
"far only" layer did not match the scene and is not used.

The store shoes come from the same photo as the footprints, so each sole sits
on its own footprint by construction. All store images keep one framing (mean
pixel difference outside the shoes and footprints about 1.2/255). `PADS` in the
component holds each footprint's box (from lit minus unlit) and each shoe's
crop box (from the shoes-only image), as fractions of the frame. Crops are kept
at full resolution. If the store images are regenerated, measure again.
