import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Dribbble, Heart, ArrowUp } from 'lucide-react';
import { personalInfo } from '../../data';

export function Footer() {
  const socialLinks = [
    { icon: Github, href: personalInfo.social.github, label: 'GitHub' },
    { icon: Linkedin, href: personalInfo.social.linkedin, label: 'LinkedIn' },
    { icon: Twitter, href: personalInfo.social.twitter, label: 'Twitter' },
    { icon: Dribbble, href: personalInfo.social.dribbble, label: 'Dribbble' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-dark-950 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <a
              href="#hero"
              className="font-display text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan to-accent-emerald"
              data-cursor="pointer"
            >
              {personalInfo.name.split(' ')[0]}
            </a>
            <p className="mt-2 font-body text-sm text-dark-400">
              Crafting digital experiences that inspire.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center"
          >
            <div className="flex justify-center gap-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-dark-400 hover:text-white hover:border-accent-cyan/50 hover:bg-white/10 transition-all"
                  data-cursor="pointer"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-end"
          >
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-dark-300 hover:text-white hover:border-accent-cyan/50 transition-all"
              data-cursor="pointer"
            >
              <span className="font-body text-sm">Back to top</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 pt-8 border-t border-white/5 text-center"
        >
          <p className="font-body text-sm text-dark-500 flex items-center justify-center gap-1">
            <span>&copy; {new Date().getFullYear()}</span>
            <span>{personalInfo.name}.</span>
            <span>All rights reserved.</span>
          </p>
          <p className="font-body text-xs text-dark-600 mt-2 flex items-center justify-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3 h-3 text-accent-cyan fill-accent-cyan" />
            <span>and lots of</span>
            <span className="text-dark-400">coffee</span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
