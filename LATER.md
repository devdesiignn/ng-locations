# Later

Deliberately deferred work. Each item notes why it is waiting.

## Data

- **Complete the universities list.** The dataset has at most 2 universities per state; the NUC recognises roughly 270+ (federal, state and private). This needs the NUC's published list as the source, not memory — entries need an exact name, location and type. Plan: fetch the NUC federal/state/private lists, generate entries with a script, review per state, ship as a minor release (adding entries is non-breaking).
- **Confirm Chinua Achebe International Airport's IATA code** (Anambra). Sources disagree between `CHE` and `ANA`; currently `null`.
- **Yobe's airport.** Muhammadu Buhari International Cargo Airport (Damaturu) has had test flights; add it once it has scheduled operations and a confirmed IATA code.
- **Review airport `type` values.** Several airports listed as `Domestic` (e.g. Ilorin) run some international flights; decide on a clear rule (scheduled international passenger service?) and apply it everywhere.
- **Cite a source for every land mass figure.** Lagos was wrong (metro area instead of state area); the other 36 have not been individually checked.

## Package

- **Subpath exports for bundle size.** The whole dataset (~80 KB) ships even if you only call `getAllStates()`. Worth it only if the dataset grows (e.g. after the universities update).
