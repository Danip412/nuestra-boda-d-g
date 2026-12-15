import { createFileRoute } from "@tanstack/react-router";
import { Users } from "lucide-react";
import { useRef, useState } from "react";
import { Envelope } from "@/components/Envelope";
import { InvitationMusic, type InvitationMusicHandle } from "@/components/InvitationMusic";
import { Reveal } from "@/components/Reveal";
import { Countdown } from "@/components/Countdown";
import { PhotoCarousel, type GalleryPhoto } from "@/components/PhotoCarousel";
import { Rsvp } from "@/components/Rsvp";
import { GiftRegistry } from "@/components/GiftRegistry";
import { wedding } from "@/lib/wedding";
import { findGuest, guests } from "@/lib/guests";
import heroCover from "@/assets/hero_cover.jpg.asset.json";
import coupleLawnEmbrace from "@/assets/couple_lawn_embrace.jpg.asset.json";
import coupleStump from "@/assets/couple_stump.jpg.asset.json";
import coupleWalk from "@/assets/couple_walk.jpg.asset.json";
import coupleForest from "@/assets/couple_forest.jpg.asset.json";
import coupleTwilight from "@/assets/couple_twilight.jpg.asset.json";
import coupleEmbrace from "@/assets/couple_embrace.jpg.asset.json";
import coupleBokehEmbrace from "@/assets/couple_bokeh_embrace.jpg.asset.json";
import polaroidBlueBg from "@/assets/polaroid_blue_bg.jpg.asset.json";
import rosesRelief from "@/assets/roses_navy_relief.png.asset.json";
import dresscodeBn from "@/assets/dresscode_black_beige.png.asset.json";
import { media } from "@/lib/media";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Daniel & Gabriela · Nuestra Boda" },
      { name: "description", content: "Acompáñanos a celebrar nuestra boda." },
      { property: "og:title", content: `${wedding.groom} & ${wedding.bride} · Nuestra Boda` },
      { property: "og:description", content: "Acompáñanos a celebrar nuestra boda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "https://danip412.github.io/nuestra-boda-d-g/media/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: "https://danip412.github.io/nuestra-boda-d-g/media/og-image.jpg" },
    ],
  }),
  validateSearch: (search: Record<string, unknown>): { i?: string } =>
    typeof search["i"] === "string" ? { i: search["i"] } : {},
  component: Index,
});

const galleryPhotos: GalleryPhoto[] = [
  { src: media(coupleLawnEmbrace), alt: "Gabriela y Daniel abrazados en el césped" },
  { src: media(coupleStump), alt: "Gabriela sentada en un tocón y Daniel besando su mejilla" },
  { src: media(coupleWalk), alt: "Gabriela y Daniel caminando de la mano por el campo" },
  { src: media(coupleForest), alt: "Gabriela y Daniel de espaldas tomados de la mano" },
  { src: media(coupleTwilight), alt: "Gabriela y Daniel abrazados al caer la tarde" },
];

function Ornament() {
  return <div className="mx-auto my-2 h-px w-24 bg-linear-to-r from-transparent via-gold to-transparent" />;
}

function Title({ children }: { children: string }) {
  return <h2 className="font-script text-5xl text-primary">{children}</h2>;
}

function Index() {
  const [opened, setOpened] = useState(false);
  const musicRef = useRef<InvitationMusicHandle>(null);
  const { i } = Route.useSearch();
  const guest = findGuest(i) ?? guests[0];

  return (
    <div className="min-h-dvh bg-background">
      <InvitationMusic ref={musicRef} visible={opened} />
      <Envelope onOpening={() => musicRef.current?.prepare()} onOpened={() => {
        setOpened(true);
        musicRef.current?.start();
      }} />
      <main className={`mx-auto max-w-[480px] overflow-hidden bg-background text-center ${opened ? "fade-in-slow" : "h-dvh"}`}>
        <section className="relative h-dvh min-h-[640px]">
          <div className="hero-static" aria-hidden="true">
            <img src={media(heroCover)} alt="Gabriela y Daniel" fetchPriority="high" />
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

        <section className="relative px-8 pb-10 pt-24">
          <img src={media(rosesRelief)} alt="" loading="lazy" width={1254} height={1254} className="pointer-events-none absolute -left-6 -top-4 w-40" />
          <img src={media(rosesRelief)} alt="" loading="lazy" width={1254} height={1254} className="pointer-events-none absolute -right-6 -top-4 w-40 -scale-x-100" />
          <Reveal>
            <p className="font-script text-4xl text-gold">{wedding.groom} & {wedding.bride}</p>
            <p className="mt-1 italic text-gold">te invitan cordialmente</p>
            <div className="mt-6">
              <p className="font-script text-2xl text-primary">{guest?.name}</p>
              <div className="mx-auto mt-2 h-px w-48 bg-gold/70" />
              <p className="mt-3 flex items-center justify-center gap-2 text-primary">
                <Users size={18} aria-hidden="true" />
                <span>{guest?.passes === null ? "Pases ilimitados" : `${guest?.passes ?? 1} ${guest?.passes === 1 ? "persona" : "personas"}`}</span>
              </p>
            </div>
            <p className="mt-6 text-lg leading-relaxed text-foreground/80">
              Con la bendición de Dios y el amor de nuestras familias, queremos compartir contigo el día en que uniremos nuestras vidas.
            </p>
            <button
              type="button"
              onClick={() => {
                const target = document.getElementById("confirmar-asistencia");
                if (!target) return;
                const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
              }}
              className="btn-pulse mt-8 inline-block rounded-full border border-gold bg-gold/10 px-7 py-3 text-sm font-medium uppercase tracking-[0.18em] text-gold shadow-sm transition-colors hover:bg-gold/20"
            >
              Confirmar asistencia
            </button>
            <p className="mt-[calc(1rem+20mm)] text-base font-medium text-primary">Nos hará muy felices que asistas</p>
          </Reveal>
        </section>

        <section className="photo-set px-8 py-12" aria-label="Fotos de Daniel y Gabriela">
          <img src={media(polaroidBlueBg)} alt="" loading="lazy" aria-hidden="true" className="photo-set-bg" />
          <div className="relative z-10 mx-auto flex max-w-[272px] flex-col items-center gap-8">
            <Reveal className="polaroid-reveal polaroid-from-right">
              <figure className="polaroid-card">
                <div className="polaroid-photo">
                  <img
                    src={media(coupleEmbrace)}
                    alt="Gabriela apoyando la cabeza en el hombro de Daniel"
                    loading="lazy"
                    width={1280}
                    height={1920}
                    className="object-[50%_22%]"
                  />
                </div>
              </figure>
            </Reveal>
            <Reveal className="polaroid-reveal polaroid-from-left">
              <figure className="polaroid-card">
                <div className="polaroid-photo">
                  <img
                    src={media(coupleBokehEmbrace)}
                    alt="Gabriela y Daniel abrazados a punto de besarse"
                    loading="lazy"
                    width={1280}
                    height={1920}
                    className="object-[50%_28%]"
                  />
                </div>
              </figure>
            </Reveal>
          </div>
        </section>

        <section className="px-6 py-14">
          <Reveal>
            <Title>La celebración comienza en</Title>
            <Ornament />
            <div className="mt-6"><Countdown target={wedding.dateISO} /></div>
            <p className="mt-6 text-lg font-medium text-primary">{wedding.dateLabel}</p>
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

        <section className="dresscode-section relative px-6 py-14">
          <Reveal>
            <Title>Código de vestimenta</Title>
            <Ornament />
            <p className="mt-4 text-lg leading-relaxed text-foreground/80">
              Formal. Te esperamos con tu mejor sonrisa para celebrarlo juntos.
            </p>
            <div className="mt-8 grid grid-cols-2">
              <span className="dresscode-label text-center">Ellos</span>
              <span className="dresscode-label text-center">Ellas</span>
            </div>
            <img src={media(dresscodeBn)} alt="Esmoquin negro y vestido largo beige colgados de perchas" loading="lazy" width={1024} height={1024} className="mt-1 w-full" />
          </Reveal>
        </section>

        <section className="px-8 py-14">
          <Reveal>
            <Title>Mesa de Regalos</Title>
            <Ornament />
            <div className="mt-6"><GiftRegistry /></div>
          </Reveal>
        </section>

        <section id="confirmar-asistencia" className="scroll-mt-6 px-8 py-14">
          <Reveal>
            <Title>Confirma tu asistencia</Title>
            <Ornament />
            <p className="mb-8 mt-4 text-lg text-foreground/80">Para preparar todo con cariño, por favor confírmanos tu asistencia.</p>
            <Rsvp key={guest?.id} guest={guest} />
          </Reveal>
        </section>

        <section className="px-8 pb-12 pt-16">
          <Reveal>
            <Title>¡Te esperamos!</Title>
            <p className="mt-3 text-2xl text-primary">{wedding.groom} & {wedding.bride}</p>
          </Reveal>
        </section>

        <section className="relative px-0 pb-16 pt-2">
          <div className="relative">
            <Reveal>
              <PhotoCarousel photos={galleryPhotos} />
            </Reveal>
            <img src={media(rosesRelief)} alt="" loading="lazy" width={1254} height={1254} className="pointer-events-none absolute bottom-[calc(2.5rem-20mm)] left-0 z-10 w-44 -scale-y-100" />
            <img src={media(rosesRelief)} alt="" loading="lazy" width={1254} height={1254} className="pointer-events-none absolute bottom-[calc(2.5rem-20mm)] right-0 z-10 w-44 -scale-100" />
          </div>
        </section>
      </main>
    </div>
  );
}
