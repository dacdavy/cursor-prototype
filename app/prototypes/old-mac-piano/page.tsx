"use client";

import Link from 'next/link';
import styles from './styles.module.css';
import { useState, useRef, useEffect } from 'react';

// Piano note frequencies (C4 to C6)
const NOTES = [
  { note: 'C4', key: 'a', frequency: 261.63 },
  { note: 'C#4', key: 'w', frequency: 277.18, isSharp: true },
  { note: 'D4', key: 's', frequency: 293.66 },
  { note: 'D#4', key: 'e', frequency: 311.13, isSharp: true },
  { note: 'E4', key: 'd', frequency: 329.63 },
  { note: 'F4', key: 'f', frequency: 349.23 },
  { note: 'F#4', key: 't', frequency: 369.99, isSharp: true },
  { note: 'G4', key: 'g', frequency: 392.00 },
  { note: 'G#4', key: 'y', frequency: 415.30, isSharp: true },
  { note: 'A4', key: 'h', frequency: 440.00 },
  { note: 'A#4', key: 'u', frequency: 466.16, isSharp: true },
  { note: 'B4', key: 'j', frequency: 493.88 },
  { note: 'C5', key: 'k', frequency: 523.25 },
  { note: 'C#5', key: 'o', frequency: 554.37, isSharp: true },
  { note: 'D5', key: 'l', frequency: 587.33 },
  { note: 'D#5', key: 'p', frequency: 622.25, isSharp: true },
  { note: 'E5', key: ';', frequency: 659.25 },
  { note: 'F5', key: "'", frequency: 698.46 },
  { note: 'F#5', key: ']', frequency: 739.99, isSharp: true },
  { note: 'G5', key: '\\', frequency: 783.99 },
  { note: 'G#5', key: 'z', frequency: 830.61, isSharp: true },
  { note: 'A5', key: 'x', frequency: 880.00 },
  { note: 'A#5', key: 'c', frequency: 932.33, isSharp: true },
  { note: 'B5', key: 'v', frequency: 987.77 },
  { note: 'C6', key: 'b', frequency: 1046.50 },
];

export default function OldMacPiano() {
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<Map<string, OscillatorNode>>(new Map());

  useEffect(() => {
    // Initialize Web Audio API
    audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    // Keyboard event listeners
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const note = NOTES.find(n => n.key === e.key.toLowerCase());
      if (note) {
        playNote(note.note, note.frequency);
        setPressedKeys(prev => new Set(prev).add(note.note));
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const note = NOTES.find(n => n.key === e.key.toLowerCase());
      if (note) {
        stopNote(note.note);
        setPressedKeys(prev => {
          const next = new Set(prev);
          next.delete(note.note);
          return next;
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      // Clean up any playing notes
      oscillatorsRef.current.forEach(osc => {
        try {
          osc.stop();
        } catch (e) {
          // Ignore errors
        }
      });
      oscillatorsRef.current.clear();
    };
  }, []);

  const playNote = (note: string, frequency: number) => {
    if (!audioContextRef.current || oscillatorsRef.current.has(note)) return;

    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;
    
    gainNode.gain.setValueAtTime(0.3, audioContextRef.current.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContextRef.current.currentTime + 0.5);

    oscillator.connect(gainNode);
    gainNode.connect(audioContextRef.current.destination);

    oscillator.start();
    oscillator.stop(audioContextRef.current.currentTime + 0.5);

    oscillatorsRef.current.set(note, oscillator);

    oscillator.onended = () => {
      oscillatorsRef.current.delete(note);
    };
  };

  const stopNote = (note: string) => {
    const oscillator = oscillatorsRef.current.get(note);
    if (oscillator) {
      try {
        oscillator.stop();
      } catch (e) {
        // Ignore errors
      }
      oscillatorsRef.current.delete(note);
    }
  };

  const handleKeyClick = (note: string, frequency: number) => {
    playNote(note, frequency);
    setPressedKeys(prev => new Set(prev).add(note));
    setTimeout(() => {
      setPressedKeys(prev => {
        const next = new Set(prev);
        next.delete(note);
        return next;
      });
    }, 200);
  };

  const whiteKeys = NOTES.filter(n => !n.isSharp);
  const blackKeys = NOTES.filter(n => n.isSharp);

  return (
    <div className={styles.container}>
      <Link href="/" className={styles.backButton}>☜ Back</Link>
      
      <div className={styles.window}>
        <div className={styles.windowContent}>
          <div className={styles.pianoContainer}>
            <div className={styles.pianoKeys}>
              {whiteKeys.map((note) => (
                <button
                  key={note.note}
                  className={`${styles.whiteKey} ${pressedKeys.has(note.note) ? styles.keyPressed : ''}`}
                  onMouseDown={() => handleKeyClick(note.note, note.frequency)}
                  onMouseUp={() => {
                    stopNote(note.note);
                    setPressedKeys(prev => {
                      const next = new Set(prev);
                      next.delete(note.note);
                      return next;
                    });
                  }}
                  onMouseLeave={() => {
                    stopNote(note.note);
                    setPressedKeys(prev => {
                      const next = new Set(prev);
                      next.delete(note.note);
                      return next;
                    });
                  }}
                >
                  <span className={styles.keyLabel}>{note.key.toUpperCase()}</span>
                </button>
              ))}
            </div>
            
            <div className={styles.blackKeysContainer}>
              {blackKeys.map((note) => {
                // Calculate position based on white keys before it
                const whiteKeyIndex = NOTES.findIndex(n => n.note === note.note);
                const whiteKeysBefore = NOTES.slice(0, whiteKeyIndex).filter(n => !n.isSharp).length;
                const position = whiteKeysBefore * 60 - 15; // 60px per white key, offset by 15px
                
                return (
                  <button
                    key={note.note}
                    className={`${styles.blackKey} ${pressedKeys.has(note.note) ? styles.keyPressed : ''}`}
                    style={{ left: `${position}px` }}
                    onMouseDown={() => handleKeyClick(note.note, note.frequency)}
                    onMouseUp={() => {
                      stopNote(note.note);
                      setPressedKeys(prev => {
                        const next = new Set(prev);
                        next.delete(note.note);
                        return next;
                      });
                    }}
                    onMouseLeave={() => {
                      stopNote(note.note);
                      setPressedKeys(prev => {
                        const next = new Set(prev);
                        next.delete(note.note);
                        return next;
                      });
                    }}
                  >
                    <span className={styles.keyLabel}>{note.key.toUpperCase()}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
