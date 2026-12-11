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
| store-wide, store-tall (lit, to measure the pads) | store-wide.txt, store-tall.txt | none | 2K, 16:9 and 9:16, opaque |
| store-wide, store-tall (unlit, used on the site) | store-unlit.txt | the lit store | same |

Shoe images share one crop box (x 200 to 2140, y 290 to 1500 of the
2336 x 1752 renders), so the parts stack back into the shoe exactly; they are
exported 1200 px wide. The far layer is the full scene with a 2.5 px blur, so
whatever the nearer layers uncover as they move is the right content. The
near layer gets a 5 px blur (it is close to the camera). A generated
"far only" layer did not match the scene and is not used.

The pads' centres and widths in the store photos (`PADS` in the component)
were measured from the lit versions by finding the lime areas; the unlit
edits keep the same framing (mean pixel difference outside the pads 1.6/255).
If the store images are regenerated, measure again.
