import { useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

export function useTypewriter(words, { typingSpeed = 75, deletingSpeed = 42, pauseMs = 1700 } = {}) {
  const reducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion || !words.length) return;

    const currentWord = words[wordIndex % words.length];
    let timeoutId;

    if (!isDeleting && charIndex < currentWord.length) {
      timeoutId = setTimeout(() => setCharIndex((c) => c + 1), typingSpeed);
    } else if (!isDeleting && charIndex === currentWord.length) {
      timeoutId = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && charIndex > 0) {
      timeoutId = setTimeout(() => setCharIndex((c) => c - 1), deletingSpeed);
    } else {
      setIsDeleting(false);
      setWordIndex((idx) => (idx + 1) % words.length);
    }

    return () => clearTimeout(timeoutId);
  }, [words, wordIndex, charIndex, isDeleting, typingSpeed, deletingSpeed, pauseMs, reducedMotion]);

  if (!words.length) return '';
  if (reducedMotion) return words[0];
  return words[wordIndex % words.length].slice(0, charIndex);
}
