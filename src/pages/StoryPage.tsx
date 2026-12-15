import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { chapters, finalLine, foodEntries, songPassage } from "@/data/story";
import { SONG_NAME } from "@/data/site";
import { photos, photoForChapter } from "@/data/photos";
import { ChapterDivider, ChapterSection } from "@/components/ChapterSection";
import { RouteBar } from "@/components/RouteBar";
import { MotionIn } from "@/components/MotionIn";
import { PhotoSurface } from "@/components/PhotoSurface";
import { useLightbox } from "@/components/Lightbox";

export default function StoryPage() {
  const location = useLocation();
  const { openPhoto } = useLightbox();

  useEffect(() => {
    const chapter = new URLSearchParams(location.search).get("chapter");
    if (!chapter) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(`chapter-${chapter}`);
      if (target) target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    }, 90);
    return () => window.clearTimeout(timer);
  }, [location.search]);

  return (
    <main>
      <div className="story-intro section-wrap">
        <MotionIn><p className="section-kicker">A travel journal · November 2014</p><h1 className="section-title">The story</h1></MotionIn>
      </div>
      <RouteBar />
      <div className="story-main">
        {chapters.map((chapter, index) => <div key={chapter.number}><ChapterSection chapter={chapter} />{index < chapters.length - 1 && <ChapterDivider />}</div>)}
      </div>
      <section className="food-section" aria-labelledby="food-title">
        <div className="section-wrap">
          <MotionIn><h2 className="section-title" id="food-title">On the plate</h2></MotionIn>
          <div className="food-grid">
            {foodEntries.map((entry, index) => {
              const chapter = [2, 4, 5][index]!;
              const photo = photos.find((item) => item.id === ["02-chole-bhature", "04-road-to-sangla", "05-chitkul-lunch"][index]) ?? photoForChapter(chapter);
              return (
                <article className="food-card" key={entry.name}>
                  <button className="photo-button" aria-label={`Open photograph of ${entry.name}`} onClick={() => openPhoto(photo.id, [photo])}>
                    <div className="food-photo"><PhotoSurface photo={photo} /></div>
                  </button>
                  <h3>{entry.name}</h3><p>{entry.description}</p><small>{entry.place}</small>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="song-section" aria-labelledby="song-title">
        <div className="song-inner">
          <MotionIn>
            <h2 className="section-title" id="song-title" style={{ marginInline: "auto" }}>The song of the journey</h2>
            <p className="song-copy">{songPassage}</p>
            <p className="song-name">{SONG_NAME || "add the song's name"}</p>
          </MotionIn>
        </div>
      </section>
      <p className="final-line">{finalLine}</p>
    </main>
  );
}
