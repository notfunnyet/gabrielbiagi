import { useRef } from 'react';
import { gsap, SplitText, MOTION } from '../../lib/gsap';
import { useGsap } from '../../hooks/useGsap';
import { mainTechnologies, portfolioTechnologies } from '../../data/technologies';
import TechnologyBar from '../../components/TechnologyBar/TechnologyBar';
import './Technologies.css';

export default function Technologies() {
  const root = useRef(null);

  useGsap(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION.ok, () => {
        const split = SplitText.create('.tech__title', {
          type: 'chars',
          mask: 'chars',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.chars, {
              yPercent: 110,
              duration: 1.2,
              stagger: 0.03,
              scrollTrigger: { trigger: '.tech__title', start: 'top 85%', once: true },
            }),
        });

        gsap.from('.tech-bar--lg .tech-bar__icon', {
          y: 28,
          autoAlpha: 0,
          duration: 1.1,
          stagger: 0.06,
          scrollTrigger: { trigger: '.tech-bar--lg', start: 'top 85%', once: true },
        });

        gsap.from('.tech__aside', {
          autoAlpha: 0,
          y: 20,
          scrollTrigger: { trigger: '.tech__aside', start: 'top 92%', once: true },
        });

        return () => split.revert();
      });

      // leve deriva horizontal da faixa durante a rolagem (desktop)
      mm.add(`${MOTION.ok} and ${MOTION.desktop}`, () => {
        gsap.fromTo(
          '.tech-bar--lg',
          { xPercent: 2 },
          {
            xPercent: -2,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
          },
        );
      });
    },
    root,
    [],
  );

  return (
    <section className="tech" id="tecnologias" ref={root} tabIndex={-1} aria-labelledby="tech-title">
      <div className="tech__head">
        <h2 id="tech-title" className="tech__title">
          TECNOLOGIAS.
        </h2>
        <p className="tech__intro">Ferramentas que uso no dia a dia, do back-end à interface.</p>
      </div>

      <div className="tech__band">
        <TechnologyBar items={mainTechnologies} label="Tecnologias principais" />
      </div>

      <div className="tech__aside">
        <h3 className="tech__aside-title">Usadas neste portfólio</h3>
        <TechnologyBar items={portfolioTechnologies} size="sm" label="Tecnologias usadas neste portfólio" />
      </div>
    </section>
  );
}
