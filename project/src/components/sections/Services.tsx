import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeading, GlassmorphicCard } from '../ui';
import { services } from '../../data';
import { Code, Box, Palette, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, React.ElementType> = {
  Code,
  Box,
  Palette,
  Sparkles,
};

export function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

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
      id="services"
      className="relative py-24 md:py-32 bg-dark-950 overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/5 via-transparent to-accent-emerald/5" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          label="What I Do"
          title="Services"
          description="I offer a range of services to bring your digital vision to life, from concept to deployment."
        />

        <div className="grid sm:grid-cols-2 gap-6 md:gap-8 mt-16">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon];
            const isHovered = hoveredId === service.id;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <GlassmorphicCard
                  className={`p-8 h-full group ${isHovered ? 'border-accent-cyan/30' : ''}`}
                  glowColor="rgba(0, 245, 255, 0.15)"
                  tiltMagnitude={8}
                >
                  <div className="relative z-10">
                    <motion.div
                      className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-cyan to-accent-emerald flex items-center justify-center mb-6"
                      animate={isHovered ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {Icon && <Icon className="w-7 h-7 text-dark-950" />}
                    </motion.div>

                    <h3 className="font-display text-xl font-semibold text-white mb-3 group-hover:text-accent-cyan transition-colors">
                      {service.title}
                    </h3>

                    <p className="font-body text-dark-400 mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature, j) => (
                        <span
                          key={j}
                          className="px-3 py-1.5 rounded-lg text-xs font-body text-dark-300 bg-white/5 border border-white/10 group-hover:border-accent-cyan/20 transition-colors"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlassmorphicCard>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-16 text-center"
        >
          <p className="font-body text-lg text-dark-300 mb-6">
            Have a unique project in mind? Let's discuss how I can help.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white font-body hover:bg-white/10 hover:border-accent-cyan/30 transition-all"
            data-cursor="pointer"
          >
            <span>Start a Conversation</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
