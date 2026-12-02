import { useEffect, useRef, useState } from "react";
import goldImg from "@/assets/envelope_gold.png.asset.json";
import blueImg from "@/assets/envelope_blue.png.asset.json";

export function Envelope({ onOpened }: { onOpened: () => void }) {
  const [opening, setOpening] = useState(false);
  const timer = useRef<number | null>(null);
  useEffect(() => () => { if (timer.current !== null) clearTimeout(timer.current); }, []);

  const open = () => {
    if (opening) return;
    setOpening(true);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = window.setTimeout(onOpened, reducedMotion ? 250 : 3200);
  };

  return (
    <div className={`photo-envelope fixed inset-0 z-50 overflow-hidden bg-[#13253B] ${opening ? "is-opening" : ""}`}>
      <div className="relative mx-auto flex h-full w-full max-w-[480px] items-center justify-center">
        <div className="pe-frame relative h-full w-full overflow-hidden">
          <img src={goldImg.url} alt="Sobre de invitación con flores doradas y sello D&G" className="absolute inset-0 h-full w-full object-cover" />
          <img src={blueImg.url} alt="" aria-hidden="true" className="pe-reveal absolute inset-0 h-full w-full object-cover" />
          <button
            type="button"
            aria-label="Abrir invitación"
            aria-busy={opening}
            disabled={opening}
            onClick={open}
            className="pe-seal absolute left-1/2 top-[49.5%] aspect-square w-[min(32%,150px)] -translate-x-1/2 -translate-y-1/2 rounded-full"
          />
        </div>
        <div className="pe-flash pointer-events-none absolute inset-0" />
      </div>
    </div>
  );
}
