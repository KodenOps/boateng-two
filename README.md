# Sarah Ogunwale — paper edition

A paper-cut portfolio for Sarah Ogunwale, a social media creative and editor in Lagos.
The look is cut paper: torn edges, hard shadows, cut-out letters and stickers.
The page tells her story in seven chapters.

The first portfolio lives in a separate repo. This repo is separate on purpose.

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Motion for animation
- Lenis for smooth scroll

## Run

```bash
npm install
npm run dev    # http://127.0.0.1:5174
npm run build  # typecheck + production build
```

## Theme

| Token | Value | Use |
| --- | --- | --- |
| `cream` | `#fdf3e7` | paper |
| `blush` | `#ffe1e8` | soft sheet |
| `berry` | `#e02b6b` | main accent |
| `butter` | `#ffcf5c` | highlight |
| `lilac` | `#c8b3ff` | calm accent |
| `mint` | `#a6e5c2` | fresh accent |
| `plum` | `#3a1240` | dark paper |

Fonts: Fraunces (display), Inter (body), Caveat (hand notes).

## Structure

```text
src/
  App.tsx                 page order, torn paper dividers, smooth scroll
  index.css               paper system: grain, torn edges, shadows, type
  components/
    Preloader.tsx         paper-cut loading state
    Nav.tsx               floating paper pill + scroll bar
    Hero.tsx              headline, portrait in a paper flower
    Ticker.tsx            paper marquee bands
    Story.tsx             chapter 01, the origin
    Cast.tsx              chapter 02, three brand stories
    Powers.tsx            chapter 03, services
    Numbers.tsx           chapter 04, results
    Behind.tsx            chapter 05, the person
    Hall.tsx              chapter 06, reels, results and design, with a lightbox
    Contact.tsx           chapter 07, contact and footer
    paper.tsx             sheet, torn divider, tape, flower, stars
    interactive.tsx       magnetic buttons, tilt, paper burst, cursor
  lib/data.ts             all copy and numbers
  lib/hall.ts             the hall of fame: 22 frames and their stories
  assets/reels/           7 reels, 540px wide, with poster frames
  assets/hall/            stat snapshots and design samples from the Canva page
```

Change the copy in `src/lib/data.ts`. Change colours and paper shapes in `src/index.css`.
