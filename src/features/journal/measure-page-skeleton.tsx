import type React from 'react'

import { readTrainingLogOrEmpty } from '@/features/program/use-training-log'
import { plainDayOf } from '@/helpers/days'
import { capitalize } from '@/helpers/text'
import { useToday } from '@/presentation/clock/use-today'
import {
  ActionBone,
  PageSkeleton,
  TextBone
} from '@/presentation/components/skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

// The page's own layout and its fields', loaded with its skeleton: the bones
// stand where the fields will.
import '@/presentation/components/text-field.sass'
import './measure-page.sass'

type FieldBoneProps = {
  hint: string
  label: string
  unit: string
  /** The empty field's dash. */
  placeholder: string
  /** The reading already noted today. */
  value: string | undefined
}

/** A ruled field, laid out by the field's own rules: label, value and unit, hint. */
const FieldBone: React.FC<FieldBoneProps> = ({
  hint,
  label,
  placeholder,
  unit,
  value
}) => (
  <div className='text-field'>
    <span className='label'>
      <TextBone text={label} />
    </span>
    <div className='input-row'>
      <span className={value === undefined ? 'value empty' : 'value'}>
        <TextBone text={value ?? placeholder} />
      </span>
      <span className='unit'>
        <TextBone text={unit} />
      </span>
    </div>
    <p className='hint'>
      <TextBone text={hint} />
    </p>
  </div>
)

/**
 * The reading to come: its two ruled fields under the title, filled with
 * today's reading when there is one, read off the device as the page will.
 */
export const MeasurePageSkeleton: React.FC = () => {
  const translate = useTranslate()
  const day = useToday()
  const existing = readTrainingLogOrEmpty().measures?.find(
    (measure) => measure.day === day
  )
  const none = translate('common.none')
  const isEmpty =
    existing?.waist === undefined && existing?.weight === undefined

  return (
    <PageSkeleton
      className='measure-page'
      rank={
        existing === undefined
          ? undefined
          : translate('journal.measure.correction')
      }
      title={translate('journal.measure.head')}
    >
      <div className='body from-top'>
        <p className='headline'>
          <TextBone text={translate('journal.measure.title')} />
        </p>
        <p className='prose'>
          <TextBone
            text={translate('journal.measure.prose', {
              day: capitalize(
                translate('common.longDay', { day: plainDayOf(day) })
              )
            })}
          />
        </p>
        <div className='divider' />
        <div className='fields'>
          <FieldBone
            hint={translate('journal.measure.waistHint')}
            label={translate('journal.readings.waist')}
            placeholder={none}
            unit={translate('journal.readings.centimetres')}
            value={existing?.waist?.toString()}
          />
          <FieldBone
            hint={translate('journal.measure.weightHint')}
            label={translate('journal.measure.weight')}
            placeholder={none}
            unit={translate('journal.measure.kilograms')}
            value={existing?.weight?.toString()}
          />
        </div>
      </div>
      <ActionBone
        label={translate(
          isEmpty ? 'journal.measure.nothing' : 'journal.measure.save'
        )}
      />
      <ActionBone label={translate('common.cancel')} tone='ghost' />
    </PageSkeleton>
  )
}
