import { useEffect, useState } from "react";

export function Countdown({ target }: { target: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const diff = now === null ? 0 : Math.max(0, new Date(target).getTime() - now);
  const parts = [
    [Math.floor(diff / 86400000), "Días"],
    [Math.floor(diff / 3600000) % 24, "Horas"],
    [Math.floor(diff / 60000) % 60, "Minutos"],
    [Math.floor(diff / 1000) % 60, "Segundos"],
  ] as const;
  return (
    <div className="flex items-start justify-center gap-2 text-primary">
      {parts.map(([v, l], i) => (
        <div key={l} className="flex items-start gap-2">
          <div className="w-14 text-center">
            <div className="text-4xl font-medium tabular-nums">{now === null ? "--" : String(v).padStart(2, "0")}</div>
            <div className="mt-1 text-[11px] uppercase tracking-widest text-muted-foreground">{l}</div>
          </div>
          {i < 3 && <span className="text-3xl">:</span>}
        </div>
      ))}
    </div>
  );
}
