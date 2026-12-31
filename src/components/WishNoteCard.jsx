import './WishNoteCard.css';

function WishNoteCard({ note }) {
  return (
    <aside className="wish-note-wrapper" aria-label="Personal New Year message">
      <div className="wish-note-card">
        <span className="note-tape" aria-hidden="true" />

        <div className="note-header">
          <span className="note-kicker">{note.kicker}</span>
          <span className="note-seal" aria-hidden="true">
            ♥
          </span>
        </div>

        <span className="note-quote-mark" aria-hidden="true">
          “
        </span>

        <p className="note-body">{note.body}</p>

        <p className="note-signoff">{note.signoff}</p>
      </div>
    </aside>
  );
}

export default WishNoteCard;
