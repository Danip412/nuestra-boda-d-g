import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, Copy, MessageCircle, Users } from "lucide-react";
import { guests, inviteLink, type Guest, type GuestKind } from "@/lib/guests";
import { wedding } from "@/lib/wedding";

export const Route = createFileRoute("/invitaciones")({
  head: () => ({
    meta: [
      { title: "Invitaciones personalizadas · Daniel & Gabriela" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Invitaciones,
});

const groups: { kind: GuestKind; title: string }[] = [
  { kind: "Familia", title: "Familias" },
  { kind: "Pareja", title: "Parejas" },
  { kind: "Persona", title: "Personas" },
];

function GuestRow({ guest, origin }: { guest: Guest; origin: string }) {
  const [copied, setCopied] = useState(false);
  const link = inviteLink(origin, guest);
  const share = `Hola ${guest.name}, con mucho cariño te enviamos nuestra invitación de boda: ${link}`;
  const copy = async () => {
    await navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <li className="rounded-xl border border-gold/40 bg-card p-4 text-left shadow-sm">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <p className="min-w-0 truncate text-lg font-medium text-primary">{guest.name}</p>
        <span className="flex shrink-0 items-center gap-1 text-sm text-gold">
          <Users size={16} aria-hidden="true" /> {guest.passes} {guest.passes === 1 ? "pase" : "pases"}
        </span>
      </div>
      <a href={link} target="_blank" rel="noreferrer" className="mt-1 block truncate text-xs text-muted-foreground underline">{link}</a>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button type="button" onClick={copy} className="flex items-center justify-center gap-1.5 rounded-md border border-primary/30 py-2 text-sm text-primary">
          {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? "Copiado" : "Copiar enlace"}
        </button>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(share)}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-md bg-primary py-2 text-sm text-primary-foreground"
        >
          <MessageCircle size={16} /> Enviar
        </a>
      </div>
    </li>
  );
}

function Invitaciones() {
  const [origin, setOrigin] = useState("");
  useEffect(() => setOrigin(window.location.origin), []);
  const total = guests.reduce((n, g) => n + g.passes, 0);

  return (
    <main className="mx-auto min-h-dvh max-w-[480px] bg-background px-5 py-10 text-center">
      <h1 className="font-script text-5xl text-primary">Invitaciones</h1>
      <p className="mt-2 text-muted-foreground">
        {wedding.groom.trim()} & {wedding.bride} · {guests.length} invitaciones · {total} pases
      </p>
      <Link to="/" className="mt-2 inline-block text-sm text-gold underline">Ver la invitación</Link>
      {groups.map(({ kind, title }) => {
        const list = guests.filter((g) => g.kind === kind);
        if (!list.length) return null;
        return (
          <section key={kind} className="mt-8">
            <h2 className="font-script text-3xl text-gold">{title}</h2>
            <ul className="mt-3 space-y-3">
              {list.map((g) => <GuestRow key={g.id} guest={g} origin={origin} />)}
            </ul>
          </section>
        );
      })}
    </main>
  );
}
