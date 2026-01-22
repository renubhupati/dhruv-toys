'use client'

import { useState, useCallback } from 'react'
import { useAudio } from '@/hooks/useAudio'
import type { Animal } from '@/data/animals'

interface AnimalCardProps {
  animal: Animal
}

export default function AnimalCard({ animal }: AnimalCardProps) {
  const [isAnimating, setIsAnimating] = useState(false)
  const { speakAnimal } = useAudio()

  const handleTap = useCallback(() => {
    if (isAnimating) return

    setIsAnimating(true)
    speakAnimal(animal.name, animal.sound)

    // Reset animation after it completes
    setTimeout(() => {
      setIsAnimating(false)
    }, 1500)
  }, [animal.name, animal.sound, isAnimating, speakAnimal])

  return (
    <button
      onClick={handleTap}
      className={`
        card ${animal.color}
        ${isAnimating ? 'wiggle-active glow-active' : ''}
        min-h-[140px] sm:min-h-[160px] md:min-h-[180px]
        p-4
      `}
      aria-label={`${animal.name} - tap to hear sound`}
    >
      <span
        className={`
          emoji text-emoji-xl sm:text-emoji-2xl
          ${isAnimating ? 'animate-bounce-gentle' : ''}
          transition-transform duration-200
        `}
      >
        {animal.emoji}
      </span>
    </button>
  )
}
