import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  children: string;
  className?: string;
  delay?: number;
  animation?: 'fadeUp' | 'fadeDown' | 'fadeIn' | 'slideIn';
  triggerOnScroll?: boolean;
  once?: boolean;
}

export function SplitText({
  children,
  className = '',
  delay = 0,
  animation = 'fadeUp',
  triggerOnScroll = true,
  once = true,
}: SplitTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const words = children.split(' ');

  useEffect(() => {
    if (!containerRef.current) return;

    const chars = containerRef.current.querySelectorAll('.char');

    const animations: Record<string, gsap.TweenVars> = {
      fadeUp: { y: 100, opacity: 0, ease: 'power4.out' },
      fadeDown: { y: -100, opacity: 0, ease: 'power4.out' },
      fadeIn: { opacity: 0, ease: 'power2.out' },
      slideIn: { x: -50, opacity: 0, ease: 'power3.out' },
    };

    gsap.set(chars, animations[animation]);

    if (triggerOnScroll) {
      gsap.to(chars, {
        ...animations[animation],
        opacity: 1,
        y: 0,
        x: 0,
        duration: 0.8,
        stagger: 0.02,
        delay,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          once,
        },
      });
    } else {
      gsap.to(chars, {
        opacity: 1,
        y: 0,
        x: 0,
        duration: 0.8,
        stagger: 0.02,
        delay,
        ease: 'power4.out',
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [animation, delay, triggerOnScroll, once]);

  return (
    <span ref={containerRef} className={`inline-block overflow-hidden ${className}`}>
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block whitespace-nowrap">
          {word.split('').map((letter, letterIndex) => (
            <span
              key={`${wordIndex}-${letterIndex}`}
              className="letter char inline-block"
              style={{ display: letter === ' ' ? 'inline' : 'inline-block' }}
            >
              {letter}
            </span>
          ))}
          {wordIndex < words.length - 1 && (
            <span className="char inline-block" style={{ opacity: 0 }}>
              {' '}
            </span>
          )}
        </span>
      ))}
    </span>
  );
}
