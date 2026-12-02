import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { wedding } from "@/lib/wedding";

export function Envelope({ onOpened }: { onOpened: () => void }) {
  const [opening, setOpening] = useState(false);
  const timer = useRef<number | null>(null);
  useEffect(() => () => { if (timer.current !== null) clearTimeout(timer.current); }, []);

  const open = () => {
    if (opening) return;
    setOpening(true);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = window.setTimeout(onOpened, reducedMotion ? 250 : 4200);
  };

  return (
    <div className={`envelope fixed inset-0 z-50 overflow-hidden ${opening ? "is-opening" : ""}`}>
      <div className="relative mx-auto h-full w-full max-w-[480px]">
        <div className="env-inside" />
        <div className="env-light" />
        <div className="flap-shadow">
          <div className="flap flap-left"><div className="flap-gold" /></div>
        </div>
        <div className="flap-shadow">
          <div className="flap flap-right"><div className="flap-gold" /></div>
        </div>
        <div className="flap-shadow">
          <div className="flap flap-bottom"><div className="flap-gold" /></div>
        </div>
        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {[[0, 0], [100, 0], [0, 100], [100, 100]].map(([x, y]) => (
            <line className="env-seam" key={`${x}${y}`} x1={x} y1={y} x2="50" y2="56" strokeOpacity="0.55" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <div className="flap-top-wrap">
          <div className="flap-top" />
        </div>
        <div className="absolute left-1/2 top-[56%] z-10 -translate-x-1/2 -translate-y-1/2">
          <Button type="button" variant="ghost" aria-label="Abrir invitación" aria-busy={opening} disabled={opening} onClick={open} className={`wax-seal envelope-seal ${opening ? "" : "seal-pulse"}`}>
            <span>{wedding.initials.split("&")[0]}<small>&amp;</small>{wedding.initials.split("&")[1]}</span>
          </Button>
        </div>
        <div className="env-flash" />
      </div>
    </div>
  );
}
