import { useEffect, useRef } from 'react';
import { gsap, MOTION } from '../../lib/gsap';
import './ProjectCard.css';

const isDev = import.meta.env.DEV;

export default function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const imgRef = useRef(null);
  const number = String(index + 1).padStart(2, '0');
  const hasLink = Boolean(project.url);

  // Zoom e deslocamento sutil da imagem seguindo o cursor (apenas mouse)
  useEffect(() => {
    const card = cardRef.current;
    const img = imgRef.current;
    const fine = window.matchMedia(MOTION.fine).matches;
    const reduce = window.matchMedia(MOTION.reduce).matches;
    if (!fine || reduce) return undefined;

    const xTo = gsap.quickTo(img, 'x', { duration: 1, ease: 'power3.out' });
    const yTo = gsap.quickTo(img, 'y', { duration: 1, ease: 'power3.out' });

    const enter = () => gsap.to(img, { scale: 1.08, duration: 1.2, ease: 'expo.out', overwrite: 'auto' });
    const move = (e) => {
      const r = card.getBoundingClientRect();
      xTo(((e.clientX - r.left) / r.width - 0.5) * -18);
      yTo(((e.clientY - r.top) / r.height - 0.5) * -12);
    };
    const leave = () => {
      gsap.to(img, { scale: 1, duration: 1.2, ease: 'expo.out', overwrite: 'auto' });
      xTo(0);
      yTo(0);
    };

    card.addEventListener('pointerenter', enter);
    card.addEventListener('pointermove', move);
    card.addEventListener('pointerleave', leave);
    return () => {
      card.removeEventListener('pointerenter', enter);
      card.removeEventListener('pointermove', move);
      card.removeEventListener('pointerleave', leave);
      gsap.killTweensOf(img);
    };
  }, []);

  const content = (
    <>
      <div className="project-card__media">
        <img
          ref={imgRef}
          src={project.image}
          alt={project.alt}
          width={project.width}
          height={project.height}
          loading="lazy"
          decoding="async"
          style={project.focus ? { objectPosition: project.focus } : undefined}
        />
      </div>
      <div className="project-card__body">
        <span className="project-card__index" aria-hidden="true">
          {number}
        </span>
        <div className="project-card__text">
          <h3 className="project-card__name">{project.name}</h3>
          <p className="project-card__desc">{project.description}</p>
          {project.stack.length > 0 ? (
            <ul className="project-card__stack" aria-label="Tecnologias utilizadas">
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          ) : (
            isDev && <p className="dev-hint">Adicione as tecnologias em src/data/projects.js</p>
          )}
          <span className={`project-card__link${hasLink ? '' : ' is-disabled'}`}>
            {hasLink ? 'Visitar site' : 'Link em breve'}
          </span>
        </div>
      </div>
    </>
  );

  return (
    <li className="project-card" ref={cardRef} data-cursor={hasLink ? 'Ver projeto' : 'Em breve'}>
      {hasLink ? (
        <a
          className="project-card__inner"
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name}: visitar site (abre em nova aba)`}
        >
          {content}
        </a>
      ) : (
        <article className="project-card__inner">{content}</article>
      )}
    </li>
  );
}
