import { describe, it, expectTypeOf } from "vitest";
import type { State, StateSummary, LGA, University, Airport, GeoPoliticalZone } from "../src/index";
import {
  getStateInfo,
  getState,
  getStateLandMass,
  getStateGeoPoliticalZone,
  getLGA,
  getStateUniversities,
  getStateAirports,
  getZones,
} from "../src/index";

describe("public types", () => {
  it("are exported from the package entry and match function return types", () => {
    expectTypeOf(getStateInfo).returns.toEqualTypeOf<State | undefined>();
    expectTypeOf(getState).returns.toEqualTypeOf<StateSummary | undefined>();
    expectTypeOf(getStateLandMass).returns.toEqualTypeOf<number | undefined>();
    expectTypeOf(getStateGeoPoliticalZone).returns.toEqualTypeOf<GeoPoliticalZone | undefined>();
    expectTypeOf(getLGA).returns.toEqualTypeOf<LGA | undefined>();
    expectTypeOf(getStateUniversities).returns.toEqualTypeOf<University[] | undefined>();
    expectTypeOf(getStateAirports).returns.toEqualTypeOf<Airport[] | undefined>();
    expectTypeOf(getZones).returns.toEqualTypeOf<GeoPoliticalZone[]>();
  });

  it("narrow fixed-value fields to unions", () => {
    expectTypeOf<Airport["iataCode"]>().toEqualTypeOf<string | null>();
    expectTypeOf<Airport["type"]>().toEqualTypeOf<"International" | "Domestic">();
    expectTypeOf<University["type"]>().toEqualTypeOf<"Federal" | "State" | "Private">();
  });
});
