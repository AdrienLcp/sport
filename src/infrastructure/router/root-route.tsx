import { AriaRouterProvider, NavigationStage } from '@adrienlcp/react-router'
import type React from 'react'
import { ViewTransition } from 'react'
import { Outlet } from 'react-router'

import { useReminderClock } from '@/features/reminders/use-reminder-clock'
import { AppShell } from '@/presentation/app-shell'

import { pageAt } from './page-skeletons'

const pageOf = (pathname: string): string | null =>
  pageAt(pathname)?.page ?? null

const skeletonOf = ({ pathname }: { pathname: string }): React.ReactNode => {
  const Skeleton = pageAt(pathname)?.Skeleton ?? null
  return Skeleton === null ? null : <Skeleton />
}

export const RootRoute: React.FC = () => {
  useReminderClock()

  return (
    // The outer transition is the first screen's, cross-fading in over the
    // cold load's skeleton; the stage's is every page's after it.
    <ViewTransition default='none' enter='fade-reveal'>
      <AriaRouterProvider>
        <AppShell>
          <NavigationStage pageOf={pageOf} skeletonOf={skeletonOf}>
            <Outlet />
          </NavigationStage>
        </AppShell>
      </AriaRouterProvider>
    </ViewTransition>
  )
}
