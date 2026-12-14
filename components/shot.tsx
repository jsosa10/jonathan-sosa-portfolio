import Image from "next/image";
import type { Shot } from "@/content/work";

// A screenshot in a thin frame with its caption.
export function ShotFrame({
  shot,
  priority = false,
  sizes = "(min-width: 72rem) 52rem, 100vw",
}: {
  shot: Shot;
  priority?: boolean;
  sizes?: string;
}) {
  const phone = shot.kind === "phone";
  return (
    <figure className={phone ? "w-full max-w-[16.5rem]" : "w-full"}>
      <div
        className={
          phone
            ? "overflow-hidden rounded-[1.6rem] border border-line bg-mist"
            : "overflow-hidden rounded-xl border border-line bg-mist"
        }
      >
        <Image
          src={shot.src}
          alt={shot.alt}
          width={phone ? 780 : 1920}
          height={phone ? 1688 : 1200}
          sizes={phone ? "16.5rem" : sizes}
          priority={priority}
          className="h-auto w-full"
        />
      </div>
      <figcaption className="mt-3 text-sm text-muted">{shot.caption}</figcaption>
    </figure>
  );
}
