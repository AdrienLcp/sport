import { THEME_PREFERENCES } from '@adrienlcp/theme-preference'
import { useThemePreference } from '@adrienlcp/theme-preference/react'
import type React from 'react'

import {
  isProteinTarget,
  proteinTargetOf
} from '@/features/profile-settings/profile-settings'
import { readProfileSettingsOrEmpty } from '@/features/profile-settings/use-profile-settings'
import { readTrainingLogOrEmpty } from '@/features/program/use-training-log'
import {
  DEFAULT_SCHEDULE,
  WEEKDAYS_FROM_MONDAY
} from '@/features/reminders/reminder-schedule'
import { isReadingSpecimen } from '@/features/specimen/use-specimen'
import { PROTEIN_TARGET_RANGE } from '@/features/table/table-catalogue'
import { LOCALES } from '@/helpers/localized-text'
import { notificationPermission } from '@/infrastructure/notifications'
import { useAppUpdate } from '@/infrastructure/pwa/app-update'
import { useInstallState } from '@/infrastructure/pwa/install-prompt'
import {
  ActionBone,
  PageSkeleton,
  TextBone
} from '@/presentation/components/skeleton'
import { useI18n } from '@/presentation/i18n/i18n-provider'
import { themeStore } from '@/presentation/theme/theme-store'

import { closedReachKey, installKeyOf } from './settings-words'

// The page's own layout and its field's, loaded with its skeleton: the bones
// stand where the controls will.
import '@/presentation/components/text-field.sass'
import './settings-page.sass'

type HeadingBoneProps = {
  text: string
}

const HeadingBone: React.FC<HeadingBoneProps> = ({ text }) => (
  <h3 className='heading'>
    <TextBone text={text} />
  </h3>
)

type ChoicesBoneProps = {
  /** Each choice's words, the one in force first marked. */
  choices: readonly { isChosen: boolean; label: string; lang?: string }[]
  chosen: string
}

/** A ledger of choices, the one in force printed heavy with its mark. */
const ChoicesBone: React.FC<ChoicesBoneProps> = ({ choices, chosen }) => (
  <div className='ledger register'>
    {choices.map(({ isChosen, label, lang }) => (
      <div
        className='choice'
        data-state={isChosen ? 'live' : undefined}
        key={label}
        lang={lang}
      >
        <div className='choice-target'>
          <span className='label'>
            <TextBone text={label} />
          </span>
          <span className='state'>
            {isChosen && <TextBone text={chosen} />}
          </span>
        </div>
      </div>
    ))}
  </div>
)

type SwitchBoneProps = {
  label: string
}

const SwitchBone: React.FC<SwitchBoneProps> = ({ label }) => (
  <span className='switch'>
    <span className='tick bone' />
    <span className='switch-label'>
      <TextBone text={label} />
    </span>
  </span>
)

/**
 * The colophon to come, every section of it: its words, and the few things
 * the page reads off the device — the language and printing in force, what
 * this browser grants, whether the specimen is open — read the same way.
 * Only the reminder schedule waits on the device's database, and nothing of
 * its shape does: a time is as wide as any other.
 */
export const SettingsPageSkeleton: React.FC = () => {
  const { locale, translate } = useI18n()
  const { preference } = useThemePreference(themeStore)
  const install = useInstallState()
  const { isOfflineReady } = useAppUpdate()
  const permission = notificationPermission()
  const isSpecimen = isReadingSpecimen()
  const isLogEmpty = readTrainingLogOrEmpty().entries.length === 0
  const proteinTarget = proteinTargetOf(readProfileSettingsOrEmpty())
  const chosen = translate('settings.chosen')

  return (
    <PageSkeleton className='settings-page' title={translate('settings.head')}>
      <div className='body register'>
        <div className='columns'>
          <div className='column'>
            <h2 className='page-heading'>
              <TextBone text={translate('settings.device')} />
            </h2>

            <section className='setting'>
              <HeadingBone text={translate('settings.language.title')} />
              <ChoicesBone
                choices={LOCALES.map((candidate) => ({
                  isChosen: candidate === locale,
                  label: translate(`settings.language.name.${candidate}`),
                  lang: candidate
                }))}
                chosen={chosen}
              />
            </section>

            <section className='setting'>
              <HeadingBone text={translate('settings.theme.title')} />
              <ChoicesBone
                choices={THEME_PREFERENCES.map((candidate) => ({
                  isChosen: candidate === preference,
                  label: translate(`settings.theme.${candidate}`)
                }))}
                chosen={chosen}
              />
            </section>

            <section className='setting reminders'>
              <HeadingBone text={translate('settings.reminders.title')} />
              <SwitchBone label={translate('settings.reminders.enable')} />
              <fieldset className='days' disabled>
                <legend>
                  <TextBone text={translate('settings.reminders.days')} />
                </legend>
                <div className='day-row'>
                  {WEEKDAYS_FROM_MONDAY.map((day) => (
                    <span className='day bone' key={day} />
                  ))}
                </div>
              </fieldset>
              <span className='time-field'>
                <span className='time-label'>
                  <TextBone text={translate('settings.reminders.time')} />
                </span>
                {/* The browser prints the time in its own format: the field itself stands in. */}
                <input
                  className='bone text'
                  disabled
                  readOnly
                  tabIndex={-1}
                  type='time'
                  value={DEFAULT_SCHEDULE.time}
                />
              </span>
              <SwitchBone label={translate('settings.reminders.sound')} />
              <p className='status'>
                <TextBone
                  text={translate(
                    `settings.reminders.permission.${permission}`
                  )}
                />
              </p>
              <ActionBone
                label={translate('settings.reminders.sendTest')}
                tone='ghost'
              />
              <dl className='facts reach'>
                <dt>
                  <TextBone
                    text={translate('settings.reminders.reach.openTerm')}
                  />
                </dt>
                <dd>
                  <TextBone text={translate('settings.reminders.reach.open')} />
                </dd>
                <dt>
                  <TextBone
                    text={translate('settings.reminders.reach.closedTerm')}
                  />
                </dt>
                <dd>
                  <TextBone text={translate(closedReachKey())} />
                </dd>
              </dl>
            </section>

            <section className='setting'>
              <HeadingBone text={translate('settings.install.title')} />
              <p className='prose'>
                <TextBone text={translate(installKeyOf(install))} />
              </p>
              <dl className='facts'>
                <dt>
                  <TextBone text={translate('settings.install.offlineTerm')} />
                </dt>
                <dd>
                  <TextBone
                    text={translate(
                      isOfflineReady
                        ? 'settings.install.offlineReady'
                        : 'settings.install.offlinePending'
                    )}
                  />
                </dd>
              </dl>
              {install === 'offered' && (
                <ActionBone
                  label={translate('settings.install.action')}
                  tone='ghost'
                />
              )}
            </section>
          </div>

          <div className='column'>
            <h2 className='page-heading'>
              <TextBone text={translate('settings.numbers')} />
            </h2>

            <section className='setting'>
              <HeadingBone text={translate('settings.protein.title')} />
              <div className='text-field'>
                <span className='label'>
                  <TextBone text={translate('settings.protein.label')} />
                </span>
                <div className='input-row'>
                  <span className='value'>
                    <TextBone text={String(proteinTarget)} />
                  </span>
                  <span className='unit'>
                    <TextBone text={translate('table.count.unit')} />
                  </span>
                </div>
                <p className='hint'>
                  <TextBone
                    text={translate(
                      isProteinTarget(proteinTarget)
                        ? 'settings.protein.hint'
                        : 'settings.protein.invalid',
                      {
                        max: String(PROTEIN_TARGET_RANGE.max),
                        min: String(PROTEIN_TARGET_RANGE.min)
                      }
                    )}
                  />
                </p>
              </div>
            </section>

            <section className='setting'>
              <HeadingBone text={translate('settings.data.title')} />
              <p className='prose'>
                <TextBone text={translate('settings.data.prose')} />
              </p>
              <ActionBone
                label={translate('settings.data.backup')}
                tone='ghost'
              />
            </section>

            <section className='setting'>
              <HeadingBone text={translate('settings.wipe.title')} />
              <p className='prose'>
                <TextBone text={translate('settings.wipe.prose')} />
              </p>
              <ActionBone
                label={translate(
                  isLogEmpty ? 'settings.wipe.empty' : 'settings.wipe.arm'
                )}
                tone='ghost'
              />
            </section>

            <section className='setting'>
              <HeadingBone text={translate('specimen.title')} />
              <p className='prose'>
                <TextBone
                  text={translate(
                    isSpecimen ? 'specimen.readingProse' : 'specimen.prose'
                  )}
                />
              </p>
              {isSpecimen ? (
                <div className='exits'>
                  <ActionBone
                    label={translate('specimen.reset')}
                    tone='ghost'
                  />
                  <ActionBone
                    label={translate('specimen.leave')}
                    tone='ghost'
                  />
                </div>
              ) : (
                <ActionBone label={translate('specimen.open')} tone='ghost' />
              )}
            </section>
          </div>
        </div>
      </div>
      <ActionBone label={translate('common.backToSession')} tone='ghost' />
    </PageSkeleton>
  )
}
