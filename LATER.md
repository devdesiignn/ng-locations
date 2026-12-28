# Later

Things we decided not to do yet, and why.

## Data

### Add the rest of the universities

Right now each state lists only one or two universities. Nigeria has over 270 (federal, state and private), so most are missing.

We haven't added them yet because every entry needs to be correct: the exact name, the town it's in, and whether it's federal, state or private. The National Universities Commission (NUC) publishes the official lists, so those should be the source. The plan is to take the NUC lists, turn them into data entries, check them state by state, and release them as a minor version. Adding universities doesn't break anything for existing users.

### Confirm the IATA code for Chinua Achebe International Airport (Anambra)

Different sources give different codes, some `CHE` and some `ANA`. Until we know which is right, the code is left empty (`null`).

### Add Yobe's new airport

Muhammadu Buhari International Cargo Airport in Damaturu has had test flights, but it isn't running regular flights yet and its IATA code isn't confirmed. Add it once both of those are true.

### Decide what counts as an "International" airport

Some airports marked `Domestic`, such as Ilorin, also run a few international flights. We need one clear rule, for example "has regular international passenger flights", and then apply it to every airport.

### Double-check the land mass figures

The Lagos figure turned out to be wrong: it was the size of the city, not the whole state. The other 36 figures haven't been checked one by one yet, so each should be checked against a reliable source.

## Package

### Make the package smaller for people who only need part of it

Every user downloads the full dataset (about 80 KB), even if they only call `getAllStates()`. This isn't a problem at the current size. If the dataset grows a lot, for example after the universities are added, it may be worth splitting it up so people only load what they use.
