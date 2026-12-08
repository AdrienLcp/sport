import type { Locale } from '@/helpers/localized-text'
import type { SiteHost } from '@/infrastructure/build/site-host'
import {
  DEVICE_DATABASE,
  DEVICE_SHELF
} from '@/infrastructure/storage/device-store'
import { LOCALE_KEY } from '@/infrastructure/storage/locale-storage'
import {
  ACTIVE_PROFILE_KEY,
  type StoredShelf,
  storageKeyOf
} from '@/infrastructure/storage/storage-profile'
import type { PlainTranslationKey } from '@/presentation/i18n/translation'
import { THEME_STORAGE_KEY } from '@/presentation/theme/theme-store'

/**
 * Who publishes Séance and how to reach him: a non-professional publisher
 * gives a name and a contact, never a postal address or a phone number.
 */
export const PUBLISHER = {
  contactHref: {
    en: 'https://adrienlcp.com/en/contact',
    fr: 'https://adrienlcp.com/fr/contact'
  } satisfies Record<Locale, string>,
  name: 'Adrien Lacourpaille'
} as const

type HostIdentity = {
  readonly addressLines: readonly string[]
  readonly name: string
  /** The name a sentence uses, without the company's legal form. */
  readonly shortName: string
}

const HOST_IDENTITIES = {
  cloudflare: {
    addressLines: ['101 Townsend St', 'San Francisco, CA 94107', 'USA'],
    name: 'Cloudflare, Inc.',
    shortName: 'Cloudflare'
  },
  netlify: {
    addressLines: ['101 2nd St, Suite 575', 'San Francisco, CA 94105', 'USA'],
    name: 'Netlify, Inc.',
    shortName: 'Netlify'
  }
} as const satisfies Record<SiteHost, HostIdentity>

/** The company serving this very build: Cloudflare for the public demo, Netlify for the owner's own. */
export const HOST: HostIdentity = HOST_IDENTITIES[SITE_HOST]

export const CNIL_COMPLAINT_HREF = 'https://www.cnil.fr/fr/plaintes'

/** Workbox's own name for the cache the service worker fills at install. */
export const OFFLINE_CACHE_NAME = 'workbox-precache-v2'

/** What each of a profile's shelves remembers, in the order the page lists them. */
const SHELF_PURPOSES = {
  log: 'legal.storage.log',
  run: 'legal.storage.run',
  settings: 'legal.storage.settings',
  table: 'legal.storage.table'
} as const satisfies Record<StoredShelf, PlainTranslationKey>

const SHELVES = Object.keys(SHELF_PURPOSES).filter(
  (shelf): shelf is StoredShelf => shelf in SHELF_PURPOSES
)

type StoredKey = {
  readonly names: readonly string[]
  readonly purpose: PlainTranslationKey
}

/** Every key the app writes on the device, and what it holds: the page and its skeleton list the same. */
export const STORED_KEYS: readonly StoredKey[] = [
  ...SHELVES.map((shelf) => ({
    names: [storageKeyOf(shelf, 'own')],
    purpose: SHELF_PURPOSES[shelf]
  })),
  { names: [LOCALE_KEY], purpose: 'legal.storage.locale' },
  { names: [THEME_STORAGE_KEY], purpose: 'legal.storage.theme' },
  { names: [ACTIVE_PROFILE_KEY], purpose: 'legal.storage.profile' },
  {
    names: SHELVES.map((shelf) => storageKeyOf(shelf, 'specimen')),
    purpose: 'legal.storage.specimen'
  },
  {
    names: [`${DEVICE_DATABASE} / ${DEVICE_SHELF}`],
    purpose: 'legal.storage.reminders'
  },
  { names: [OFFLINE_CACHE_NAME], purpose: 'legal.storage.offline' }
]
