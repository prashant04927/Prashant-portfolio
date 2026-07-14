import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeading, GlassmorphicCard } from '../ui';
import { projects } from '../../data';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Projects() {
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

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative py-24 md:py-32 bg-dark-950 overflow-hidden"
    >
      <div className="absolute top-1/4 -left-32 w-64 h-64 bg-accent-cyan/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-primary-600/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          label="Portfolio"
          title="Featured Projects"
          description="A curated selection of my most impactful work. Each project represents a unique challenge solved through creative technology."
        />

        <div className="mt-16 space-y-20">
          {featuredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.15 }}
              className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                i % 2 === 1 ? 'lg:grid-flow-dense' : ''
              }`}
            >
              <motion.div
                className={`relative group ${i % 2 === 1 ? 'lg:col-start-2' : ''}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/20 to-accent-emerald/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-dark-950/50 to-transparent" />
                  <div className="absolute inset-0 bg-accent-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>

              <div className={i % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                  className="inline-block font-body text-sm text-accent-cyan tracking-wider uppercase mb-4"
                >
                  Featured Project
                </motion.span>
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.35 + i * 0.15 }}
                  className="font-display text-3xl md:text-4xl font-bold text-white mb-4 group-hover:text-accent-cyan transition-colors"
                >
                  {project.title}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.15 }}
                  className="font-body text-dark-300 leading-relaxed mb-6"
                >
                  {project.description}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.45 + i * 0.15 }}
                  className="flex flex-wrap gap-2 mb-6"
                >
                  {project.tags.map((tag, j) => (
                    <span
                      key={j}
                      className="px-3 py-1 rounded-full text-xs font-body text-dark-300 bg-white/5 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + i * 0.15 }}
                  className="flex gap-4"
                >
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-dark-300 hover:text-accent-cyan transition-colors"
                    data-cursor="pointer"
                  >
                    <ExternalLink className="w-5 h-5" />
                    <span className="font-body text-sm">Live Demo</span>
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-dark-300 hover:text-white transition-colors"
                    data-cursor="pointer"
                  >
                    <Github className="w-5 h-5" />
                    <span className="font-body text-sm">Source Code</span>
                  </a>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-24"
        >
          <h3 className="font-display text-2xl font-semibold text-white mb-8 text-center">
            Other Projects
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project) => (
              <GlassmorphicCard
                key={project.id}
                className="group p-6"
                glowColor="rgba(0, 245, 255, 0.1)"
              >
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-display font-semibold text-lg text-white group-hover:text-accent-cyan transition-colors">
                    {project.title}
                  </h4>
                  <ArrowUpRight className="w-5 h-5 text-dark-400 group-hover:text-accent-cyan transition-colors" />
                </div>
                <p className="font-body text-sm text-dark-400 line-clamp-2 mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag, j) => (
                    <span
                      key={j}
                      className="px-2 py-0.5 rounded text-xs font-body text-dark-300 bg-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </GlassmorphicCard>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
