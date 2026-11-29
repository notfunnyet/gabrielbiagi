import { useEffect, useRef, useState } from 'react';
import { MOTION } from '../../lib/gsap';
import './ShaderBackground.css';

/**
 * Fundo do Hero: gradiente radial cinza/branco com "fumaça" granulada nas
 * bordas, renderizado em WebGL (Three.js carregado sob demanda).
 * Enquanto o Three.js carrega — ou se WebGL não estiver disponível — fica
 * um fallback em CSS com a mesma composição.
 */
export default function ShaderBackground({ className = '' }) {
  const hostRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    let scene;
    let disposed = false;

    const start = async () => {
      try {
        const probe = document.createElement('canvas');
        if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) return;
        const { createHeroScene } = await import('./heroScene.js');
        if (disposed) return;
        scene = createHeroScene(hostRef.current, {
          reduceMotion: window.matchMedia(MOTION.reduce).matches,
          lowPower: window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 760,
        });
        requestAnimationFrame(() => !disposed && setActive(true));
      } catch {
        // mantém o fallback em CSS
      }
    };

    // libera a thread principal para o primeiro paint antes de iniciar o WebGL
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 120));
    const cancelIdle = window.cancelIdleCallback || clearTimeout;
    const id = idle(start, { timeout: 600 });

    return () => {
      disposed = true;
      cancelIdle(id);
      scene?.destroy();
    };
  }, []);

  return <div ref={hostRef} className={`shader-bg${active ? ' is-active' : ''} ${className}`} aria-hidden="true" />;
}
