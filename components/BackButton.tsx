'use client'

import { useRouter } from 'next/navigation'

export default function BackButton() {
  const router = useRouter()

  return (
    <button
      onClick={() => router.push('/')}
      className="back-btn"
      aria-label="Go back home"
    >
      <span className="text-3xl">🏠</span>
    </button>
  )
}
