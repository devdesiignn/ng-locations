import { describe, it, expect } from "vitest";
import { getAllStatesInfo, getZones } from "@/functions";

// Official LGA counts per state (INEC: 774 LGAs in total).
const OFFICIAL_LGA_COUNTS: Record<string, number> = {
  Abia: 17,
  Adamawa: 21,
  "Akwa Ibom": 31,
  Anambra: 21,
  Bauchi: 20,
  Bayelsa: 8,
  Benue: 23,
  Borno: 27,
  "Cross River": 18,
  Delta: 25,
  Ebonyi: 13,
  Edo: 18,
  Ekiti: 16,
  Enugu: 17,
  "Federal Capital Territory": 6,
  Gombe: 11,
  Imo: 27,
  Jigawa: 27,
  Kaduna: 23,
  Kano: 44,
  Katsina: 34,
  Kebbi: 21,
  Kogi: 21,
  Kwara: 16,
  Lagos: 20,
  Nasarawa: 13,
  Niger: 25,
  Ogun: 20,
  Ondo: 18,
  Osun: 30,
  Oyo: 33,
  Plateau: 17,
  Rivers: 23,
  Sokoto: 23,
  Taraba: 16,
  Yobe: 17,
  Zamfara: 14,
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

describe("dataset integrity", () => {
  const states = getAllStatesInfo();

  it("has 774 LGAs in total", () => {
    const total = states.reduce((sum, state) => sum + state.lgas.length, 0);
    expect(total).toBe(774);
  });

  it.each(Object.entries(OFFICIAL_LGA_COUNTS))("%s has %i LGAs", (name, count) => {
    const state = states.find((s) => s.name === name);
    expect(state?.lgas.length).toBe(count);
  });

  it("has no duplicate LGA names within a state", () => {
    for (const state of states) {
      const names = state.lgas.map((lga) => lga.name.toLowerCase());
      expect(new Set(names).size, state.name).toBe(names.length);
    }
  });

  it("uses unique, lowercase UUIDs for every state and LGA", () => {
    const ids = states.flatMap((state) => [state.id, ...state.lgas.map((lga) => lga.id)]);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(UUID);
  });

  it("assigns every state a known geo-political zone", () => {
    const zones = getZones();
    for (const state of states) expect(zones, state.name).toContain(state.geopoliticalZone);
  });

  it("keeps LGA names distinct within a state even after lenient normalization", () => {
    const norm = (name: string) =>
      name
        .toLowerCase()
        .replace(/['’`]/g, "")
        .replace(/[\s\-_/]+/g, " ")
        .trim();
    for (const state of states) {
      const names = state.lgas.map((lga) => norm(lga.name));
      expect(new Set(names).size, state.name).toBe(names.length);
    }
  });

  it("uses a valid IATA code, or null for airports without one", () => {
    for (const state of states) {
      for (const airport of state.airports)
        expect(airport.iataCode ?? "null", airport.name).toMatch(/^([A-Z]{3}|null)$/);
    }
  });

  it("lists each airport under only one state", () => {
    const names = states.flatMap((state) => state.airports.map((airport) => airport.name));
    expect(new Set(names).size).toBe(names.length);
  });

  it("matches the national land area total published by the NBS", () => {
    const total = states.reduce((sum, state) => sum + state.landMass, 0);
    expect(total).toBe(909_890);
  });

  it("marks only officially designated airports as International", () => {
    const codes = states
      .flatMap((state) => state.airports)
      .filter((airport) => airport.type === "International")
      .map((airport) => airport.iataCode)
      .sort();
    expect(codes).toEqual(["ABV", "ENU", "KAN", "LOS", "PHC", "QUO"]);
  });

  it("has no IATA code only for airports missing from IATA's directory", () => {
    const names = states
      .flatMap((state) => state.airports)
      .filter((airport) => airport.iataCode === null)
      .map((airport) => airport.name)
      .sort();
    expect(names).toEqual([
      "Bayelsa International Airport",
      "Dutse International Airport",
      "Ebonyi International Airport",
      "Jalingo Airport",
      "Sir Ahmadu Bello International Airport",
    ]);
  });

  it("gives every airport a different IATA code", () => {
    const codes = states.flatMap((state) => state.airports.flatMap((airport) => airport.iataCode ?? []));
    expect(new Set(codes).size).toBe(codes.length);
  });

  it("has every university on the NUC lists", () => {
    const universities = states.flatMap((state) => state.universities);
    expect(universities.filter((university) => university.type === "Federal")).toHaveLength(79);
    expect(universities.filter((university) => university.type === "State")).toHaveLength(69);
    expect(universities.filter((university) => university.type === "Private")).toHaveLength(207);
  });

  it("lists each university only once, with a town", () => {
    const universities = states.flatMap((state) => state.universities);
    const names = universities.map((university) => university.name);
    expect(new Set(names).size).toBe(names.length);
    for (const { name, location } of universities) expect(location.trim(), name).not.toBe("");
  });
});
