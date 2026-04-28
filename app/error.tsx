'use client'

import { useEffect } from 'react'
import { ErrorMessage } from '@/components/ui/ErrorMessage'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Application error:', error)
  }, [error])

  return (
    <div className="container mx-auto px-4 py-8">
      <ErrorMessage
        message={error.message || 'An unexpected error occurred'}
        onRetry={reset}
      />
    </div>
  )
}
