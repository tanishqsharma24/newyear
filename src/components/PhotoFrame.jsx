import { useRef } from 'react';
import './PhotoFrame.css';

function PhotoFrame({ frame, index, onSelectPhoto }) {
  const inputRef = useRef(null);

  const handleOpenPicker = () => {
    inputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      onSelectPhoto(frame.id, file);
    }
    event.target.value = '';
  };

  return (
    <figure
      className={`photo-frame-card ${index % 2 === 1 ? 'is-offset' : ''}`}
      style={{ '--stagger': `${index * 90}ms` }}
    >
      <button
        type="button"
        className="photo-frame-shell"
        onClick={handleOpenPicker}
        aria-label={`${frame.label} — click to add or change photo`}
      >
        <span className="photo-frame-ring" aria-hidden="true" />
        <span
          className="photo-frame-media"
          style={frame.image ? undefined : { background: frame.tint }}
        >
          {frame.image ? (
            <img
              src={frame.image}
              alt={frame.label}
              className="frame-image"
              style={
                frame.objectPosition
                  ? { objectPosition: frame.objectPosition }
                  : undefined
              }
            />
          ) : (
            <span className="frame-placeholder">
              <span className="placeholder-number">{frame.number}</span>
              <svg
                className="placeholder-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="18" height="16" rx="2.5" />
                <circle cx="9" cy="10" r="1.7" />
                <path d="M21 16l-5-5-6 6-2-2-5 5" />
              </svg>
              <span className="placeholder-hint">{frame.hint}</span>
            </span>
          )}
        </span>
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="frame-file-input"
        onChange={handleFileChange}
        tabIndex={-1}
      />

      <figcaption className="photo-frame-caption">
        <span className="caption-title">{frame.label}</span>
      </figcaption>
    </figure>
  );
}

export default PhotoFrame;
