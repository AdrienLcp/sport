import { readProfileSettingsOrEmpty } from '@/features/profile-settings/use-profile-settings'
import { readTrainingLogOrEmpty } from '@/features/program/use-training-log'
import { readTableOrEmpty } from '@/features/table/use-table'
import type { IsoDay } from '@/helpers/days'

import { type Backup, gatherBackup } from './backup'

/** Everything this device holds, as a backup written today would carry it. */
export const gatherHere = (today: IsoDay): Backup =>
  gatherBackup({
    log: readTrainingLogOrEmpty(),
    settings: readProfileSettingsOrEmpty(),
    table: readTableOrEmpty(),
    today
  })
