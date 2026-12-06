import type React from 'react'
import { ViewTransition } from 'react'

import { useCurrentPath } from '@/infrastructure/router/navigation'
import { pageAt } from '@/infrastructure/router/page-skeletons'

import { AppShell } from './app-shell'

import './route-fallback.sass'

/**
 * Shown on a cold load while the first page's chunk downloads: the skeleton of
 * the page the address opens. It stays the bare ground the document painted
 * for a beat, so a load from the cache shows nothing, and the page cross-fades
 * in over it: the transition wraps the whole screen, since one that only
 * enters inside a screen that enters too never runs.
 */
export const RouteFallback: React.FC = () => {
  const Skeleton = pageAt(useCurrentPath())?.Skeleton ?? null

  return (
    <ViewTransition default='none' exit='fade-leave'>
      <div className='route-fallback'>
        <AppShell>{Skeleton !== null && <Skeleton />}</AppShell>
      </div>
    </ViewTransition>
  )
}
