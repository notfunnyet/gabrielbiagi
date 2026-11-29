import { profile } from '../../data/profile';
import { scrollToHash } from '../../lib/scrollTo';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p className="footer__name">{profile.name}</p>
      <p className="footer__credit">
        © {year}. Design e desenvolvimento por {profile.name}, com React, GSAP e Three.js.
      </p>
      <a
        className="footer__top"
        href="#topo"
        onClick={(e) => {
          e.preventDefault();
          scrollToHash('#topo');
        }}
      >
        <span className="footer__top-label">Voltar ao topo</span>
        <span className="footer__mark" aria-hidden="true" />
      </a>
    </footer>
  );
}
