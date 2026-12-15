import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Music2, VolumeX } from "lucide-react";
import music from "@/assets/wedding_golden_hour.mp3.asset.json";
import { media } from "@/lib/media";
import { createInvitationAudio } from "@/lib/invitation-audio";

export type InvitationMusicHandle = { prepare: () => void; start: () => void };

export const InvitationMusic = forwardRef<InvitationMusicHandle, { visible: boolean }>(function InvitationMusic({ visible }, ref) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const controller = useRef<ReturnType<typeof createInvitationAudio> | null>(null);
  const [playing, setPlaying] = useState(false);

  const getController = () => {
    if (!controller.current && audioRef.current) {
      controller.current = createInvitationAudio(audioRef.current);
    }
    return controller.current;
  };

  useImperativeHandle(ref, () => ({
    prepare: () => { getController()?.prepare(); },
    start: () => { void getController()?.start().then(setPlaying); },
  }));

  useEffect(() => () => {
    controller.current?.dispose();
    controller.current = null;
  }, []);

  return <>
    <audio ref={audioRef} src={media(music)} preload="none" loop aria-label="Música de la invitación" onPause={() => setPlaying(false)} onError={() => setPlaying(false)} />
    {visible && <button
      type="button"
      aria-label={playing ? "Pausar música" : "Reproducir música"}
      onClick={() => { void getController()?.toggle().then(setPlaying); }}
      className="fixed right-[max(1rem,calc((100vw-480px)/2+1rem))] top-4 z-40 flex size-11 items-center justify-center rounded-full border border-gold bg-background/90 text-primary shadow-md"
    >
      {playing ? <Music2 size={20} aria-hidden="true" /> : <VolumeX size={20} aria-hidden="true" />}
    </button>}
  </>;
});