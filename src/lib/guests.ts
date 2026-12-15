// Lista de invitaciones personalizadas: edita aquí nombre, tipo y pases.
// El "id" forma el enlace único de cada invitación (?i=id).
export type GuestKind = "Familia" | "Pareja" | "Persona";

export type Guest = {
  id: string;
  name: string;
  kind: GuestKind;
  passes: number | null;
};

export const guests: Guest[] = [
  { id: "familia-torres", name: "Familia Torres", kind: "Familia", passes: 3 },
  { id: "elizabeth-sanchez", name: "Elizabeth Sanchez", kind: "Persona", passes: 1 },
  { id: "gregorio-y-carolina-corredor", name: "Gregorio y Carolina Corredor", kind: "Pareja", passes: 2 },
  { id: "lopez-joshe-y-karina-mendez", name: "Lopez Joshe y Karina Mendez", kind: "Pareja", passes: 2 },
  { id: "familia-luna-perez", name: "Familia Luna Pérez", kind: "Familia", passes: 2 },
  { id: "familia-urrea-contreras", name: "Familia Urrea Contreras", kind: "Familia", passes: 2 },
  { id: "familia-pulido-jaimes", name: "Familia Pulido Jaimes", kind: "Familia", passes: 2 },
  { id: "yasbeth-hernandez", name: "Yasbeth Hernandez", kind: "Persona", passes: 2 },
  { id: "familia-gonzalez-chacon", name: "Familia Gonzalez Chacón", kind: "Familia", passes: 5 },
  { id: "lucia-gonzalez", name: "Lucia Gonzalez", kind: "Persona", passes: 1 },
  { id: "familia-tellez-salas", name: "Familia Tellez Salas", kind: "Familia", passes: 2 },
  { id: "leonor-gelviz", name: "Leonor Gelviz", kind: "Persona", passes: 1 },
  { id: "luis-sepulveda", name: "Luis Sepulveda", kind: "Persona", passes: 4 },
  { id: "jesus-contreras", name: "Jesús Contreras", kind: "Persona", passes: 1 },
  { id: "marly-d-santiago", name: "Marly D'Santiago", kind: "Persona", passes: 1 },
  { id: "familia-rangel-pavon", name: "Familia Rangel Pavón", kind: "Familia", passes: 2 },
  { id: "familia-flores-uscategui", name: "Familia Flores Uscategui", kind: "Familia", passes: 2 },
  { id: "belkis-lopez", name: "Belkis Lopez", kind: "Persona", passes: 3 },
  { id: "trinidad-castillo", name: "Trinidad Castillo", kind: "Persona", passes: 2 },
  { id: "jasmin-uribe", name: "Jasmin Uribe", kind: "Persona", passes: 2 },
  { id: "nacho", name: "Nacho", kind: "Persona", passes: 1 },
  { id: "javier-y-faviola-gelviz", name: "Javier y Faviola Gelviz", kind: "Pareja", passes: 2 },
  { id: "milena-y-cristian-jaimes", name: "Milena y Cristian Jaimes", kind: "Pareja", passes: 2 },
  { id: "alirio-y-gladys", name: "Alirio y Gladys", kind: "Pareja", passes: 2 },
  { id: "mireya-mendoza", name: "Mireya Mendoza", kind: "Persona", passes: 1 },
  { id: "hildamar-moneada-useche", name: "Hildamar Moneada Useche", kind: "Persona", passes: 2 },
  { id: "rosi-ramirez", name: "Rosi Ramirez", kind: "Persona", passes: 1 },
  { id: "familia-paredes-rojas", name: "Familia Paredes Rojas", kind: "Familia", passes: 2 },
  { id: "esther-florez", name: "Esther Florez", kind: "Persona", passes: 1 },
  { id: "idiana-romero", name: "Idiana Romero", kind: "Persona", passes: 1 },
  { id: "familia-rodriguez", name: "Familia Rodriguez", kind: "Familia", passes: null },
  { id: "familia-paredes", name: "Familia Paredes", kind: "Familia", passes: null },
  { id: "familia-paredes-urrea-colmenares", name: "Familia Paredes Urrea Colmenares", kind: "Familia", passes: null },
  { id: "familia-urrea-paredes", name: "Familia Urrea Paredes", kind: "Familia", passes: null },
  { id: "familia-sanchez-paredes", name: "Familia Sanchez Paredes", kind: "Familia", passes: null },
  { id: "santos-rodriguez", name: "Santos Rodriguez", kind: "Persona", passes: null },
  { id: "nayelly-mendoza-y-cobany-corraloz", name: "Nayelly Mendoza y Cobany Corraloz", kind: "Pareja", passes: 2 },
  { id: "familia-castillo-castro", name: "Familia Castillo Castro", kind: "Familia", passes: 2 },
  { id: "familia-navas", name: "Familia Navas", kind: "Familia", passes: 3 },
  { id: "betina-morales-sanchez-vanessa-canchica-morales-marianela-morales-sanchez", name: "Betina Morales Sanchez / Vanessa Canchica Morales / Marianela Morales Sanchez", kind: "Persona", passes: 3 },
  { id: "familia-kahwaty-martinez", name: "Familia Kahwaty Martinez", kind: "Familia", passes: 2 },
  { id: "familia-castillo-munoz", name: "Familia Castillo Muñoz", kind: "Familia", passes: 3 },
  { id: "nelson-castillo-castro", name: "Nelson Castillo Castro", kind: "Persona", passes: 1 },
  { id: "yoly-castillo", name: "Yoly Castillo", kind: "Persona", passes: 3 },
  { id: "yineth-medina-y-esposo", name: "Yineth Medina y esposo", kind: "Pareja", passes: 2 },
  { id: "familia-bustamante", name: "Familia Bustamante", kind: "Familia", passes: 3 },
  { id: "familia-rodriguez-paredes", name: "Familia Rodriguez Paredes", kind: "Familia", passes: 6 },
  { id: "familia-paredes-morillo", name: "Familia Paredes Morillo", kind: "Familia", passes: 2 },
  { id: "familia-d-santiago-paredes", name: "Familia D'Santiago Paredes", kind: "Familia", passes: 4 },
  { id: "familia-becerra-paredes", name: "Familia Becerra Paredes", kind: "Familia", passes: 3 },
  { id: "familia-pavy-paredes", name: "Familia Pavy Paredes", kind: "Familia", passes: 4 },
  { id: "cinthia-de-paredes", name: "Cinthia de Paredes", kind: "Persona", passes: 2 },
  { id: "yaneeth-moreno-paredes", name: "Yaneeth Moreno Paredes", kind: "Persona", passes: 2 },
  { id: "familia-romero-cardenas", name: "Familia Romero Cardenas", kind: "Familia", passes: 8 },
  { id: "familia-garcia-romero", name: "Familia Garcia Romero", kind: "Familia", passes: 2 },
  { id: "richard-y-lauren-romero", name: "Richard y Lauren Romero", kind: "Pareja", passes: 2 },
  { id: "familia-rodriguez-martinez", name: "Familia Rodriguez Martinez", kind: "Familia", passes: 4 },
  { id: "familia-hernandez-rodriguez", name: "Familia Hernandez Rodriguez", kind: "Familia", passes: 3 },
  { id: "esperanza-panqueva-y-esposo", name: "Esperanza Panqueva y esposo", kind: "Pareja", passes: 2 },
  { id: "familia-rodriguez-moreno", name: "Familia Rodriguez Moreno", kind: "Familia", passes: 2 },
  { id: "enrrique-y-magaly-panqueva", name: "Enrrique y Magaly Panqueva", kind: "Pareja", passes: 2 },
  { id: "nancy-ortiz-duque-ortiz", name: "Nancy Ortiz Duque Ortiz", kind: "Persona", passes: 1 },
  { id: "milagros-munoz", name: "Milagros Muñoz", kind: "Persona", passes: 1 },
  { id: "edison", name: "Edison", kind: "Persona", passes: 1 },
  { id: "natanael", name: "Natanael", kind: "Persona", passes: 2 },
  { id: "familia-duarte-pernia", name: "Familia Duarte Pernia", kind: "Familia", passes: 6 },
  { id: "orlando-e-hilda-marquez", name: "Orlando e Hilda Marquez", kind: "Pareja", passes: 2 },
  { id: "familia-viloria-hinojosa", name: "Familia Viloria Hinojosa", kind: "Familia", passes: 3 },
  { id: "yomar-moreno", name: "Yomar Moreno", kind: "Persona", passes: 3 },
  { id: "diana-lozano", name: "Diana Lozano", kind: "Persona", passes: 1 },
  { id: "linda-y-oriana-diaz", name: "Linda y Oriana Diaz", kind: "Pareja", passes: 2 },
  { id: "familia-salas-pena", name: "Familia Salas Peña", kind: "Familia", passes: 5 },
  { id: "familia-sanchez-urbina", name: "Familia Sanchez Urbina", kind: "Familia", passes: 4 },
  { id: "familia-jaimes-cuadros", name: "Familia Jaimes Cuadros", kind: "Familia", passes: 4 },
  { id: "yarisma-castillo", name: "Yarisma Castillo", kind: "Persona", passes: 1 },
  { id: "rafael-berbesi", name: "Rafael Berbesi", kind: "Persona", passes: 1 },
  { id: "familia-vivas", name: "Familia Vivas", kind: "Familia", passes: 2 },
  { id: "coromoto-y-chavely-vanegas", name: "Coromoto y Chavely Vanegas", kind: "Pareja", passes: 2 },
  { id: "maria-fernandez", name: "María Fernández", kind: "Persona", passes: 1 },
];

export function findGuest(id: string | undefined): Guest | undefined {
  if (!id) return undefined;
  return guests.find((g) => g.id === id);
}

/** Keeps the number of confirmed people between 1 and the invitation's passes. */
export function clampAttendees(value: number, passes: number | null): number {
  if (!Number.isFinite(value)) return 1;
  if (passes === null) return Math.max(1, Math.floor(value));
  const max = Math.max(1, Math.floor(passes));
  return Math.min(max, Math.max(1, Math.floor(value)));
}

export function inviteLink(origin: string, guest: Guest): string {
  return `${origin}${import.meta.env.BASE_URL}?i=${encodeURIComponent(guest.id)}`;
}
