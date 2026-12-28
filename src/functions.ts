/**
 * @author Muiz Haruna (devdesiignn) <hmuiyze@gmail.com>
 * @package ng-locations
 */

import type { State, StateSummary, LGA, University, Airport, GeoPoliticalZone } from "@/types";
import { NigeriaLocations } from "@/data/ng-locations";

/**
 * Normalizes a lookup key so that common spelling variants compare equal:
 * lowercased, apostrophes removed, and runs of spaces, hyphens, underscores
 * and slashes collapsed to a single space ("Cross-River" → "cross river",
 * "Jema'a" → "jemaa", "Obio/Akpor" → "obio akpor").
 * Applied to both the user's input and the dataset names before matching.
 * Non-string input (e.g. `undefined` from plain JS callers) becomes an empty key, which never matches.
 */
function normalize(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .toLowerCase()
    .replace(/['’`]/g, "")
    .replace(/[\s\-_/]+/g, " ")
    .trim();
}

/** Normalizes an ID key. IDs are UUIDs, so only whitespace and casing are ignored. */
function normalizeId(value: unknown): string {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

/** Alternative names for states, keyed by normalized form. */
const STATE_ALIASES: Record<string, string> = {
  fct: "federal capital territory",
  abuja: "federal capital territory",
  "fct abuja": "federal capital territory",
  "abuja fct": "federal capital territory",
};

/** Normalizes a state key, resolving aliases and a trailing "State" ("Lagos State" → "lagos"). */
function normalizeStateKey(value: unknown): string {
  const key = normalize(value).replace(/ state$/, "");
  return STATE_ALIASES[key] ?? key;
}

/**
 * @function findState
 * Internal helper. Matches a state by its UUID, name or alias (see `normalize`).
 *
 * @param {string} idOrName - A state UUID or state name.
 * @returns {State | undefined}
 */
function findState(idOrName: string): State | undefined {
  const id = normalizeId(idOrName);
  const key = normalizeStateKey(idOrName);
  if (!key) return undefined;
  return NigeriaLocations.find((location) => {
    return location.state.id === id || normalize(location.state.name) === key;
  })?.state;
}

/** Earlier spellings of LGA names, keyed by normalized form, so lookups written against them keep working. */
const LGA_ALIASES: Record<string, string> = {
  chafe: "tsafe",
  emuoha: "emohua",
  fufure: "fufore",
  gayuk: "guyuk",
  grie: "girei",
  kumi: "kurmi",
  moya: "muya",
  "municipal area council": "abuja municipal area council",
  "nasarawa egon": "nasarawa eggon",
  osisioma: "osisioma ngwa",
  oyo: "oyo west",
  yakuur: "yakurr",
};

/**
 * @function findLGA
 * Internal helper. Matches an LGA within a state by either its UUID, name or earlier spelling.
 *
 * @param {LGA[]} lgas - Array of LGAs to search within.
 * @param {string} idOrName - A LGA UUID or LGA name.
 * @returns {LGA | undefined}
 */
function findLGA(lgas: LGA[], idOrName: string): LGA | undefined {
  const id = normalizeId(idOrName);
  const name = normalize(idOrName);
  const key = LGA_ALIASES[name] ?? name;
  if (!key) return undefined;
  return lgas.find((lga) => {
    return lga.id === id || normalize(lga.name) === key;
  });
}

function copyRecords<T extends object>(records: T[]): T[] {
  return records.map((record) => ({ ...record }));
}

function copyState(state: State): State {
  return {
    ...state,
    lgas: copyRecords(state.lgas),
    universities: copyRecords(state.universities),
    airports: copyRecords(state.airports),
  };
}

// All-state queries

/**
 * @function getAllStatesInfo
 * Returns full data for every state.
 *
 * @returns {State[]}
 */
export function getAllStatesInfo(): State[] {
  return NigeriaLocations.map((location) => copyState(location.state));
}

/**
 * @function getAllStates
 * Returns the name and ID of every state.
 *
 * @returns {StateSummary[]}
 */
export function getAllStates(): StateSummary[] {
  return NigeriaLocations.map((location) => ({
    name: location.state.name,
    id: location.state.id,
  }));
}

// Geo-political zones

const ZONES: GeoPoliticalZone[] = [
  "North Central",
  "North East",
  "North West",
  "South East",
  "South South",
  "South West",
];

/**
 * @function getZones
 * Returns the six geo-political zones.
 *
 * @returns {GeoPoliticalZone[]}
 */
export function getZones(): GeoPoliticalZone[] {
  return [...ZONES];
}

/**
 * @function getStatesByZone
 * Returns the name and ID of every state in a geo-political zone.
 *
 * @param {string} zone - Zone name, e.g. "South West" (case-insensitive; "south-west" also works).
 * @returns {StateSummary[]} Empty if the zone is not recognised.
 */
export function getStatesByZone(zone: string): StateSummary[] {
  const key = normalize(zone);
  if (!key) return [];
  return NigeriaLocations.filter((location) => normalize(location.state.geopoliticalZone) === key).map((location) => ({
    name: location.state.name,
    id: location.state.id,
  }));
}

// Reverse lookup

/**
 * @function getStatesByLGA
 * Returns the state(s) containing an LGA. Some LGA names exist in more than one
 * state (e.g. "Surulere" in Lagos and Oyo), so this always returns an array.
 * Looking up by LGA UUID returns at most one state.
 *
 * @param {string} lgaIdOrName - LGA UUID or name.
 * @returns {StateSummary[]} Empty if no state has a matching LGA.
 */
export function getStatesByLGA(lgaIdOrName: string): StateSummary[] {
  return NigeriaLocations.filter((location) => findLGA(location.state.lgas, lgaIdOrName)).map((location) => ({
    name: location.state.name,
    id: location.state.id,
  }));
}

// Single-state queries

/**
 * @function getStateInfo
 * Returns all data for a single state.
 *
 * @param {string} idOrName - State UUID or name (e.g. "Lagos" or the UUID).
 * @returns {State | undefined} `undefined` if no state matches.
 */
export function getStateInfo(idOrName: string): State | undefined {
  const state = findState(idOrName);
  return state && copyState(state);
}

/**
 * @function getState
 * Returns the name and ID of a single state.
 *
 * @param {string} idOrName - State UUID or name.
 * @returns {StateSummary | undefined}
 */
export function getState(idOrName: string): StateSummary | undefined {
  const state = findState(idOrName);
  return state && { id: state.id, name: state.name };
}

/**
 * @function getStateCapital
 * Returns the capital city of a state.
 *
 * @param {string} idOrName - State UUID or name.
 * @returns {string | undefined}
 */
export function getStateCapital(idOrName: string): string | undefined {
  return findState(idOrName)?.capital;
}

/**
 * @function getStateLandMass
 * Returns the land area of a state in square kilometres.
 *
 * @param {string} idOrName - State UUID or name.
 * @returns {number | undefined}
 */
export function getStateLandMass(idOrName: string): number | undefined {
  return findState(idOrName)?.landMass;
}

/**
 * @function getStateGeoPoliticalZone
 * Returns the geo-political zone of a state.
 *
 * @param {string} idOrName - State UUID or name.
 * @returns {GeoPoliticalZone | undefined}
 */
export function getStateGeoPoliticalZone(idOrName: string): GeoPoliticalZone | undefined {
  return findState(idOrName)?.geopoliticalZone;
}

// LGA queries

/**
 * @function getStateLGAs
 * Returns all LGAs in a state.
 *
 * @param {string} idOrName - State UUID or name.
 * @returns {LGA[] | undefined} `undefined` if no state matches.
 */
export function getStateLGAs(idOrName: string): LGA[] | undefined {
  const state = findState(idOrName);
  return state && copyRecords(state.lgas);
}

/**
 * @function getLGA
 * Returns a single LGA within a state.
 *
 * @param {string} stateIdOrName - State UUID or name.
 * @param {string} lgaIdOrName - LGA UUID or name.
 * @returns {LGA | undefined} `undefined` if the state or the LGA does not match.
 */
export function getLGA(stateIdOrName: string, lgaIdOrName: string): LGA | undefined {
  const state = findState(stateIdOrName);
  const lga = state && findLGA(state.lgas, lgaIdOrName);
  return lga && { ...lga };
}

// University queries

/**
 * @function getStateUniversities
 * Returns all universities in a state.
 *
 * @param {string} idOrName - State UUID or name.
 * @returns {University[] | undefined} `undefined` if no state matches.
 */
export function getStateUniversities(idOrName: string): University[] | undefined {
  const state = findState(idOrName);
  return state && copyRecords(state.universities);
}

// Airport queries

/**
 * @function getStateAirports
 * Returns all airports in a state.
 *
 * @param {string} idOrName - State UUID or name.
 * @returns {Airport[] | undefined} `undefined` if no state matches.
 */
export function getStateAirports(idOrName: string): Airport[] | undefined {
  const state = findState(idOrName);
  return state && copyRecords(state.airports);
}
