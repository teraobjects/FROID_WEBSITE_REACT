import { useState } from "react";

// Loads YouTube only after the visitor presses play.
export default function Film({ id, title, length, poster }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="film">
      <div className="film-frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
            {poster ?? <img src={`/media/film-${id}.webp`} alt="" width="1280" height="720" loading="lazy" />}
            <span className="play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="28" height="28"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor" /></svg>
            </span>
          </button>
        )}
      </div>
      <figcaption><strong>{title}</strong>{length && <span>{length}</span>}</figcaption>
    </figure>
  );
}
