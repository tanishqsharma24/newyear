import { useState, useEffect, useRef } from 'react';
import PhotoFrame from './PhotoFrame.jsx';
import './PhotoGallery.css';

function PhotoGallery({ initialFrames }) {
  const [frames, setFrames] = useState(initialFrames);
  const objectUrlsRef = useRef([]);

  useEffect(() => {
    const urls = objectUrlsRef.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const handleSelectPhoto = (id, file) => {
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    objectUrlsRef.current.push(previewUrl);

    setFrames((prev) =>
      prev.map((frame) =>
        frame.id === id ? { ...frame, image: previewUrl } : frame
      )
    );
  };

  return (
    <section className="photo-gallery" aria-label="Sister memories photo frames">
      <div className="frames-grid">
        {frames.map((frame, index) => (
          <PhotoFrame
            key={frame.id}
            frame={frame}
            index={index}
            onSelectPhoto={handleSelectPhoto}
          />
        ))}
      </div>
    </section>
  );
}

export default PhotoGallery;
