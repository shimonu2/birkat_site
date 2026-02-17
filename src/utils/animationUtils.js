import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const fadeInUp = (element, delay = 0) => {
    if (!element) return;
    gsap.fromTo(element,
        { opacity: 0, y: 30 },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: element,
                start: 'top 85%', // Trigger when top of element hits 85% of viewport height
                toggleActions: 'play none none reverse'
            }
        }
    );
};

export const staggerChildren = (parent, childSelector, stagger = 0.1) => {
    if (!parent) return;
    const children = parent.querySelectorAll(childSelector);
    if (children.length === 0) return;

    gsap.fromTo(children,
        { opacity: 0, y: 20 },
        {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: parent,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        }
    );
};
