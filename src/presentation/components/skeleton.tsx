import { WaitingStatus } from '@adrienlcp/react'
import type React from 'react'

import { useTranslate } from '@/presentation/i18n/i18n-provider'

import { PlateHead } from './plate'
import './skeleton.sass'

type PageSkeletonProps = {
  children: React.ReactNode
  /**
   * The skeleton's root class, beside `plate`: the page's own class, so the
   * plate's rules for that page lay the bones out where its pieces will land.
   */
  className: string
  /** The head band's label, when the page prints a fixed one. */
  title?: string
}

/**
 * The plate of a page that has not arrived: its frame, its head band and its
 * pieces drawn as bones. A picture, so it is hidden from assistive technology
 * and the wait is said by a status instead.
 */
export const PageSkeleton: React.FC<PageSkeletonProps> = ({
  children,
  className,
  title
}) => {
  const translate = useTranslate()

  return (
    <>
      <WaitingStatus label={translate('common.waiting')} />
      <article
        aria-hidden
        className={`plate single page-skeleton ${className}`}
      >
        {title === undefined ? (
          <header className='plate-head'>
            <Bone width='45%' />
          </header>
        ) : (
          <PlateHead title={title} />
        )}
        {children}
      </article>
    </>
  )
}

type BoneProps = {
  /** Any CSS length (default: the whole line). */
  width?: string
}

/** One line of text in its parent's type: a bar inside the line's own height. */
export const Bone: React.FC<BoneProps> = ({ width = '100%' }) => (
  <span className='bone' style={{ '--bone-width': width }} />
)

type LineBonesProps = {
  /** How many lines, the last one shorter, as a paragraph's last line is. */
  lines: number
}

/** A paragraph in its parent's type. */
export const LineBones: React.FC<LineBonesProps> = ({ lines }) => (
  <>
    {lines > 1 && (
      <span className='bone lines' style={{ '--lines': lines - 1 }} />
    )}
    <Bone width='60%' />
  </>
)

type ActionBoneProps = {
  /** `'ghost'` for a secondary exit, smaller than the plate's one action. */
  tone?: 'ghost'
}

/** A press of the page, at the size of the action it stands for. */
export const ActionBone: React.FC<ActionBoneProps> = ({ tone }) => (
  <span className={tone === undefined ? 'action bone' : 'action ghost bone'}>
    <span className='action-label'>{'\u00a0'}</span>
  </span>
)
