# Contributing

Thanks for helping improve ng-locations! Data corrections are the most valuable contribution — if something is wrong or out of date, please say so.

## Reporting a data error

Open an issue with:

- **what is wrong** (state, LGA, university or airport, and the field),
- **what it should be**, and
- **a source** — an official page (INEC, NUC, FAAN, a state government site) or another reliable reference.

A source matters more than anything else: it lets the fix be checked and keeps the data trustworthy.

## Making a change

```bash
npm install        # also installs the git hooks
npm run lint
npm run format     # or format:check to check without changing files
npm run typecheck
npm test
npm run build
```

CI runs all of these on every pull request. The git hooks run them for you locally: lint, format check, typecheck and tests before each commit, and a build before each push.

### Commit messages

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/) and are checked by commitlint, both locally and on every commit in a pull request:

```text
<type>: <short summary in lower case>
```

Types: `feat`, `fix`, `data` (changes to the dataset), `docs`, `test`, `refactor`, `perf`, `style`, `build`, `ci`, `chore`, `revert`. Add `!` after the type for a breaking change, e.g. `feat!: return undefined when not found`.

Examples: `data: add Ekiti airport`, `fix: match LGA names with apostrophes`.

### Data rules

The data lives in [`src/data/ng-locations.ts`](./src/data/ng-locations.ts). The tests in [`tests/data.test.ts`](./tests/data.test.ts) enforce these rules, so a mistake will fail CI:

- **Never change an existing `id`.** Users store these UUIDs; changing one breaks their data. Every published ID is recorded in [`tests/ids.lock.json`](./tests/ids.lock.json), and CI fails if one changes, disappears or moves to another state. Renaming an entry is fine; its ID stays the same.
- **New states or LGAs get a new random UUID** (lowercase), e.g. from `node -e "console.log(crypto.randomUUID())"`. Then run `npm run ids:update` to add it to the lock file, and commit the lock file with your change. The script only adds new IDs; it never rewrites existing ones.
- **Removing an entry on purpose** (e.g. an LGA that is officially abolished) means deleting its line from `tests/ids.lock.json` by hand, so the removal is visible in review.
- **LGA counts must match the official list** (774 in total). If an official change adds or removes an LGA, update `OFFICIAL_LGA_COUNTS` in the test in the same pull request and cite the source.
- `landMass` is a number of km²; `iataCode` is a three-letter code or `null`.
- An airport belongs to exactly one state.

### Pull requests

- Keep each pull request focused on one fix or feature.
- Add or update tests for behaviour changes.
- Add a line to the "Unreleased" section of [`CHANGELOG.md`](./CHANGELOG.md) (create the section if it doesn't exist).
