import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, MOTION } from '../../lib/gsap';
import { useGsap } from '../../hooks/useGsap';
import { scrollToHash } from '../../lib/scrollTo';
import { profile } from '../../data/profile';
import './Navbar.css';

const LINKS = [
  { href: '#projetos', label: 'Projetos' },
  { href: '#tecnologias', label: 'Tecnologias' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' },
];

export default function Navbar({ ready }) {
  const headerRef = useRef(null);
  const progressRef = useRef(null);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);
  openRef.current = open;

  // Indicador de progresso + esconder ao rolar para baixo
  useGsap(
    () => {
      const setProgress = gsap.quickSetter(progressRef.current, 'scaleX');
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          setProgress(self.progress);
          const hide = self.direction === 1 && self.scroll() > window.innerHeight * 0.6 && !openRef.current;
          headerRef.current.classList.toggle('is-hidden', hide);
        },
      });
    },
    headerRef,
    [],
  );

  // Menu mobile: animação, bloqueio de rolagem, Esc e foco
  useEffect(() => {
    const html = document.documentElement;
    const menu = menuRef.current;
    if (!menu) return undefined;
    const reduce = window.matchMedia(MOTION.reduce).matches;
    const items = menu.querySelectorAll('.menu__item');
    let tween;

    if (open) {
      html.classList.add('menu-open');
      tween = gsap
        .timeline()
        .set(menu, { visibility: 'visible' })
        .fromTo(
          menu,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: reduce ? 0.01 : 0.8, ease: 'expo.inOut' },
        )
        .fromTo(
          items,
          { yPercent: reduce ? 0 : 110 },
          { yPercent: 0, duration: reduce ? 0.01 : 0.9, stagger: 0.06, ease: 'expo.out' },
          '-=0.35',
        );
      items[0]?.querySelector('a')?.focus({ preventScroll: true });
      const onKey = (e) => e.key === 'Escape' && setOpen(false);
      window.addEventListener('keydown', onKey);
      return () => {
        window.removeEventListener('keydown', onKey);
        tween.kill();
      };
    }

    html.classList.remove('menu-open');
    tween = gsap.to(menu, {
      clipPath: 'inset(0% 0% 100% 0%)',
      duration: reduce ? 0.01 : 0.6,
      ease: 'expo.inOut',
      onComplete: () => gsap.set(menu, { visibility: 'hidden' }),
    });
    return () => tween.kill();
  }, [open]);

  const go = (e, href) => {
    e.preventDefault();
    const wasOpen = openRef.current;
    setOpen(false);
    if (wasOpen) toggleRef.current?.focus({ preventScroll: true });
    // aguarda o menu liberar o scroll antes de rolar
    requestAnimationFrame(() => scrollToHash(href));
  };

  return (
    <>
      <header ref={headerRef} className={`navbar${ready ? ' is-ready' : ''}${open ? ' is-open' : ''}`}>
        <div className="navbar__progress" aria-hidden="true">
          <span ref={progressRef} />
        </div>
        <a className="navbar__brand" href="#topo" onClick={(e) => go(e, '#topo')} aria-label={`${profile.name}, voltar ao início`}>
          Gabriel Biagi
        </a>
        <nav className="navbar__nav" aria-label="Principal">
          <ul>
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={(e) => go(e, link.href)}>
                  <span data-text={link.label}>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          ref={toggleRef}
          type="button"
          className="navbar__toggle"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Fechar' : 'Menu'}
        </button>
      </header>

      <div id="menu-mobile" ref={menuRef} className="menu" aria-hidden={!open}>
        <nav aria-label="Menu mobile">
          <ul>
            {LINKS.map((link) => (
              <li key={link.href} className="menu__line">
                <span className="menu__item">
                  <a href={link.href} tabIndex={open ? 0 : -1} onClick={(e) => go(e, link.href)}>
                    {link.label}
                  </a>
                </span>
              </li>
            ))}
          </ul>
        </nav>
        <p className="menu__foot">{profile.role}</p>
      </div>
    </>
  );
}
