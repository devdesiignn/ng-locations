# Changelog

All notable changes to this project will be documented here.

This project adheres to [Semantic Versioning](https://semver.org/).

---

## [2.2.0] — 2026-12-28

### Added

- **207 private universities.** The dataset now has all 355 universities recognised by the National Universities Commission: 79 federal, 69 state and 207 private. `getStateUniversities()` now returns private universities too, so filter on `type` if you only want public ones.

### Changed

- **Smaller download.** The published files are now minified and no longer include source maps, which takes the unpacked package from about 677 KB to under 200 KB. Nothing changes in how the library is used.

---

## [2.1.0] — 2026-12-28

### Added

- **77 universities: 42 federal and 35 state.** The dataset now has every federal (79) and state (69) university recognised by the National Universities Commission, up from 71 in total. Private universities are not included yet.

### Changed

- **Three universities renamed:**

  | State   | Before                                 | After                                       | Why                                                    |
  | ------- | -------------------------------------- | ------------------------------------------- | ------------------------------------------------------ |
  | Adamawa | Modibbo Adama University of Technology | Modibbo Adama University                    | Renamed by law in 2021                                 |
  | Bauchi  | Bauchi State University                | Sa'adu Zungur University                    | Renamed by law in 2024                                 |
  | Ogun    | Federal University of Agriculture      | Federal University of Agriculture, Abeokuta | Tells it apart from those in Mubi, Zuru and Bassambiri |

---

## [2.0.2] — 2026-12-28

Data accuracy release: the dataset was checked against official sources, now listed in the [README](./README.md#sources). No functions or types changed, and all IDs are the same.

### Fixed

- **Wrong IATA codes.** Dutse (`DUT`), Sir Ahmadu Bello, Kebbi (`ZTU`) and Jalingo (`JAL`) had codes that belong to airports in Alaska, Azerbaijan and Mexico. IATA lists no code for them, so they are now `null`.
- **Chinua Achebe International Airport, Anambra** now has its IATA code, `CHE`.
- **Kaduna International Airport** is now `Domestic`, as FAAN lists it. Airport type now follows official designation.
- **12 LGA names corrected.** The earlier names still work in lookups.

  | State       | Before                 | After                        |
  | ----------- | ---------------------- | ---------------------------- |
  | Abia        | Osisioma               | Osisioma Ngwa                |
  | Adamawa     | Fufure                 | Fufore                       |
  | Adamawa     | Gayuk                  | Guyuk                        |
  | Adamawa     | Grie                   | Girei                        |
  | Cross River | Yakuur                 | Yakurr                       |
  | FCT         | Municipal Area Council | Abuja Municipal Area Council |
  | Nasarawa    | Nasarawa Egon          | Nasarawa Eggon               |
  | Niger       | Moya                   | Muya                         |
  | Oyo         | Oyo                    | Oyo West                     |
  | Rivers      | Emuoha                 | Emohua                       |
  | Taraba      | Kumi                   | Kurmi                        |
  | Zamfara     | Chafe                  | Tsafe                        |

- **8 universities renamed** to their current names on the NUC lists:

  | State       | Before                                          | After                                               |
  | ----------- | ----------------------------------------------- | --------------------------------------------------- |
  | Benue       | Benue State University                          | Rev. Fr. Moses Orshio Adasu University              |
  | Benue       | Federal University of Agriculture               | Joseph Sarwuan Tarka University                     |
  | Borno       | Borno State University                          | Kashim Ibrahim University                           |
  | Cross River | Cross River University of Technology            | University of Cross River State                     |
  | Ebonyi      | Federal University, Ndufu-Alike                 | Alex Ekwueme Federal University                     |
  | Kano        | Kano University of Science and Technology       | Aliko Dangote University of Science and Technology  |
  | Kogi        | Kogi State University                           | Prince Abubakar Audu University                     |
  | Ondo        | Ondo State University of Science and Technology | Olusegun Agagu University of Science and Technology |

- **Osun State University's town** is now spelled "Osogbo", matching the state capital.

### Changed

- **Land mass now comes from one official source**, the National Bureau of Statistics (Annual Abstract of Statistics 2012, Table 1). The earlier figures were mixed from sources that could not be traced. Every state except Bauchi changed:

  | State                     | Before (km²) | After (km²) |
  | ------------------------- | ------------ | ----------- |
  | Abia                      | 6,320        | 4,900       |
  | Adamawa                   | 36,917       | 38,700      |
  | Akwa Ibom                 | 7,081        | 6,900       |
  | Anambra                   | 4,844        | 4,865       |
  | Bayelsa                   | 10,773       | 9,059       |
  | Benue                     | 34,059       | 30,800      |
  | Borno                     | 70,898       | 72,609      |
  | Cross River               | 20,156       | 21,787      |
  | Delta                     | 17,698       | 17,108      |
  | Ebonyi                    | 5,670        | 6,400       |
  | Edo                       | 17,802       | 19,187      |
  | Ekiti                     | 6,353        | 5,435       |
  | Enugu                     | 7,161        | 7,534       |
  | Federal Capital Territory | 7,315        | 7,607       |
  | Gombe                     | 20,265       | 17,100      |
  | Imo                       | 5,530        | 5,288       |
  | Jigawa                    | 23,154       | 23,287      |
  | Kaduna                    | 46,053       | 42,481      |
  | Kano                      | 20,131       | 20,280      |
  | Katsina                   | 24,192       | 23,561      |
  | Kebbi                     | 36,800       | 36,985      |
  | Kogi                      | 29,833       | 27,747      |
  | Kwara                     | 36,825       | 35,705      |
  | Lagos                     | 3,577        | 3,671       |
  | Nasarawa                  | 27,117       | 28,735      |
  | Niger                     | 76,363       | 68,925      |
  | Ogun                      | 16,762       | 16,400      |
  | Ondo                      | 15,500       | 15,820      |
  | Osun                      | 9,251        | 9,026       |
  | Oyo                       | 28,454       | 26,500      |
  | Plateau                   | 30,913       | 27,147      |
  | Rivers                    | 11,077       | 10,575      |
  | Sokoto                    | 25,973       | 27,825      |
  | Taraba                    | 54,473       | 56,282      |
  | Yobe                      | 45,502       | 46,609      |
  | Zamfara                   | 39,762       | 37,931      |

---

## [2.0.1] — 2026-12-28

### Changed

- **Releases are now published from GitHub Actions** with npm trusted publishing and provenance, and staged for maintainer approval before they go live. No changes to the library itself.

---

## [2.0.0] — 2026-12-28

### Breaking Changes

- **Not-found lookups return `undefined`** instead of an error string such as `"State not found. Check the ID or name passed."`. Previously a missing capital was indistinguishable from a real one (both were strings).
- **Data fields renamed to camelCase**: `land_mass` → `landMass`, `geopolitical_zone` → `geopoliticalZone`, `IATA_code` → `iataCode`.
- **`landMass` is a number** of square kilometres (`6320`) instead of a formatted string (`"6,320 km²"`). `getStateLandMass` returns `number | undefined`.
- **`iataCode` is `null`** for airports without an IATA code, instead of `""`.
- **Stricter types**: `geopoliticalZone` is the new `GeoPoliticalZone` union, `University["type"]` is `"Federal" | "State" | "Private"`, and `Airport["type"]` is `"International" | "Domestic"`. `getZones()` returns `GeoPoliticalZone[]`.

### Added

- **`GeoPoliticalZone`** type export.
- **Airports**: Gateway International Airport, Ogun (`GWI`, commercial flights since October 2025) and Ekiti Agro-Allied International Cargo Airport, Ekiti (`EKK`, since December 2025).

### Changed

- **Akwa Ibom's airport** (`QUO`) renamed to Victor Attah International Airport and marked `International`, following its international status approval in 2026.

### Migrating from 1.x to 2.0

#### 1. Replace error-string checks with `undefined` checks

```ts
// Before
const state = getStateInfo(input);
if (typeof state === "string") return showError(state);

// After
const state = getStateInfo(input);
if (!state) return showError("State not found");
```

```ts
// Before: the error message could end up displayed as a capital
const capital = getStateCapital(input);

// After
const capital = getStateCapital(input) ?? "Unknown";
```

#### 2. Rename fields

| 1.x                                | 2.0                                 |
| ---------------------------------- | ----------------------------------- |
| `state.land_mass` (`"6,320 km²"`)  | `state.landMass` (`6320`)           |
| `state.geopolitical_zone`          | `state.geopoliticalZone`            |
| `airport.IATA_code` (`""` if none) | `airport.iataCode` (`null` if none) |

#### 3. Format land mass yourself where you display it

```ts
`${getStateLandMass("Abia")?.toLocaleString()} km²`; // "6,320 km²"
```

---

## [1.1.0] — 2026-12-28

### Added

- **`getZones()`** — the six geo-political zones.
- **`getStatesByZone(zone)`** — every state in a zone, e.g. `getStatesByZone("South West")`. Returns `[]` for an unknown zone.
- **`getStatesByLGA(lgaIdOrName)`** — reverse lookup from an LGA to its state(s). Returns an array because some LGA names exist in more than one state (e.g. "Surulere" in Lagos and Oyo).
- **More forgiving name matching** for states and LGAs:
  - hyphens, underscores, slashes and repeated spaces are treated alike (`"cross-river"`, `"Obio Akpor"`)
  - apostrophes are ignored (`"Jemaa"` finds `"Jema'a"`)
  - a trailing "State" is accepted (`"Lagos State"`)
  - `"FCT"`, `"Abuja"` and `"FCT Abuja"` resolve to the Federal Capital Territory

  Partial names still do not match, and UUID lookups are unchanged.

- **More dataset integrity tests**: valid zones, valid IATA codes, no airport listed under two states, and LGA names that stay distinct after lenient matching.

### Fixed

- **Lagos land mass** corrected from `1,171 km²` (the metropolitan-area figure) to `3,577 km²`.
- **Yobe listed Gombe's airport.** "Gombe Lawanti International Airport" was duplicated under Yobe; it has been removed from Yobe.
- **Anambra's airport** renamed to its current name, "Chinua Achebe International Airport".

---

## [1.0.1] — 2026-12-28

### Fixed

- **37 missing LGAs added.** Every state (and the FCT) was missing one LGA, so the dataset held 737 of Nigeria's 774. Added: Aba North, Demsa, Abak, Aguata, Alkaleri, Brass, Agatu, Abadam, Abi, Aniocha North, Abakaliki, Akoko-Edo, Ado Ekiti, Aninri, Abaji, Akko, Aboh Mbaise, Auyo, Birnin Gwari, Ajingi, Bakori, Aleiro, Adavi, Asa, Agege, Akwanga, Agaie, Abeokuta North, Akoko North-East, Atakunmosa East, Afijio, Bokkos, Abua/Odual, Binji, Ardo Kola, Bade, Anka. Existing LGA IDs are unchanged.
- **Query results no longer share state with the dataset.** Mutating a returned array or object (e.g. `getStateLGAs("Abia").shift()`) previously changed results for every later caller. Thanks @AndreLBGit (#10).
- **Non-string input no longer throws.** `getStateInfo(undefined)` and similar calls from plain JavaScript now return the not-found message instead of crashing on `.trim()`.

### Added

- **Public types are now exported**: `State`, `StateSummary`, `LGA`, `University`, `Airport`.

  ```ts
  import type { State, LGA } from "ng-locations";
  ```

  These were never exported before, so this is purely additive.

- **Dataset integrity tests**: 774 LGAs in total, official per-state counts, no duplicate LGA names within a state, unique UUIDs.
- **CI**: typecheck, tests, build and a CJS/ESM smoke test run on every push and PR (Node 20/22/24).

---

## [1.0.0] — 2025

### Breaking Changes

This release is a full rewrite and rename of the original `use-nigeria-location` package. If you are migrating from that package, see the [Migration Guide](#migration-guide) below.

### Changed

- **Package renamed** from `use-nigeria-location` to `ng-locations`
- **All functions renamed** — the `use` prefix has been dropped in favour of `get`, and abbreviations have been expanded for clarity:

  | Before (`use-nigeria-location`) | After (`ng-locations`)     |
  | ------------------------------- | -------------------------- |
  | `useAllStatesInfo`              | `getAllStatesInfo`         |
  | `useAllStates`                  | `getAllStates`             |
  | `useStateInfo`                  | `getStateInfo`             |
  | `useSingleState`                | `getState`                 |
  | `useStateCapital`               | `getStateCapital`          |
  | `useStateLandMass`              | `getStateLandMass`         |
  | `useStateGeoPoli`               | `getStateGeoPoliticalZone` |
  | `useStateLGAs`                  | `getStateLGAs`             |
  | `useSingleLGA`                  | `getLGA`                   |
  | `useStateUnis`                  | `getStateUniversities`     |
  | `useStateAirports`              | `getStateAirports`         |

- **`package.json`**: Added `exports` field for proper ESM/CJS resolution in modern bundlers (Vite, webpack 5, Node ESM). Added `files` field to explicitly control what ships to npm.
- **`tsconfig.json`**: Target updated to `ES2020` for broader runtime compatibility. Module resolution changed to `bundler`.
- **`tsup.config.ts`**: Target aligned to `ES2020`. Added `sourcemap` and `treeshake`.
- **Error messages** improved — clearer wording on not-found responses.
- **`LICENSE`**: Copyright year updated to 2025.

### Added

- **Name-based lookup** — all functions that previously required a UUID now accept either a UUID or a plain name (e.g. `"Lagos"`). Input is sanitized internally: leading/trailing whitespace is stripped and casing is ignored, so `"  LAGOS  "`, `"lagos"`, and `"Lagos"` all resolve correctly.
- **`getLGA` now supports name lookup** — `getLGA("Abia", "Aba South")` works in addition to the UUID form.
- **Test suite** — full vitest test coverage across all exported functions, covering ID lookup, name lookup, casing variants, whitespace handling, and not-found paths.
- **`CHANGELOG.md`** — this file.

### Fixed

- **`getLGA` (previously `useSingleLGA`) was always returning `undefined`** — the `.find()` callback was missing a `return` statement, meaning every lookup silently failed regardless of input. This is now fixed.

---

## Migration Guide

### 1. Uninstall the old package and install the new one

```bash
npm uninstall use-nigeria-location
npm install ng-locations
```

### 2. Update your imports

```ts
// Before
import { useAllStates, useStateCapital, useSingleLGA } from "use-nigeria-location";

// After
import { getAllStates, getStateCapital, getLGA } from "ng-locations";
```

### 3. Update function calls — signatures are the same, names changed

```ts
// Before
useStateCapital("3ac495b8-4196-4126-bf9e-bb8d43a0355d");

// After — ID still works
getStateCapital("3ac495b8-4196-4126-bf9e-bb8d43a0355d");

// After — name also works now
getStateCapital("Adamawa");
```

### 4. Note: `getLGA` bug fix may change behaviour

If your code was calling `useSingleLGA` and handling the `undefined` / fallback string result, note that `getLGA` now correctly returns the matched LGA object. Your not-found handling logic is still valid — but lookups that previously always failed will now succeed.
