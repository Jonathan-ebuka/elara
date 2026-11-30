import { site } from "@/content/site";
import { Monogram } from "./Monogram";

export function InvitationBand() {
  return (
    <section className="bg-umber px-5 py-20 text-center text-cream sm:px-8 sm:py-24">
      <div className="mx-auto flex max-w-5xl flex-col items-center">
        <Monogram size={36} className="brightness-0 invert" />
        <p className="mt-8 text-4xl leading-[0.95] font-bold tracking-[-0.035em] uppercase sm:text-6xl">
          {site.invitation}
        </p>
      </div>
    </section>
  );
}
