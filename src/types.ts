/** Full data for a state (or the FCT). */
export type State = {
  name: string;
  capital: string;
  id: string;
  lgas: LGA[];
  land_mass: string;
  universities: University[];
  airports: Airport[];
  geopolitical_zone: string;
};

/** The name and ID of a state. */
export type StateSummary = Pick<State, "name" | "id">;

/** A Local Government Area. */
export type LGA = { name: string; id: string };

export type University = {
  name: string;
  location: string;
  type: string;
};

export type Airport = {
  name: string;
  IATA_code: string;
  type: string;
};

/** Internal shape of a dataset entry. Not part of the public API. */
export type LocationRecord = {
  state: State;
};
