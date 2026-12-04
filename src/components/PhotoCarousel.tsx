import { useCallback, useEffect, useRef, useState } from "react";

export type GalleryPhoto = { src: string; alt: string };

const DWELL_MS = 3800;

export function PhotoCarousel({ photos }: { photos: GalleryPhoto[] }) {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const count = photos.length;
  const touchX = useRef<number | null>(null);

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

  const move = useCallback(
    (dir: number) => setActive((i) => (i + dir + count) % count),
    [count],
  );

  if (count === 0) return null;

  return (
    <div
      className="photo-carousel"
      onTouchStart={(e) => {
        touchX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const start = touchX.current;
        touchX.current = null;
        if (start === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? start) - start;
        if (Math.abs(dx) > 36) move(dx < 0 ? 1 : -1);
      }}
    >
      <div className="pc-stage">
        {photos.map((photo, i) => (
          <div
            key={photo.src}
            className={`pc-slide${i === active ? " is-active" : ""}`}
            aria-hidden={i !== active}
          >
            <img
              src={photo.src}
              alt={i === active ? photo.alt : ""}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
            />
          </div>
        ))}
      </div>
      <div className="pc-dots">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            className={`pc-dot${i === active ? " is-active" : ""}`}
            aria-label={`Ver la foto ${i + 1} de ${count}`}
            aria-current={i === active}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </div>
  );
}
