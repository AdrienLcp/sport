import type React from 'react'
import { matchPath } from 'react-router'

import { BackupPageSkeleton } from '@/features/journal/backup-page-skeleton'
import { MeasurePageSkeleton } from '@/features/journal/measure-page-skeleton'
import { LegalPageSkeleton } from '@/features/legal/legal-page-skeleton'
import { SettingsPageSkeleton } from '@/features/settings/settings-page-skeleton'
import { PageWait } from '@/presentation/components/skeleton'

import { paths } from './navigation'

type RoutedPath = (typeof paths)[keyof typeof paths]

type Page = {
  /**
   * The page mounted under the root: an address below it — the evening's
   * report under the session — keeps its page, so the session stays mounted.
   */
  page: RoutedPath
  /**
   * Drawn while the page loads: its skeleton when its shape is known before
   * its code arrives, the wait in words otherwise.
   */
  Skeleton: React.FC
}

/**
 * Every address and what its page draws while it loads. The backup, the
 * measure, the settings and the legal notice are their own words and a few
 * figures read off the device, so each is drawn whole as it will land. The
 * other pages are what their numbers make them — the session the plate its
 * run is on, the journal and the curves the log's entries, the reports the
 * evening's sets, the table the day's tally, the drawing tools a figure —
 * and a skeleton drawn ahead would announce rows they may not have: they
 * wait in words.
 */
const pageOf = {
  [paths.devFigure]: { page: paths.devFigure, Skeleton: PageWait },
  [paths.devSheet]: { page: paths.devSheet, Skeleton: PageWait },
  [paths.devStrip]: { page: paths.devStrip, Skeleton: PageWait },
  [paths.home]: { page: paths.home, Skeleton: PageWait },
  [paths.journal]: { page: paths.journal, Skeleton: PageWait },
  [paths.journalBackup]: {
    page: paths.journalBackup,
    Skeleton: BackupPageSkeleton
  },
  [paths.journalMeasure]: {
    page: paths.journalMeasure,
    Skeleton: MeasurePageSkeleton
  },
  [paths.journalReport]: {
    page: paths.journalReport,
    Skeleton: PageWait
  },
  [paths.legal]: { page: paths.legal, Skeleton: LegalPageSkeleton },
  [paths.progress]: { page: paths.progress, Skeleton: PageWait },
  [paths.sessionReport]: { page: paths.home, Skeleton: PageWait },
  [paths.settings]: {
    page: paths.settings,
    Skeleton: SettingsPageSkeleton
  },
  [paths.specimen]: { page: paths.specimen, Skeleton: PageWait },
  [paths.table]: { page: paths.table, Skeleton: PageWait }
} satisfies Record<RoutedPath, Page>

/** The page an address opens, or `null` for one no route owns. */
export const pageAt = (pathname: string): Page | null => {
  const path = Object.values(paths).find(
    (pattern) => matchPath(pattern, pathname) !== null
  )
  return path === undefined ? null : pageOf[path]
}
