import type { Service } from "@/content/site";
import { slug } from "@/lib/slug";
import { ServiceIllustration } from "./ServiceIllustration";

/** Grey-green menu card: number and category, a line drawing, then the service. */
export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <article
      id={slug(service.name)}
      className="group flex scroll-mt-24 flex-col rounded-[10px] bg-[#dfe4dc] p-6 text-[#2f352e] transition-[transform,box-shadow,background-color] duration-500 ease-out hover:-translate-y-1.5 hover:bg-[#d7ddd3] hover:shadow-[0_18px_40px_rgba(47,53,46,0.12)] sm:p-7"
    >
      <p className="flex justify-between text-[12px] font-medium uppercase">
        <span>({String(index + 1).padStart(2, "0")})</span>
        <span>{service.category}</span>
      </p>
      <ServiceIllustration kind={service.illustration} className="mx-auto my-8 w-4/5 text-[#3d463c] transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
      <div className="mt-auto">
        <h2 className="text-[17px] font-semibold tracking-[-0.01em]">{service.name}</h2>
        <p className="mt-2 text-[14px] leading-[1.6] text-[#2f352e]/80">{service.description}</p>
        {(service.duration || service.price) && (
          <p className="mt-4 text-[12px] font-medium uppercase">
            {[service.duration, service.price].filter(Boolean).join(" · ")}
          </p>
        )}
      </div>
    </article>
  );
}
