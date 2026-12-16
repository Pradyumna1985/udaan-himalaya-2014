import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ROUTE_STOPS } from "@/data/site";
import { photoForChapter } from "@/data/photos";
import { routeStopLines } from "@/data/story";
import { PhotoSurface } from "@/components/PhotoSurface";

const minHeight = 656;
const maxHeight = 3450;
const points = ROUTE_STOPS.map((stop, index) => ({
  ...stop,
  x: 48 + index * 129,
  y: 264 - ((stop.height - minHeight) / (maxHeight - minHeight)) * 198,
}));
const path = points.map((point, index) => `${index === 0 ? "M" : "L"}${point.x},${point.y}`).join(" ");

export function ElevationProfile() {
  const [selected, setSelected] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const activeStop = selected === null ? null : points[selected];

  return (
    <motion.div className="route-chart" initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: reduced ? 0 : .7 }} onViewportEnter={() => document.querySelector(".route-chart")?.classList.add("is-visible")}>
      <div className="route-chart-scroll" role="region" aria-label="Elevation chart; scroll horizontally on small screens" tabIndex={0}>
        <svg className="route-svg" viewBox="0 0 1000 325" role="group" aria-label="Approximate elevation profile from Kalka through the Himalayas and back">
          <defs><linearGradient id="route-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="hsl(var(--primary))" stopOpacity=".14" /><stop offset="1" stopColor="hsl(var(--primary))" stopOpacity="0" /></linearGradient></defs>
          <path d={`${path} L 951 292 L 48 292 Z`} fill="url(#route-fill)" />
          <path d={path} className="elevation-path" />
          <line x1="40" y1="292" x2="960" y2="292" stroke="hsl(var(--border))" strokeWidth="1" />
          {points.map((stop, index) => (
            <g
              key={`${stop.name}-${index}`}
              className={`route-dot${selected === index ? " is-selected" : ""}`}
              role="button"
              tabIndex={0}
              aria-label={`${stop.name}, approximately ${stop.height} metres`}
              aria-pressed={selected === index}
              onPointerEnter={(event) => { if (event.pointerType !== "touch") setSelected(index); }}
              onFocus={() => setSelected(index)}
              onClick={() => setSelected(index)}
              onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setSelected(index); } }}
            >
              <circle className="route-hit-area" cx={stop.x} cy={stop.y} r="36" />
              <circle className="route-marker" cx={stop.x} cy={stop.y} r="8" />
              <circle className="route-core" cx={stop.x} cy={stop.y} r="2.2" />
              <text x={stop.x} y="313" className="route-label">{stop.name}</text>
              <text x={stop.x} y={stop.y - 17} className="route-height">{stop.height.toLocaleString("en-IN")} m</text>
            </g>
          ))}
        </svg>
      </div>
      {activeStop && (
        <div className="route-card" aria-live="polite">
          <div className="route-card-image"><PhotoSurface photo={photoForChapter(activeStop.chapter)} /></div>
          <div><p className="route-card-title">{activeStop.name} · {activeStop.height.toLocaleString("en-IN")} m</p><p className="route-card-copy">{routeStopLines[selected ?? 0]}</p></div>
        </div>
      )}
      <p className="route-note">Stops spaced evenly, not by distance. Tap a stop for details; scroll the chart on small screens.</p>
    </motion.div>
  );
}
