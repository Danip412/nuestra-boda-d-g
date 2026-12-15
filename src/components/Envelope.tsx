import { useEffect, useRef, useState } from "react";
import blueImg from "@/assets/envelope_blue_v2.png.asset.json";
import goldImg from "@/assets/envelope_gold_v2.png.asset.json";
import openedImg from "@/assets/envelope_open_v2.png.asset.json";
import { media } from "@/lib/media";
import { Button } from "@/components/ui/button";

export function Envelope({ onOpened, onOpening }: { onOpened: () => void; onOpening?: () => void }) {
  const [opening, setOpening] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const timer = useRef<number | null>(null);
  const dismissTimer = useRef<number | null>(null);
  useEffect(() => () => {
    if (timer.current !== null) clearTimeout(timer.current);
    if (dismissTimer.current !== null) clearTimeout(dismissTimer.current);
  }, []);

  const open = () => {
    if (opening) return;
    onOpening?.();
    setOpening(true);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = window.setTimeout(onOpened, reducedMotion ? 250 : 7000);
    dismissTimer.current = window.setTimeout(() => setDismissed(true), reducedMotion ? 250 : 8200);
  };

  if (dismissed) return null;

  return (
    <div className={`photo-envelope fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-primary ${opening ? "is-opening" : ""}`}>
      <div className="relative flex h-full w-full max-w-[480px] items-center justify-center">
        <div className="pe-frame">
          <img src={media(blueImg)} alt="Sobre de invitación con rosas azules en bajorrelieve y sello D&G" className="absolute inset-0 h-full w-full object-cover" />
          <img src={media(goldImg)} alt="" aria-hidden="true" className="pe-reveal absolute inset-0 h-full w-full object-cover" />
          <img src={media(goldImg)} alt="" aria-hidden="true" className="pe-golden-light pointer-events-none absolute inset-0 h-full w-full object-cover" />
          <img src={media(openedImg)} alt="" aria-hidden="true" className="pe-opened-photo pointer-events-none absolute inset-0 h-full w-full object-cover" />
          <div className="pe-top-flap pointer-events-none absolute inset-0" aria-hidden="true">
            <img src={media(goldImg)} alt="" className="pe-flap-photo absolute inset-0 h-full w-full object-cover" />
          </div>
          <img src={media(openedImg)} alt="" aria-hidden="true" className="pe-center-cover pointer-events-none absolute inset-0 h-full w-full object-cover" />
          <img src={media(goldImg)} alt="" aria-hidden="true" className="pe-loose-seal pe-flap-seal pointer-events-none absolute inset-0 h-full w-full object-cover" />
          <div className="pe-aperture-glow pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="pe-rays-primary pointer-events-none" aria-hidden="true" />
          <div className="pe-rays-fine pointer-events-none" aria-hidden="true" />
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
      </div>
      <div className="pe-flash pointer-events-none absolute -inset-16" aria-hidden="true" />
    </div>
  );
}
