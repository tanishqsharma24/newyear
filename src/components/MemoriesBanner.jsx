import './MemoriesBanner.css';

function MemoriesBanner({ banner, onExplore }) {
  return (
    <button
      type="button"
      className="memories-banner"
      onClick={onExplore}
      aria-label={`${banner.title} — ${banner.cta}`}
    >
      <span className="memories-shimmer" aria-hidden="true" />

      <div className="memories-banner-left">
        <span className="memories-banner-icon" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3l1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7L12 3z" />
            <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
          </svg>
        </span>

        <div className="memories-banner-text">
          <span className="memories-banner-badge">{banner.badge}</span>
          <span className="memories-banner-title">{banner.title}</span>
          <span className="memories-banner-subtitle">{banner.subtitle}</span>
        </div>
      </div>

      <span className="memories-banner-cta">
        {banner.cta}
        <span className="memories-banner-arrow" aria-hidden="true">
          ↓
        </span>
      </span>
    </button>
  );
}

export default MemoriesBanner;
