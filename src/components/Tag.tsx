import type { HTMLAttributes, ReactNode } from 'react'
import './Tag.css'

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode
}

function Tag({ children, className, ...props }: TagProps) {
  const tagClassName = ['tag', className].filter(Boolean).join(' ')

  return (
    <span className={tagClassName} {...props}>
      {children}
    </span>
  )
}

export default Tag
