import { useState } from "react";
import { Copy, Check, Mail } from "lucide-react";
import { giftBank } from "@/lib/wedding";

function Row({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center justify-between gap-3 border-b border-primary-foreground/15 py-2 last:border-0">
      <div className="min-w-0 text-left">
        <p className="text-xs italic text-primary-foreground/70">{label}</p>
        <p className="break-words text-lg text-primary-foreground">{value}</p>
      </div>
      <button
        type="button"
        aria-label={`Copiar ${label}`}
        onClick={() => {
          void navigator.clipboard?.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        }}
        className="shrink-0 rounded-full border border-gold/60 p-2 text-gold"
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
      </button>
    </div>
  );
}

export function GiftRegistry() {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-gold/40 bg-card px-6 py-8 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">Tu presencia es nuestro mejor regalo</p>
      <p className="mt-3 text-lg leading-relaxed text-foreground/80">
        Si deseas tener un detalle con nosotros, un sobre nos ayudará a comenzar nuestra vida juntos.
      </p>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="btn-pulse mt-6 flex w-full items-center justify-center gap-3 rounded-full border border-gold bg-gold/10 px-6 py-3 text-lg text-primary"
      >
        <Mail size={22} className="text-gold" aria-hidden="true" />
        Regalo en sobre
      </button>
      {open && (
        <div className="fade-in-slow mt-6 rounded-xl bg-primary p-5 shadow-md">
          <p className="font-script text-3xl text-gold">Datos en Bs</p>
          <div className="mt-3">
            <Row label="A nombre de" value={giftBank.holder} />
            <Row label="Banco" value={giftBank.bank} />
            <Row label="Teléfono (Pago Móvil)" value={giftBank.phone} />
            <Row label="Cédula" value={giftBank.idNumber} />
          </div>
          <p className="mt-4 text-sm italic leading-relaxed text-primary-foreground/80">
            Si lo prefieres, con gusto recibiremos también tu obsequio en efectivo el día de la celebración.
          </p>
        </div>
      )}
    </div>
  );
}
