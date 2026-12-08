import type React from 'react'
import { Fragment } from 'react'

import { useToday } from '@/presentation/clock/use-today'
import {
  ActionBone,
  PageSkeleton,
  TextBone
} from '@/presentation/components/skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-provider'
import { bold, RichText } from '@/presentation/i18n/rich-text'

import { backupFileName, countBackup } from './backup'
import { gatherHere } from './backup-here'

// The page's own layout, loaded with its skeleton.
import './backup-page.sass'

const COUNTS = [
  ['backup.count.sessions', 'sessions'],
  ['backup.count.measures', 'measures'],
  ['backup.count.days', 'days'],
  ['backup.count.market', 'market']
] as const

/**
 * The backup to come: what the device holds, read off it as the page will
 * read it, and the file it would write.
 */
export const BackupPageSkeleton: React.FC = () => {
  const translate = useTranslate()
  const here = gatherHere(useToday())
  const total = countBackup(here)

  return (
    <PageSkeleton
      className='backup-page'
      rank={here.savedAt}
      title={translate('backup.head')}
    >
      <div className='body'>
        <p className='headline'>
          <TextBone text={translate('backup.title')} />
        </p>
        <p className='prose'>
          <TextBone text={translate('backup.prose')} />
        </p>
        <div className='divider' />
        <dl className='facts'>
          {COUNTS.map(([term, count]) => (
            <Fragment key={term}>
              <dt>
                <TextBone text={translate(term)} />
              </dt>
              <dd>
                <TextBone text={total[count]} />
              </dd>
            </Fragment>
          ))}
        </dl>
        <div className='divider' />
        <p className='file-name'>
          <TextBone
            text={
              <RichText
                parts={translate.rich('backup.fileName', {
                  b: bold,
                  name: backupFileName(here)
                })}
              />
            }
          />
        </p>
      </div>
      <ActionBone label={translate('backup.export')} />
      <div className='exits'>
        <ActionBone label={translate('backup.import')} tone='ghost' />
        <ActionBone label={translate('common.back')} tone='ghost' />
      </div>
    </PageSkeleton>
  )
}
