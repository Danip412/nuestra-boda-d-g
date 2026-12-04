import { useEffect, useState } from "react";

export type HeroPhoto = { src: string; alt: string };

const DWELL_MS = 4200;

export function HeroCarousel({ photos }: { photos: HeroPhoto[] }) {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const count = photos.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setAutoPlay(!mq.matches);
    const onChange = () => setAutoPlay(!mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!autoPlay || count < 2) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % count), DWELL_MS);
    return () => window.clearInterval(id);
  }, [autoPlay, count]);

  // Keep the visible photo, the one fading out and the next one mounted.
  const mounted = (i: number) =>
    i === active || i === (active + 1) % count || i === (active - 1 + count) % count;

  return (
    <div className="hero-carousel">
      {photos.map((photo, i) =>
        mounted(i) ? (
          <div key={photo.src} className={`hero-slide${i === active ? " is-active" : ""}`}>
            <img
              src={photo.src}
              alt={photo.alt}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={i === 0 ? "high" : "auto"}
            />
          </div>
        ) : null,
      )}
      <div className="hero-veil" aria-hidden="true" />
    </div>
  );
}
