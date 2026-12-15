import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type PropsWithChildren } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Photo } from "@/data/photos";
import { photos } from "@/data/photos";
import { chapters } from "@/data/story";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PhotoSurface } from "@/components/PhotoSurface";

type LightboxContextValue = { openPhoto: (photoId: string, collection?: Photo[]) => void };
const LightboxContext = createContext<LightboxContextValue | null>(null);

export function useLightbox() {
  const context = useContext(LightboxContext);
  if (!context) throw new Error("useLightbox must be used inside LightboxProvider");
  return context;
}

export function LightboxProvider({ children }: PropsWithChildren) {
  const [collection, setCollection] = useState<Photo[]>(photos);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const touchStart = useRef<number | null>(null);
  const current = collection[index];

  const openPhoto = useCallback((photoId: string, chosen = photos) => {
    const list = chosen.length ? chosen : photos;
    const foundIndex = list.findIndex((photo) => photo.id === photoId);
    setCollection(list);
    setIndex(Math.max(0, foundIndex));
    setOpen(true);
  }, []);
  const previous = useCallback(() => setIndex((value) => (value - 1 + collection.length) % collection.length), [collection.length]);
  const next = useCallback(() => setIndex((value) => (value + 1) % collection.length), [collection.length]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") { event.preventDefault(); previous(); }
      if (event.key === "ArrowRight") { event.preventDefault(); next(); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, previous, next]);

  const context = useMemo(() => ({ openPhoto }), [openPhoto]);

  return (
    <LightboxContext.Provider value={context}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        {current && (
          <DialogContent className="lightbox-content" onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }} onTouchEnd={(event) => {
            const end = event.changedTouches[0]?.clientX;
            if (touchStart.current !== null && end !== undefined && Math.abs(end - touchStart.current) > 55) (end < touchStart.current ? next : previous)();
            touchStart.current = null;
          }}>
            <DialogTitle className="sr-only">{current.caption}</DialogTitle>
            <DialogDescription className="sr-only">{current.alt}</DialogDescription>
            <div className="lightbox-stage">
              <PhotoSurface photo={current} fit="contain" eager />
              {collection.length > 1 && <Button size="icon" variant="secondary" className="lightbox-nav prev" aria-label="Previous photograph" onClick={previous}><ChevronLeft size={20} /></Button>}
              {collection.length > 1 && <Button size="icon" variant="secondary" className="lightbox-nav next" aria-label="Next photograph" onClick={next}><ChevronRight size={20} /></Button>}
            </div>
            <div className="lightbox-caption">
              <div><h2>{current.caption}</h2><p>{chapters[current.chapter - 1]?.title} · Chapter {current.chapter}</p></div>
              {collection.length > 1 && <span className="route-count">{String(index + 1).padStart(2, "0")} / {String(collection.length).padStart(2, "0")}</span>}
            </div>
            {current.credit && <p className="lightbox-credit">Photo: {current.credit}{current.source === "stock" ? " · Stock photo" : ""}</p>}
          </DialogContent>
        )}
      </Dialog>
    </LightboxContext.Provider>
  );
}
