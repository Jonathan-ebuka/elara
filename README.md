# Elara Haus

Website for [Elara Haus](https://www.instagram.com/_elarahaus_/), an aesthetics, beauty, movement and wellness space in Lekki, Lagos. Built with Next.js (App Router), TypeScript and Tailwind CSS.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Editing content

All copy lives in `src/content/site.ts` — tagline, about text, the services menu, visit details and the gallery list. The wording comes from the brand's Instagram posts. Services accept optional `duration` and `price` fields.

## Scroll sequence

The home page's gallery is a scroll-driven sequence built with GSAP ScrollTrigger and Lenis smooth scrolling (`src/components/sequence/`):

- `Gallery` — images in three depth layers that scroll at different speeds around the centred title.
- `ZoomTransition` — one photo opens up to fill the screen while the others fly outward.
- `PinnedValues` — the three values stepped through over that photo.
- `GallerySequence` — pins the stage and runs all three on one scrubbed timeline. Visitors who prefer reduced motion get `StaticSequence` instead.

Every animation is tied to scroll position, so it reverses when scrolling back up.

## Adding photos

The gallery photos, the zoom photo and the hero tiles are interim crops from the brand's Instagram posts. To replace them, put new files in `public/images/` and update the paths in `src/content/site.ts`:

- `gallerySequence.images` — each entry has a position, size and depth layer; set `aspect` to the new image's width ÷ height.
- `gallerySequence.focus` — the photo the gallery zooms into. It fills the screen, so use a large one.
- `hero.tiles` — the images the headline letters turn into.
