import { useState, useEffect } from 'react';
import { MEMORIES_SPOTLIGHT, MEMORIES_2026 } from '../data/memories2026.js';
import './MemoriesHighlight.css';

function MemoriesHighlight({ onBackTop }) {
  const [activePhoto, setActivePhoto] = useState(null);

  useEffect(() => {
    if (!activePhoto) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActivePhoto(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhoto]);

  return (
    <section
      id="memories-2026"
      className="memories-section"
      aria-label="Memories Highlight 2026"
    >
      <div className="memories-inner">
        <header className="memories-header">
          <span className="memories-pill">✦ Looking Back With Love</span>
          <h2 className="memories-heading">
            Memories Highlight <span>2026</span>
          </h2>
          <p className="memories-subheading">
            Every laugh, every rakhi, and every little chaos that made 2026
            unforgettable with Perru &amp; Anshi.
          </p>
        </header>

        {/* Featured spotlight card showcasing the evil-eye rakhis */}
        <article className="spotlight-card">
          <button
            type="button"
            className="spotlight-media"
            onClick={() =>
              setActivePhoto({
                image: MEMORIES_SPOTLIGHT.image,
                title: MEMORIES_SPOTLIGHT.title,
                caption: MEMORIES_SPOTLIGHT.caption,
                tag: MEMORIES_SPOTLIGHT.tag,
              })
            }
            aria-label={`View full photo: ${MEMORIES_SPOTLIGHT.title}`}
          >
            <img
              src={MEMORIES_SPOTLIGHT.image}
              alt={MEMORIES_SPOTLIGHT.title}
              style={{ objectPosition: MEMORIES_SPOTLIGHT.objectPosition }}
            />
            <span className="media-zoom-hint">Tap to view full photo ↗</span>
          </button>

          <div className="spotlight-copy">
            <span className="memory-chapter">{MEMORIES_SPOTLIGHT.tag}</span>
            <h3 className="spotlight-title">{MEMORIES_SPOTLIGHT.title}</h3>
            <p className="spotlight-caption">{MEMORIES_SPOTLIGHT.caption}</p>
            <div className="spotlight-signoff">
              <span className="signoff-heart" aria-hidden="true">
                ♥
              </span>
              <span>Carried into 2027 forever</span>
            </div>
          </div>
        </article>

        {/* 2026 highlight memory cards grid */}
        <div className="memories-grid">
          {MEMORIES_2026.map((memory) => (
            <article key={memory.id} className="memory-card">
              <button
                type="button"
                className="memory-photo-btn"
                onClick={() =>
                  setActivePhoto({
                    image: memory.image,
                    title: memory.title,
                    caption: memory.caption,
                    tag: memory.chapter,
                  })
                }
                aria-label={`View full photo: ${memory.title}`}
              >
                <img
                  src={memory.image}
                  alt={memory.title}
                  className="memory-photo"
                  style={{ objectPosition: memory.objectPosition }}
                />
                <span className="memory-photo-overlay" aria-hidden="true">
                  View full ↗
                </span>
              </button>

              <div className="memory-body">
                <span className="memory-chapter">{memory.chapter}</span>
                <h3 className="memory-title">{memory.title}</h3>
                <p className="memory-caption">{memory.caption}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="memories-footer">
          <p className="memories-footer-note">
            Here&apos;s to collecting a hundred more moments together in 2027 ♡
          </p>
          <button
            type="button"
            className="back-top-btn"
            onClick={onBackTop}
          >
            ↑ Back to Wishes
          </button>
        </div>
      </div>

      {/* Full-photo Lightbox Modal */}
      {activePhoto && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="lightbox-card"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setActivePhoto(null)}
              aria-label="Close photo preview"
            >
              ×
            </button>

            <div className="lightbox-image-wrap">
              <img src={activePhoto.image} alt={activePhoto.title} />
            </div>

            <div className="lightbox-caption">
              <span className="memory-chapter">{activePhoto.tag}</span>
              <h3>{activePhoto.title}</h3>
              <p>{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default MemoriesHighlight;
