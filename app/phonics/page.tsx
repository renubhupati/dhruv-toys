'use client'

import BackButton from '@/components/BackButton'
import LetterCard from '@/components/LetterCard'
import { allLetters } from '@/data/phonics'

export default function PhonicsPage() {
  return (
    <div className="flex-1 flex flex-col page-enter">
      <BackButton />

      {/* Header */}
      <div className="pt-20 pb-4 px-4 text-center">
        <span className="text-6xl sm:text-7xl emoji animate-pulse-slow inline-block">
          🔤
        </span>
      </div>

      {/* Letters grid */}
      <div className="flex-1 overflow-y-auto hide-scrollbar">
        <div className="card-grid pb-8">
          {allLetters.map((letter) => (
            <LetterCard key={letter.id} letter={letter} />
          ))}
        </div>
      </div>
    </div>
  )
}
