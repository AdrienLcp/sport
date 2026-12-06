import type React from 'react'

import {
  ActionBone,
  Bone,
  LineBones,
  PageSkeleton
} from '@/presentation/components/skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import './journal-page-skeleton.sass'

/** The register to come: the readings and the numbers, a column each on a desk. */
export const JournalPageSkeleton: React.FC = () => {
  const translate = useTranslate()

  return (
    <PageSkeleton
      className='journal-page-skeleton'
      title={translate('journal.title')}
    >
      <div className='body register'>
        <div className='columns'>
          <div className='column'>
            <div className='heading'>
              <Bone width='45%' />
            </div>
            <div className='prose'>
              <LineBones lines={4} />
            </div>
            <div className='prose'>
              <LineBones lines={3} />
            </div>
          </div>
          <div className='column'>
            <div className='heading'>
              <Bone width='40%' />
            </div>
            <div className='prose'>
              <LineBones lines={5} />
            </div>
          </div>
        </div>
      </div>
      <ActionBone />
      <div className='exits'>
        <ActionBone tone='ghost' />
        <ActionBone tone='ghost' />
        <ActionBone tone='ghost' />
      </div>
    </PageSkeleton>
  )
}
