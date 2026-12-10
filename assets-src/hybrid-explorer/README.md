# Hybrid Explorer scene images

Made with Nano Banana 3 (`gemini-nano-banana-3`) for the scroll scene in
`src/components/race/graphics/ShoeTable.astro`. The shoes are invented: no
logos, nothing from On's product line.

| Image | Prompt | Reference | Options |
| --- | --- | --- | --- |
| trail | trail.txt | none | 2K, 16:9, transparent |
| tennis | tennis.txt | trail.png | 2K, 16:9, transparent |
| lifestyle | lifestyle.txt | trail.png | 2K, 16:9, transparent |
| trail-rfid | trail-rfid.txt | trail.png | 2K, 16:9, transparent |
| trail-styled | trail-styled.txt | trail.png | 2K, 3:4, opaque |

The four shoes are cropped to one shared box (so they line up and the RFID
version fades over the plain one exactly), scaled to 1000 px wide and saved as
WebP in `public/images/projects/hybrid-explorer/`. The 2K PNGs are not committed.
