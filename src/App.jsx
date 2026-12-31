import './App.css';
import AmbientPetals from './components/AmbientPetals.jsx';
import WishNoteCard from './components/WishNoteCard.jsx';
import HeroWishes from './components/HeroWishes.jsx';
import PhotoGallery from './components/PhotoGallery.jsx';
import MemoriesBanner from './components/MemoriesBanner.jsx';
import MemoriesHighlight from './components/MemoriesHighlight.jsx';
import { WISH_CONTENT, INITIAL_FRAMES } from './data/frames.js';
import { MEMORIES_BANNER } from './data/memories2026.js';

function App() {
  const scrollToMemories = () => {
    const target = document.getElementById('memories-2026');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="page-shell">
      <section className="landing-page">
        <AmbientPetals />

        <div className="landing-content">
          <div className="hero-split">
            <WishNoteCard note={WISH_CONTENT.noteCard} />
            <HeroWishes content={WISH_CONTENT} />
          </div>

          <PhotoGallery initialFrames={INITIAL_FRAMES} />

          <MemoriesBanner banner={MEMORIES_BANNER} onExplore={scrollToMemories} />
        </div>
      </section>

      <MemoriesHighlight onBackTop={scrollToTop} />
    </main>
  );
}

export default App;
