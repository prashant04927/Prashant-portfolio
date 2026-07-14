import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeading, AnimatedProgress } from '../ui';
import { skills } from '../../data';
import { Cpu, Layers, Palette, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: Layers,
    description: 'Building responsive and performant user interfaces',
  },
  {
    title: 'Creative Coding',
    icon: Palette,
    description: 'Crafting immersive visual experiences',
  },
  {
    title: 'Backend & APIs',
    icon: Cpu,
    description: 'Scalable server-side solutions',
  },
  {
    title: 'Performance',
    icon: Zap,
    description: 'Optimizing for speed and efficiency',
  },
];

export function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 70%',
      onEnter: () => setIsInView(true),
      once: true,
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative py-24 md:py-32 bg-dark-900 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,245,255,0.05)_0%,transparent_70%)]" />

      <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-dark-950/50 to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-dark-950/50 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          label="Skills"
          title="Technical Expertise"
          description="Years of experience have honed my abilities across multiple domains, from creative coding to full-stack architecture."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mt-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <h3 className="font-display text-2xl font-semibold text-white mb-6">
              Core Competencies
            </h3>
            {skills.map((skill, i) => (
              <AnimatedProgress
                key={i}
                label={skill.name}
                value={skill.level}
                color={skill.color}
                delay={i * 0.1}
              />
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {skillCategories.map((category, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                className="group relative p-6 rounded-2xl bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/10 hover:border-accent-cyan/30 transition-all duration-300 overflow-hidden"
                data-cursor="pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/0 to-accent-emerald/0 group-hover:from-accent-cyan/5 group-hover:to-accent-emerald/5 transition-all duration-300" />
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-emerald flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <category.icon className="w-6 h-6 text-dark-950" />
                  </div>
                  <h4 className="font-display font-semibold text-lg text-white mb-2">
                    {category.title}
                  </h4>
                  <p className="font-body text-sm text-dark-400">{category.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 relative"
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-accent-cyan/10 via-primary-600/10 to-accent-emerald/10 blur-3xl opacity-50" />
          <div className="relative rounded-3xl bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/10 p-8 md:p-12 backdrop-blur-xl">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <p className="font-display font-bold text-4xl md:text-5xl text-white mb-2">1+</p>
                <p className="font-body text-dark-400">Awards Recognition</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.9 }}
              >
                <p className="font-display font-bold text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan to-accent-emerald mb-2">
                  10+
                </p>
                <p className="font-body text-dark-400">Projects Delivered</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.0 }}
              >
                <p className="font-display font-bold text-4xl md:text-5xl text-white mb-2">
                  100%
                </p>
                <p className="font-body text-dark-400">Client Satisfaction</p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
