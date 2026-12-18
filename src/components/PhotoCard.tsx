import Image from "next/image";
import type { CSSProperties } from "react";
import type { Portrait } from "@/data/site";

/**
 * A small analog print taped onto the page: cream frame, ink border,
 * red tape, full-colour photo.
 */
export function PhotoCard({ portrait, width = 180 }: { portrait: Portrait; width?: number }) {
  return (
    <figure className="photo-card" style={{ "--card-w": `${width}px` } as CSSProperties}>
      <span className="tape" aria-hidden />
      <div className="photo">
        {portrait.image ? (
          <Image
            src={portrait.image.src}
            width={portrait.image.width}
            height={portrait.image.height}
            alt={portrait.alt}
            sizes={`${width + 20}px`}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <span className="meta grid h-full place-items-center">Photo</span>
        )}
      </div>
    </figure>
  );
}
