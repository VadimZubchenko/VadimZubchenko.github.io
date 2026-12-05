import type { HTMLAttributes, ReactNode } from 'react'
import './Card.css'

export interface CardProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
}

function Card({ children, className, ...props }: CardProps) {
  const cardClassName = ['card', className].filter(Boolean).join(' ')

  return (
    <article className={cardClassName} {...props}>
      {children}
    </article>
  )
}

export default Card
