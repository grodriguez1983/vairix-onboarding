import React from 'react'

interface CardProps {
  children: React.ReactNode
  header?: React.ReactNode
  footer?: React.ReactNode
  className?: string
}

export function Card({ children, header, footer, className = '' }: CardProps) {
  return (
    <div className={`rounded-lg border border-gray-200 bg-white shadow-sm ${className}`}>
      {header && (
        <div className="border-b border-gray-200 px-4 py-3">{header}</div>
      )}
      <div className="px-4 py-4">{children}</div>
      {footer && (
        <div className="border-t border-gray-200 px-4 py-3">{footer}</div>
      )}
    </div>
  )
}
