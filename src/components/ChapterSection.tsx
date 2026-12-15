import { MotionIn } from "@/components/MotionIn";
import { PhotoFrame } from "@/components/PhotoSurface";
import { useLightbox } from "@/components/Lightbox";
import type { Chapter } from "@/data/story";
import { photos } from "@/data/photos";

function ChapterLabel({ chapter }: { chapter: Chapter }) {
  return <div className="chapter-label"><span />{chapter.stop}{chapter.altitude && ` · ${chapter.altitude}`}</div>;
}

function ChapterProse({ chapter }: { chapter: Chapter }) {
  return <div className="chapter-prose">{chapter.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>;
}

function ChapterPhotos({ chapter, from = 0 }: { chapter: Chapter; from?: number }) {
  const { openPhoto } = useLightbox();
  const group = photos.filter((photo) => photo.chapter === chapter.number);
  return (
    <div className="chapter-gallery">
      {group.slice(from).map((photo) => <PhotoFrame key={photo.id} photo={photo} onOpen={() => openPhoto(photo.id, group)} />)}
    </div>
  );
}

export function ChapterSection({ chapter }: { chapter: Chapter }) {
  const { openPhoto } = useLightbox();
  const group = photos.filter((photo) => photo.chapter === chapter.number);
  const lead = group[0]!;
  const layout = chapter.number % 4;

  if (layout === 1) {
    return (
      <section id={`chapter-${chapter.number}`} data-chapter={chapter.number} className="chapter-section" aria-labelledby={`chapter-title-${chapter.number}`}>
        <MotionIn>
          <div className="section-wrap-wide">
            <div className="chapter-layout-cover">
              <PhotoFrame photo={lead} className="chapter-opening-photo" parallax showMeta={false} onOpen={() => openPhoto(lead.id, group)} />
              <div className="chapter-cover-text">
                <ChapterLabel chapter={chapter} />
                <h2 className="section-title" id={`chapter-title-${chapter.number}`}>{chapter.title}</h2>
                <ChapterProse chapter={chapter} />
              </div>
            </div>
            <ChapterPhotos chapter={chapter} from={1} />
          </div>
        </MotionIn>
      </section>
    );
  }

  if (layout === 2) {
    return (
      <section id={`chapter-${chapter.number}`} data-chapter={chapter.number} className="chapter-section" aria-labelledby={`chapter-title-${chapter.number}`}>
        <MotionIn>
          <div className="section-wrap">
            <div className="chapter-side-layout">
              <div><ChapterLabel chapter={chapter} /><h2 id={`chapter-title-${chapter.number}`} className="section-title">{chapter.title}</h2><ChapterProse chapter={chapter} /></div>
              <PhotoFrame photo={lead} className="chapter-lead-photo" onOpen={() => openPhoto(lead.id, group)} />
            </div>
            <ChapterPhotos chapter={chapter} from={1} />
          </div>
        </MotionIn>
      </section>
    );
  }

  if (layout === 3) {
    return (
      <section id={`chapter-${chapter.number}`} data-chapter={chapter.number} className="chapter-section" aria-labelledby={`chapter-title-${chapter.number}`}>
        <MotionIn>
          <div className="section-wrap">
            <div className="chapter-heading"><ChapterLabel chapter={chapter} /><h2 id={`chapter-title-${chapter.number}`} className="section-title">{chapter.title}</h2></div>
            <div className="chapter-collage-layout">
              <div className="photo-collage">{group.map((photo) => <PhotoFrame key={photo.id} photo={photo} showMeta={false} onOpen={() => openPhoto(photo.id, group)} />)}</div>
              <ChapterProse chapter={chapter} />
            </div>
            {group.map((photo) => <p className="hand-caption" key={photo.id}>{photo.caption}</p>)}
          </div>
        </MotionIn>
      </section>
    );
  }

  return (
    <section id={`chapter-${chapter.number}`} data-chapter={chapter.number} className="chapter-section" aria-labelledby={`chapter-title-${chapter.number}`}>
      <MotionIn>
        <div className="section-wrap">
          <div className="chapter-quote-layout">
            <div><ChapterLabel chapter={chapter} /><h2 id={`chapter-title-${chapter.number}`} className="section-title">{chapter.title}</h2></div>
            <blockquote className="chapter-pullquote">{chapter.paragraphs[0]?.split(". ")[0]}.</blockquote>
          </div>
          <ChapterProse chapter={chapter} />
          <ChapterPhotos chapter={chapter} />
        </div>
      </MotionIn>
    </section>
  );
}

export function ChapterDivider() {
  return (
    <svg className="chapter-divider" viewBox="0 0 1160 32" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 21h174l15-8 14 15 16-15 14 8h174l16-8 14 15 15-15 15 8h174l15-8 15 15 15-15 15 8h174l16-8 14 15 15-15 16 8h174" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
