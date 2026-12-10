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
    expect(findGuest("familia-torres")?.name).toBe("Familia Torres");
    expect(findGuest("no-existe")).toBeUndefined();
  });
  it("las invitaciones ilimitadas no tienen un máximo artificial", () => {
    expect(clampAttendees(150, null)).toBe(150);
    expect(clampAttendees(0, null)).toBe(1);
  });
  it("conserva una sola invitación para Edison", () => {
    expect(guests.filter((guest) => guest.name === "Edison")).toHaveLength(1);
  });
  it("la lista contiene 79 invitaciones, 171 pases numerados y 6 ilimitadas", () => {
    expect(guests).toHaveLength(79);
    expect(guests.reduce((total, guest) => total + (guest.passes ?? 0), 0)).toBe(171);
    expect(guests.filter((guest) => guest.passes === null)).toHaveLength(6);
  });
});


describe("lista de las tres imágenes", () => {
  it.each<[string, number | null]>([
    ["Familia Torres", 3],
    ["Elizabeth Sanchez", 1],
    ["Gregorio y Carolina Corredor", 2],
    ["Lopez Joshe y Karina Mendez", 2],
    ["Familia Luna Pérez", 2],
    ["Familia Urrea Contreras", 2],
    ["Familia Pulido Jaimes", 2],
    ["Yasbeth Hernandez", 2],
    ["Familia Gonzalez Chacón", 5],
    ["Lucia Gonzalez", 1],
    ["Familia Tellez Salas", 2],
    ["Leonor Gelviz", 1],
    ["Luis Sepulveda", 4],
    ["Jesús Contreras", 1],
    ["Marly D'Santiago", 1],
    ["Familia Rangel Pavón", 2],
    ["Familia Flores Uscategui", 2],
    ["Belkis Lopez", 3],
    ["Trinidad Castillo", 2],
    ["Jasmin Uribe", 2],
    ["Nacho", 1],
    ["Javier y Faviola Gelviz", 2],
    ["Milena y Cristian Jaimes", 2],
    ["Alirio y Gladys", 2],
    ["Mireya Mendoza", 1],
    ["Hildamar Moneada Useche", 2],
    ["Rosi Ramirez", 1],
    ["Familia Paredes Rojas", 2],
    ["Esther Florez", 1],
    ["Idiana Romero", 1],
    ["Familia Rodriguez", null],
    ["Familia Paredes", null],
    ["Familia Paredes Urrea Colmenares", null],
    ["Familia Urrea Paredes", null],
    ["Familia Sanchez Paredes", null],
    ["Santos Rodriguez", null],
    ["Nayelly Mendoza y Cobany Corraloz", 2],
    ["Familia Castillo Castro", 2],
    ["Familia Navas", 3],
    ["Betina Morales Sanchez / Vanessa Canchica Morales / Marianela Morales Sanchez", 3],
    ["Familia Kahwaty Martinez", 2],
    ["Familia Castillo Muñoz", 3],
    ["Nelson Castillo Castro", 1],
    ["Yoly Castillo", 3],
    ["Yineth Medina y esposo", 2],
    ["Familia Bustamante", 3],
    ["Familia Rodriguez Paredes", 6],
    ["Familia Paredes Morillo", 2],
    ["Familia D'Santiago Paredes", 4],
    ["Familia Becerra Paredes", 3],
    ["Familia Pavy Paredes", 4],
    ["Cinthia de Paredes", 2],
    ["Yaneeth Moreno Paredes", 2],
    ["Familia Romero Cardenas", 8],
    ["Familia Garcia Romero", 2],
    ["Richard y Lauren Romero", 2],
    ["Familia Rodriguez Martinez", 4],
    ["Familia Hernandez Rodriguez", 3],
    ["Esperanza Panqueva y esposo", 2],
    ["Familia Rodriguez Moreno", 2],
    ["Enrrique y Magaly Panqueva", 2],
    ["Nancy Ortiz Duque Ortiz", 1],
    ["Milagros Muñoz", 1],
    ["Edison", 1],
    ["Natanael", 2],
    ["Familia Duarte Pernia", 6],
    ["Orlando e Hilda Marquez", 2],
    ["Familia Viloria Hinojosa", 3],
    ["Yomar Moreno", 3],
    ["Diana Lozano", 1],
    ["Linda y Oriana Diaz", 2],
    ["Familia Salas Peña", 5],
    ["Familia Sanchez Urbina", 4],
    ["Familia Jaimes Cuadros", 4],
    ["Yarisma Castillo", 1],
    ["Rafael Berbesi", 1],
    ["Familia Vivas", 2],
    ["Coromoto y Chavely Vanegas", 2],
    ["María Fernández", 1],
  ])("%s conserva sus pases asignados", (name, passes) => {
    const guest = guests.find((entry) => entry.name === name);
    expect(guest).toBeDefined();
    expect(guest?.passes).toBe(passes);
    if (guest) expect(clampAttendees(150, guest.passes)).toBe(passes ?? 150);
  });
});
