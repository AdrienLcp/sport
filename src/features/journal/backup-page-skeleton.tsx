import type React from 'react'

import {
  ActionBone,
  Bone,
  LineBones,
  PageSkeleton
} from '@/presentation/components/skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

/** The backup to come: what the device holds, and the file it would write. */
export const BackupPageSkeleton: React.FC = () => {
  const translate = useTranslate()

  return (
    <PageSkeleton
      className='backup-page-skeleton'
      title={translate('backup.head')}
    >
      <div className='body'>
        <div className='headline'>
          <Bone width='70%' />
        </div>
        <div className='prose'>
          <LineBones lines={4} />
        </div>
        <div className='divider' />
        <div className='facts'>
          <Bone width='45%' />
          <Bone width='40%' />
          <Bone width='50%' />
          <Bone width='55%' />
        </div>
        <div className='divider' />
        <div className='prose'>
          <Bone width='75%' />
        </div>
      </div>
      <ActionBone />
      <div className='exits'>
        <ActionBone tone='ghost' />
        <ActionBone tone='ghost' />
      </div>
    </PageSkeleton>
  )
}
