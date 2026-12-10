import { useEffect } from "react";

export default function NotesSheet({ title, text, onChange, onClose }) {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="notes-title">
      <div className="sheet-bar">
        <h2 id="notes-title">My notes</h2>
        <button type="button" className="notes-btn" onClick={onClose}>
          Done
        </button>
      </div>
      <p className="sheet-lead">
        Your wording for {title}. The picture and the short script stay on the main screen.
      </p>
      <textarea
        value={text}
        onChange={(event) => onChange(event.target.value)}
        placeholder="A line from the lecture, or the wording you want to keep."
        autoCapitalize="sentences"
        spellCheck="true"
      />
      <p className="saved">{text.trim() ? "Saved on this phone." : "Nothing saved yet."}</p>
    </div>
  );
}
