'use client'

import Link from 'next/link'

const sections = [
  {
    href: '/animals',
    emoji: '🦁',
    label: 'Animals',
    color: 'bg-pastel-orange',
    hoverColor: 'hover:bg-pastel-yellow',
  },
  {
    href: '/phonics',
    emoji: '🔤',
    label: 'Letters',
    color: 'bg-pastel-blue',
    hoverColor: 'hover:bg-pastel-mint',
  },
  {
    href: '/words',
    emoji: '💬',
    label: 'Words',
    color: 'bg-pastel-pink',
    hoverColor: 'hover:bg-pastel-coral',
  },
]

export default function Home() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 page-enter">
      {/* Welcome emoji */}
      <div className="mb-8 animate-float">
        <span className="text-8xl sm:text-9xl emoji">👋</span>
      </div>

      {/* Section buttons */}
      <div className="w-full max-w-md flex flex-col gap-6">
        {sections.map((section, index) => (
          <Link
            key={section.href}
            href={section.href}
            className={`
              section-btn ${section.color} ${section.hoverColor}
              min-h-[120px] sm:min-h-[140px]
            `}
            style={{
              animationDelay: `${index * 100}ms`,
            }}
          >
            <span className="emoji text-emoji-xl sm:text-emoji-2xl">
              {section.emoji}
            </span>
          </Link>
        ))}
      </div>

      {/* Footer spacing */}
      <div className="h-8" />
    </div>
  )
}
