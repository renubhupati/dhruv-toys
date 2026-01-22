'use client'

import { useState, useCallback } from 'react'
import { useAudio } from '@/hooks/useAudio'
import type { Letter } from '@/data/phonics'

interface LetterCardProps {
  letter: Letter
}

export default function LetterCard({ letter }: LetterCardProps) {
  const [isAnimating, setIsAnimating] = useState(false)
  const { speakLetter } = useAudio()

  const handleTap = useCallback(() => {
    if (isAnimating) return

    setIsAnimating(true)
    speakLetter(letter.letter, letter.phonetic, letter.word)

    // Reset animation after speech completes
    setTimeout(() => {
      setIsAnimating(false)
    }, 3000)
  }, [letter.letter, letter.phonetic, letter.word, isAnimating, speakLetter])

  return (
    <button
      onClick={handleTap}
      className={`
        card ${letter.color}
        ${isAnimating ? 'bounce-active glow-active' : ''}
        min-h-[140px] sm:min-h-[160px] md:min-h-[180px]
        p-3 gap-1
      `}
      aria-label={`Letter ${letter.letter} for ${letter.word}`}
    >
      <span
        className={`
          letter-display text-4xl sm:text-5xl md:text-6xl
          text-gray-700
          ${isAnimating ? 'animate-pop' : ''}
        `}
      >
        {letter.letter}
      </span>
      <span
        className={`
          emoji text-3xl sm:text-4xl md:text-5xl
          ${isAnimating ? 'animate-float' : ''}
        `}
      >
        {letter.emoji}
      </span>
    </button>
  )
}
