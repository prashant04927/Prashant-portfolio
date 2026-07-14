import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollTrigger<T extends HTMLElement>(
  options: {
    animation?: gsap.TweenVars;
    trigger?: string;
    start?: string;
    end?: string;
    scrub?: boolean | number;
    markers?: boolean;
    toggleActions?: string;
  } = {}
) {
  const ref = useRef<T>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const element = ref.current;

    const scrollTriggerConfig: ScrollTrigger.Vars = {
      trigger: options.trigger || element,
      start: options.start || 'top 80%',
      end: options.end || 'bottom 20%',
      markers: options.markers || false,
      toggleActions: options.toggleActions || 'play none none reverse',
      onEnter: () => setIsInView(true),
      onLeave: () => setIsInView(false),
      onEnterBack: () => setIsInView(true),
      onLeaveBack: () => setIsInView(false),
    };

    if (options.scrub !== undefined) {
      scrollTriggerConfig.scrub = options.scrub;
    }

    if (options.animation) {
      gsap.fromTo(element, { ...options.animation, paused: true }, {
        ...options.animation,
        scrollTrigger: scrollTriggerConfig,
      });
    } else {
      ScrollTrigger.create(scrollTriggerConfig);
    }

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === element) {
          st.kill();
        }
      });
    };
  }, [options]);

  return { ref, isInView };
}
