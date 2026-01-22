# Dhruv Toys - Toddler Learning App

A responsive, sound-rich learning website designed for toddlers (17+ months) to help improve speech and early language development through interactive play.

## Features

### Animals Section
- 12 colorful animals with tap-to-hear sounds
- Each animal plays its sound followed by its name
- Gentle wiggle animations on interaction

### Phonics Section (A-Z)
- Complete alphabet with phonetic sounds
- Each letter shows: Letter → Phonetic sound → Word example
- Visual emoji associations (A for Apple, B for Ball, etc.)

### Daily Words Section
- 16 essential first words organized by category
- Family words (Mama, Papa, Baby)
- Food & drink (Milk, Water, Banana)
- Objects (Ball, Car, Book, Shoes)
- Actions (Eat, Sleep, Play, Bath, Yes, No)

## Design Philosophy

- **Large touch targets** (80px+ minimum) for small fingers
- **Bright pastel colors** that are gentle on eyes
- **No text navigation** - all icon-based
- **Instant audio feedback** using Web Speech API
- **Smooth animations** without flashing
- **Mobile-first** responsive design

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/dhruv-toys.git
cd dhruv-toys

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

## Deployment on Vercel

### Option 1: One-Click Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/dhruv-toys)

### Option 2: Manual Deploy
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

## Customization

### Adding New Animals

Edit `data/animals.ts`:

```typescript
{
  id: 'tiger',
  name: 'Tiger',
  emoji: '🐯',
  sound: 'Rawr!',
  color: 'bg-pastel-orange',
}
```

### Adding New Letters

Edit `data/phonics.ts`:

```typescript
{
  id: 'a',
  letter: 'A',
  phonetic: 'ahh',
  word: 'Apple',
  emoji: '🍎',
  color: 'bg-pastel-coral',
}
```

### Adding New Words

Edit `data/words.ts`:

```typescript
{
  id: 'hello',
  word: 'Hello',
  emoji: '👋',
  color: 'bg-pastel-yellow',
  category: 'actions',
}
```

### Available Pastel Colors

```
bg-pastel-pink
bg-pastel-blue
bg-pastel-green
bg-pastel-yellow
bg-pastel-purple
bg-pastel-orange
bg-pastel-coral
bg-pastel-mint
bg-pastel-cream
bg-pastel-lavender
```

## Audio System

The app uses the **Web Speech API** for text-to-speech:

- **Rate**: 0.7 (slower for toddler comprehension)
- **Pitch**: 1.1 (slightly higher, friendly tone)
- Works on all modern browsers (Chrome, Safari, Firefox, Edge)

### Audio Hook Usage

```typescript
import { useAudio } from '@/hooks/useAudio'

const { speakWord, speakAnimal, speakLetter } = useAudio()

// Speak a single word
speakWord('Hello')

// Speak animal sound then name
speakAnimal('Dog', 'Woof woof!')

// Speak letter, phonetic, word
speakLetter('A', 'ahh', 'Apple')
```

## Project Structure

```
dhruv-toys/
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   ├── globals.css      # Global styles
│   ├── animals/
│   │   └── page.tsx     # Animals section
│   ├── phonics/
│   │   └── page.tsx     # Phonics section
│   └── words/
│       └── page.tsx     # Words section
├── components/
│   ├── BackButton.tsx   # Navigation
│   ├── AnimalCard.tsx   # Animal card
│   ├── LetterCard.tsx   # Letter card
│   └── WordCard.tsx     # Word card
├── hooks/
│   └── useAudio.ts      # Audio playback hook
├── data/
│   ├── animals.ts       # Animal data
│   ├── phonics.ts       # Letters data
│   └── words.ts         # Words data
└── public/
    └── manifest.json    # PWA manifest
```

## Browser Support

- Chrome (recommended)
- Safari
- Firefox
- Edge

Note: Web Speech API quality varies by device. iOS Safari and Chrome on Android typically have the best voices.

## Accessibility

- Large touch targets for motor skill development
- Consistent tap behavior across all cards
- No rapid flashing or jarring transitions
- Clear, slow pronunciation
- Works in portrait and landscape orientation

## Tips for Parents

1. **Sit with your child** and tap together
2. **Repeat the words** after the app says them
3. **Point to real objects** that match the words
4. **Keep sessions short** (5-10 minutes)
5. **Celebrate attempts** at saying words

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Web Speech API** - Text-to-speech

## License

MIT License - feel free to use and modify for your family!

---

Built with love for toddlers learning to speak.
