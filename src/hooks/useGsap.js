import { useEffect, useLayoutEffect } from 'react';
import { gsap } from '../lib/gsap';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Executa animações GSAP dentro de um gsap.context com escopo no elemento
 * informado. Tudo que for criado ali (tweens, ScrollTriggers, matchMedia,
 * SplitText) é revertido automaticamente no unmount.
 */
export function useGsap(setup, scopeRef, deps = []) {
  useIsoLayoutEffect(() => {
    const ctx = gsap.context(setup, scopeRef?.current ?? undefined);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
