import type React from 'react'
import { useEffect } from 'react'

import { progressPathFor } from '@/infrastructure/router/navigation'
import { PageWait } from '@/presentation/components/skeleton'
import { ScreenTitle } from '@/presentation/head/screen-title'

import { switchProfile } from './use-specimen'

/**
 * `/specimen`: the address a visitor is sent to. It prints a fresh specimen,
 * switches to it and lands on the curves; meanwhile the wait is said, as the
 * curves' own is.
 */
export const SpecimenPage: React.FC = () => {
  useEffect(() => {
    switchProfile({ path: progressPathFor(), profile: 'specimen' })
  }, [])
  return (
    <>
      <ScreenTitle screen='specimen' />
      <PageWait />
    </>
  )
}
