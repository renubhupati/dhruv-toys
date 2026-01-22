'use client'

import BackButton from '@/components/BackButton'
import WordCard from '@/components/WordCard'
import { words } from '@/data/words'

export default function WordsPage() {
  return (
    <div className="flex-1 flex flex-col page-enter">
      <BackButton />

      {/* Header */}
      <div className="pt-20 pb-4 px-4 text-center">
        <span className="text-6xl sm:text-7xl emoji animate-bounce-gentle inline-block">
          💬
        </span>
      </div>

      {/* Words grid */}
      <div className="flex-1 overflow-y-auto hide-scrollbar">
        <div className="card-grid pb-8">
          {words.map((word) => (
            <WordCard key={word.id} word={word} />
          ))}
        </div>
      </div>
    </div>
  )
}
