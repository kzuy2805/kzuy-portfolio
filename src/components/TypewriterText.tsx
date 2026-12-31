import { useState, useEffect } from 'react';

interface Props {
  words: string[];
}

export default function TypewriterText({ words }: Props) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    const speed = isDeleting ? 40 : 75;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        const next = currentWord.slice(0, text.length + 1);
        setText(next);
        if (next === currentWord) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        const next = currentWord.slice(0, text.length - 1);
        setText(next);
        if (next === '') {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words]);

  return (
    <span className="inline-flex items-center font-mono font-bold text-cyan-700">
      <span>{text}</span>
      <span className="ml-1 inline-block h-6 w-0.5 animate-pulse bg-cyan-600" />
    </span>
  );
}
