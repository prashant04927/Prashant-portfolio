import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeading } from '../ui';
import { experience } from '../../data';
import { Briefcase, GraduationCap, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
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

  const workExperience = experience.filter((e) => e.type === 'work');
  const education = experience.filter((e) => e.type === 'education');

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative py-24 md:py-32 bg-dark-900 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950/50 via-transparent to-dark-950/50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          label="Journey"
          title="Experience & Education"
          description="A timeline of my professional growth and academic achievements that shaped my expertise."
        />

        <div className="mt-16 grid lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-accent-cyan/20 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-accent-cyan" />
              </div>
              <h3 className="font-display text-xl font-semibold text-white">Work Experience</h3>
            </div>

            <div className="relative">
              <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-accent-cyan via-white/20 to-transparent" />

              <div className="space-y-8">
                {workExperience.map((exp, i) => (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                    className="relative pl-12"
                  >
                    <div className="absolute left-0 w-10 h-10 rounded-full bg-dark-950 border-2 border-accent-cyan flex items-center justify-center">
                      <span className="w-3 h-3 rounded-full bg-accent-cyan" />
                    </div>

                    <div className="p-6 rounded-2xl bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/10 hover:border-accent-cyan/30 transition-colors">
                      <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                        <h4 className="font-display font-semibold text-lg text-white">
                          {exp.role}
                        </h4>
                        <span className="font-body text-sm text-accent-cyan">{exp.period}</span>
                      </div>
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-body text-sm text-dark-300 hover:text-white transition-colors mb-4"
                        data-cursor="pointer"
                      >
                        {exp.company}
                        <ArrowRight className="w-3 h-3" />
                      </a>
                      <p className="font-body text-sm text-dark-400 mb-4">{exp.description}</p>
                      <ul className="space-y-2">
                        {exp.highlights.map((highlight, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-2 font-body text-sm text-dark-300"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan mt-1.5 flex-shrink-0" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-accent-emerald/20 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-accent-emerald" />
              </div>
              <h3 className="font-display text-xl font-semibold text-white">Education</h3>
            </div>

            <div className="relative">
              <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-accent-emerald via-white/20 to-transparent" />

              <div className="space-y-8">
                {education.map((edu, i) => (
                  <motion.div
                    key={edu.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                    className="relative pl-12"
                  >
                    <div className="absolute left-0 w-10 h-10 rounded-full bg-dark-900 border-2 border-accent-emerald flex items-center justify-center">
                      <span className="w-3 h-3 rounded-full bg-accent-emerald" />
                    </div>

                    <div className="p-6 rounded-2xl bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/10 hover:border-accent-emerald/30 transition-colors">
                      <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                        <h4 className="font-display font-semibold text-lg text-white">
                          {edu.role}
                        </h4>
                        <span className="font-body text-sm text-accent-emerald">{edu.period}</span>
                      </div>
                      <a
                        href={edu.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-body text-sm text-dark-300 hover:text-white transition-colors mb-4"
                        data-cursor="pointer"
                      >
                        {edu.company}
                        <ArrowRight className="w-3 h-3" />
                      </a>
                      <p className="font-body text-sm text-dark-400 mb-4">{edu.description}</p>
                      <ul className="space-y-2">
                        {edu.highlights.map((highlight, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-2 font-body text-sm text-dark-300"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald mt-1.5 flex-shrink-0" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
