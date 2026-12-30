import { spawn } from 'node:child_process'
import {
  cpSync,
  mkdtempSync,
  readdirSync,
  rmdirSync,
  rmSync,
  writeFileSync
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { readSecret } from './bitwarden.ts'
import { HOSTING } from './hosting.ts'
import { SECRET_ENTRIES } from './secret-entries.ts'
import {
  exitOnHelp,
  exitWithError,
  printStep,
  REPOSITORY_ROOT,
  runCommand
} from './shell.ts'

exitOnHelp(`pnpm deploy:personal — validates a build of the private programme and
deploys it to the owner's Netlify site, from this machine only. The token is
read from Bitwarden first (not with --dry-run), so a locked vault fails before
the long validation.
Run it to put a new version of the private build online.

Usage: pnpm deploy:personal [--dry-run] [-h, --help]

  --dry-run  validate and check the build read the private programme, then
             stop: no Bitwarden read, nothing sent to Netlify

Needs private/programme/ on this machine and the Bitwarden entry "Netlify
token" (docs/operations/secrets.md). Exits 0 once deployed (or checked with
--dry-run), 1 when the validation fails, the build read the public programme,
or the deploy fails, 2 on an unknown option. docs/operations/deploying.md`)

const SCOPE = 'deploy:personal'
const PRIVATE_BUILD_MARKER = 'programme: private'

type CapturedRun = {
  output: string
  status: number | null
}

/** Runs `command`, streaming its output to the console while keeping a copy. */
const runCaptured = (command: string) =>
  new Promise<CapturedRun>((resolve) => {
    const child = spawn(command, { cwd: REPOSITORY_ROOT, shell: true })
    let output = ''
    child.stdout.on('data', (chunk) => {
      output += chunk
      process.stdout.write(chunk)
    })
    child.stderr.on('data', (chunk) => {
      output += chunk
      process.stderr.write(chunk)
    })
    child.on('close', (status) => resolve({ output, status }))
  })

const options = process.argv.slice(2)
const unknownOption = options.find((option) => option !== '--dry-run')
if (unknownOption) {
  console.error(`${SCOPE}: unknown option ${unknownOption}, see --help`)
  process.exit(2)
}
const dryRun = options.includes('--dry-run')

const readNetlifyToken = () => {
  const secret = readSecret(SECRET_ENTRIES.netlifyToken)
  return secret.status === 'success'
    ? secret.data
    : exitWithError(SCOPE, secret.error)
}
const netlifyToken = dryRun ? '' : readNetlifyToken()

const validation = await runCaptured('pnpm validate')
if (validation.status !== 0) {
  exitWithError(SCOPE, 'pnpm validate failed, nothing deployed')
}
if (!validation.output.includes(PRIVATE_BUILD_MARKER)) {
  exitWithError(
    SCOPE,
    `the build did not read the private programme, refusing to deploy it to ${HOSTING.netlifySite}`
  )
}
if (dryRun) {
  printStep(
    SCOPE,
    `dry run: the private build is valid, nothing sent to ${HOSTING.netlifySite}`
  )
  process.exit(0)
}

// Outside any pnpm workspace: under one, netlify-cli asks which project to deploy
// and dies without a TTY to answer it.
const staging = mkdtempSync(join(tmpdir(), 'seance-deploy-'))
process.on('exit', () => {
  for (const entry of readdirSync(staging)) {
    rmSync(join(staging, entry), { force: true, recursive: true })
  }
  try {
    rmdirSync(staging)
  } catch {
    // netlify-cli's detached telemetry process keeps the staging directory as its
    // working directory for a while after the deploy: only an empty folder stays.
  }
})

cpSync(join(REPOSITORY_ROOT, 'dist'), join(staging, 'dist'), {
  recursive: true
})
// Netlify answers a deep link it has no file for with a 404, where Cloudflare
// falls back to the app (cloudflare.config.ts).
writeFileSync(join(staging, 'dist', '_redirects'), '/* /index.html 200\n')

const deployed = runCommand(
  `npx --yes netlify-cli deploy --prod --dir=dist --site=${HOSTING.netlifySite} --no-build`,
  { cwd: staging, env: { ...process.env, NETLIFY_AUTH_TOKEN: netlifyToken } }
)
process.exitCode = deployed ? 0 : 1
