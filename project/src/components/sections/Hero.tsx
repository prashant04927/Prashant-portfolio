import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroScene } from '../3d';
import { MagneticButton } from '../ui';
import { ArrowDown, Github, Linkedin, Twitter } from 'lucide-react';
import { personalInfo } from '../../data';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!textRef.current || !isLoaded) return;

    const letters = textRef.current.querySelectorAll('.letter');
    gsap.fromTo(
      letters,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.03,
        ease: 'power4.out',
      }
    );
  }, [isLoaded]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-dark-950"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-900 to-dark-950 z-0" />

      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(ellipse at 20% 80%, rgba(0, 245, 255, 0.15) 0%, transparent 50%),
                              radial-gradient(ellipse at 80% 20%, rgba(0, 255, 163, 0.1) 0%, transparent 50%),
                              radial-gradient(ellipse at 50% 50%, rgba(99, 102, 241, 0.08) 0%, transparent 70%)`,
          }}
        />
      </div>

      <div className="absolute inset-0 z-[1]">
        <HeroScene />
      </div>

      <motion.div
        className="relative z-10 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 text-center"
        variants={containerVariants}
        initial="hidden"
        animate={isLoaded ? 'visible' : 'hidden'}
      >
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse-glow" />
            <span className="text-dark-200 font-body text-sm">Available for new projects</span>
          </span>
        </motion.div>

        <motion.h1
          ref={textRef}
          variants={itemVariants}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight"
        >
          <span className="block">Hi, I'm</span>
          <span className="block mt-2 bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan via-accent-emerald to-accent-cyan bg-300% animate-gradient">
            {personalInfo.name}
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="font-display text-xl sm:text-2xl md:text-3xl text-dark-300 mb-4"
        >
          {personalInfo.role}
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="font-body text-lg text-dark-400 max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          {personalInfo.tagline}
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <MagneticButton href="#contact">
            <span>Let's Collaborate</span>
          </MagneticButton>
          <MagneticButton href={personalInfo.resumeUrl} className="border-white/20 hover:border-white/40" target="_blank">
            <span>View Resume</span>
          </MagneticButton>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-6"
        >
          {[
            { icon: Github, href: personalInfo.social.github },
            { icon: Linkedin, href: personalInfo.social.linkedin },
            { icon: Twitter, href: personalInfo.social.twitter },
          ].map(({ icon: Icon, href }, i) => (
            <motion.a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/5 border border-white/10 text-dark-300 hover:text-accent-cyan hover:border-accent-cyan/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,245,255,0.2)]"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              data-cursor="pointer"
            >
              <Icon className="w-5 h-5" />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <motion.div
          className="flex flex-col items-center gap-2 text-dark-400 cursor-pointer"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          onClick={() => {
            const about = document.getElementById('about');
            about?.scrollIntoView({ behavior: 'smooth' });
          }}
          data-cursor="pointer"
        >
          <span className="font-body text-sm">Scroll to explore</span>
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-950 to-transparent z-[5] pointer-events-none" />
    </section>
  );
}
