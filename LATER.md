# Later

Things we decided not to do yet, and why.

## Data

### Add the rest of the universities (planned for 2.1.0)

Right now each state lists only one or two universities. Nigeria has over 270 (federal, state and private), so most are missing.

We haven't added them yet because every entry needs to be correct: the exact name, the state and town it's in, and whether it's federal, state or private. The National Universities Commission (NUC) publishes the official lists (linked in the [README](./README.md#sources)), so those are the source for names and types. They don't always give the town, so that has to be confirmed separately. The plan is to turn the lists into data entries, check them state by state, and release them as a minor version. Adding universities doesn't break anything for existing users.

### Add Yobe's new airport

Muhammadu Buhari International Cargo Airport in Damaturu isn't running regular flights yet, and IATA lists no code for Damaturu. Checked December 2026. Add it once it has both.

### Switch to the 2023 airport names

A June 2023 ministry memo renamed 15 federal airports after prominent Nigerians, for example Kaduna after Hassan Usman Katsina and Port Harcourt after Obafemi Awolowo. FAAN's airport pages and IATA still used the old names in December 2026, so we kept them too. Switch once FAAN or IATA does.

### Find an official source for the geo-political zones

The zones were checked against Wikipedia only. The Constitution's list of states doesn't include them. Replace that with a government source if we find one.

## Package

### Make the package smaller for people who only need part of it

Every user downloads the full dataset (about 80 KB), even if they only call `getAllStates()`. This isn't a problem at the current size. If the dataset grows a lot, for example after the universities are added, it may be worth splitting it up so people only load what they use.
