import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from '../../lib/gsap';
import portrait from '../../assets/images/gabriel-portrait.webp';
import './Preloader.css';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const safe = (p) => Promise.resolve(p).catch(() => undefined);

function loadCriticalAssets() {
  const img = new Image();
  img.src = portrait;
  return Promise.all([safe(document.fonts?.ready), safe(img.decode?.())]);
}

/**
 * Preloader curto: aguarda fonte e retrato (máx. 4 s), conta até 100 e abre
 * a cortina. Chama onReady no início da abertura para a intro do Hero
 * se sobrepor à saída.
 */
export default function Preloader({ onReady }) {
  const root = useRef(null);
  const countRef = useRef(null);
  const barRef = useRef(null);
  const onReadyRef = useRef(onReady);
  const [done, setDone] = useState(false);
  onReadyRef.current = onReady;

  useLayoutEffect(() => {
    const html = document.documentElement;
    html.classList.add('is-loading');
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);

    let cancelled = false;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const counter = { v: 0 };
    const render = () => {
      if (countRef.current) countRef.current.textContent = String(Math.round(counter.v)).padStart(3, '0');
      if (barRef.current) barRef.current.style.transform = `scaleX(${counter.v / 100})`;
    };
    const finish = () => {
      html.classList.remove('is-loading');
      setDone(true);
    };

    const ctx = gsap.context(() => {}, root);
    const loaded = Promise.race([Promise.all([loadCriticalAssets(), wait(reduce ? 0 : 900)]), wait(4000)]);

    if (reduce) {
      loaded.then(() => {
        if (cancelled) return;
        onReadyRef.current?.();
        ctx.add(() => gsap.to(root.current, { autoAlpha: 0, duration: 0.3, ease: 'none', onComplete: finish }));
      });
    } else {
      ctx.add(() => gsap.to(counter, { v: 74, duration: 1.1, ease: 'power2.out', onUpdate: render }));
      loaded.then(() => {
        if (cancelled) return;
        ctx.add(() => {
          gsap
            .timeline({ onComplete: finish })
            .to(counter, { v: 100, duration: 0.5, ease: 'power2.inOut', onUpdate: render, overwrite: true })
            .to('.preloader__inner', { yPercent: -40, autoAlpha: 0, duration: 0.6, ease: 'power3.in' }, '+=0.05')
            .add(() => onReadyRef.current?.(), '-=0.15')
            .to(root.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1, ease: 'expo.inOut' }, '-=0.3');
        });
      });
    }

    return () => {
      cancelled = true;
      ctx.revert();
      html.classList.remove('is-loading');
    };
  }, []);

  if (done) return null;

  return (
    <div className="preloader" ref={root} role="status" aria-live="polite" aria-label="Carregando portfólio">
      <div className="preloader__inner">
        <p className="preloader__name">Gabriel Biagi Souza</p>
        <p className="preloader__count" aria-hidden="true">
          <span ref={countRef}>000</span>
        </p>
      </div>
      <div className="preloader__bar" aria-hidden="true">
        <span ref={barRef} />
      </div>
    </div>
  );
}
