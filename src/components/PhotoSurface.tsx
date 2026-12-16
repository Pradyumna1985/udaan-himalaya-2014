import { useRef, useState, type CSSProperties } from "react";
import { Mountain } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { Photo } from "@/data/photos";
import { cn } from "@/lib/utils";

type PhotoSurfaceProps = {
  photo: Photo;
  className?: string;
  fit?: "cover" | "contain";
  eager?: boolean;
};

function ParallaxSurface({ photo, fit }: { photo: Photo; fit: "cover" | "contain" }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  return <motion.span className="parallax-layer" ref={ref} style={{ y: reduced ? 0 : y }}><PhotoSurface photo={photo} fit={fit} eager /></motion.span>;
}

export function PhotoSurface({ photo, className, fit = "cover", eager = false }: PhotoSurfaceProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <span className={cn("photo-surface", className)} style={{ "--photo-ratio": `${photo.width} / ${photo.height}`, "--photo-background": `url("${import.meta.env.BASE_URL}photos/${photo.file}")` } as CSSProperties}>
      {!loaded && (
        <span className="photo-placeholder" aria-hidden="true">
          <Mountain size={35} strokeWidth={1.1} />
          <span className="photo-placeholder-caption">{photo.caption}</span>
          <span className="photo-placeholder-file">Add photo: {photo.file}</span>
        </span>
      )}
      {!failed && (
        <img
          src={`${import.meta.env.BASE_URL}photos/${photo.file}`}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          className={cn("photo-image", loaded && "is-loaded")}
          style={{ objectFit: fit }}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
      {photo.source === "stock" && <span className="stock-badge">Stock photo</span>}
    </span>
  );
}

export function PhotoFrame({ photo, className, onOpen, showMeta = true, fit = "cover", parallax = false }: PhotoSurfaceProps & { onOpen?: () => void; showMeta?: boolean; parallax?: boolean }) {
  const surface = parallax ? <ParallaxSurface photo={photo} fit={fit} /> : <PhotoSurface photo={photo} fit={fit} className="photo-surface-inner" />;
  return (
    <figure className={cn("photo-frame", className)}>
      {onOpen ? <button className="photo-button" onClick={onOpen} aria-label={`Open photograph: ${photo.caption}`}>{surface}</button> : surface}
      {showMeta && <figcaption className="hand-caption">{photo.caption}</figcaption>}
    </figure>
  );
}

export const PhotoCard = PhotoFrame;
