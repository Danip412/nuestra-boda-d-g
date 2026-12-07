import { describe, expect, it } from "vitest";
import { clampAttendees, findGuest, guests } from "@/lib/guests";

describe("pases por invitación", () => {
  it("no permite confirmar más personas que los pases", () => {
    expect(clampAttendees(9, 5)).toBe(5);
  });
  it("permite confirmar hasta el máximo de pases", () => {
    expect(clampAttendees(5, 5)).toBe(5);
  });
  it("no baja de una persona", () => {
    expect(clampAttendees(0, 5)).toBe(1);
  });
  it("cada invitación tiene un enlace único", () => {
    expect(new Set(guests.map((g) => g.id)).size).toBe(guests.length);
  });
  it("encuentra la invitación por su enlace", () => {
    expect(findGuest(guests[0]!.id)?.name).toBe(guests[0]!.name);
    expect(findGuest("no-existe")).toBeUndefined();
  });
});
