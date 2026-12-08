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
  /** Printed dim at the right end of the band, when the page prints one it already knows. */
  rank?: string
  /** The head band's label, which the page prints unchanged. */
  title: string
}

/**
 * The plate of a page that has not arrived: its frame, its head band and its
 * pieces drawn as bones. A picture, so it is hidden from assistive technology
 * and the wait is said by a status instead. Only for a page whose every piece
 * is known before its code arrives — its own words, and the few figures it
 * reads off the device, read the same way: a piece guessed wrong jumps as the
 * page lands.
 */
export const PageSkeleton: React.FC<PageSkeletonProps> = ({
  children,
  className,
  rank,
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
        <PlateHead rank={rank} title={title} />
        {children}
      </article>
    </>
  )
}

/**
 * The wait of a page whose shape its numbers decide — the session, the journal,
 * the curves — said in words where the plate will stand: any frame drawn ahead
 * of them would be the wrong size.
 */
export const PageWait: React.FC = () => {
  const translate = useTranslate()
  const label = translate('common.waiting')

  return (
    <>
      <WaitingStatus label={label} />
      <p aria-hidden className='page-wait'>
        {label}
      </p>
    </>
  )
}

type TextBoneProps = {
  /**
   * The text the page prints there, already known, with its bold and its
   * links as the page sets them: its lines become the bones.
   */
  text: React.ReactNode
}

/** A known text, one bar a line, each as long as the line it stands for. */
export const TextBone: React.FC<TextBoneProps> = ({ text }) => (
  <span className='bone text'>{text}</span>
)

type ActionBoneProps = {
  /** The press's own label, held invisible so the bone wraps as the press will. */
  label: string
  /** `'ghost'` for a secondary exit, smaller than the plate's one action. */
  tone?: 'ghost'
}

/** A press of the page, at the size of the action it stands for. */
export const ActionBone: React.FC<ActionBoneProps> = ({ label, tone }) => (
  <span className={tone === undefined ? 'action bone' : 'action ghost bone'}>
    <span className='action-label'>{label}</span>
  </span>
)
