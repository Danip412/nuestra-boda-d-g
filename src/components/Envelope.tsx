import { useEffect, useRef, useState } from "react";
import blueImg from "@/assets/envelope_blue_v2.png.asset.json";
import goldImg from "@/assets/envelope_gold_v2.png.asset.json";
import { Button } from "@/components/ui/button";

export function Envelope({ onOpened }: { onOpened: () => void }) {
  const [opening, setOpening] = useState(false);
  const timer = useRef<number | null>(null);
  useEffect(() => () => { if (timer.current !== null) clearTimeout(timer.current); }, []);

  const open = () => {
    if (opening) return;
    setOpening(true);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = window.setTimeout(onOpened, reducedMotion ? 250 : 6400);
  };

  return (
    <div className={`photo-envelope fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-primary ${opening ? "is-opening" : ""}`}>
      <div className="relative flex h-full w-full max-w-[480px] items-center justify-center">
        <div className="pe-frame overflow-hidden">
          <img src={blueImg.url} alt="Sobre de invitación con rosas azules en bajorrelieve y sello D&G" className="absolute inset-0 h-full w-full object-cover" />
          <img src={goldImg.url} alt="" aria-hidden="true" className="pe-reveal absolute inset-0 h-full w-full object-cover" />
          <img src={goldImg.url} alt="" aria-hidden="true" className="pe-golden-light pointer-events-none absolute inset-0 h-full w-full object-cover" />
          <Button
            variant="ghost"
            type="button"
            aria-label="Abrir invitación"
            aria-busy={opening}
            disabled={opening}
            onClick={open}
            className="pe-seal absolute left-1/2 top-[50%] h-auto aspect-square w-[33%] -translate-x-1/2 -translate-y-1/2 rounded-full p-0"
          />
        </div>
        <div className="pe-flash pointer-events-none absolute inset-0" />
      </div>
    </div>
  );
}
