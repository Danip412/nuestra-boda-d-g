import { useState } from "react";
import { wedding } from "@/lib/wedding";
import { clampAttendees, type Guest } from "@/lib/guests";
import { Button } from "@/components/ui/button";

export function Rsvp({ guest }: { guest?: Guest | undefined }) {
  const passes = guest ? guest.passes : 1;
  const [name, setName] = useState(guest?.name ?? "");
  const [attending, setAttending] = useState<"si" | "no">("si");
  const [count, setCount] = useState(passes ?? 1);

  const groom = wedding.groom.trim();
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const people = clampAttendees(count, passes);
    const msg =
      attending === "si"
         ? `¡Hola! Somos ${name}. Confirmamos nuestra asistencia a la boda de ${groom} & ${wedding.bride}. Asistiremos ${people}${passes === null ? "" : ` de ${passes}`} persona(s).`
        : `¡Hola! Somos ${name}. Lamentablemente no podremos asistir a la boda de ${groom} & ${wedding.bride}. ¡Les deseamos lo mejor!`;
    window.open(`https://wa.me/${wedding.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <form onSubmit={submit} className="mx-auto w-full rounded-2xl border border-gold/40 bg-card p-6 text-left shadow-sm">
      <label className="block text-sm text-muted-foreground" htmlFor="rsvp-name">Nombre de la invitación</label>
      <input id="rsvp-name" required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full border-b border-primary/30 bg-transparent py-2 text-lg outline-hidden focus:border-primary" />
      <fieldset className="mt-5">
        <legend className="text-sm text-muted-foreground">¿Asistirán?</legend>
        {([["si", "Con mucho gusto asistiremos"], ["no", "Lo sentimos, no podremos ir"]] as const).map(([v, l]) => (
          <label key={v} className="mt-2 flex items-center gap-2 text-lg">
            <input type="radio" name="att" checked={attending === v} onChange={() => setAttending(v)} className="accent-primary" /> {l}
          </label>
        ))}
      </fieldset>
      {attending === "si" && (
        <>
          <label className="mt-5 block text-sm text-muted-foreground" htmlFor="rsvp-guests">
            Número de personas {passes === null ? "(pases ilimitados)" : `(máximo ${passes})`}
          </label>
          {passes === null ? (
            <input
              id="rsvp-guests"
              type="number"
              required
              min={1}
              step={1}
              value={count}
              onChange={(e) => setCount(clampAttendees(Number(e.target.value), passes))}
              className="mt-1 w-full border-b border-primary/30 bg-transparent py-2 text-lg outline-hidden focus:border-primary"
            />
          ) : <select
            id="rsvp-guests"
            value={count}
            onChange={(e) => setCount(clampAttendees(Number(e.target.value), passes))}
            className="mt-1 w-full border-b border-primary/30 bg-transparent py-2 text-lg outline-hidden focus:border-primary"
          >
            {Array.from({ length: passes }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "persona" : "personas"}</option>
            ))}
          </select>}
        </>
      )}
      <Button type="submit" className="mt-7 h-auto w-full py-3 tracking-wide">Enviar confirmación</Button>
    </form>
  );
}
