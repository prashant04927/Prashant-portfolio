import { useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  disabled?: boolean;
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  target,
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current || disabled) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPosition({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseClasses = `
    relative inline-flex items-center justify-center
    px-8 py-4 font-display font-semibold text-lg
    rounded-full overflow-hidden
    bg-gradient-to-r from-accent-cyan/20 to-accent-emerald/20
    border border-accent-cyan/30
    backdrop-blur-xl
    transition-all duration-300
    hover:border-accent-cyan/60
    hover:shadow-[0_0_30px_rgba(0,245,255,0.3)]
    disabled:opacity-50 disabled:cursor-not-allowed
    ${className}
  `;

  const content = (
    <motion.div
      ref={ref}
      className={baseClasses}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      onClick={disabled ? undefined : onClick}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 350, damping: 15, mass: 0.5 }}
      style={{ cursor: disabled ? 'not-allowed' : 'pointer' }}
      data-cursor="pointer"
    >
      <motion.span
        className="relative z-10 flex items-center gap-2 text-white"
        animate={{ x: -position.x * 0.5, y: -position.y * 0.5 }}
        transition={{ type: 'spring', stiffness: 350, damping: 15, mass: 0.5 }}
      >
        {children}
      </motion.span>
      <div className="absolute inset-0 bg-gradient-to-r from-accent-cyan to-accent-emerald opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-accent-cyan/10 to-accent-emerald/10"
        initial={{ x: '-100%' }}
        whileHover={{ x: '100%' }}
        transition={{ duration: 0.6 }}
      />
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} target={target} className="inline-block group" data-cursor="pointer">
        {content}
      </a>
    );
  }

  return <div className="inline-block group">{content}</div>;
}
