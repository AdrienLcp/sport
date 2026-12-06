import type React from 'react'

import {
  ActionBone,
  Bone,
  LineBones,
  PageSkeleton
} from '@/presentation/components/skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import './measure-page-skeleton.sass'

/** The reading to come: its two ruled fields under the title. */
export const MeasurePageSkeleton: React.FC = () => {
  const translate = useTranslate()

  return (
    <PageSkeleton
      className='measure-page-skeleton'
      title={translate('journal.measure.head')}
    >
      <div className='body from-top'>
        <div className='headline'>
          <Bone width='45%' />
        </div>
        <div className='prose'>
          <LineBones lines={4} />
        </div>
        <div className='divider' />
        <div className='fields'>
          <div className='field'>
            <Bone width='40%' />
            <span className='rule' />
          </div>
          <div className='field'>
            <Bone width='25%' />
            <span className='rule' />
          </div>
        </div>
      </div>
      <ActionBone />
      <ActionBone tone='ghost' />
    </PageSkeleton>
  )
}
