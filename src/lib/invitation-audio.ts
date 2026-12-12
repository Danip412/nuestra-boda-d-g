// Unlock playback during the seal tap, with a silent output until the cover.
export function createInvitationAudio(audio: HTMLAudioElement) {
  let context: AudioContext | undefined;
  let gain: GainNode | undefined;
  let revealed = false;
  let disposed = false;

  const play = async () => {
    try {
      if (context?.state === "suspended") await context.resume();
      await audio.play();
      return !disposed;
    } catch {
      // The visible play control lets visitors retry browser-blocked playback.
      return false;
    }
  };

  return {
    prepare() {
      if (disposed || context) return;
      try {
        context = new AudioContext();
        gain = context.createGain();
        gain.gain.value = 0;
        context.createMediaElementSource(audio).connect(gain);
        gain.connect(context.destination);
      } catch {
        audio.muted = true;
      }
      void play();
    },
    async start() {
      if (disposed) return false;
      revealed = true;
      audio.currentTime = 0;
      audio.muted = false;
      if (gain) gain.gain.value = 0.6;
      return play();
    },
    async toggle() {
      if (!revealed || disposed) return false;
      if (!audio.paused) {
        audio.pause();
        return false;
      }
      return play();
    },
    dispose() {
      disposed = true;
      audio.pause();
      if (context && context.state !== "closed") void context.close().catch(() => {});
    },
  };
}