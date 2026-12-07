import { useEffect } from 'react';

const ScrollTransition = () => {
  useEffect(() => {
    const sections = [...document.querySelectorAll('main section[id]')];
    if (sections.length === 0) return undefined;

    let activeSection = null;

    const onIntersection = (entries) => {
      const candidates = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => {
          const center = window.innerHeight / 2;
          const aDistance = Math.abs(a.boundingClientRect.top + a.boundingClientRect.height / 2 - center);
          const bDistance = Math.abs(b.boundingClientRect.top + b.boundingClientRect.height / 2 - center);
          return aDistance - bDistance;
        });
      if (candidates.length === 0) return;

      const nextSection = candidates[0].target;
      if (nextSection === activeSection) return;

      activeSection = nextSection;

      sections.forEach((section) => {
        section.classList.toggle('is-current', section === activeSection);
      });
    };

    const observer = new IntersectionObserver(onIntersection, {
      rootMargin: '-44% 0px -44% 0px',
      threshold: 0,
    });
    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      sections.forEach((section) => section.classList.remove('is-current'));
    };
  }, []);

  return null;
};

export default ScrollTransition;
