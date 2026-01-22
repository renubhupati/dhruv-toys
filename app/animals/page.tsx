'use client'

import BackButton from '@/components/BackButton'
import AnimalCard from '@/components/AnimalCard'
import { animals } from '@/data/animals'

export default function AnimalsPage() {
  return (
    <div className="flex-1 flex flex-col page-enter">
      <BackButton />

      {/* Header */}
      <div className="pt-20 pb-4 px-4 text-center">
        <span className="text-6xl sm:text-7xl emoji animate-wiggle inline-block">
          🦁
        </span>
      </div>

      {/* Animal grid */}
      <div className="flex-1 overflow-y-auto hide-scrollbar">
        <div className="card-grid pb-8">
          {animals.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} />
          ))}
        </div>
      </div>
    </div>
  )
}
