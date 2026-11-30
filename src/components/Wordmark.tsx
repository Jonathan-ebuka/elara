/** "ELARA / HAUS" lockup, set in type until a logo file is supplied. */
export function Wordmark({ large = false }: { large?: boolean }) {
  return (
    <span className="inline-flex flex-col items-center leading-none">
      <span
        className={`font-serif font-medium uppercase ${
          large ? "text-7xl tracking-[0.08em] sm:text-9xl" : "text-2xl tracking-[0.12em]"
        }`}
      >
        Elara
      </span>
      <span
        className={`uppercase ${
          large
            ? "mt-4 pl-[0.6em] text-base tracking-[0.6em] sm:text-xl"
            : "mt-1 pl-[0.5em] text-[0.55rem] tracking-[0.5em]"
        }`}
      >
        Haus
      </span>
    </span>
  );
}
