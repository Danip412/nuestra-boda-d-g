import { createFileRoute } from "@tanstack/react-router";
import { Users } from "lucide-react";
import { useState } from "react";
import { Envelope } from "@/components/Envelope";
import { Reveal } from "@/components/Reveal";
import { Countdown } from "@/components/Countdown";
import { PhotoCarousel, type GalleryPhoto } from "@/components/PhotoCarousel";
import { Rsvp } from "@/components/Rsvp";
import { wedding } from "@/lib/wedding";
import heroCover from "@/assets/hero_cover.jpg.asset.json";
import coupleLawnEmbrace from "@/assets/couple_lawn_embrace.jpg.asset.json";
import coupleStump from "@/assets/couple_stump.jpg.asset.json";
import coupleWalk from "@/assets/couple_walk.jpg.asset.json";
import coupleForest from "@/assets/couple_forest.jpg.asset.json";
import coupleTwilight from "@/assets/couple_twilight.jpg.asset.json";
import coupleBokehEmbrace from "@/assets/couple_bokeh_embrace.jpg.asset.json";
import rosesRelief from "@/assets/roses_navy_relief.png.asset.json";
import dresscode from "@/assets/dresscode.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Daniel & Gabriela · Nuestra Boda" },
      { name: "description", content: "Acompáñanos a celebrar nuestra boda." },
      { property: "og:title", content: `${wedding.groom} & ${wedding.bride} · Nuestra Boda` },
      { property: "og:description", content: "Acompáñanos a celebrar nuestra boda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const galleryPhotos: GalleryPhoto[] = [
  { src: coupleLawnEmbrace.url, alt: "Gabriela y Daniel abrazados en el césped" },
  { src: coupleStump.url, alt: "Gabriela sentada en un tocón y Daniel besando su mejilla" },
  { src: coupleWalk.url, alt: "Gabriela y Daniel caminando de la mano por el campo" },
  { src: coupleForest.url, alt: "Gabriela y Daniel de espaldas tomados de la mano" },
  { src: coupleTwilight.url, alt: "Gabriela y Daniel abrazados al caer la tarde" },
];

function Ornament() {
  return <div className="mx-auto my-2 h-px w-24 bg-linear-to-r from-transparent via-gold to-transparent" />;
}

function Title({ children }: { children: string }) {
  return <h2 className="font-script text-5xl text-primary">{children}</h2>;
}

function GoldFloralSprig({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 8C30 39 48 72 68 105C88 138 109 166 132 192" />
      <path d="M30 42C18 40 12 32 11 21C23 23 30 30 30 42Z" />
      <path d="M42 61C53 57 60 48 60 38C49 41 42 49 42 61Z" />
      <path d="M70 108C58 106 51 98 49 87C61 89 69 97 70 108Z" />
      <path d="M87 135C99 132 106 123 107 112C95 115 87 124 87 135Z" />
      <path d="M108 163C97 161 90 154 88 144C99 145 107 153 108 163Z" />
      <path d="M54 83C43 78 41 66 48 60C50 49 62 46 69 53C80 52 86 63 80 72C83 82 73 91 63 86C60 88 57 86 54 83Z" />
      <path d="M58 77C53 72 56 64 62 63C69 60 75 66 72 72C70 78 63 81 58 77Z" />
      <path d="M63 63C62 69 64 74 70 77M48 60C55 61 59 65 60 71M80 72C74 70 69 72 66 78" />
      <path d="M101 148C94 141 97 131 105 128C108 119 119 118 124 126C134 128 136 139 128 145C127 155 115 159 108 152C105 153 103 151 101 148Z" />
      <path d="M107 145C102 140 106 133 112 133C119 131 124 138 120 143C117 149 111 149 107 145Z" />
      <path d="M105 128C111 130 114 134 113 140M124 126C122 133 118 136 112 136M128 145C122 141 116 142 112 148" />
      <circle cx="8" cy="8" r="2.2" />
      <circle cx="132" cy="192" r="1.8" />
    </svg>
  );
}

function Index() {
  const [opened, setOpened] = useState(false);

  return (
    <div className="min-h-dvh bg-background">
      <Envelope onOpened={() => setOpened(true)} />
      <main className={`mx-auto max-w-[480px] overflow-hidden bg-background text-center ${opened ? "fade-in-slow" : "h-dvh"}`}>
        <section className="relative h-dvh min-h-[640px]">
          <div className="hero-static" aria-hidden="true">
            <img src={heroCover.url} alt="Gabriela y Daniel" fetchPriority="high" />
          </div>
          <div className="hero-veil" aria-hidden="true" />
          <div className="relative flex h-full flex-col items-center pt-[22%] text-primary">
            <p className="font-script text-3xl">Nuestra Boda</p>
            <p className="mt-1 tracking-[0.3em]">{wedding.dateShort}</p>
            <h1 className="mt-[calc(1.5rem+20mm)] font-script text-7xl leading-[1.1]">
              <span className="block">{wedding.groom}</span>
              <span className="block text-4xl">&amp;</span>
              <span className="block">{wedding.bride}</span>
            </h1>
            <p className="mt-4 italic tracking-wide">¡Nos casamos!</p>
          </div>
        </section>

        <section className="relative px-8 pb-16 pt-24">
          <img src={rosesRelief.url} alt="" loading="lazy" width={1254} height={1254} className="pointer-events-none absolute -left-6 -top-4 w-40" />
          <img src={rosesRelief.url} alt="" loading="lazy" width={1254} height={1254} className="pointer-events-none absolute -right-6 -top-4 w-40 -scale-x-100" />
          <Reveal>
            <p className="font-script text-4xl text-gold">{wedding.groom} & {wedding.bride}</p>
            <p className="mt-1 italic text-gold">te invitan cordialmente</p>
            <div className="mt-6">
              <p className="font-script text-2xl text-primary">{wedding.guest}</p>
              <div className="mx-auto mt-2 h-px w-48 bg-gold/70" />
              <p className="mt-3 flex items-center justify-center gap-2 text-primary">
                <Users size={18} aria-hidden="true" />
                <span>{wedding.guestCount} personas</span>
              </p>
            </div>
            <p className="mt-6 text-lg leading-relaxed text-foreground/80">
              Con la bendición de Dios y el amor de nuestras familias, queremos compartir contigo el día en que uniremos nuestras vidas.
            </p>
            <p className="mt-4 text-lg font-medium text-primary">{wedding.dateLabel}</p>
            <div className="relative mt-20 mb-16">
              <div className="rounded-2xl border border-gold/70 bg-gold/5 p-1.5 shadow-sm">
                <div className="overflow-hidden rounded-xl ring-1 ring-gold/50">
                  <img
                    src={coupleBokehEmbrace.url}
                    alt="Gabriela y Daniel abrazados a punto de besarse"
                    loading="lazy"
                    width={1280}
                    height={1920}
                    className="mx-auto block max-h-[520px] w-full object-cover"
                  />
                </div>
              </div>
              <GoldFloralSprig className="pointer-events-none absolute -top-16 right-1 h-16 w-11 -scale-x-100 text-gold/90" />
              <GoldFloralSprig className="pointer-events-none absolute -bottom-16 left-1 h-16 w-11 text-gold/90" />
            </div>
          </Reveal>
        </section>

        <section className="px-6 py-14">
          <Reveal>
            <Title>La celebración comienza en</Title>
            <Ornament />
            <div className="mt-6"><Countdown target={wedding.dateISO} /></div>
          </Reveal>
        </section>

        <section className="px-8 py-14">
          <Reveal>
            <Title>Itinerario</Title>
            <Ornament />
            <ol className="relative mx-auto mt-8 w-full max-w-xs">
              <div className="absolute bottom-3 left-1/2 top-3 w-px -translate-x-1/2 bg-primary/30" />
              {wedding.schedule.map((s) => (
                <li key={s.time} className="relative grid grid-cols-[1fr_24px_1fr] items-center gap-4 py-4">
                  <span className="text-right text-xl text-primary">{s.time}</span>
                  <span className="mx-auto h-3 w-3 rounded-full bg-primary ring-4 ring-background" />
                  <span className="text-left text-foreground/80">{s.label}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        <section className="px-6 py-14">
          <Reveal>
            <Title>Ubicación</Title>
            <Ornament />
            <p className="mt-4 text-2xl text-primary">{wedding.venue}</p>
            <p className="mt-1 text-muted-foreground">{wedding.dateLabel}</p>
            <p className="text-muted-foreground">{wedding.address}</p>
            <div className="mt-4 overflow-hidden rounded-xl border border-primary/15 shadow-sm">
              <iframe title="Mapa" className="h-56 w-full" loading="lazy" src={`https://maps.google.com/maps?q=${encodeURIComponent(wedding.mapsQuery)}&output=embed`} />
            </div>
            <a href="https://www.google.com/maps/place/Centro+Cristiano+SION/@7.7619255,-72.2079648,19z" target="_blank" rel="noreferrer" className="mt-4 inline-block rounded-full border border-primary px-6 py-2 text-primary">
              Cómo llegar
            </a>
          </Reveal>
        </section>

        <section className="relative px-6 py-14">
          <Reveal>
            <Title>Código de vestimenta</Title>
            <Ornament />
            <p className="mt-4 text-lg leading-relaxed text-foreground/80">
              Formal. Te pedimos vestir de negro, vino o tonos oscuros para la celebración.
            </p>
            <img src={dresscode} alt="Invitados con vestimenta formal" loading="lazy" width={1024} height={640} className="mt-6 w-full" />
          </Reveal>
        </section>

        <section className="px-8 py-14">
          <Reveal>
            <Title>Confirma tu asistencia</Title>
            <Ornament />
            <p className="mb-8 mt-4 text-lg text-foreground/80">Para preparar todo con cariño, por favor confírmanos tu asistencia.</p>
            <Rsvp />
          </Reveal>
        </section>

        <section className="px-8 pb-12 pt-16">
          <Reveal>
            <Title>¡Te esperamos!</Title>
            <p className="mt-3 text-2xl text-primary">{wedding.groom} & {wedding.bride}</p>
          </Reveal>
        </section>

        <section className="relative px-6 pb-52 pt-2">
          <Reveal>
            <PhotoCarousel photos={galleryPhotos} />
          </Reveal>
          <img src={rosesRelief.url} alt="" loading="lazy" width={1254} height={1254} className="pointer-events-none absolute bottom-2.5 left-0 w-44 -scale-y-100" />
          <img src={rosesRelief.url} alt="" loading="lazy" width={1254} height={1254} className="pointer-events-none absolute bottom-2.5 right-0 w-44 -scale-100" />
        </section>
      </main>
    </div>
  );
}
