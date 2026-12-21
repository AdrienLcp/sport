# Operations

Everything needed to run this app without help: one page per action, each
with its prerequisites, the exact command, what a good run prints, and the
errors met most often.

| Action                         | Command                | Page                                                 |
| ------------------------------ | ---------------------- | ---------------------------------------------------- |
| Deploy the public demo         | `pnpm ship`            | [deploying.md](deploying.md)                         |
| Deploy the private build       | `pnpm deploy:personal` | [deploying.md](deploying.md)                         |
| Update the dependencies        | `pnpm deps:upgrade`    | [updating-dependencies.md](updating-dependencies.md) |
| Create or recreate the hosting | `pnpm hosting:create`  | [hosting.md](hosting.md)                             |
| Set or renew the secrets       | `pnpm secrets:sync`    | [secrets.md](secrets.md)                             |
| A step broke                   | —                      | [troubleshooting.md](troubleshooting.md)             |

## Scripts

Every operation is one command; `--help` on any of them but `deps:upgrade`
(a chain of pnpm commands, which runs anyway) says what it does,
what it needs and how it exits. Exit codes: `0` done, `1` a step failed or
the state was refused (the message says which), `2` a bad option; `ci:watch --no-wait` exits `3` on a run still going.

| Command                                              | What it is for, and when                                                                                                        | Writes                                          |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `pnpm ship`                                          | Push `main` and follow the CI run that deploys the public demo; to deploy                                                       | pushes `main`                                   |
| `pnpm deploy:personal [--dry-run]`                   | Validate the private build and deploy it to Netlify; `--dry-run` validates and checks it read the private programme, then stops | the Netlify site (nothing with `--dry-run`)     |
| `pnpm ci:watch [<sha>]`                              | The CI run of a commit, job by job, and the failing log when it is red; after a push, or to read a failure                      | nothing                                         |
| `pnpm secrets:sync`                                  | The CI's Cloudflare secrets, from Bitwarden; for a new repository or a renewed token                                            | GitHub repository secrets                       |
| `pnpm deps:upgrade`                                  | Every dependency, pnpm and Biome's config to their latest; when updating them                                                   | `package.json`, the lockfile                    |
| `pnpm hosting:create`                                | The Pages project, its domain and DNS record, the Netlify site, whichever is missing; before the first deploy, or to check      | on Cloudflare and Netlify, only what is missing |
| `pnpm test:browser`                                  | The built rest countdown keeps its width as it ticks, in a muted Chromium; part of `pnpm validate`, alone after a font change   | nothing                                         |
| `pnpm icons`                                         | The home-screen icons, from `public/favicon.svg` and `scripts/icons/maskable.svg`; after changing either SVG                    | `public/icons/*.png`                            |
| `python scripts/add-tabular-figures.py <font.woff2>` | Tabular figures behind `tnum` in a new Libre Franklin woff2; when the font file is replaced (see the README's Licence section)  | the font file, in place                         |

## Where things live

| What                  | Where                                                                                             |
| --------------------- | ------------------------------------------------------------------------------------------------- |
| Public demo           | https://sport.adrienlcp.com — Cloudflare Pages project `sport`, deployed by CI                    |
| Private build         | Netlify site `seance-adrien`, deployed from this machine only                                     |
| Repository            | `AdrienLcp/sport` on GitHub; a push to `main` runs `.github/workflows/ci.yml`                     |
| Secrets               | The personal Bitwarden account, read at run time; never a file in this repository, never a `.env` |
| Hosting identifiers   | `scripts/operations/hosting.ts`                                                                   |
| Bitwarden entry names | `scripts/operations/secret-entries.ts`                                                            |

## Tools on the machine

- Node 26 and pnpm through corepack (`corepack enable`), as `package.json` pins them.
- The Bitwarden CLI, `bw` — set up once, see [secrets.md](secrets.md).
- The GitHub CLI, `gh`, logged in (`gh auth status`) — `pnpm ship` uses it to
  follow the CI run. Without it, `pnpm ship` still pushes and prints the
  Actions page to watch.
