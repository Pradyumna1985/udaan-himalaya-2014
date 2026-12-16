import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { MountainFallback } from "@/components/MountainFallback";
import { NameTags } from "@/components/NameTags";
import { cn } from "@/lib/utils";
import { photos, photoForChapter } from "@/data/photos";

const heroPhoto = photos.find((photo) => photo.id === "04-sangla-snow-mountain") ?? photoForChapter(4);
const heroPhotoSrc = `${import.meta.env.BASE_URL}photos/${heroPhoto.file}`;

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 110]);

  return (
    <section className="hero" ref={heroRef} aria-labelledby="hero-title">
      <MountainFallback />
      {!failed && <div className="hero-photo-backdrop" style={{ backgroundImage: `url("${heroPhotoSrc}")` }} aria-hidden="true" />}
      {!failed && <motion.img className={`hero-photo${loaded ? " is-loaded" : ""}`} style={{ y: reduced ? 0 : y }} src={heroPhotoSrc} alt={heroPhoto.alt} fetchPriority="high" onLoad={() => setLoaded(true)} onError={() => setFailed(true)} />}
      <div className="hero-wash" />
      <div className="hero-content">
        <p className="hero-date">A travel journal · November 2014</p>
        <h1 id="hero-title" className="hero-title">Udaan</h1>
        <p className="hero-subtitle">Seven friends, one November in the Himalayas, 2014.</p>
        <p className="hero-route">HOWRAH · KALKA · SHIMLA · KINNAUR · SHIMLA · KALKA</p>
        <NameTags />
        <div className="hero-actions">
          <Link to="/story" className={cn(buttonVariants({ variant: "default" }), "group")}>
            Read the story <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link to="/gallery" className={buttonVariants({ variant: "secondary" })}>See the photographs</Link>
        </div>
      </div>
      <a className="hero-scroll" href="#journey" aria-label="Scroll to the journey"><span>Scroll</span><span className="hero-scroll-line"><ArrowDown size={10} className="sr-only" /></span></a>
    </section>
  );
}
