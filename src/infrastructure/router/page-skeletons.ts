import type React from 'react'
import { matchPath } from 'react-router'

import { BackupPageSkeleton } from '@/features/journal/backup-page-skeleton'
import { JournalPageSkeleton } from '@/features/journal/journal-page-skeleton'
import { MeasurePageSkeleton } from '@/features/journal/measure-page-skeleton'
import { LegalPageSkeleton } from '@/features/legal/legal-page-skeleton'
import { ProgressPageSkeleton } from '@/features/progress/progress-page-skeleton'
import { ReportPageSkeleton } from '@/features/report/report-page-skeleton'
import { SessionPageSkeleton } from '@/features/session/session-page-skeleton'
import { SettingsPageSkeleton } from '@/features/settings/settings-page-skeleton'
import { TablePageSkeleton } from '@/features/table/table-page-skeleton'

import { paths } from './navigation'

type RoutedPath = (typeof paths)[keyof typeof paths]

type Page = {
  /**
   * The page mounted under the root: an address below it — the evening's
   * report under the session — keeps its page, so the session stays mounted.
   */
  page: RoutedPath
  /** Drawn while the page loads; `null` for a drawing tool, which has none. */
  Skeleton: React.FC | null
}

/**
 * Every address and the skeleton of its page. The specimen lands on the
 * curves, so it waits under theirs.
 */
const pageOf = {
  [paths.devFigure]: { page: paths.devFigure, Skeleton: null },
  [paths.devSheet]: { page: paths.devSheet, Skeleton: null },
  [paths.devStrip]: { page: paths.devStrip, Skeleton: null },
  [paths.home]: { page: paths.home, Skeleton: SessionPageSkeleton },
  [paths.journal]: { page: paths.journal, Skeleton: JournalPageSkeleton },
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
    Skeleton: ReportPageSkeleton
  },
  [paths.legal]: { page: paths.legal, Skeleton: LegalPageSkeleton },
  [paths.progress]: { page: paths.progress, Skeleton: ProgressPageSkeleton },
  [paths.sessionReport]: { page: paths.home, Skeleton: ReportPageSkeleton },
  [paths.settings]: { page: paths.settings, Skeleton: SettingsPageSkeleton },
  [paths.specimen]: { page: paths.specimen, Skeleton: ProgressPageSkeleton },
  [paths.table]: { page: paths.table, Skeleton: TablePageSkeleton }
} satisfies Record<RoutedPath, Page>

/** The page an address opens, or `null` for one no route owns. */
export const pageAt = (pathname: string): Page | null => {
  const path = Object.values(paths).find(
    (pattern) => matchPath(pattern, pathname) !== null
  )
  return path === undefined ? null : pageOf[path]
}
