import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { ElevationProfile } from "@/components/ElevationProfile";
import { MotionIn } from "@/components/MotionIn";
import { PhotoSurface } from "@/components/PhotoSurface";
import { chapters, journeyTeaser, routeIntro } from "@/data/story";
import { photos } from "@/data/photos";

export default function LandingPage() {
  return (
    <main>
      <Hero />
      <section className="teaser-section section-wrap" id="journey">
        <MotionIn>
          <p className="section-kicker" style={{ justifyContent: "center" }}>The journey</p>
          <p className="teaser-copy">{journeyTeaser}</p>
        </MotionIn>
      </section>

      <section className="route-section" aria-labelledby="route-heading">
        <div className="section-wrap">
          <MotionIn>
            <p className="section-kicker">The way up</p>
            <h2 className="section-title" id="route-heading">The little train that climbs the sky.</h2>
            <p className="section-intro">{routeIntro}</p>
          </MotionIn>
          <ElevationProfile />
        </div>
      </section>

      <section className="chapter-strip-section" aria-labelledby="chapters-heading">
        <div className="section-wrap-wide">
          <MotionIn>
            <p className="section-kicker">Nine chapters</p>
            <h2 className="section-title" id="chapters-heading">The journey ended there, but not the memory.</h2>
          </MotionIn>
        </div>
        <div className="chapter-strip" aria-label="Journey chapters">
          {chapters.map((chapter) => {
            const photo = photos.find((item) => item.chapter === chapter.number)!;
            return (
              <Link key={chapter.number} to={`/story?chapter=${chapter.number}`} className="strip-card">
                <div className="strip-photo">
                  <PhotoSurface photo={photo} />
                  <span className="strip-index">0{chapter.number} / 09</span>
                </div>
                <h3 className="strip-title">{chapter.title}</h3>
                <p className="strip-caption">{chapter.stop}</p>
              </Link>
            );
          })}
        </div>
        <div className="section-wrap-wide" style={{ marginTop: ".6rem" }}>
          <Link to="/story" className="inline-flex items-center gap-2 text-sm text-primary underline-offset-4 hover:underline">Read the whole journey <ArrowRight size={15} /></Link>
        </div>
      </section>

      <section className="closing-quote" aria-label="A memory of the journey">
        <blockquote>“Even now, if I close my eyes I can hear the toy train's whistle, the river beside the road and seven voices singing the same song.”</blockquote>
        <cite>Pradyumna · Udaan</cite>
      </section>
    </main>
  );
}
