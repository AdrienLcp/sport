# Hosting

| Piece         | Provider                                | Identifier                                                           |
| ------------- | --------------------------------------- | -------------------------------------------------------------------- |
| Public demo   | Cloudflare Workers, account `431a5290…` | `sport`, the `name` in `cloudflare.config.ts`                        |
| Its address   | Custom domain, zone `adrienlcp.com`     | `sport.adrienlcp.com` (`domains`), its DNS record kept by Cloudflare |
| Private build | Netlify                                 | site `seance-adrien` (`scripts/operations/hosting.ts`)               |

The public demo is one Cloudflare Worker with no code, which serves the built
`dist/` as static assets; an unknown address answers `index.html`. The response
headers are in `public/_headers`.

The CI secrets that let GitHub deploy to Cloudflare are covered in
[secrets.md](secrets.md).

Hashed files are revalidated, never `immutable`: while a deploy spreads, a
new file's address can answer `index.html`, which a browser would then keep.

## Create or recreate it

**The public demo**: nothing to run apart from a deploy. It creates the Worker
if it is missing, its custom domain and the DNS record. After deleting the
Worker by mistake, re-run the last CI run (`gh run rerun <id>`). Never deploy it
from this checkout: `private/` would put the personal programme online.

**The private build's Netlify site**, after deleting it by mistake or just to
check (prerequisite: the Bitwarden entry `Netlify token`,
[secrets.md](secrets.md)):

```powershell
pnpm hosting:create
```

Expected: `hosting:create: Netlify site seance-adrien exists`, or `created`; then
`pnpm deploy:personal` fills a new one.

## Common errors

| Message                                           | Fix                                                                                                                                      |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| A `Bitwarden …` message                           | See [secrets.md](secrets.md).                                                                                                            |
| `Authentication error [code: 10000]`              | The Cloudflare token lacks a permission listed in [secrets.md](secrets.md), or expired: renew it.                                        |
| A record for `sport.adrienlcp.com` already exists | Another record holds the name: dashboard → _adrienlcp.com → DNS → Records_, delete it, deploy again.                                     |
| Netlify `422` with `subdomain must be unique`     | Another Netlify account holds `seance-adrien`: pick a new name in `hosting.ts`.                                                          |
| The site answers `522` or a certificate error     | The certificate is not issued yet: wait ten minutes. Still failing: dashboard → _Workers & Pages → sport → Settings → Domains & Routes_. |
