import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Rsvp } from "@/components/Rsvp";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe("RSVP WhatsApp destination", () => {
  it.each(["si", "no"])("sends the %s confirmation to the requested number", (attending) => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    render(<Rsvp guest={{ id: "familia-prueba", name: "Familia Prueba", kind: "Familia", passes: 3 }} />);
    if (attending === "no") fireEvent.click(screen.getByLabelText("Lo sentimos, no podremos ir"));
    fireEvent.click(screen.getByRole("button", { name: "Enviar confirmación" }));
    expect(open).toHaveBeenCalledOnce();
    expect(open).toHaveBeenCalledWith(expect.stringMatching(/^https:\/\/wa\.me\/584247196568\?text=/), "_blank");
  });
});