# Stay Karak: image prompt pack

Two scenes for the before/after reveal on the homepage. Generate the **after** (Stay Karak shop) first, then **edit that same image** into the **before** (roadside cafeteria), so the framing lines up exactly.

**Tool:** the final scenes were made with ChatGPT image generation. The prompts also work in Gemini (Nano Banana).
**Format:** landscape **3:2**. Ask for it in the prompt and pick the 3:2 option if the app offers one.
**Save to:** `art-source/` in this project as `after-01.png`, `before-01.png` and so on. Keep the best one of each.

---

## 0. Style reference (do this first)

Take a screenshot of the homepage hero cup (the "KARAK!" sticker cup) and upload it with Prompt 1. Add this line to the start of the prompt:

> Match the drawing style of the attached cup exactly: same line thickness, sticker edge, halftone dots and colours.

---

## Style block (paste at the end of every prompt)

> Style: hand-drawn marker doodle illustration in a sticker style. Thick, confident dark brown marker outlines (#5A3219) with slightly wobbly, imperfect hand-drawn lines and rounded ends, like a thick felt-tip marker. Every main object has an off-white sticker border (#FBF4EA) with a thin brown outline around it. Flat colour only, using exactly these colours: warm milk cream background (#F3E6D3), dark karak brown (#5A3219) for all lines, saffron yellow (#E3A72F) as the only accent colour, off-white (#FBF4EA) for light surfaces, and a milky caramel tea colour (#A57B42) only for tea. Shading is done only with small brown halftone dots and short hatching marks, never gradients. Playful details: small drips, short spark lines, little five-point stars, chunky hand-lettered signs. The feeling is a hand-painted Dubai roadside cafeteria sign crossed with a sticker sheet. Front-on, flat, slightly naive perspective. No gradients, no 3D rendering, no realistic lighting, no photographic textures, no extra colours, no people, no extra text or watermarks.

---

## Prompt 1: the after scene (Stay Karak shop)

> A wide 3:2 landscape illustration of a single small shopfront seen straight on at eye level, centred and roughly symmetrical. It is a modern karak tea shop called "Stay Karak", with the name painted on the wall above the awning in a soft, rounded italic serif, followed by a small saffron dot. A saffron-and-cream striped awning with a scalloped bottom edge. A large shop window showing a counter with stacked paper cups that have saffron bands, two hanging pendant lamps and a small menu board. A door on the right with a round window. Two potted plants in saffron pots beside the door. A small hand-painted "Drive-thru →" sign on a post. A boxy vintage sedan parked at the kerb on the left, facing right. A flat roof with one small AC unit. A clean pavement line along the bottom. A sunny afternoon sky with a round saffron sun and a few doodle stars. Keep the building, sign and car inside the central 70% of the width, with calm empty margins on both sides, so the image can also be cropped to a tall 4:5 portrait without losing anything important.
>
> *(paste the style block here)*

**What to check before moving on:** thick outlines everywhere, sticker borders around the main objects, only the palette colours, and the car fully inside the frame.

---

## Prompt 2: edit into the before scene (roadside cafeteria)

Upload the best after image, then send:

> Edit this image. Keep exactly the same camera angle, framing, building shape and size, car position and drawing style, and the same thick marker outlines, sticker borders and halftone shading. Turn the shop into a classic Dubai roadside cafeteria late at night. Replace the "Stay Karak" sign with a bright saffron lightbox sign reading "CAFETERIA" in bold, blocky, slightly uneven hand-painted capitals. Add a long fluorescent tube light under the sign. Replace the big window and door with a wide roll-up shutter opening showing a steel counter, a big dented kettle with steam, a stack of small paper cups and a handwritten board reading "KARAK · TEA · SANDWICH". Put two plastic chairs on the pavement on the right. Add a few scribbles and stains on the walls. Make the sky night, with a crescent moon and small stars. Remove the awning, plants and drive-thru sign. Same colours only: cream, karak brown, saffron, off-white and caramel tea. No gradients, no realistic lighting, no people.

---

## Fix-up prompts (if a result drifts)

| Problem | Send this |
|---|---|
| Extra colours crept in | "Recolour using only cream #F3E6D3, brown #5A3219, saffron #E3A72F, off-white #FBF4EA and tea #A57B42. Remove every other colour." |
| Looks smooth or 3D | "Make it flat: remove all gradients and soft shading, and use only brown halftone dots for shadows." |
| Lines too thin or neat | "Make every outline a thick, slightly wobbly dark brown marker line, about twice as thick." |
| No sticker look | "Add an off-white sticker border with a thin brown outline around the building, the car and the sign." |
| Framing moved (before vs after) | "Keep the building, sign and car in exactly the same positions and sizes as the original image." |
| Wrong or garbled text | Ignore it. Sign text gets replaced during vector cleanup. |

---

## After generating

1. Save the originals in `art-source/`.
2. They're used as WebP images rather than traced to vectors: tracing would turn the halftone dots into thousands of shapes. Each scene ships in two sizes (`public/scenes/*.webp` and `*-800.webp`).
3. The cafeteria's tube light gets a CSS glow that buzzes, and the two scenes are wiped between on scroll.
4. Credit line: *"Street scenes generated with ChatGPT and art-directed by Suryansh; every other illustration drawn in code."*
