import React from 'react'
import { getInitials } from '@vairix/utils'

interface AvatarProps {
  name: string
  size?: 'sm' | 'md' | 'lg'
}

const sizeClasses = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
}

export function Avatar({ name, size = 'md' }: AvatarProps) {
  const initials = getInitials(name)
  return (
    <div
      className={`inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-700 font-medium ${sizeClasses[size]}`}
    >
      {initials}
    </div>
  )
}
