import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Envelope } from "@/components/Envelope";
import { Reveal } from "@/components/Reveal";
import { Countdown } from "@/components/Countdown";
import { HeroCarousel, type HeroPhoto } from "@/components/HeroCarousel";
import { PhotoCarousel, type GalleryPhoto } from "@/components/PhotoCarousel";
import { Rsvp } from "@/components/Rsvp";
import { wedding } from "@/lib/wedding";
import coupleRing from "@/assets/couple_ring.jpg.asset.json";
import coupleEmbrace from "@/assets/couple_embrace.jpg.asset.json";
import coupleDusk from "@/assets/couple_dusk.jpg.asset.json";
import coupleLawn from "@/assets/couple_lawn.jpg.asset.json";
import coupleLawnEmbrace from "@/assets/couple_lawn_embrace.jpg.asset.json";
import coupleStump from "@/assets/couple_stump.jpg.asset.json";
import coupleWalk from "@/assets/couple_walk.jpg.asset.json";
import coupleForest from "@/assets/couple_forest.jpg.asset.json";
import coupleTwilight from "@/assets/couple_twilight.jpg.asset.json";
import venue from "@/assets/venue.jpg";
import roses from "@/assets/roses.png";
import goldRoses from "@/assets/roses_gold_3d.png.asset.json";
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

const heroPhotos: HeroPhoto[] = [
  { src: coupleRing.url, alt: "Gabriela y Daniel" },
  { src: coupleEmbrace.url, alt: "Gabriela y Daniel" },
  { src: coupleDusk.url, alt: "Gabriela y Daniel" },
  { src: coupleLawn.url, alt: "Gabriela y Daniel" },
];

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

function Index() {
  const [opened, setOpened] = useState(false);

  return (
    <div className="min-h-dvh bg-background">
      <Envelope onOpened={() => setOpened(true)} />
      <main className={`mx-auto max-w-[480px] overflow-hidden bg-background text-center ${opened ? "fade-in-slow" : "h-dvh"}`}>
        <section className="relative h-dvh min-h-[640px]">
          <HeroCarousel photos={heroPhotos} />
          <div className="relative flex h-full flex-col items-center pt-[22%] text-primary">
            <p className="font-script text-3xl">Nuestra Boda</p>
            <p className="mt-1 tracking-[0.3em]">{wedding.dateShort}</p>
            <h1 className="mt-6 font-script text-7xl leading-[1.1]">
              {wedding.groom}
              <span className="block text-4xl">&amp;</span>
              {wedding.bride}
            </h1>
            <p className="mt-4 italic tracking-wide">¡Nos casamos!</p>
          </div>
        </section>

        <section className="relative px-8 pb-16 pt-24">
          <img src={goldRoses.url} alt="" loading="lazy" width={1254} height={1254} className="pointer-events-none absolute -left-6 -top-4 w-40" />
          <img src={goldRoses.url} alt="" loading="lazy" width={1254} height={1254} className="pointer-events-none absolute -right-6 -top-4 w-40 -scale-x-100" />
          <Reveal>
            <p className="font-script text-4xl text-primary">{wedding.groom} & {wedding.bride}</p>
            <p className="mt-1 italic text-muted-foreground">te invitan cordialmente</p>
            <p className="mt-6 text-lg leading-relaxed text-foreground/80">
              Con la bendición de Dios y el amor de nuestras familias, queremos compartir contigo el día en que uniremos nuestras vidas.
            </p>
            <p className="mt-4 text-lg font-medium text-primary">{wedding.dateLabel}</p>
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
            <img src={venue} alt={wedding.venue} loading="lazy" width={1024} height={640} className="mt-6 w-full mix-blend-multiply" />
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
          <img src={roses} alt="" loading="lazy" width={1024} height={1024} className="pointer-events-none absolute bottom-2.5 left-0 w-44 -scale-y-100" />
          <img src={roses} alt="" loading="lazy" width={1024} height={1024} className="pointer-events-none absolute bottom-2.5 right-0 w-44 -scale-100" />
        </section>
      </main>
    </div>
  );
}
