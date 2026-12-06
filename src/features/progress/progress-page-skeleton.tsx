import type React from 'react'

import {
  ActionBone,
  Bone,
  LineBones,
  PageSkeleton
} from '@/presentation/components/skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import './progress-page-skeleton.sass'

/** The curves to come: a chart block a column on a desk, stacked on a phone. */
export const ProgressPageSkeleton: React.FC = () => {
  const translate = useTranslate()

  return (
    <PageSkeleton
      className='progress-page-skeleton'
      title={translate('progress.head')}
    >
      <div className='body register'>
        <div className='columns'>
          <div className='column'>
            <div className='heading'>
              <Bone width='50%' />
            </div>
            <div className='hint'>
              <LineBones lines={2} />
            </div>
            <span className='bone chart' />
          </div>
          <div className='column'>
            <div className='heading'>
              <Bone width='40%' />
            </div>
            <div className='hint'>
              <LineBones lines={2} />
            </div>
            <span className='bone chart' />
          </div>
        </div>
      </div>
      <ActionBone />
      <div className='exits'>
        <ActionBone tone='ghost' />
      </div>
    </PageSkeleton>
  )
}
