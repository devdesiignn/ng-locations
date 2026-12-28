export type GeoPoliticalZone =
  | "North Central"
  | "North East"
  | "North West"
  | "South East"
  | "South South"
  | "South West";

/** Full data for a state (or the FCT). */
export type State = {
  name: string;
  capital: string;
  id: string;
  lgas: LGA[];
  /** Land area in square kilometres. */
  landMass: number;
  universities: University[];
  airports: Airport[];
  geopoliticalZone: GeoPoliticalZone;
};

/** The name and ID of a state. */
export type StateSummary = Pick<State, "name" | "id">;

/** A Local Government Area. */
export type LGA = { name: string; id: string };

export type University = {
  name: string;
  location: string;
  type: "Federal" | "State" | "Private";
};

export type Airport = {
  name: string;
  /** Three-letter IATA code, or `null` if the airport has none. */
  iataCode: string | null;
  type: "International" | "Domestic";
};

/** Internal shape of a dataset entry. Not part of the public API. */
export type LocationRecord = {
  state: State;
};
