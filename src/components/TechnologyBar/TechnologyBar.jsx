import './TechnologyBar.css';

export default function TechnologyBar({ items, size = 'lg', label }) {
  return (
    <ul className={`tech-bar tech-bar--${size}`} aria-label={label}>
      {items.map((tech) => (
        <li className="tech-bar__item" key={tech.name}>
          <span className="tech-bar__icon">
            <img
              src={tech.icon}
              alt=""
              width="48"
              height="48"
              loading="lazy"
              decoding="async"
              className={tech.mono ? 'is-mono' : undefined}
            />
          </span>
          <span className="tech-bar__name">{tech.name}</span>
        </li>
      ))}
    </ul>
  );
}
