import type React from 'react'

import {
  ActionBone,
  Bone,
  LineBones,
  PageSkeleton
} from '@/presentation/components/skeleton'

import './session-page-skeleton.sass'

/** The title plate to come: the session's name, its register of five, its presses. */
export const SessionPageSkeleton: React.FC = () => (
  <PageSkeleton className='session-page-skeleton'>
    <div className='body from-top'>
      <div className='headline'>
        <Bone width='55%' />
      </div>
      <div className='prose'>
        <LineBones lines={1} />
      </div>
      <div className='register-label'>
        <Bone width='65%' />
      </div>
      <div className='ledger register'>
        <span className='choice'>
          <Bone width='45%' />
        </span>
        <span className='choice'>
          <Bone width='35%' />
        </span>
        <span className='choice'>
          <Bone width='60%' />
        </span>
        <span className='choice'>
          <Bone width='30%' />
        </span>
        <span className='choice'>
          <Bone width='35%' />
        </span>
      </div>
      <div className='facts'>
        <Bone width='35%' />
        <Bone width='45%' />
        <Bone width='40%' />
      </div>
      <div className='register-label'>
        <Bone width='35%' />
      </div>
      <div className='facts'>
        <Bone width='50%' />
      </div>
    </div>
    <ActionBone />
    <ActionBone tone='ghost' />
    <div className='exits'>
      <ActionBone tone='ghost' />
      <ActionBone tone='ghost' />
      <ActionBone tone='ghost' />
      <ActionBone tone='ghost' />
    </div>
  </PageSkeleton>
)
