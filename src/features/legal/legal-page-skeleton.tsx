import type React from 'react'

import {
  ActionBone,
  Bone,
  LineBones,
  PageSkeleton
} from '@/presentation/components/skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import './legal-page-skeleton.sass'

/** The legal notice to come: who publishes, then what is kept, a column each. */
export const LegalPageSkeleton: React.FC = () => {
  const translate = useTranslate()

  return (
    <PageSkeleton
      className='legal-page-skeleton'
      title={translate('legal.head')}
    >
      <div className='body register'>
        <div className='columns'>
          <div className='column'>
            <div className='page-heading'>
              <Bone width='40%' />
            </div>
            <div className='legal-section'>
              <div className='heading'>
                <Bone width='25%' />
              </div>
              <div className='prose'>
                <LineBones lines={4} />
              </div>
              <div className='prose'>
                <LineBones lines={3} />
              </div>
            </div>
            <div className='legal-section'>
              <div className='heading'>
                <Bone width='30%' />
              </div>
              <div className='prose'>
                <LineBones lines={5} />
              </div>
            </div>
            <div className='legal-section'>
              <div className='heading'>
                <Bone width='20%' />
              </div>
              <div className='prose'>
                <LineBones lines={3} />
              </div>
            </div>
          </div>
          <div className='column'>
            <div className='page-heading'>
              <Bone width='50%' />
            </div>
            <div className='legal-section'>
              <div className='heading'>
                <Bone width='30%' />
              </div>
              <div className='prose'>
                <LineBones lines={4} />
              </div>
            </div>
            <div className='legal-section'>
              <div className='heading'>
                <Bone width='35%' />
              </div>
              <div className='prose'>
                <LineBones lines={2} />
              </div>
              <div className='prose'>
                <LineBones lines={6} />
              </div>
              <div className='prose'>
                <LineBones lines={4} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <ActionBone tone='ghost' />
    </PageSkeleton>
  )
}
