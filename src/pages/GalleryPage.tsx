import { useMemo, useState } from "react";
import { MotionIn } from "@/components/MotionIn";
import { MasonryGrid } from "@/components/MasonryGrid";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { photos } from "@/data/photos";
import { chapters } from "@/data/story";

export default function GalleryPage() {
  const [filter, setFilter] = useState("all");
  const visiblePhotos = useMemo(() => filter === "all" ? photos : photos.filter((photo) => photo.chapter === Number(filter)), [filter]);
  return (
    <main className="section-wrap-wide">
      <header className="gallery-header">
        <MotionIn>
          <p className="section-kicker">{photos.length} places to begin</p>
          <h1 className="section-title">The photographs</h1>
          <p className="section-intro">Choose a chapter, then open any frame to look closer.</p>
        </MotionIn>
      </header>
      <div className="gallery-filters" aria-label="Filter photographs by chapter">
        <ToggleGroup type="single" value={filter} onValueChange={(value) => { if (value) setFilter(value); }} aria-label="Photograph chapter filter">
          <ToggleGroupItem value="all" aria-label="Show all photographs">All <span className="filter-count">{photos.length}</span></ToggleGroupItem>
          {chapters.map((chapter) => <ToggleGroupItem key={chapter.number} value={String(chapter.number)} aria-label={`Show chapter ${chapter.number}: ${chapter.title}`}>0{chapter.number} · {chapter.title}</ToggleGroupItem>)}
        </ToggleGroup>
      </div>
      <MasonryGrid items={visiblePhotos} />
      <p className="gallery-count route-note">Showing {visiblePhotos.length} photographs</p>
    </main>
  );
}
