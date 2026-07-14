import { useEffect, useRef, useState } from 'react';
import { useMousePosition } from '../../hooks';
import { lerp } from '../../utils';

export function AnimatedCursor() {
  const { x, y } = useMousePosition();
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const cursorPosition = useRef({ x: 0, y: 0 });
  const cursorDotPosition = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const animateCursor = () => {
      cursorPosition.current.x = lerp(cursorPosition.current.x, x, 0.15);
      cursorPosition.current.y = lerp(cursorPosition.current.y, y, 0.15);
      cursorDotPosition.current.x = lerp(cursorDotPosition.current.x, x, 0.35);
      cursorDotPosition.current.y = lerp(cursorDotPosition.current.y, y, 0.35);

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${cursorPosition.current.x}px, ${cursorPosition.current.y}px)`;
      }
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate(${cursorDotPosition.current.x}px, ${cursorDotPosition.current.y}px)`;
      }

      requestAnimationFrame(animateCursor);
    };
    animateCursor();

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.dataset.cursor === 'pointer'
      ) {
        setIsHovering(true);
      }
    };

    const handleMouseOut = () => setIsHovering(false);

    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, [x, y]);

  return (
    <>
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference hidden md:block`}
      >
        <div
          className={`rounded-full border transition-all duration-200 ease-out ${
            isHovering
              ? 'w-16 h-16 border-accent-cyan bg-accent-cyan/10'
              : isClicking
              ? 'w-8 h-8 border-accent-emerald bg-accent-emerald/20'
              : 'w-10 h-10 border-white/60'
          }`}
        />
      </div>
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference hidden md:block"
      >
        <div
          className={`rounded-full bg-white transition-all duration-100 ${
            isHovering ? 'w-2 h-2 bg-accent-cyan' : isClicking ? 'w-1.5 h-1.5' : 'w-2 h-2'
          }`}
        />
      </div>
      <div
        className="fixed pointer-events-none z-[9998] hidden md:block"
        style={{
          left: x,
          top: y,
          width: '300px',
          height: '300px',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(0, 245, 255, 0.08) 0%, transparent 70%)',
        }}
      />
    </>
  );
}
