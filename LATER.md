# Later

Things we decided not to do yet, and why.

## Data

### Add more details for each university

The NUC also publishes the year each university was founded, and a website for some of them. In December 2026 it had a year for all 355 but a website for only 192.

The years are ready to add. Websites need more work: the missing ones have to be found, and every link has to be checked now and again later, because sites move.

### Add Yobe's new airport

Muhammadu Buhari International Cargo Airport in Damaturu isn't running regular flights yet, and IATA lists no code for Damaturu. Checked December 2026. Add it once it has both.

### Switch to the 2023 airport names

A June 2023 ministry memo renamed 15 federal airports after prominent Nigerians, for example Kaduna after Hassan Usman Katsina and Port Harcourt after Obafemi Awolowo. FAAN's airport pages and IATA still used the old names in December 2026, so we kept them too. Switch once FAAN or IATA does.

### Find an official source for the geo-political zones

The zones were checked against Wikipedia only. The Constitution's list of states doesn't include them. Replace that with a government source if we find one.

## Suggested order

A suggestion from December 2026, not a commitment. Each stage can ship on its own. The ideas themselves are listed under Ideas below.

1. **Map website.** Tap a state, see its LGAs and details, search, share a link, report a mistake. First, because it gets people to discover the library.
2. **Small library release.** Check a state and LGA pair, find an LGA without its state, state names as types. Quick to build and needs no new data.
3. **Codes and coordinates.** UN codes and centre points for LGAs, plus founding years for universities. Makes distances possible and LGA pages more useful.
4. **Spreadsheet to map.** Drop in LGA figures and get a coloured map. Reuses the stage 1 map, and UN codes help match people's data.
5. **Decide again.** Choose what comes next from what people have asked for.

For each stage:

- Agree on what's in, what's out and what "done" means, on one page.
- Build only that, with tests.
- Release it and show it to a few people.
- Move anything new that comes up into this file.

Hold off on:

- Wards, towns and postcodes: finding data we're allowed to republish is the hard part.
- The API, the bot and other languages: they need ongoing upkeep.

The first step is a one-page design for the map. Before that, decide who should use it most, since that decides what the map puts first.

## Ideas

Collected December 2026. None of these are planned or agreed yet. They are grouped by where they would live: the library stays small, and anything large or specialised becomes a separate project that uses it.

### In the library

Functions:

- Check a pair: is Ikeja really in Lagos? A yes or no, for validating forms.
- Find an LGA without knowing its state. Today `getLGA` needs both, and `getStatesByLGA` returns only the state.
- Warn when a name exists in two states, like Surulere in Lagos and Oyo.
- Search as you type, with typo tolerance.
- "Did you mean...?" suggestions when a name isn't found.
- State names as types, so the editor autocompletes "Lagos" and flags "Lagoss".
- Country-wide lists of universities and airports, with filters.
- Distance between two places. Needs coordinates.
- Group LGAs into delivery zones you define yourself.
- Clean a messy address: paste it and get back the state and LGA. Many addresses name only a street and area, so it needs the towns data to work well.
- Smaller separate imports.
- A data version number apps can read, so they know how current their copy is.

Data:

- LGAs: headquarters, coordinates, population, neighbours.
- UN codes for LGAs, to match other datasets.
- States: official codes, senatorial districts, slogan, date created.
- Universities: founding year and website. See the item under Data above.
- Hausa, Igbo and Yoruba names, plus alternative spellings.
- A history of names: what changed and when. Lookups already accept some earlier LGA spellings.
- A source and last-checked date on every record.

### Add-on packages

More places. These lists may be too large for the main package:

- Wards
- Towns and areas
- Postcodes
- Polytechnics and colleges of education
- Hospitals and health facilities
- Seaports and border crossings

Developer tools:

- Find the LGA from a GPS location. Needs the boundary shapes, which are too large for the main package.
- Ready-made address forms for React, Vue and plain HTML.
- Ready-made validation rules for popular form libraries.
- Ready-made database files, to load every state and LGA into your own database.
- Realistic test data: random but valid Nigerian locations.
- A command-line tool: type `ng-locations lagos` and see everything about it.
- Plugins for online shops, such as WooCommerce.
- Python, PHP and Dart versions.

### The website

One place, with the map as the front door. Someone comes for the map, and a developer among them discovers the package.

The map:

- Clickable states and LGAs that show what the library has. Tap Oyo and the map zooms in to its LGAs, with its capital, zone, universities and airports beside it.
- Pins for airports and universities. Needs their coordinates.
- Colour by zone, with layers to switch on and off.
- Search and browse: type "Surulere" and both places light up.

Pages:

- A page for every state and LGA, easy to find on Google and share. LGA pages would be nearly empty until LGAs have more than a name and an ID.
- Compare two states side by side.
- A "find a university near me" page.
- "Where is my family's hometown?"
- Audio of how each place name is pronounced.
- A "get this in code" snippet that leads to the library.
- Some personality: bold colours, local names, and a small surprising fact about each state.

Games and learning:

- A daily "guess the state" game, from clues like its zone, size and LGAs.
- A "find this LGA" quiz.
- Printable maps and flashcards.
- Use in schools, by students and teachers.

Tools and downloads:

- Drop in a spreadsheet of LGA figures and get a coloured map to publish.
- Clean a whole spreadsheet of addresses at once.
- CSV, JSON and Excel downloads.
- A "report a mistake" form for people who don't use GitHub, with a "something wrong here?" button on every page.

### Other products

- A free public API.
- A WhatsApp or Telegram bot that answers "which state is Gwoza in?"
- A Google Sheets or Excel function that fills in the state from an LGA.
- A connection that lets AI assistants look up the data instead of guessing.
- Full offline use on a phone.
- The same for Ghana, Kenya and others, with one shared format.

### Community and trust

- "Adopt an LGA": one volunteer keeps each LGA correct.
- Let residents add their area's history, food, festivals and landmarks. Someone would have to check what is submitted.
- Automatic checks for changes to official lists.
- An official source for the zones. See the item under Data above.
- A permanent citation, so papers can reference the dataset.
- Feedback from developers who build Nigerian forms.
- Partnerships with universities, civic tech groups or delivery companies.

### Ways to get the data

- Free official lists, such as INEC's for wards.
- The [UN OCHA boundary list](https://data.humdata.org/dataset/cod-ab-nga). It has boundary shapes for all 774 LGAs, under a licence that allows reuse with credit (CC BY-IGO). Its wards are incomplete: 714, checked December 2026.
- Buying data, with written permission to publish it.
- Paying people to collect and check it.
- Contributions from the public.

### The big picture

Become the trusted open dataset for Nigerian locations, with the npm package, map, API and downloads all built on it.
