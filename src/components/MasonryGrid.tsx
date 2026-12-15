import { PhotoCard } from "@/components/PhotoSurface";
import { useLightbox } from "@/components/Lightbox";
import type { Photo } from "@/data/photos";

export function MasonryGrid({ items }: { items: Photo[] }) {
  const { openPhoto } = useLightbox();
  return (
    <section className="gallery-grid" aria-label={`${items.length} photographs`}>
      {items.map((photo) => <PhotoCard key={photo.id} photo={photo} onOpen={() => openPhoto(photo.id, items)} />)}
    </section>
  );
}
