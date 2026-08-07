import { useState } from "react";
import type { ImgHTMLAttributes } from "react";

interface ImgProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  /** Classes applied to the wrapper (controls layout/rounding). */
  className?: string;
  /** Extra classes for the img itself. */
  imgClassName?: string;
  /** Background shown while loading / if the image fails. */
  fallbackClassName?: string;
}

/**
 * Remote image with a graceful degradation path: while loading and if the
 * request ever fails, the wrapper's background (a navy gradient) shows
 * instead of a broken-image icon. Alt text is always provided.
 */
export function Img({ src, alt, className = "", imgClassName = "", fallbackClassName = "", ...rest }: ImgProps) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`relative overflow-hidden bg-navy-900 ${className}`} role="img" aria-label={alt}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
          {...rest}
        />
      ) : null}
      {failed ? <div className={`absolute inset-0 ${fallbackClassName || "bg-gradient-to-br from-navy-800 to-navy-950"}`} /> : null}
    </div>
  );
}
