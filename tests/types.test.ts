import { describe, it, expectTypeOf } from "vitest";
import type { State, StateSummary, LGA, University, Airport } from "../src/index";
import { getStateInfo, getState, getLGA, getStateUniversities, getStateAirports } from "../src/index";

describe("public types", () => {
  it("are exported from the package entry and match function return types", () => {
    expectTypeOf(getStateInfo).returns.toEqualTypeOf<State | string>();
    expectTypeOf(getState).returns.toEqualTypeOf<StateSummary | string>();
    expectTypeOf(getLGA).returns.toEqualTypeOf<LGA | string>();
    expectTypeOf(getStateUniversities).returns.toEqualTypeOf<University[] | string>();
    expectTypeOf(getStateAirports).returns.toEqualTypeOf<Airport[] | string>();
  });
});
