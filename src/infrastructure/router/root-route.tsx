import { WAITING_STATUS_DELAY_MS } from '@adrienlcp/react'
import { AriaRouterProvider } from '@adrienlcp/react-router'
import type React from 'react'
import { ViewTransition } from 'react'
import { Outlet } from 'react-router'

import { useReminderClock } from '@/features/reminders/use-reminder-clock'
import { AppShell } from '@/presentation/app-shell'

import { useCurrentPath, useSlowNavigationPath } from './navigation'
import { pageAt } from './page-skeletons'

/**
 * The pages cross-fade into each other. A page still loading after a beat
 * gives way to its skeleton, which the page then cross-fades into; a quicker
 * one leaves the page being left on screen, its press pending.
 */
const useStage = (): { key: string; Skeleton: React.FC | null } => {
  const path = useCurrentPath()
  const slowPath = useSlowNavigationPath(WAITING_STATUS_DELAY_MS)
  const here = pageAt(path)
  const coming = slowPath === null ? null : pageAt(slowPath)

  if (
    coming !== null &&
    coming.Skeleton !== null &&
    coming.page !== here?.page
  ) {
    return { key: `waiting ${coming.page}`, Skeleton: coming.Skeleton }
  }
  return { key: here?.page ?? path, Skeleton: null }
}

export const RootRoute: React.FC = () => {
  useReminderClock()
  const { key, Skeleton } = useStage()

  return (
    // The outer transition is the first screen's, cross-fading in over the
    // cold load's skeleton; the inner one is every page's after it.
    <ViewTransition default='none' enter='auto'>
      <AriaRouterProvider>
        <AppShell>
          <ViewTransition default='none' enter='auto' exit='auto' key={key}>
            {Skeleton === null ? <Outlet /> : <Skeleton />}
          </ViewTransition>
        </AppShell>
      </AriaRouterProvider>
    </ViewTransition>
  )
}
