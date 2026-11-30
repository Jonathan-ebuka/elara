import Image from "next/image";
import { gallery } from "@/content/site";

const placeholderTones = ["bg-sand", "bg-clay/40", "bg-sand/60", "bg-clay/25", "bg-sand", "bg-clay/40"];

export function Gallery() {
  if (gallery.length === 0) {
    return (
      <div aria-hidden className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
        {placeholderTones.map((tone, i) => (
          <div key={i} className={`aspect-[4/5] rounded-sm ${tone}`} />
        ))}
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
      {gallery.map((image) => (
        <li key={image.src} className="relative aspect-[4/5] overflow-hidden rounded-sm bg-linen">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 768px) 33vw, 50vw"
            className="object-cover"
          />
        </li>
      ))}
    </ul>
  );
}
