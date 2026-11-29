import python from '../assets/icons/python.svg';
import java from '../assets/icons/java.svg';
import html5 from '../assets/icons/html5.svg';
import css3 from '../assets/icons/css3.svg';
import javascript from '../assets/icons/javascript.svg';
import react from '../assets/icons/react.svg';
import nodejs from '../assets/icons/nodejs.svg';
import supabase from '../assets/icons/supabase.svg';
import gsap from '../assets/icons/gsap.svg';
import threejs from '../assets/icons/threejs.svg';
import vite from '../assets/icons/vitejs.svg';

/** mono: ícone originalmente preto, invertido para aparecer sobre o fundo escuro. */
export const mainTechnologies = [
  { name: 'Python', icon: python },
  { name: 'Java', icon: java },
  { name: 'HTML5', icon: html5 },
  { name: 'CSS3', icon: css3 },
  { name: 'JavaScript', icon: javascript },
  { name: 'React', icon: react },
  { name: 'Node.js', icon: nodejs },
  { name: 'Supabase', icon: supabase },
];

export const portfolioTechnologies = [
  { name: 'GSAP', icon: gsap, mono: true },
  { name: 'Three.js', icon: threejs, mono: true },
  { name: 'Vite', icon: vite },
];
