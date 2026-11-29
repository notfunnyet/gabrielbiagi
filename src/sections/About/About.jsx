import { useRef } from 'react';
import { gsap, SplitText, MOTION } from '../../lib/gsap';
import { useGsap } from '../../hooks/useGsap';
import './About.css';

export default function About() {
  const root = useRef(null);

  useGsap(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION.ok, () => {
        const section = root.current;

        // transição de cena: o preto se abre em papel
        gsap.fromTo(
          section,
          { backgroundColor: '#050505', color: '#ececec' },
          {
            backgroundColor: '#ececec',
            color: '#050505',
            ease: 'none',
            scrollTrigger: { trigger: section, start: 'top 85%', end: 'top 25%', scrub: true },
          },
        );

        // a frase principal se acende palavra por palavra conforme a leitura
        const split = SplitText.create('.about__lead', {
          type: 'words',
          autoSplit: true,
          onSplit: (self) =>
            gsap.fromTo(
              self.words,
              { opacity: 0.16 },
              {
                opacity: 1,
                ease: 'none',
                stagger: 0.1,
                scrollTrigger: { trigger: '.about__lead', start: 'top 78%', end: 'bottom 50%', scrub: true },
              },
            ),
        });

        gsap.from('.about__line', {
          scaleY: 0,
          ease: 'none',
          scrollTrigger: { trigger: '.about__grid', start: 'top 80%', end: 'bottom 60%', scrub: true },
        });

        gsap.from('.about__body p', {
          y: 30,
          autoAlpha: 0,
          stagger: 0.12,
          scrollTrigger: { trigger: '.about__body', start: 'top 85%', once: true },
        });

        // sai de cena enquanto o contato entra
        gsap.to('.about__inner', {
          yPercent: -10,
          opacity: 0.35,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'bottom 85%', end: 'bottom top', scrub: true },
        });

        return () => split.revert();
      });
    },
    root,
    [],
  );

  return (
    <section className="about" id="sobre" ref={root} tabIndex={-1} aria-labelledby="about-title">
      <div className="about__inner">
        <div className="about__grid">
          <h2 id="about-title" className="about__title">
            Sobre mim
          </h2>
          <span className="about__line" aria-hidden="true" />
          <div className="about__content">
            <p className="about__lead">
              Sou Gabriel Biagi Souza, desenvolvedor Full-Stack, interessado em tecnologia, programação e no
              desenvolvimento de soluções digitais.
            </p>
            <div className="about__body">
              <p>
                Trabalho principalmente com Python e tecnologias do ecossistema web, explorando diferentes ferramentas
                para construir interfaces e aplicações funcionais.
              </p>
              <p>
                Acredito na combinação entre estética, funcionalidade e desempenho. Gosto de transformar ideias em
                experiências digitais, experimentar novas tecnologias e desenvolver projetos com identidade própria.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
