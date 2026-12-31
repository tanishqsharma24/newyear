import './HeroWishes.css';

function HeroWishes({ content }) {
  return (
    <header className="hero-wishes">
      <h1 className="hero-title">
        <span className="hero-title-main">{content.titleLine}</span>{' '}
        <span className="hero-year">{content.year}</span>
      </h1>

      <p className="hero-subtitle">
        {content.subtitlePrefix}
        <span className="hero-script">{content.subtitleScript}</span>
        {content.subtitleSuffix}
      </p>

      <div className="hero-divider" aria-hidden="true">
        <span className="divider-wing" />
        <span className="divider-heart">♡</span>
        <span className="divider-wing" />
      </div>
    </header>
  );
}

export default HeroWishes;
