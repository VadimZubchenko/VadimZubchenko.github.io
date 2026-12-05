import type { ReactNode } from 'react'
import './SectionHeading.css'

export type HeadingLevel = 1 | 2 | 3 | 4

export interface SectionHeadingProps {
  title: ReactNode
  description?: ReactNode
  level?: HeadingLevel
  className?: string
  id?: string
}

const headingElements = {
  1: 'h1',
  2: 'h2',
  3: 'h3',
  4: 'h4',
} as const

function SectionHeading({
  title,
  description,
  level = 2,
  className,
  id,
}: SectionHeadingProps) {
  const HeadingElement = headingElements[level]
  const headingClassName = ['section-heading', className]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={headingClassName}>
      <HeadingElement className="section-heading__title" id={id}>
        {title}
      </HeadingElement>
      {description && (
        <p className="section-heading__description">{description}</p>
      )}
    </div>
  )
}

export default SectionHeading
