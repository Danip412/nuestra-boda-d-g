import { afterEach, describe, expect, it, vi } from "vitest";
import { createInvitationAudio } from "@/lib/invitation-audio";

afterEach(() => vi.unstubAllGlobals());

function setup() {
  const gain = { gain: { value: 1 }, connect: vi.fn() };
  const close = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal("AudioContext", class {
    state = "running";
    destination = {};
    createGain = () => gain;
    createMediaElementSource = () => ({ connect: vi.fn() });
    close = close;
  });
  const audio = document.createElement("audio");
  let paused = true;
  Object.defineProperty(audio, "paused", { get: () => paused });
  const play = vi.spyOn(audio, "play").mockImplementation(async () => { paused = false; });
  const pause = vi.spyOn(audio, "pause").mockImplementation(() => { paused = true; });
  return { controller: createInvitationAudio(audio), audio, gain, play, pause, close };
}

describe("Invitation music timing", () => {
  it("keeps the envelope opening silent", () => {
    const { controller, gain, play } = setup();
    controller.prepare();
    expect(play).toHaveBeenCalledOnce();
    expect(gain.gain.value).toBe(0);
  });

  it("starts the track from the beginning with sound when the cover appears", async () => {
    const { controller, audio, gain } = setup();
    controller.prepare();
    audio.currentTime = 7;
    expect(await controller.start()).toBe(true);
    expect(audio.currentTime).toBe(0);
    expect(gain.gain.value).toBe(0.6);
    expect(audio.muted).toBe(false);
  });

  it("only permits toggling after the cover, and resumes without restarting", async () => {
    const { controller, audio, play, pause } = setup();
    expect(await controller.toggle()).toBe(false);
    expect(play).not.toHaveBeenCalled();
    controller.prepare();
    await controller.start();
    audio.currentTime = 15;
    expect(await controller.toggle()).toBe(false);
    expect(pause).toHaveBeenCalledOnce();
    expect(await controller.toggle()).toBe(true);
    expect(audio.currentTime).toBe(15);
  });

  it("allows a manual retry if automatic playback is blocked", async () => {
    const { controller, play } = setup();
    play.mockRejectedValueOnce(new Error("NotAllowedError"));
    expect(await controller.start()).toBe(false);
    expect(await controller.toggle()).toBe(true);
  });

  it("stops audio when leaving the invitation", () => {
    const { controller, pause, close } = setup();
    controller.prepare();
    controller.dispose();
    expect(pause).toHaveBeenCalledOnce();
    expect(close).toHaveBeenCalledOnce();
  });
});