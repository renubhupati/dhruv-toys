'use client'

import { useState, useCallback } from 'react'
import { useAudio } from '@/hooks/useAudio'
import type { Word } from '@/data/words'

interface WordCardProps {
  word: Word
}

export default function WordCard({ word }: WordCardProps) {
  const [isAnimating, setIsAnimating] = useState(false)
  const { speakWord } = useAudio()

  const handleTap = useCallback(() => {
    if (isAnimating) return

    setIsAnimating(true)
    speakWord(word.word)

    // Reset animation after speech completes
    setTimeout(() => {
      setIsAnimating(false)
    }, 2000)
  }, [word.word, isAnimating, speakWord])

  return (
    <button
      onClick={handleTap}
      className={`
        card ${word.color}
        ${isAnimating ? 'bounce-active glow-active' : ''}
        min-h-[140px] sm:min-h-[160px] md:min-h-[180px]
        p-4
      `}
      aria-label={`Word: ${word.word}`}
    >
      <span
        className={`
          emoji text-emoji-xl sm:text-emoji-2xl
          ${isAnimating ? 'animate-bounce-gentle' : ''}
          transition-transform duration-200
        `}
      >
        {word.emoji}
      </span>
    </button>
  )
}
