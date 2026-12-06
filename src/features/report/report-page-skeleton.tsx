import type React from 'react'

import {
  ActionBone,
  Bone,
  LineBones,
  PageSkeleton
} from '@/presentation/components/skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

/** The report to come: its counts, the text that leaves, the copy press. */
export const ReportPageSkeleton: React.FC = () => {
  const translate = useTranslate()

  return (
    <PageSkeleton
      className='report-page-skeleton'
      title={translate('report.head')}
    >
      <div className='body from-top'>
        <div className='headline'>
          <Bone width='55%' />
        </div>
        <div className='prose'>
          <LineBones lines={3} />
        </div>
        <div className='divider' />
        <div className='facts'>
          <Bone width='40%' />
          <Bone width='35%' />
          <Bone width='45%' />
        </div>
      </div>
      <ActionBone />
      <div className='exits'>
        <ActionBone tone='ghost' />
      </div>
    </PageSkeleton>
  )
}
