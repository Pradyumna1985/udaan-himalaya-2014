import { useEffect, useState } from "react";
import { chapters } from "@/data/story";

export function RouteBar() {
  const [active, setActive] = useState(1);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));
    if (!elements.length) return;
    const observer = new IntersectionObserver((entries) => {
      const candidates = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (candidates[0]) setActive(Number((candidates[0].target as HTMLElement).dataset.chapter));
    }, { rootMargin: "-28% 0px -58% 0px", threshold: [0, .2, .45, .7] });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const chapter = chapters[active - 1] ?? chapters[0]!;
  return (
    <div className="route-bar" aria-label="Journey progress">
      <div className="route-bar-inner">
        <p className="route-current">{chapter.stop}<small>{chapter.altitude || "November 2014"}</small></p>
        <span className="route-count">CHAPTER {String(active).padStart(2, "0")} / 09</span>
      </div>
      <div className="route-bar-progress" aria-hidden="true"><span style={{ width: `${(active / chapters.length) * 100}%` }} /></div>
    </div>
  );
}
