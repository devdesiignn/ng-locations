import { describe, it, expect } from "vitest";
import {
  getAllStatesInfo,
  getAllStates,
  getStateInfo,
  getState,
  getStateCapital,
  getStateLandMass,
  getStateGeoPoliticalZone,
  getStateLGAs,
  getLGA,
  getStateUniversities,
  getStateAirports,
} from "@/functions";

// Known fixture data from the dataset
const ABIA_ID = "2e14a7ed-349a-44f6-9e12-abfec3e5f6ed";
const ABIA_NAME = "Abia";
const ABA_SOUTH_ID = "4c840cb1-8f58-40d3-9aff-5a3b77fdba71";

describe("getAllStatesInfo", () => {
  it("returns 36 states + FCT (37 total)", () => {
    expect(getAllStatesInfo()).toHaveLength(37);
  });

  it("each state has the expected shape", () => {
    expect(Object.keys(getAllStatesInfo()[0]).sort()).toEqual(
      ["airports", "capital", "geopoliticalZone", "id", "landMass", "lgas", "name", "universities"].sort(),
    );
  });
});

describe("getAllStates", () => {
  it("returns only name and id per state", () => {
    expect(Object.keys(getAllStates()[0])).toEqual(["name", "id"]);
  });
});

describe("getStateInfo", () => {
  it("finds a state by ID", () => {
    expect(getStateInfo(ABIA_ID)?.name).toBe("Abia");
  });

  it("finds a state by ID regardless of casing and whitespace", () => {
    expect(getStateInfo(`  ${ABIA_ID.toUpperCase()} `)?.name).toBe("Abia");
  });

  it("finds a state by name in any casing", () => {
    expect(getStateInfo("Abia")?.id).toBe(ABIA_ID);
    expect(getStateInfo("abia")?.id).toBe(ABIA_ID);
    expect(getStateInfo("LAGOS")?.name).toBe("Lagos");
    expect(getStateInfo("  Lagos  ")?.name).toBe("Lagos");
  });

  it("returns undefined for unknown input", () => {
    expect(getStateInfo("not-a-real-state")).toBeUndefined();
  });
});

describe("getState", () => {
  it("returns only name and id", () => {
    expect(getState(ABIA_NAME)).toEqual({ id: ABIA_ID, name: "Abia" });
  });

  it("returns undefined if not found", () => {
    expect(getState("nowhere")).toBeUndefined();
  });
});

describe("getStateCapital", () => {
  it("returns capital by state name or ID", () => {
    expect(getStateCapital("Abia")).toBe("Umuahia");
    expect(getStateCapital(ABIA_ID)).toBe("Umuahia");
    expect(getStateCapital("lagos")).toBe("Ikeja");
  });

  it("returns undefined if not found", () => {
    expect(getStateCapital("fake")).toBeUndefined();
  });
});

describe("getStateLandMass", () => {
  it("returns land mass in km² as a number", () => {
    expect(getStateLandMass("Abia")).toBe(4900);
    expect(getStateLandMass("Lagos")).toBe(3671);
  });

  it("returns undefined if not found", () => {
    expect(getStateLandMass("nowhere")).toBeUndefined();
  });
});

describe("getStateGeoPoliticalZone", () => {
  it("returns geo-political zone by name or ID", () => {
    expect(getStateGeoPoliticalZone("Abia")).toBe("South East");
    expect(getStateGeoPoliticalZone(ABIA_ID)).toBe("South East");
  });

  it("returns undefined if not found", () => {
    expect(getStateGeoPoliticalZone("nowhere")).toBeUndefined();
  });
});

describe("getStateLGAs", () => {
  it("returns LGAs with name and id", () => {
    const lgas = getStateLGAs("Abia");
    expect(lgas).toHaveLength(17);
    expect(Object.keys(lgas![0])).toEqual(["name", "id"]);
  });

  it("returns undefined if state not found", () => {
    expect(getStateLGAs("nowhere")).toBeUndefined();
  });
});

describe("getLGA", () => {
  it("finds an LGA by ID", () => {
    expect(getLGA(ABIA_ID, ABA_SOUTH_ID)?.name).toBe("Aba South");
  });

  it("finds an LGA by name in any casing", () => {
    expect(getLGA("Abia", "Aba South")?.id).toBe(ABA_SOUTH_ID);
    expect(getLGA("abia", "aba south")?.id).toBe(ABA_SOUTH_ID);
  });

  it("returns undefined if state not found", () => {
    expect(getLGA("nowhere", "something")).toBeUndefined();
  });

  it("returns undefined if LGA not found within valid state", () => {
    expect(getLGA("Abia", "Fake LGA")).toBeUndefined();
  });
});

describe("getStateUniversities", () => {
  it("returns universities with name, location and type", () => {
    const unis = getStateUniversities("Abia");
    expect(unis!.length).toBeGreaterThan(0);
    expect(Object.keys(unis![0]).sort()).toEqual(["location", "name", "type"]);
  });

  it("returns undefined if state not found", () => {
    expect(getStateUniversities("nowhere")).toBeUndefined();
  });
});

describe("getStateAirports", () => {
  it("returns airports with an IATA code", () => {
    expect(getStateAirports("Lagos")).toContainEqual({
      name: "Murtala Muhammed International Airport",
      iataCode: "LOS",
      type: "International",
    });
  });

  it("uses null for airports without an IATA code", () => {
    expect(getStateAirports("Bayelsa")![0].iataCode).toBeNull();
  });

  it("returns an empty array for a state without airports", () => {
    expect(getStateAirports("Abia")).toEqual([]);
  });

  it("returns undefined if state not found", () => {
    expect(getStateAirports("nowhere")).toBeUndefined();
  });
});

describe("independent query results", () => {
  it("keeps LGA lookups intact when a caller removes a list item", () => {
    const removed = getStateLGAs(ABIA_NAME)!.shift()!;
    expect(getLGA(ABIA_NAME, removed.id)).toEqual(removed);
  });

  it("does not share nested records between queries", () => {
    const state = getStateInfo("Lagos")!;
    const all = getAllStatesInfo().find((s) => s.name === "Lagos")!;
    const airports = getStateAirports("Lagos")!;
    const universities = getStateUniversities("Lagos")!;
    const lga = getLGA("Lagos", all.lgas[0].id)!;

    const original = structuredClone(state);
    state.capital = "changed";
    all.lgas[0].name = "changed";
    lga.id = "changed";
    airports[0].name = "changed";
    universities[0].name = "changed";
    expect(getStateInfo("Lagos")).toEqual(original);
  });
});

describe("non-string input", () => {
  it("returns undefined instead of throwing", () => {
    const bad = [undefined, null, 42, {}] as unknown as string[];
    for (const input of bad) {
      expect(getStateInfo(input)).toBeUndefined();
      expect(getLGA("Abia", input)).toBeUndefined();
    }
  });

  it("does not match an empty string", () => {
    expect(getStateInfo("")).toBeUndefined();
    expect(getStateInfo("   ")).toBeUndefined();
  });
});
