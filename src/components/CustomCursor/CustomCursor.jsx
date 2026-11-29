import { useEffect, useRef } from 'react';
import { gsap, MOTION } from '../../lib/gsap';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import './CustomCursor.css';

/**
 * Cursor personalizado apenas para dispositivos com mouse.
 * - Elementos com [data-cursor="Texto"] exibem um rótulo no cursor.
 * - Links e botões ampliam o anel.
 */
export default function CustomCursor() {
  const enabled = useMediaQuery(MOTION.fine);
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;
    const html = document.documentElement;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    const reduce = window.matchMedia(MOTION.reduce).matches;

    html.classList.add('has-cursor');
    gsap.set([ring, dot], { xPercent: -50, yPercent: -50, autoAlpha: 0 });

    const ringX = gsap.quickTo(ring, 'x', { duration: reduce ? 0.01 : 0.5, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: reduce ? 0.01 : 0.5, ease: 'power3.out' });
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2.out' });
    let visible = false;

    const onMove = (e) => {
      if (!visible) {
        visible = true;
        gsap.set([ring, dot], { x: e.clientX, y: e.clientY });
        gsap.to([ring, dot], { autoAlpha: 1, duration: 0.3, overwrite: 'auto' });
      }
      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);
    };

    const onOver = (e) => {
      const target = e.target instanceof Element ? e.target : null;
      const labelled = target?.closest('[data-cursor]');
      if (labelled) {
        label.textContent = labelled.getAttribute('data-cursor');
        ring.dataset.state = 'label';
      } else if (target?.closest('a, button, [role="button"]')) {
        ring.dataset.state = 'link';
      } else {
        ring.dataset.state = 'default';
      }
    };

    const onLeave = () => {
      visible = false;
      gsap.to([ring, dot], { autoAlpha: 0, duration: 0.3, overwrite: 'auto' });
    };
    const onDown = () => ring.classList.add('is-pressed');
    const onUp = () => ring.classList.remove('is-pressed');

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);

    return () => {
      html.classList.remove('has-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      gsap.killTweensOf([ring, dot]);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="cursor" aria-hidden="true">
      <div className="cursor__ring" ref={ringRef} data-state="default">
        <span className="cursor__circle" />
        <span className="cursor__label" ref={labelRef} />
      </div>
      <div className="cursor__dot" ref={dotRef} />
    </div>
  );
}
