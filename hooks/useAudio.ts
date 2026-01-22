'use client'

import { useCallback, useRef } from 'react'

interface SpeakOptions {
  rate?: number
  pitch?: number
  volume?: number
  onEnd?: () => void
}

export function useAudio() {
  const isSpeakingRef = useRef(false)

  const speak = useCallback((text: string, options: SpeakOptions = {}) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      console.warn('Speech synthesis not supported')
      return
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)

    // Toddler-friendly settings: slow and clear
    utterance.rate = options.rate ?? 0.7
    utterance.pitch = options.pitch ?? 1.1
    utterance.volume = options.volume ?? 1.0

    // Try to use a friendly voice
    const voices = window.speechSynthesis.getVoices()
    const preferredVoice = voices.find(
      (voice) =>
        voice.lang.startsWith('en') &&
        (voice.name.includes('Samantha') ||
         voice.name.includes('Karen') ||
         voice.name.includes('Female') ||
         voice.name.includes('Google'))
    ) || voices.find((voice) => voice.lang.startsWith('en'))

    if (preferredVoice) {
      utterance.voice = preferredVoice
    }

    isSpeakingRef.current = true

    utterance.onend = () => {
      isSpeakingRef.current = false
      options.onEnd?.()
    }

    utterance.onerror = () => {
      isSpeakingRef.current = false
    }

    window.speechSynthesis.speak(utterance)
  }, [])

  const speakSequence = useCallback((texts: string[], delay = 800) => {
    if (texts.length === 0) return

    let index = 0

    const speakNext = () => {
      if (index < texts.length) {
        speak(texts[index], {
          onEnd: () => {
            index++
            if (index < texts.length) {
              setTimeout(speakNext, delay)
            }
          }
        })
      }
    }

    speakNext()
  }, [speak])

  const speakAnimal = useCallback((name: string, sound: string) => {
    // First play the animal sound, then say the name
    speakSequence([sound, name], 600)
  }, [speakSequence])

  const speakLetter = useCallback((letter: string, phonetic: string, word: string) => {
    // Speak: letter, phonetic sound, word
    // e.g., "A", "ahh", "Apple"
    speakSequence([letter, phonetic, word], 700)
  }, [speakSequence])

  const speakWord = useCallback((word: string) => {
    // Speak the word twice, slowly
    speak(word, { rate: 0.6 })
  }, [speak])

  const stop = useCallback(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel()
      isSpeakingRef.current = false
    }
  }, [])

  return {
    speak,
    speakSequence,
    speakAnimal,
    speakLetter,
    speakWord,
    stop,
  }
}
