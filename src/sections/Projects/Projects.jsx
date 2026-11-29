import { useRef } from 'react';
import { gsap, SplitText, MOTION } from '../../lib/gsap';
import { useGsap } from '../../hooks/useGsap';
import { projects } from '../../data/projects';
import ProjectCard from '../../components/ProjectCard/ProjectCard';
import './Projects.css';

export default function Projects() {
  const root = useRef(null);

  useGsap(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION.ok, () => {
        const split = SplitText.create('.projects__title', {
          type: 'words,chars',
          mask: 'words',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.chars, {
              yPercent: 110,
              duration: 1.3,
              stagger: 0.035,
              scrollTrigger: { trigger: '.projects__title', start: 'top 82%', once: true },
            }),
        });

        gsap.from('.projects__intro', {
          y: 24,
          autoAlpha: 0,
          scrollTrigger: { trigger: '.projects__head', start: 'top 75%', once: true },
        });

        const cards = gsap.utils.toArray('.project-card');
        gsap
          .timeline({ scrollTrigger: { trigger: '.projects__list', start: 'top 82%', once: true } })
          .from(cards.map((c) => c.querySelector('.project-card__media')), {
            clipPath: 'inset(100% 0% 0% 0%)',
            duration: 1.5,
            ease: 'expo.inOut',
            stagger: 0.14,
          })
          .from(
            cards.map((c) => c.querySelector('.project-card__media img')),
            { scale: 1.35, duration: 2, stagger: 0.14 },
            0,
          )
          .from(
            cards.map((c) => c.querySelector('.project-card__body')),
            { y: 30, autoAlpha: 0, duration: 1.2, stagger: 0.14 },
            0.6,
          );

        return () => split.revert();
      });
    },
    root,
    [],
  );

  return (
    <section className="projects" id="projetos" ref={root} tabIndex={-1} aria-labelledby="projects-title">
      <header className="projects__head">
        <h2 id="projects-title" className="projects__title">
          <span className="projects__title-main">PROJETOS</span> <span className="projects__title-alt">reais.</span>
        </h2>
        <p className="projects__intro">
          Uma seleção de sites que desenvolvi.
        </p>
      </header>

      <ul className="projects__list">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </ul>
    </section>
  );
}
