import { useEffect, useRef } from 'react';
import { gsap, MOTION } from '../../lib/gsap';
import { useGsap } from '../../hooks/useGsap';
import { scrollToHash } from '../../lib/scrollTo';
import { profile } from '../../data/profile';
import Marquee from '../../components/Marquee/Marquee';
import ShaderBackground from '../../components/ShaderBackground/ShaderBackground';
import portrait from '../../assets/images/gabriel-portrait.webp';
import './Hero.css';

export default function Hero({ ready }) {
  const root = useRef(null);
  const intro = useRef(null);
  const readyRef = useRef(ready);
  readyRef.current = ready;

  useGsap(
    () => {
      const mm = gsap.matchMedia();

      mm.add({ reduce: MOTION.reduce, fine: MOTION.fine }, (context) => {
        const { reduce, fine } = context.conditions;

        // Entrada (toca quando o preloader libera)
        intro.current = reduce
          ? gsap
              .timeline({ paused: true })
              .fromTo('.hero__reveal', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: 'none' })
          : gsap
              .timeline({ paused: true, defaults: { ease: 'expo.out' } })
              .from('.hero__marquee-inner', { yPercent: 115, duration: 1.8 }, 0)
              .from('.hero__portrait-img', { yPercent: 16, scale: 1.06, autoAlpha: 0, duration: 2 }, 0.1)
              .from('.hero__meta > *', { y: 28, autoAlpha: 0, duration: 1.2, stagger: 0.09 }, 0.75)
              .from('.hero__scroll', { autoAlpha: 0, y: 16, duration: 1.2 }, 0.95);

        if (readyRef.current) intro.current.progress(1);
        if (reduce) return;

        // Saída cinematográfica com a rolagem
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
          })
          .to('.hero__portrait', { yPercent: 14, scale: 0.9 }, 0)
          .to('.hero__marquee', { yPercent: -90 }, 0)
          .to('.hero__foot', { y: -60, autoAlpha: 0 }, 0)
          .to('.hero__shade', { opacity: 1, duration: 0.8 }, 0.1);

        // Parallax discreto com o mouse
        if (fine) {
          const pX = gsap.quickTo('.hero__portrait-parallax', 'x', { duration: 1.4, ease: 'power3.out' });
          const pY = gsap.quickTo('.hero__portrait-parallax', 'y', { duration: 1.4, ease: 'power3.out' });
          const mX = gsap.quickTo('.hero__marquee-parallax', 'x', { duration: 1.8, ease: 'power3.out' });
          const onMove = (e) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny = e.clientY / window.innerHeight - 0.5;
            pX(nx * 14);
            pY(ny * 8);
            mX(nx * -36);
          };
          window.addEventListener('pointermove', onMove, { passive: true });
          return () => window.removeEventListener('pointermove', onMove);
        }
        return undefined;
      });
    },
    root,
    [],
  );

  useEffect(() => {
    if (ready) intro.current?.play();
  }, [ready]);

  return (
    <section className="hero" id="topo" ref={root} aria-labelledby="hero-title">
      <ShaderBackground className="hero__bg" />

      <h1 id="hero-title" className="sr-only">
        {profile.name}, {profile.role}
      </h1>

      <div className="hero__marquee hero__reveal" aria-hidden="true">
        <div className="hero__marquee-parallax">
          <div className="hero__marquee-inner">
            <Marquee text={profile.name.toUpperCase()} speed={70} />
          </div>
        </div>
      </div>

      <div className="hero__portrait">
        <div className="hero__portrait-parallax">
          <img
            className="hero__portrait-img hero__reveal"
            src={portrait}
            alt={`Retrato em preto e branco de ${profile.name}`}
            width="1400"
            height="1163"
            fetchpriority="high"
            decoding="async"
          />
        </div>
      </div>

      <div className="hero__foot">
        <div className="hero__meta hero__reveal">
          <p className="hero__role">{profile.role}</p>
          <p className="hero__tagline">{profile.tagline}</p>
        </div>
        <a
          className="hero__scroll hero__reveal"
          href="#projetos"
          onClick={(e) => {
            e.preventDefault();
            scrollToHash('#projetos');
          }}
        >
          <span>Ver projetos</span>
          <span className="hero__scroll-line" aria-hidden="true" />
        </a>
      </div>

      <div className="hero__shade" aria-hidden="true" />
    </section>
  );
}
