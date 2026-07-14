import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeading } from '../ui';
import { personalInfo, stats, techStack } from '../../data';
import { MapPin, Mail, Code2, Sparkles } from 'lucide-react';
import profile from '../../assets/profile.jpg';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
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

  const paragraphs = personalInfo.bio.split('\n\n');

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 md:py-32 bg-dark-950 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900/50 to-dark-950 pointer-events-none" />

      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-dark-950 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          label="About Me"
          title="Passionate Creator & Problem Solver"
          description="I exist at the intersection of code and creativity, building digital experiences that inspire and delight."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mt-16">
          <motion.div
            ref={imageRef}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/20 via-transparent to-accent-emerald/20 z-10" />
              <img src ={profile} alt = "profile"/>
              
                
              <div className="absolute inset-0 border-2 border-white/10 rounded-3xl" />
            </div>

            <motion.div
              className="absolute -right-4 -bottom-4 sm:-right-8 sm:-bottom-8 bg-dark-900/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 sm:p-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-emerald flex items-center justify-center">
                  <Code2 className="w-6 h-6 text-dark-950" />
                </div>
                <div>
                  <p className="font-display font-bold text-2xl text-white">2+</p>
                  <p className="font-body text-sm text-dark-400">Years Coding</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -left-4 top-1/4 bg-dark-900/90 backdrop-blur-xl border border-white/10 rounded-xl p-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent-gold" />
                <span className="font-body text-sm text-dark-200">Full-Stack Developer</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col justify-center"
          >
            <div className="space-y-6 mb-8">
              {paragraphs.map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                  className="font-body text-lg text-dark-300 leading-relaxed"
                >
                  {para}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid sm:grid-cols-2 gap-4 mb-8"
            >
              <div className="flex items-center gap-3 text-dark-300">
                <div className="w-10 h-10 rounded-lg bg-accent-cyan/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-accent-cyan" />
                </div>
                <span className="font-body">{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-3 text-dark-300">
                <div className="w-10 h-10 rounded-lg bg-accent-emerald/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-accent-emerald" />
                </div>
                <span className="font-body">{personalInfo.email}</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="text-center p-4 rounded-xl bg-white/5 border border-white/10 hover:border-accent-cyan/30 transition-colors"
                >
                  <p className="font-display font-bold text-2xl sm:text-3xl text-white mb-1">
                    {stat.value}
                  </p>
                  <p className="font-body text-xs sm:text-sm text-dark-400">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20"
        >
          <h3 className="font-display text-xl font-semibold text-white mb-6 text-center">
            Tech Stack
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-accent-cyan/30 hover:bg-white/10 transition-all cursor-default"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.9 + i * 0.05 }}
              >
                <span className="text-lg">{tech.icon}</span>
                <span className="font-body text-sm text-dark-200">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
