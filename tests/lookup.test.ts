import { describe, it, expect } from "vitest";
import {
  getStateCapital,
  getLGA,
  getZones,
  getStatesByZone,
  getStatesByLGA,
  getAllStates,
  getState,
} from "@/functions";

describe("lenient state matching", () => {
  it.each(["FCT", "fct", "Abuja", "FCT Abuja", "Federal Capital Territory"])("resolves %s to the FCT", (input) => {
    expect(getStateCapital(input)).toBe("Abuja");
  });

  it.each(["Cross-River", "cross_river", "Cross  River", "CROSS RIVER"])("resolves %s to Cross River", (input) => {
    expect(getStateCapital(input)).toBe("Calabar");
  });

  it('accepts a trailing "State"', () => {
    expect(getStateCapital("Lagos State")).toBe("Ikeja");
    expect(getStateCapital("akwa-ibom state")).toBe("Uyo");
  });

  it("does not resolve partial names", () => {
    expect(getStateCapital("Lag")).toBeUndefined();
  });
});

describe("lenient LGA matching", () => {
  it("ignores apostrophes", () => {
    expect(getLGA("Kaduna", "Jemaa")?.name).toBe("Jema'a");
  });

  it("treats hyphens, slashes and spaces alike", () => {
    expect(getLGA("Lagos", "ibeju lekki")?.name).toBe("Ibeju-Lekki");
    expect(getLGA("Rivers", "Obio Akpor")?.name).toBe("Obio/Akpor");
  });
});

describe("earlier LGA spellings", () => {
  it.each([
    ["Abia", "Osisioma", "Osisioma Ngwa"],
    ["Adamawa", "Fufure", "Fufore"],
    ["Adamawa", "Gayuk", "Guyuk"],
    ["Adamawa", "Grie", "Girei"],
    ["Cross River", "Yakuur", "Yakurr"],
    ["FCT", "Municipal Area Council", "Abuja Municipal Area Council"],
    ["Nasarawa", "Nasarawa Egon", "Nasarawa Eggon"],
    ["Niger", "Moya", "Muya"],
    ["Oyo", "Oyo", "Oyo West"],
    ["Rivers", "Emuoha", "Emohua"],
    ["Taraba", "Kumi", "Kurmi"],
    ["Zamfara", "Chafe", "Tsafe"],
  ])("%s: %s still resolves, to %s", (state, before, after) => {
    expect(getLGA(state, before)?.name).toBe(after);
    expect(getLGA(state, after)?.name).toBe(after);
    expect(getStatesByLGA(before)).toEqual([getState(state)]);
  });
});

describe("getZones", () => {
  it("returns the six zones", () => {
    expect(getZones()).toHaveLength(6);
  });

  it("returns a copy", () => {
    getZones().pop();
    expect(getZones()).toHaveLength(6);
  });

  it("covers every state exactly once", () => {
    const total = getZones().reduce((sum, zone) => sum + getStatesByZone(zone).length, 0);
    expect(total).toBe(getAllStates().length);
  });
});

describe("getStatesByZone", () => {
  it("returns the South West states", () => {
    const names = getStatesByZone("South West")
      .map((s) => s.name)
      .sort();
    expect(names).toEqual(["Ekiti", "Lagos", "Ogun", "Ondo", "Osun", "Oyo"]);
  });

  it("is lenient about casing and hyphens", () => {
    expect(getStatesByZone("south-west")).toEqual(getStatesByZone("South West"));
  });

  it("returns an empty array for an unknown zone", () => {
    expect(getStatesByZone("Middle Belt")).toEqual([]);
    expect(getStatesByZone("")).toEqual([]);
  });
});

describe("getStatesByLGA", () => {
  it("finds the state of a unique LGA", () => {
    expect(getStatesByLGA("Agege").map((s) => s.name)).toEqual(["Lagos"]);
  });

  it("returns every state for a shared LGA name", () => {
    expect(
      getStatesByLGA("Surulere")
        .map((s) => s.name)
        .sort(),
    ).toEqual(["Lagos", "Oyo"]);
  });

  it("finds exactly one state by LGA UUID", () => {
    expect(getStatesByLGA("4c840cb1-8f58-40d3-9aff-5a3b77fdba71").map((s) => s.name)).toEqual(["Abia"]);
  });

  it("returns an empty array when nothing matches", () => {
    expect(getStatesByLGA("Atlantis")).toEqual([]);
    expect(getStatesByLGA(undefined as unknown as string)).toEqual([]);
  });
});
