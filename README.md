# Stay Karak

**Live: [stay-karak.vercel.app](https://stay-karak.vercel.app)**

A concept brand and one-page website for a Dubai karak tea chain. It takes the roadside cafeteria karak people grew up on and gives it a proper address. **Concept project, not a real business.**

Naming, positioning, identity, illustration art direction, design and front-end build by Suryansh Rampal.

## Identity

- **Colours:** milk `#F3E6D3`, karak `#5A3219`, saffron `#E3A72F`
- **Type:** Fraunces (using its soft and "wonky" axes) with IBM Plex Sans; Permanent Marker only for sticker tags and prices
- **Illustration:** thick marker doodles with sticker edges, halftone dots and a doodle wallpaper, mostly drawn as inline SVG in code

## Motion

Kept to a few moments, all scroll-driven and all with a reduced-motion version:

- **Title:** switches on like a cafeteria lightbox sign, with one buzzing letter
- **The pour:** a glass skids in, a kettle drops and pours, and the glass fills as you scroll
- **The reveal:** a roadside cafeteria at night wipes into the Stay Karak shop
- **The menu:** drinks slide sideways
- **Footer:** the wordmark is signed in marker

## Stack

[Vite](https://vite.dev), [GSAP](https://gsap.com) (ScrollTrigger, SplitText) and [Lenis](https://lenis.darkroom.engineering) for smooth scroll. Fonts are self-hosted with Fontsource. Deployed on Vercel.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Credits

The two street scenes (`public/scenes/`) were generated with ChatGPT from prompts in [PROMPTS.md](PROMPTS.md) and art-directed by me; the originals are in `art-source/`. Every other illustration is drawn in code.
