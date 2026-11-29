import { useState } from "react";
import { wedding } from "@/lib/wedding";

export function Rsvp() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"si" | "no">("si");
  const [guests, setGuests] = useState(1);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg =
      attending === "si"
        ? `¡Hola! Soy ${name}. Confirmo mi asistencia a la boda de ${wedding.groom} & ${wedding.bride}. Asistiremos ${guests} persona(s).`
        : `¡Hola! Soy ${name}. Lamentablemente no podré asistir a la boda de ${wedding.groom} & ${wedding.bride}. ¡Les deseo lo mejor!`;
    window.open(`https://wa.me/${wedding.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
    setOpen(false);
  };

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label="Confirmar asistencia" className="wax-seal wine mx-auto">
        <span>RSVP</span>
      </button>
      <p className="mt-3 italic text-muted-foreground">Toca para confirmar</p>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-wine/50 sm:items-center" onClick={() => setOpen(false)}>
          <form onSubmit={submit} onClick={(e) => e.stopPropagation()} className="fade-in-slow w-full max-w-[480px] rounded-t-2xl bg-card p-6 text-left shadow-2xl sm:rounded-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-xl font-semibold text-primary">Confirma tu asistencia</h3>
              <button type="button" onClick={() => setOpen(false)} aria-label="Cerrar" className="text-2xl text-muted-foreground">×</button>
            </div>
            <label className="block text-sm text-muted-foreground" htmlFor="rsvp-name">Tu nombre</label>
            <input id="rsvp-name" required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full border-b border-primary/30 bg-transparent py-2 text-lg outline-hidden focus:border-primary" />
            <fieldset className="mt-5">
              <legend className="text-sm text-muted-foreground">¿Asistirás?</legend>
              {([["si", "Con mucho gusto asistiré"], ["no", "Lo siento, no podré ir"]] as const).map(([v, l]) => (
                <label key={v} className="mt-2 flex items-center gap-2 text-lg">
                  <input type="radio" name="att" checked={attending === v} onChange={() => setAttending(v)} className="accent-primary" /> {l}
                </label>
              ))}
            </fieldset>
            {attending === "si" && (
              <>
                <label className="mt-5 block text-sm text-muted-foreground" htmlFor="rsvp-guests">Número de personas</label>
                <input id="rsvp-guests" type="number" min={1} max={10} value={guests} onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))} className="mt-1 w-full border-b border-primary/30 bg-transparent py-2 text-lg outline-hidden focus:border-primary" />
              </>
            )}
            <button type="submit" className="mt-7 w-full rounded-md bg-primary py-3 text-primary-foreground tracking-wide">Enviar confirmación</button>
          </form>
        </div>
      )}
    </>
  );
}
