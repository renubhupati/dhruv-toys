export interface Word {
  id: string
  word: string
  emoji: string
  color: string
  category: 'family' | 'food' | 'objects' | 'actions'
}

export const words: Word[] = [
  // Family words
  {
    id: 'mama',
    word: 'Mama',
    emoji: '👩',
    color: 'bg-pastel-pink',
    category: 'family',
  },
  {
    id: 'papa',
    word: 'Papa',
    emoji: '👨',
    color: 'bg-pastel-blue',
    category: 'family',
  },
  {
    id: 'baby',
    word: 'Baby',
    emoji: '👶',
    color: 'bg-pastel-yellow',
    category: 'family',
  },
  // Food & drink
  {
    id: 'milk',
    word: 'Milk',
    emoji: '🥛',
    color: 'bg-pastel-cream',
    category: 'food',
  },
  {
    id: 'water',
    word: 'Water',
    emoji: '💧',
    color: 'bg-pastel-blue',
    category: 'food',
  },
  {
    id: 'banana',
    word: 'Banana',
    emoji: '🍌',
    color: 'bg-pastel-yellow',
    category: 'food',
  },
  // Objects
  {
    id: 'ball',
    word: 'Ball',
    emoji: '⚽',
    color: 'bg-pastel-green',
    category: 'objects',
  },
  {
    id: 'car',
    word: 'Car',
    emoji: '🚗',
    color: 'bg-pastel-coral',
    category: 'objects',
  },
  {
    id: 'book',
    word: 'Book',
    emoji: '📚',
    color: 'bg-pastel-orange',
    category: 'objects',
  },
  {
    id: 'shoes',
    word: 'Shoes',
    emoji: '👟',
    color: 'bg-pastel-purple',
    category: 'objects',
  },
  // Actions
  {
    id: 'eat',
    word: 'Eat',
    emoji: '🍽️',
    color: 'bg-pastel-orange',
    category: 'actions',
  },
  {
    id: 'sleep',
    word: 'Sleep',
    emoji: '😴',
    color: 'bg-pastel-lavender',
    category: 'actions',
  },
  {
    id: 'play',
    word: 'Play',
    emoji: '🎮',
    color: 'bg-pastel-mint',
    category: 'actions',
  },
  {
    id: 'bath',
    word: 'Bath',
    emoji: '🛁',
    color: 'bg-pastel-blue',
    category: 'actions',
  },
  // More useful words
  {
    id: 'yes',
    word: 'Yes',
    emoji: '✅',
    color: 'bg-pastel-green',
    category: 'actions',
  },
  {
    id: 'no',
    word: 'No',
    emoji: '❌',
    color: 'bg-pastel-coral',
    category: 'actions',
  },
]
