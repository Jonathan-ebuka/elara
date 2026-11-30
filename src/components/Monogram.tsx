import Image from "next/image";

/** The Elara clover mark, used as a quiet divider like on the brand's own cards. */
export function Monogram({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <Image
      src="/images/monogram.png"
      alt=""
      width={554}
      height={536}
      style={{ width: size, height: "auto" }}
      className={className}
    />
  );
}
