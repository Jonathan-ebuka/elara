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

## Adding photos

1. Put image files in `public/images/`.
2. Add them to the `gallery` array in `src/content/site.ts`:

```ts
export const gallery: GalleryImage[] = [
  { src: "/images/treatment-room.jpg", alt: "Treatment room with soft lighting" },
];
```
