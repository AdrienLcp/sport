import { isAppleMobile, isStandaloneDisplay } from '@/infrastructure/browser'
import { wakeCapabilities } from '@/infrastructure/notifications'
import type { InstallState } from '@/infrastructure/pwa/install-prompt'
import type { PlainTranslationKey } from '@/presentation/i18n/translation'

/** How this device installs the manual, or that it already has. */
export const installKeyOf = (install: InstallState): PlainTranslationKey =>
  install === 'installed'
    ? 'settings.install.installed'
    : install === 'offered'
      ? 'settings.install.offered'
      : isAppleMobile()
        ? 'settings.install.apple'
        : 'settings.install.menu'

/** What reaches the reader once the app is closed, on this browser. */
export const closedReachKey = (): PlainTranslationKey => {
  const capabilities = wakeCapabilities()

  return capabilities.canScheduleAhead
    ? 'settings.reminders.reach.scheduled'
    : capabilities.canWakePeriodically
      ? isStandaloneDisplay()
        ? 'settings.reminders.reach.periodic'
        : 'settings.reminders.reach.periodicOnceInstalled'
      : 'settings.reminders.reach.none'
}
