import { useState, useEffect } from 'react';

export default function useTypedText(texts, typingSpeed = 100, deletingSpeed = 50, pauseMs = 2000) {
  const [display, setDisplay] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplay(current.substring(0, charIndex + 1));
        setCharIndex((c) => c + 1);

        if (charIndex + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), pauseMs);
          return;
        }
      } else {
        setDisplay(current.substring(0, charIndex - 1));
        setCharIndex((c) => c - 1);

        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setTextIndex((i) => (i + 1) % texts.length);
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex, texts, typingSpeed, deletingSpeed, pauseMs]);

  return display;
}
