import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, MOTION } from '../../lib/gsap';
import './Marquee.css';

/**
 * Faixa de texto em loop infinito. A velocidade aumenta levemente com a
 * velocidade da rolagem e pausa fora da tela. Com prefers-reduced-motion
 * o texto fica parado.
 */
export default function Marquee({ text, speed = 60, className = '', separator = '' }) {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (window.matchMedia(MOTION.reduce).matches) return undefined;

    const first = track.firstElementChild;
    let width = first.offsetWidth;
    let x = 0;
    let boost = 0;
    let visible = true;

    const ro = new ResizeObserver(() => {
      width = first.offsetWidth;
    });
    ro.observe(first);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(track);

    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        boost = Math.min(Math.abs(self.getVelocity()) / 400, 5);
      },
    });

    const tick = (_time, deltaMs) => {
      if (!visible || !width) return;
      boost *= 0.94;
      x -= (speed * (1 + boost) * deltaMs) / 1000;
      if (x <= -width) x += width;
      track.style.transform = `translate3d(${x}px, 0, 0)`;
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      ro.disconnect();
      io.disconnect();
      st.kill();
    };
  }, [speed]);

  return (
    <div className={`marquee ${className}`}>
      <div className="marquee__track" ref={trackRef}>
        {[0, 1, 2].map((i) => (
          <span className="marquee__item" key={i} aria-hidden={i > 0 ? 'true' : undefined}>
            {text}
            {separator && <span className="marquee__sep">{separator}</span>}
          </span>
        ))}
      </div>
    </div>
  );
}
