import type { Result } from '@adrienlcp/result'

import { readSecret } from './bitwarden.ts'
import { HOSTING } from './hosting.ts'
import { requestJson } from './json-api.ts'
import { SECRET_ENTRIES } from './secret-entries.ts'
import { exitOnHelp, exitWithError, printStep } from './shell.ts'

exitOnHelp(`pnpm hosting:create — creates the Netlify site of the private build when it is
missing, and leaves it alone when it exists. The public demo needs nothing: its
Worker is created by the deploy. Run it after deleting the site by mistake, or
just to check. Safe to run again; it never deletes or changes.

Usage: pnpm hosting:create [-h, --help]

Needs the Bitwarden entry "Netlify token" (docs/operations/secrets.md).
Exits 0 when the site exists, 1 when Netlify refuses or the secret cannot be
read. docs/operations/hosting.md`)

const SCOPE = 'hosting:create'
const NETLIFY_API = 'https://api.netlify.com/api/v1'

const unwrap = (result: Result<unknown, string>): unknown =>
  result.status === 'success' ? result.data : exitWithError(SCOPE, result.error)

const unwrapSecret = (result: Result<string, string>): string =>
  result.status === 'success' ? result.data : exitWithError(SCOPE, result.error)

const netlifyToken = unwrapSecret(readSecret(SECRET_ENTRIES.netlifyToken))

const ensureNetlifySite = async () => {
  const existing = await requestJson(
    `${NETLIFY_API}/sites/${HOSTING.netlifySite}.netlify.app`,
    { token: netlifyToken }
  )
  if (existing.status === 'success') {
    printStep(SCOPE, `Netlify site ${HOSTING.netlifySite} exists`)
    return
  }

  unwrap(
    await requestJson(`${NETLIFY_API}/sites`, {
      body: { name: HOSTING.netlifySite },
      method: 'POST',
      token: netlifyToken
    })
  )
  printStep(SCOPE, `Netlify site ${HOSTING.netlifySite} created`)
}

await ensureNetlifySite()

printStep(SCOPE, 'done: deploy the private build with `pnpm deploy:personal`')
