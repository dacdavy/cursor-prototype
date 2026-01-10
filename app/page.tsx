"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import styles from './styles/home.module.css';
import { roboto } from './fonts';

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [cardTilts, setCardTilts] = useState<{ [key: number]: { rotateX: number; rotateY: number } }>({});
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const cardRefs = useRef<{ [key: number]: HTMLAnchorElement | null }>({});

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsHovering(true);

      // Calculate tilt for each card
      const newTilts: { [key: number]: { rotateX: number; rotateY: number } } = {};
      
      Object.keys(cardRefs.current).forEach((key) => {
        const index = parseInt(key);
        const card = cardRefs.current[index];
        if (card) {
          const rect = card.getBoundingClientRect();
          const cardCenterX = rect.left + rect.width / 2;
          const cardCenterY = rect.top + rect.height / 2;
          
          const deltaX = e.clientX - cardCenterX;
          const deltaY = e.clientY - cardCenterY;
          
          // Calculate distance from cursor to card center
          const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
          const maxDistance = 300; // Maximum distance for full tilt
          
          // Normalize and limit the tilt
          const intensity = Math.min(distance / maxDistance, 1);
          const tiltStrength = 15; // Maximum tilt in degrees
          
          // Calculate rotation angles (inverse for natural tilt toward cursor)
          const rotateY = (deltaX / maxDistance) * tiltStrength * (1 - intensity * 0.5);
          const rotateX = -(deltaY / maxDistance) * tiltStrength * (1 - intensity * 0.5);
          
          newTilts[index] = { rotateX, rotateY };
        }
      });
      
      setCardTilts(newTilts);
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
      setCardTilts({});
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Add your prototypes to this array
  const prototypes = [
    {
      title: 'Getting started',
      description: 'How to create a prototype',
      path: '/prototypes/example'
    },
    {
      title: 'Confetti button',
      description: 'An interactive button that creates a colorful confetti explosion',
      path: '/prototypes/confetti-button'
    },
    {
      title: 'Old Mac Piano',
      description: 'A digital piano with classic Mac OS 7-9 styling and keyboard support',
      path: '/prototypes/old-mac-piano'
    },
    {
      title: 'Type Experiment',
      description: 'Each word you type gets a random CSS typography style',
      path: '/prototypes/type-experiment'
    },
    // Add your new prototypes here like this:
    // {
    //   title: 'Your new prototype',
    //   description: 'A short description of what this prototype does',
    //   path: '/prototypes/my-new-prototype'
    // },
  ];

  return (
    <div className={`${styles.container} ${roboto.className}`}>
      {isHovering && (
        <div 
          className={styles.cursorHearts}
          style={{
            left: `${mousePosition.x}px`,
            top: `${mousePosition.y}px`,
          }}
        >
          <Image
            src="/playground/blob-hearts.gif"
            alt=""
            width={120}
            height={120}
            unoptimized
          />
        </div>
      )}
      <header className={styles.header}>
        <h1>
          {"Dac's prototypes".split('').map((letter, index) => (
            <span key={index} className={styles.letter}>
              {letter === ' ' ? '\u00A0' : letter}
            </span>
          ))}
        </h1>
      </header>

      <main>
        <section className={styles.grid}>
          {/* Goes through the prototypes list (array) to create cards */}
          {prototypes.map((prototype, index) => {
            const tilt = cardTilts[index] || { rotateX: 0, rotateY: 0 };
            const isHovered = hoveredCard === index;
            const translateY = isHovered ? -4 : 0;
            return (
              <Link 
                key={index}
                href={prototype.path} 
                className={styles.card}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  transform: `perspective(1000px) translateY(${translateY}px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                }}
              >
                <h3>{prototype.title}</h3>
                <p>{prototype.description}</p>
              </Link>
            );
          })}
        </section>
      </main>
    </div>
  );
}
