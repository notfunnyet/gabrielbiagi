import { useRef } from 'react';
import { gsap, SplitText, MOTION } from '../../lib/gsap';
import { useGsap } from '../../hooks/useGsap';
import { getContactLinks } from '../../data/profile';
import './Contact.css';

const isDev = import.meta.env.DEV;

export default function Contact() {
  const root = useRef(null);
  const links = getContactLinks();

  useGsap(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION.ok, () => {
        const split = SplitText.create('.contact__title', {
          type: 'lines,chars',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.chars, {
              yPercent: 115,
              duration: 1.4,
              stagger: 0.025,
              scrollTrigger: { trigger: '.contact__title', start: 'top 80%', once: true },
            }),
        });

        gsap.from('.contact__sub, .contact__link', {
          y: 30,
          autoAlpha: 0,
          stagger: 0.08,
          scrollTrigger: { trigger: '.contact__sub', start: 'top 88%', once: true },
        });

        return () => split.revert();
      });
    },
    root,
    [],
  );

  return (
    <section className="contact" id="contato" ref={root} tabIndex={-1} aria-labelledby="contact-title">
      <h2 id="contact-title" className="contact__title">
        <span className="contact__title-line">VAMOS CRIAR</span> <span className="contact__title-line">ALGO?</span>
      </h2>

      <div className="contact__bottom">
        <p className="contact__sub">Tem uma ideia ou um projeto em mente? Vamos conversar.</p>

        {links.length > 0 ? (
          <ul className="contact__links">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  className="contact__link"
                  href={link.href}
                  {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="contact__link-label">{link.label}</span>
                  <span className="contact__link-value">{link.display}</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          isDev && (
            <p className="dev-hint">
              Nenhum contato configurado. Preencha e-mail, GitHub e LinkedIn em src/data/profile.js.
            </p>
          )
        )}
      </div>
    </section>
  );
}
