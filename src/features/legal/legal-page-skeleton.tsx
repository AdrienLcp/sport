import type React from 'react'

import {
  ActionBone,
  PageSkeleton,
  TextBone
} from '@/presentation/components/skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-provider'
import { RichText } from '@/presentation/i18n/rich-text'

import { HOST, PUBLISHER, STORED_KEYS } from './legal-details'

// The page's own layout, loaded with its skeleton: the bones are laid out by
// the very rules that will lay out the notice.
import './legal-page.sass'

/** A link's words in the link's own type, with nothing to press. */
const linkWords = (children: string): React.ReactNode => (
  <span className='text-link'>{children}</span>
)

type SectionBoneProps = {
  children: React.ReactNode
  heading: string
}

const SectionBone: React.FC<SectionBoneProps> = ({ children, heading }) => (
  <section className='legal-section'>
    <h3 className='heading'>
      <TextBone text={heading} />
    </h3>
    {children}
  </section>
)

type ProseBoneProps = {
  text: React.ReactNode
}

const ProseBone: React.FC<ProseBoneProps> = ({ text }) => (
  <p className='prose'>
    <TextBone text={text} />
  </p>
)

/**
 * The legal notice to come, every line of it, in the page's own elements so
 * its rules lay them out: a text the page prints unchanged, so each bar breaks
 * and runs where the page's line will.
 */
export const LegalPageSkeleton: React.FC = () => {
  const translate = useTranslate()

  return (
    <PageSkeleton className='legal-page' title={translate('legal.head')}>
      <div className='body register'>
        <div className='columns'>
          <div className='column'>
            <h2 className='page-heading'>
              <TextBone text={translate('legal.who')} />
            </h2>
            <SectionBone heading={translate('legal.publisher.heading')}>
              <ProseBone
                text={
                  <RichText
                    parts={translate.rich('legal.publisher.body', {
                      contact: linkWords,
                      name: PUBLISHER.name
                    })}
                  />
                }
              />
              <ProseBone text={translate('legal.publisher.address')} />
            </SectionBone>
            <SectionBone heading={translate('legal.host.heading')}>
              <ProseBone text={translate('legal.host.body')} />
              <address className='host-address'>
                {[HOST.name, ...HOST.addressLines].map((line) => (
                  <span key={line}>
                    <TextBone text={line} />
                  </span>
                ))}
              </address>
            </SectionBone>
            <SectionBone heading={translate('legal.thirdParties.heading')}>
              <ProseBone
                text={translate('legal.thirdParties.body', {
                  host: HOST.shortName
                })}
              />
            </SectionBone>
            <SectionBone heading={translate('legal.rights.heading')}>
              <ProseBone
                text={
                  <RichText
                    parts={translate.rich('legal.rights.body', {
                      contact: linkWords
                    })}
                  />
                }
              />
              <ProseBone
                text={
                  <RichText
                    parts={translate.rich('legal.rights.complaint', {
                      authority: linkWords
                    })}
                  />
                }
              />
            </SectionBone>
          </div>
          <div className='column'>
            <h2 className='page-heading'>
              <TextBone text={translate('legal.kept')} />
            </h2>
            <SectionBone heading={translate('legal.readings.heading')}>
              <ProseBone text={translate('legal.readings.body')} />
            </SectionBone>
            <SectionBone heading={translate('legal.storage.heading')}>
              <ProseBone text={translate('legal.storage.device')} />
              <dl className='stored-keys'>
                {STORED_KEYS.map(({ names, purpose }) => (
                  <div className='stored-key' key={purpose}>
                    <dt>
                      {names.map((name) => (
                        <code key={name}>
                          <TextBone text={name} />
                        </code>
                      ))}
                    </dt>
                    <dd>
                      <TextBone text={translate(purpose)} />
                    </dd>
                  </div>
                ))}
              </dl>
              <ProseBone text={translate('legal.storage.erase')} />
            </SectionBone>
            <SectionBone heading={translate('legal.measurement.heading')}>
              <ProseBone text={translate('legal.measurement.body')} />
            </SectionBone>
          </div>
        </div>
      </div>
      <ActionBone label={translate('common.backToSession')} tone='ghost' />
    </PageSkeleton>
  )
}
