# Later

Things we decided not to do yet, and why.

## Data

### Add the private universities (planned for 2.2.0)

All federal and state universities are in, but none of the private ones. The National Universities Commission (NUC) listed 207 in December 2026.

They are a separate release because many were only licensed in 2026, so their towns are harder to confirm. The plan is the same as for the public ones: take the NUC list, check it state by state against the [NUC register](https://enuc.nuc.edu.ng/nus), and release a minor version. Adding universities doesn't break anything for existing users.

### Add more details for each university

The NUC also publishes each university's website and the year it was founded. We haven't added them because nobody has asked for them yet, and they would make the package bigger.

### Add Yobe's new airport

Muhammadu Buhari International Cargo Airport in Damaturu isn't running regular flights yet, and IATA lists no code for Damaturu. Checked December 2026. Add it once it has both.

### Switch to the 2023 airport names

A June 2023 ministry memo renamed 15 federal airports after prominent Nigerians, for example Kaduna after Hassan Usman Katsina and Port Harcourt after Obafemi Awolowo. FAAN's airport pages and IATA still used the old names in December 2026, so we kept them too. Switch once FAAN or IATA does.

### Find an official source for the geo-political zones

The zones were checked against Wikipedia only. The Constitution's list of states doesn't include them. Replace that with a government source if we find one.

## Package

### Make the package smaller for people who only need part of it

Every user downloads the full dataset (about 90 KB), even if they only call `getAllStates()`. This isn't a problem at the current size. If the dataset grows a lot, for example after the private universities are added, it may be worth splitting it up so people only load what they use.
