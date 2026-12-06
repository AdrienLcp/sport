import type React from 'react'

import {
  ActionBone,
  Bone,
  LineBones,
  PageSkeleton
} from '@/presentation/components/skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import './settings-page-skeleton.sass'

/** The colophon to come: this device's choices, then the numbers' own. */
export const SettingsPageSkeleton: React.FC = () => {
  const translate = useTranslate()

  return (
    <PageSkeleton
      className='settings-page-skeleton'
      title={translate('settings.head')}
    >
      <div className='body register'>
        <div className='columns'>
          <div className='column'>
            <div className='page-heading'>
              <Bone width='45%' />
            </div>
            <div className='setting'>
              <div className='heading'>
                <Bone width='25%' />
              </div>
              <div className='ledger'>
                <span>
                  <Bone width='30%' />
                </span>
                <span>
                  <Bone width='35%' />
                </span>
              </div>
            </div>
            <div className='setting'>
              <div className='heading'>
                <Bone width='30%' />
              </div>
              <div className='ledger'>
                <span>
                  <Bone width='45%' />
                </span>
                <span>
                  <Bone width='20%' />
                </span>
                <span>
                  <Bone width='25%' />
                </span>
              </div>
            </div>
            <div className='setting'>
              <div className='heading'>
                <Bone width='25%' />
              </div>
              <div className='ledger'>
                <span>
                  <Bone width='50%' />
                </span>
              </div>
              <div className='heading'>
                <Bone width='15%' />
              </div>
              <span className='bone days' />
              <div className='field'>
                <Bone width='20%' />
              </div>
            </div>
          </div>
          <div className='column'>
            <div className='page-heading'>
              <Bone width='40%' />
            </div>
            <div className='setting'>
              <div className='heading'>
                <Bone width='45%' />
              </div>
              <div className='field'>
                <Bone width='20%' />
              </div>
              <div className='hint'>
                <LineBones lines={2} />
              </div>
            </div>
            <div className='setting'>
              <div className='heading'>
                <Bone width='30%' />
              </div>
              <div className='hint'>
                <LineBones lines={3} />
              </div>
              <ActionBone tone='ghost' />
            </div>
            <div className='setting'>
              <div className='heading'>
                <Bone width='35%' />
              </div>
              <div className='hint'>
                <LineBones lines={3} />
              </div>
              <ActionBone tone='ghost' />
            </div>
          </div>
        </div>
      </div>
      <ActionBone tone='ghost' />
    </PageSkeleton>
  )
}
