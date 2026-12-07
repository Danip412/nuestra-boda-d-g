// Lista de invitaciones personalizadas: edita aquí nombre, tipo y pases.
// El "id" forma el enlace único de cada invitación (?i=id).
export type GuestKind = "Familia" | "Pareja" | "Persona";

export type Guest = {
  id: string;
  name: string;
  kind: GuestKind;
  passes: number;
};

export const guests: Guest[] = [
  { id: "familia-rodriguez-paredes", name: "Familia Rodríguez Paredes", kind: "Familia", passes: 5 },
  { id: "carlos-y-maria", name: "Carlos & María", kind: "Pareja", passes: 2 },
  { id: "andrea-montilva", name: "Andrea Montilva", kind: "Persona", passes: 1 },
];

export function findGuest(id: string | undefined): Guest | undefined {
  if (!id) return undefined;
  return guests.find((g) => g.id === id);
}

/** Keeps the number of confirmed people between 1 and the invitation's passes. */
export function clampAttendees(value: number, passes: number): number {
  const max = Math.max(1, Math.floor(passes));
  if (!Number.isFinite(value)) return 1;
  return Math.min(max, Math.max(1, Math.floor(value)));
}

export function inviteLink(origin: string, guest: Guest): string {
  return `${origin}/?i=${encodeURIComponent(guest.id)}`;
}
