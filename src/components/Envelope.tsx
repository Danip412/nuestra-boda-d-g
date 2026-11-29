import { useState } from "react";
import { wedding } from "@/lib/wedding";

export function Envelope({ onOpened }: { onOpened: () => void }) {
  const [opening, setOpening] = useState(false);

  const open = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(onOpened, 3000);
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
            <line key={`${x}${y}`} x1={x} y1={y} x2="50" y2="56" stroke="#B9A17B" strokeOpacity="0.55" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <div className="flap-top-wrap">
          <div className="flap-top" />
        </div>
        <div className="absolute left-1/2 top-[56%] z-10 -translate-x-1/2 -translate-y-1/2">
          <button type="button" aria-label="Abrir invitación" onClick={open} className={`wax-seal ${opening ? "" : "seal-pulse"}`}>
            <span>{wedding.initials}</span>
          </button>
        </div>
        {!opening && (
          <p className="absolute bottom-[8%] left-0 right-0 z-10 text-center text-sm italic tracking-widest text-[#D7D6D2]/80">
            Toca el sello para abrir
          </p>
        )}
        <div className="env-flash" />
      </div>
    </div>
  );
}
