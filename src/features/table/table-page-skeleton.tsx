import type React from 'react'

import {
  ActionBone,
  Bone,
  LineBones,
  PageSkeleton
} from '@/presentation/components/skeleton'

import './table-page-skeleton.sass'

/** The table to come: the day's count, its sources, the register of three. */
export const TablePageSkeleton: React.FC = () => (
  <PageSkeleton className='table-page-skeleton'>
    <div className='body register'>
      <div className='columns'>
        <div className='column'>
          <div className='total'>
            <Bone width='35%' />
          </div>
          <div className='prose'>
            <LineBones lines={4} />
          </div>
          <div className='divider' />
          <div className='facts'>
            <Bone width='40%' />
            <Bone width='35%' />
            <Bone width='40%' />
            <Bone width='35%' />
          </div>
        </div>
        <div className='column'>
          <div className='heading'>
            <Bone width='45%' />
          </div>
          <div className='prose'>
            <LineBones lines={2} />
          </div>
          <div className='sources'>
            <Bone width='70%' />
            <Bone width='55%' />
            <Bone width='65%' />
            <Bone width='60%' />
            <Bone width='70%' />
            <Bone width='50%' />
            <Bone width='60%' />
            <Bone width='55%' />
          </div>
        </div>
      </div>
    </div>
    <div className='ledger tabs'>
      <span>
        <Bone width='40%' />
      </span>
      <span>
        <Bone width='50%' />
      </span>
      <span>
        <Bone width='45%' />
      </span>
    </div>
    <ActionBone tone='ghost' />
  </PageSkeleton>
)
