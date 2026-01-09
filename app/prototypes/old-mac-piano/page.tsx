"use client";

import Link from 'next/link';
import styles from './styles.module.css';
import { useState, useRef, useEffect } from 'react';

// Piano note frequencies (D4 to B5)
const NOTES = [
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
];

type WaveformType = 'sine' | 'square' | 'sawtooth' | 'triangle';

// Song data - notes with timing (in milliseconds)
const SONGS = {
  'gods-plan': {
    name: "God's Plan",
    artist: 'Drake',
    notes: [
      // Simplified melody of God's Plan
      { note: 'C5', time: 0 },
      { note: 'C5', time: 200 },
      { note: 'D5', time: 400 },
      { note: 'E5', time: 600 },
      { note: 'C5', time: 800 },
      { note: 'C5', time: 1000 },
      { note: 'D5', time: 1200 },
      { note: 'E5', time: 1400 },
      { note: 'F5', time: 1600 },
      { note: 'E5', time: 1800 },
      { note: 'D5', time: 2000 },
      { note: 'C5', time: 2200 },
      { note: 'A4', time: 2400 },
      { note: 'G4', time: 2600 },
      { note: 'C5', time: 2800 },
      { note: 'C5', time: 3000 },
      { note: 'D5', time: 3200 },
      { note: 'E5', time: 3400 },
      { note: 'C5', time: 3600 },
    ]
  },
  'africa': {
    name: 'Africa',
    artist: 'Toto',
    notes: [
      // Simplified melody of Africa
      { note: 'E5', time: 0 },
      { note: 'G5', time: 300 },
      { note: 'A5', time: 600 },
      { note: 'E5', time: 900 },
      { note: 'G5', time: 1200 },
      { note: 'A5', time: 1500 },
      { note: 'B5', time: 1800 },
      { note: 'A5', time: 2100 },
      { note: 'G5', time: 2400 },
      { note: 'E5', time: 2700 },
      { note: 'D5', time: 3000 },
      { note: 'E5', time: 3300 },
      { note: 'G5', time: 3600 },
      { note: 'A5', time: 3900 },
      { note: 'E5', time: 4200 },
      { note: 'G5', time: 4500 },
      { note: 'A5', time: 4800 },
      { note: 'B5', time: 5100 },
      { note: 'A5', time: 5400 },
      { note: 'G5', time: 5700 },
      { note: 'E5', time: 6000 },
    ]
  },
  'mario': {
    name: 'Super Mario Bros',
    artist: 'Nintendo',
    notes: [
      // Simplified melody of Super Mario Bros theme
      { note: 'E5', time: 0 },
      { note: 'E5', time: 100 },
      { note: 'E5', time: 200 },
      { note: 'C5', time: 300 },
      { note: 'E5', time: 500 },
      { note: 'G5', time: 700 },
      { note: 'G4', time: 900 },
      { note: 'C5', time: 1100 },
      { note: 'G4', time: 1300 },
      { note: 'E4', time: 1500 },
      { note: 'A4', time: 1700 },
      { note: 'B4', time: 1900 },
      { note: 'A#4', time: 2000 },
      { note: 'A4', time: 2100 },
      { note: 'G4', time: 2300 },
      { note: 'E5', time: 2500 },
      { note: 'G5', time: 2700 },
      { note: 'A5', time: 2900 },
      { note: 'F5', time: 3000 },
      { note: 'G5', time: 3200 },
      { note: 'E5', time: 3400 },
      { note: 'C5', time: 3600 },
      { note: 'D5', time: 3800 },
      { note: 'B4', time: 4000 },
      { note: 'C5', time: 4200 },
      { note: 'G4', time: 4400 },
      { note: 'E4', time: 4600 },
      { note: 'G4', time: 4800 },
      { note: 'A4', time: 5000 },
      { note: 'F4', time: 5100 },
      { note: 'G4', time: 5300 },
    ]
  }
};

export default function OldMacPiano() {
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const [waveform, setWaveform] = useState<WaveformType>('sine');
  const [volume, setVolume] = useState(0.3);
  const [attack, setAttack] = useState(0.01);
  const [release, setRelease] = useState(0.5);
  const [visualizationParticles, setVisualizationParticles] = useState<Array<{id: number, x: number, y: number, frequency: number, color: string, opacity: number}>>([]);
  const [selectedSong, setSelectedSong] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<Map<string, OscillatorNode>>(new Map());
  const particleIdRef = useRef(0);
  const autoplayTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const addVisualizationParticle = (note: string, frequency: number) => {
    const noteData = NOTES.find(n => n.note === note);
    if (!noteData) return;
    
    const isBlackKey = noteData.isSharp;
    const whiteKeyIndex = NOTES.findIndex(n => n.note === note);
    const whiteKeysBefore = NOTES.slice(0, whiteKeyIndex).filter(n => !n.isSharp).length;
    const totalWhiteKeys = NOTES.filter(n => !n.isSharp).length;
    
    // Calculate position relative to piano container, then convert to viewport coordinates
    const pianoContainer = whiteKeysRef.current?.closest('[class*="pianoContainer"]');
    if (!pianoContainer) {
      // Fallback: use percentage relative to piano
      const xPercent = (whiteKeysBefore / totalWhiteKeys) * 100;
      const newParticle = {
        id: particleIdRef.current++,
        x: 50 + (xPercent - 50) * 0.3, // Center of screen with offset
        y: 50,
        frequency: frequency,
        color: isBlackKey ? '#000000' : '#FFFFFF',
        opacity: 1
      };
      setVisualizationParticles(prev => [...prev, newParticle]);
      animateParticle(newParticle.id);
      return;
    }
    
    const rect = pianoContainer.getBoundingClientRect();
    const keyPositionInPiano = (whiteKeysBefore / totalWhiteKeys);
    const xInPiano = rect.left + (rect.width * keyPositionInPiano);
    const yInPiano = rect.top + (rect.height * 0.5);
    
    // Convert to viewport percentage
    const xPercent = (xInPiano / window.innerWidth) * 100;
    const yPercent = (yInPiano / window.innerHeight) * 100;
    
    const newParticle = {
      id: particleIdRef.current++,
      x: xPercent,
      y: yPercent,
      frequency: frequency,
      color: isBlackKey ? '#000000' : '#FFFFFF',
      opacity: 1
    };
    
    setVisualizationParticles(prev => [...prev, newParticle]);
    animateParticle(newParticle.id);
  };

  const animateParticle = (particleId: number) => {
    // Animate particle - use current attack and release values
    const duration = (attack + release) * 1000;
    const steps = 30;
    const stepDuration = duration / steps;
    let step = 0;
    
    const animate = setInterval(() => {
      step++;
      setVisualizationParticles(current => current.map(p => 
        p.id === particleId 
          ? { ...p, opacity: Math.max(0, 1 - (step / steps)), y: Math.max(0, p.y - (50 / steps)) }
          : p
      ));
      
      if (step >= steps) {
        clearInterval(animate);
        setVisualizationParticles(current => current.filter(p => p.id !== particleId));
      }
    }, stepDuration);
  };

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
        addVisualizationParticle(note.note, note.frequency);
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
  }, [attack, release]);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      if (autoplayTimeoutRef.current) {
        clearTimeout(autoplayTimeoutRef.current);
      }
    };
  }, []);

  const playNote = (note: string, frequency: number) => {
    if (!audioContextRef.current || oscillatorsRef.current.has(note)) return;

    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();

    oscillator.type = waveform;
    oscillator.frequency.value = frequency;
    
    const currentTime = audioContextRef.current.currentTime;
    gainNode.gain.setValueAtTime(0, currentTime);
    gainNode.gain.linearRampToValueAtTime(volume, currentTime + attack);
    gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + attack + release);

    oscillator.connect(gainNode);
    gainNode.connect(audioContextRef.current.destination);

    oscillator.start();
    oscillator.stop(currentTime + attack + release);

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
    addVisualizationParticle(note, frequency);
    
    setTimeout(() => {
      setPressedKeys(prev => {
        const next = new Set(prev);
        next.delete(note);
        return next;
      });
    }, 200);
  };

  const playSong = (songId: string) => {
    const song = SONGS[songId as keyof typeof SONGS];
    if (!song) return;

    // Stop any existing autoplay
    stopSong();
    
    setIsPlaying(true);
    setSelectedSong(songId);

    const playNextNote = (index: number) => {
      if (index >= song.notes.length) {
        setIsPlaying(false);
        return;
      }

      const songNote = song.notes[index];
      const noteData = NOTES.find(n => n.note === songNote.note);
      
      if (noteData) {
        playNote(noteData.note, noteData.frequency);
        setPressedKeys(prev => new Set(prev).add(noteData.note));
        addVisualizationParticle(noteData.note, noteData.frequency);
        
        setTimeout(() => {
          setPressedKeys(prev => {
            const next = new Set(prev);
            next.delete(noteData.note);
            return next;
          });
        }, 200);

        const nextNote = song.notes[index + 1];
        if (nextNote) {
          const delay = nextNote.time - songNote.time;
          autoplayTimeoutRef.current = setTimeout(() => {
            playNextNote(index + 1);
          }, delay);
        } else {
          setIsPlaying(false);
        }
      }
    };

    playNextNote(0);
  };

  const stopSong = () => {
    setIsPlaying(false);
    setSelectedSong(null);
    if (autoplayTimeoutRef.current) {
      clearTimeout(autoplayTimeoutRef.current);
      autoplayTimeoutRef.current = null;
    }
    // Stop all playing notes
    oscillatorsRef.current.forEach(osc => {
      try {
        osc.stop();
      } catch (e) {
        // Ignore errors
      }
    });
    oscillatorsRef.current.clear();
    setPressedKeys(new Set());
  };

  const whiteKeys = NOTES.filter(n => !n.isSharp);
  const blackKeys = NOTES.filter(n => n.isSharp);
  const whiteKeysRef = useRef<HTMLDivElement>(null);
  const [whiteKeyWidth, setWhiteKeyWidth] = useState(60);

  useEffect(() => {
    const updateWhiteKeyWidth = () => {
      if (whiteKeysRef.current && whiteKeys.length > 0) {
        const firstKey = whiteKeysRef.current.querySelector('button');
        if (firstKey) {
          setWhiteKeyWidth(firstKey.offsetWidth);
        }
      }
    };

    updateWhiteKeyWidth();
    window.addEventListener('resize', updateWhiteKeyWidth);
    return () => window.removeEventListener('resize', updateWhiteKeyWidth);
  }, [whiteKeys.length]);

  return (
    <div className={styles.container}>
      <Link href="/" className={styles.backButton}>☜ Back</Link>
      
      <div className={styles.visualizationLayer}>
        {visualizationParticles.map((particle) => (
          <div
            key={particle.id}
            className={styles.visualizationParticle}
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              backgroundColor: particle.color,
              opacity: particle.opacity,
              transform: `translate(-50%, -50%) scale(${0.5 + particle.opacity * 0.5})`,
            }}
          />
        ))}
      </div>
      
      <div className={styles.windowsContainer}>
        <div className={styles.settingsGroup}>
          <div className={styles.settingsWindow}>
            <div className={styles.windowContent}>
              <div className={styles.settingsContainer}>
                <div className={styles.settingsPanel}>
                <div className={styles.settingsRow}>
                  <label className={styles.settingsLabel}>Waveform:</label>
                  <select 
                    className={styles.settingsSelect}
                    value={waveform}
                    onChange={(e) => setWaveform(e.target.value as WaveformType)}
                  >
                    <option value="sine">Sine</option>
                    <option value="square">Square</option>
                    <option value="sawtooth">Sawtooth</option>
                    <option value="triangle">Triangle</option>
                  </select>
                </div>
                <div className={styles.settingsRow}>
                  <label className={styles.settingsLabel}>Volume:</label>
                  <div className={styles.settingsControlGroup}>
                    <input
                      type="range"
                      min="0.1"
                      max="1"
                      step="0.1"
                      value={volume}
                      onChange={(e) => setVolume(parseFloat(e.target.value))}
                      className={styles.settingsSlider}
                    />
                    <div className={styles.settingsValueDisplay}>{Math.round(volume * 100)}%</div>
                  </div>
                </div>
                <div className={styles.settingsRow}>
                  <label className={styles.settingsLabel}>Attack:</label>
                  <div className={styles.settingsControlGroup}>
                    <input
                      type="range"
                      min="0"
                      max="0.5"
                      step="0.01"
                      value={attack}
                      onChange={(e) => setAttack(parseFloat(e.target.value))}
                      className={styles.settingsSlider}
                    />
                    <div className={styles.settingsValueDisplay}>{attack.toFixed(2)}s</div>
                  </div>
                </div>
                <div className={styles.settingsRow}>
                  <label className={styles.settingsLabel}>Release:</label>
                  <div className={styles.settingsControlGroup}>
                    <input
                      type="range"
                      min="0.1"
                      max="2"
                      step="0.1"
                      value={release}
                      onChange={(e) => setRelease(parseFloat(e.target.value))}
                      className={styles.settingsSlider}
                    />
                    <div className={styles.settingsValueDisplay}>{release.toFixed(1)}s</div>
                  </div>
                </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className={styles.settingsWindow}>
            <div className={styles.windowContent}>
              <div className={styles.settingsContainer}>
                <div className={styles.settingsPanel}>
                  <div className={styles.settingsRow}>
                    <label className={styles.settingsLabel}>Song:</label>
                    <select 
                      className={styles.settingsSelect}
                      value={selectedSong || ''}
                      onChange={(e) => setSelectedSong(e.target.value || null)}
                      disabled={isPlaying}
                    >
                    <option value="">Select a song...</option>
                    <option value="gods-plan">God's Plan - Drake</option>
                    <option value="africa">Africa - Toto</option>
                    <option value="mario">Super Mario Bros - Nintendo</option>
                  </select>
                  </div>
                  <div className={styles.settingsRow}>
                    <button
                      className={styles.playButton}
                      onClick={() => {
                        if (selectedSong && !isPlaying) {
                          playSong(selectedSong);
                        } else if (isPlaying) {
                          stopSong();
                        }
                      }}
                      disabled={!selectedSong && !isPlaying}
                    >
                      {isPlaying ? '⏸ Stop' : '▶ Play'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className={styles.window}>
          <div className={styles.windowContent}>
            <div className={styles.pianoContainer}>
            <div className={styles.pianoKeys} ref={whiteKeysRef}>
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
                const position = whiteKeysBefore * whiteKeyWidth - 15; // Offset by 15px to center on the gap
                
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
    </div>
  );
}
