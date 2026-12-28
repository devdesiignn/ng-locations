# Later

Things we decided not to do yet, and why.

## Data

### Add more details for each university

The NUC also publishes the year each university was founded, and a website for some of them. In December 2026 it had a year for all 355 but a website for only 192.

The years are ready to add. Websites need more work: the missing ones have to be found, and every link has to be checked now and again later, because sites move. Size isn't a concern, since both together add about 2 KB compressed.

### Add Yobe's new airport

Muhammadu Buhari International Cargo Airport in Damaturu isn't running regular flights yet, and IATA lists no code for Damaturu. Checked December 2026. Add it once it has both.

### Switch to the 2023 airport names

A June 2023 ministry memo renamed 15 federal airports after prominent Nigerians, for example Kaduna after Hassan Usman Katsina and Port Harcourt after Obafemi Awolowo. FAAN's airport pages and IATA still used the old names in December 2026, so we kept them too. Switch once FAAN or IATA does.

### Find an official source for the geo-political zones

The zones were checked against Wikipedia only. The Constitution's list of states doesn't include them. Replace that with a government source if we find one.

## Package

### Make the package smaller for people who only need part of it

Every user downloads the full dataset (about 82 KB, or 31 KB compressed), even if they only call `getAllStates()`. That's still fine with every university included. If the dataset grows a lot more, it may be worth splitting it up so people only load what they use. Most of the compressed size is the LGA IDs, which have to stay, so leaving out the universities would only save about 5 KB.
