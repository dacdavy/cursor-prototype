"use client";

import { useState, useMemo } from 'react';
import styles from './styles.module.css';

export default function TypeExperiment() {
  const [text, setText] = useState('Type here');

  const typeStyles = [
    { name: '3D Text', className: styles.text3d },
    { name: 'Neon Glow', className: styles.neonText },
    { name: 'Skeuomorphic', className: styles.skeuomorphicText },
    { name: 'Flat Design', className: styles.flatText },
    { name: 'Retro Wave', className: styles.retroWaveText },
    { name: 'Glitch Effect', className: styles.glitchText },
    { name: 'Gradient Pop', className: styles.gradientText },
    { name: 'Engraved', className: styles.engravedText },
    { name: 'Glass Morphism', className: styles.glassMorphismText },
  ];

  const fonts = [
    'Roboto, sans-serif',
    'Times New Roman, serif',
    'Arial, sans-serif',
  ];

  // Generate random style for each word based on the word itself (deterministic)
  const getStyleForWord = (word: string, index: number) => {
    // Use word content and position to generate consistent random style
    const hash = word.split('').reduce((acc, char) => acc + char.charCodeAt(0), index);
    return typeStyles[hash % typeStyles.length];
  };

  // Generate random font for each word (deterministic)
  const getFontForWord = (word: string, index: number) => {
    // Use different hash calculation to vary font independently from style
    const hash = word.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) * (index + 1);
    return fonts[hash % fonts.length];
  };

  // Split text into words and assign styles
  const words = useMemo(() => {
    return text.split(' ').filter(word => word.length > 0);
  }, [text]);

  return (
    <div className={styles.container}>
      <div className={styles.controls}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className={styles.input}
          placeholder="Type something..."
          maxLength={100}
        />
      </div>

      <main className={styles.main}>
        <div className={styles.multiWordDisplay}>
          {words.map((word, index) => {
            const style = getStyleForWord(word, index);
            const font = getFontForWord(word, index);
            return (
              <span
                key={`${word}-${index}`}
                className={`${styles.wordWrapper} ${style.className}`}
                data-text={word}
                style={{ fontFamily: font }}
              >
                {word}
              </span>
            );
          })}
        </div>
      </main>
    </div>
  );
}
