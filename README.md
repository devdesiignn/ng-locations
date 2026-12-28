# ng-locations

> A zero-dependency TypeScript library for querying Nigerian states, LGAs, universities, airports, land mass, and geo-political zones. Works anywhere JavaScript runs — Node.js, React, Vue, Svelte, or plain JS.

[![npm version](https://img.shields.io/npm/v/ng-locations)](https://www.npmjs.com/package/ng-locations)
[![CI](https://github.com/devdesiignn/ng-locations/actions/workflows/ci.yml/badge.svg)](https://github.com/devdesiignn/ng-locations/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/ng-locations)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-ready-blue)](https://www.typescriptlang.org/)

---

## Install

```bash
npm install ng-locations
# or
yarn add ng-locations
# or
pnpm add ng-locations
```

> Upgrading from 1.x? See the [2.0 migration guide](./CHANGELOG.md#migrating-from-1x-to-20).

---

## Key Features

- **All 774 LGAs** across the 36 states and the FCT
- **Search by name or ID** — pass a state name like `"Lagos"` or its UUID interchangeably
- **Forgiving lookups** — casing, extra spaces, hyphens, slashes and apostrophes are ignored, a trailing "State" is accepted, and `"FCT"` / `"Abuja"` resolve to the Federal Capital Territory
- **Simple not-found handling** — lookups return `undefined` when nothing matches
- **Full TypeScript support** — typed functions, exported data types, and union types for zones and categories
- **Zero dependencies**, **framework-agnostic**, ships as both **ESM and CommonJS**

---

## Usage

### Lookup by name or ID

Every function that takes a state or LGA identifier accepts either the **name** or the **UUID**. Names are matched leniently: casing, extra spaces, hyphens, underscores, slashes and apostrophes are ignored, and a trailing "State" is accepted. Partial names do not match.

```ts
import { getStateCapital, getLGA } from "ng-locations";

getStateCapital("Lagos"); // "Ikeja"
getStateCapital("  LAGOS  "); // "Ikeja"
getStateCapital("Lagos State"); // "Ikeja"
getStateCapital("cross-river"); // "Calabar"
getStateCapital("FCT"); // "Abuja" (also "Abuja")
getStateCapital("3ac495b8-4196-4126-bf9e-bb8d43a0355d"); // "Yola"

getLGA("Rivers", "obio akpor"); // { name: "Obio/Akpor", id: "..." }
getLGA("Kaduna", "Jemaa"); // { name: "Jema'a", id: "..." }
```

### Handling not found

Lookups return `undefined` when nothing matches, so optional chaining and `??` work naturally:

```ts
getStateCapital("Atlantis"); // undefined
getStateCapital(input) ?? "Unknown state"; // fallback
getStateInfo(input)?.lgas.length; // number | undefined
```

---

### Get all states info

```ts
import { getAllStatesInfo } from "ng-locations";

getAllStatesInfo();
// => [
//   {
//     name: "Abia",
//     capital: "Umuahia",
//     id: "2e14a7ed-349a-44f6-9e12-abfec3e5f6ed",
//     lgas: [...],
//     landMass: 4900,
//     universities: [...],
//     airports: [],
//     geopoliticalZone: "South East",
//   },
//   ...
// ]
```

### Get all states (name + ID only)

```ts
import { getAllStates } from "ng-locations";

getAllStates();
// => [
//   { name: "Abia", id: "2e14a7ed-349a-44f6-9e12-abfec3e5f6ed" },
//   { name: "Adamawa", id: "3ac495b8-4196-4126-bf9e-bb8d43a0355d" },
//   ...
// ]
```

### Get full info for a single state

```ts
import { getStateInfo } from "ng-locations";

getStateInfo("Lagos");
// => { name: "Lagos", capital: "Ikeja", id: "...", lgas: [...], ... }

getStateInfo("not-a-state");
// => undefined
```

### Get a state (name + ID only)

```ts
import { getState } from "ng-locations";

getState("Lagos");
// => { id: "...", name: "Lagos" }
```

### Get capital of a state

```ts
import { getStateCapital } from "ng-locations";

getStateCapital("Ogun"); // => "Abeokuta"
```

### Get land mass of a state

Returned as a number in square kilometres:

```ts
import { getStateLandMass } from "ng-locations";

getStateLandMass("Rivers"); // => 10575
```

### Get geo-political zone of a state

```ts
import { getStateGeoPoliticalZone } from "ng-locations";

getStateGeoPoliticalZone("Kano"); // => "North West"
```

### Get all LGAs in a state

```ts
import { getStateLGAs } from "ng-locations";

getStateLGAs("Abia");
// => [
//   { name: "Aba North", id: "6a28fe7b-..." },
//   { name: "Aba South", id: "4c840cb1-..." },
//   ...
// ]
```

### Get a single LGA

```ts
import { getLGA } from "ng-locations";

// By state name + LGA name
getLGA("Abia", "Aba South");
// => { name: "Aba South", id: "4c840cb1-8f58-40d3-9aff-5a3b77fdba71" }

// By state ID + LGA ID, or mixed
getLGA("2e14a7ed-...", "4c840cb1-...");
getLGA("Abia", "4c840cb1-...");
```

### Get universities in a state

```ts
import { getStateUniversities } from "ng-locations";

getStateUniversities("Abia");
// => [
//   { name: "Abia State University", location: "Uturu", type: "State" },
//   { name: "Michael Okpara University of Agriculture", location: "Umudike", type: "Federal" },
//   ...
// ]
```

### Get airports in a state

```ts
import { getStateAirports } from "ng-locations";

getStateAirports("Lagos");
// => [
//   { name: "Murtala Muhammed International Airport", iataCode: "LOS", type: "International" },
// ]
```

`iataCode` is `null` for airports that have no IATA code.

### Geo-political zones

```ts
import { getZones, getStatesByZone } from "ng-locations";

getZones();
// => ["North Central", "North East", "North West", "South East", "South South", "South West"]

getStatesByZone("South West");
// => [{ name: "Ekiti", id: "..." }, { name: "Lagos", id: "..." }, ...]
```

### Find the state of an LGA

Some LGA names exist in more than one state, so this always returns an array:

```ts
import { getStatesByLGA } from "ng-locations";

getStatesByLGA("Agege"); // => [{ name: "Lagos", id: "..." }]
getStatesByLGA("Surulere"); // => [{ name: "Lagos", ... }, { name: "Oyo", ... }]
```

---

## API Reference

Single-item lookups return `undefined` when nothing matches. List queries (`getStatesByZone`, `getStatesByLGA`) return an empty array instead.

| Function                             | Parameters       | Returns                         |
| ------------------------------------ | ---------------- | ------------------------------- |
| `getAllStatesInfo()`                 | —                | `State[]`                       |
| `getAllStates()`                     | —                | `StateSummary[]`                |
| `getStateInfo(idOrName)`             | `string`         | `State \| undefined`            |
| `getState(idOrName)`                 | `string`         | `StateSummary \| undefined`     |
| `getStateCapital(idOrName)`          | `string`         | `string \| undefined`           |
| `getStateLandMass(idOrName)`         | `string`         | `number \| undefined` (km²)     |
| `getStateGeoPoliticalZone(idOrName)` | `string`         | `GeoPoliticalZone \| undefined` |
| `getStateLGAs(idOrName)`             | `string`         | `LGA[] \| undefined`            |
| `getLGA(stateIdOrName, lgaIdOrName)` | `string, string` | `LGA \| undefined`              |
| `getStateUniversities(idOrName)`     | `string`         | `University[] \| undefined`     |
| `getStateAirports(idOrName)`         | `string`         | `Airport[] \| undefined`        |
| `getZones()`                         | —                | `GeoPoliticalZone[]`            |
| `getStatesByZone(zone)`              | `string`         | `StateSummary[]`                |
| `getStatesByLGA(lgaIdOrName)`        | `string`         | `StateSummary[]`                |

Every call returns a fresh copy, so you can sort or modify results without affecting later lookups.

### Types

All types are exported from the package entry:

```ts
import type { State, StateSummary, LGA, University, Airport, GeoPoliticalZone } from "ng-locations";
```

```ts
type GeoPoliticalZone = "North Central" | "North East" | "North West" | "South East" | "South South" | "South West";

type State = {
  name: string;
  capital: string;
  id: string;
  lgas: LGA[];
  landMass: number; // km²
  universities: University[];
  airports: Airport[];
  geopoliticalZone: GeoPoliticalZone;
};

type StateSummary = { name: string; id: string };

type LGA = { name: string; id: string };

type University = { name: string; location: string; type: "Federal" | "State" | "Private" };

type Airport = { name: string; iataCode: string | null; type: "International" | "Domestic" };
```

---

## CommonJS usage

```js
const { getAllStates, getStateCapital } = require("ng-locations");
```

---

## Data

- **LGAs** follow the official list of 774 Local Government Areas. LGA and state IDs are stable UUIDs; they do not change between releases. Earlier spellings that have since been corrected (e.g. `"Chafe"` for Tsafe) still work in lookups.
- **Land mass** figures are total state area in km².
- **Airport type** follows official designation: `International` means FAAN lists the airport as international, or the federal government has designated it for international flights. Having "International" in its name is not enough.
- **Universities** cover all 355 recognised by the NUC: 79 federal, 69 state and 207 private.
- Spotted something wrong or out of date? See [CONTRIBUTING.md](./CONTRIBUTING.md) — data corrections are very welcome.

### Sources

Last checked December 2026.

| Data           | Source                                                                                                                                                                                                                                                                                                                                                                                                                  |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LGAs, capitals | [1999 Constitution, First Schedule](https://www.constituteproject.org/constitution/Nigeria_2011). LGAs also checked against the [UN OCHA boundary list](https://data.humdata.org/dataset/cod-ab-nga) and the census tables in the NBS abstract below                                                                                                                                                                    |
| Land mass      | National Bureau of Statistics, [Annual Abstract of Statistics 2012](https://nigerianstat.gov.ng/pdfuploads/annual_abstract_2012.pdf), Table 1 (Office of the Surveyor-General)                                                                                                                                                                                                                                          |
| Universities   | National Universities Commission lists: [federal](https://www.nuc.edu.ng/nigerian-univerisities/federal-univeristies/), [state](https://www.nuc.edu.ng/nigerian-univerisities/state-univerisity/), [private](https://www.nuc.edu.ng/nigerian-univerisities/private-univeristies/), checked against its [online register](https://enuc.nuc.edu.ng/nus). Some towns come from Wikipedia, university sites or news reports |
| IATA codes     | [IATA code search](https://www.iata.org/en/publications/directories/code-search/)                                                                                                                                                                                                                                                                                                                                       |
| Airport type   | FAAN lists: [international](https://faan.gov.ng/international-airports/), [domestic](https://faan.gov.ng/local-airports/). Uyo: [ministerial designation, November 2025](https://www.thecable.ng/keyamo-says-uyo-airport-now-designated-for-international-flights/)                                                                                                                                                     |
| Zones          | [Wikipedia](https://en.wikipedia.org/wiki/Geopolitical_zones_of_Nigeria)                                                                                                                                                                                                                                                                                                                                                |

Known limits:

- The zones have no official source here yet.
- Airports that FAAN does not list, such as Asaba and Gombe, are marked `Domestic` because no formal international designation was found for them.
- A few universities have been renamed by law, or use a different name themselves, while the NUC list still shows an older one. The current name is used here.
- Some private universities teach at a temporary site away from the campus the NUC lists. For example, Trinity University is listed in Laloko, Ogun, but currently gives an address in Yaba, Lagos. The state follows the NUC.
- Official lists contain typos and sometimes disagree on LGA spellings, so accepted variants such as Ilesa/Ilesha were left as they are.

---

## License

MIT © [Muiz Haruna](https://github.com/devdesiignn)
