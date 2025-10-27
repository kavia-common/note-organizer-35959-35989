import React from 'react';
import { formatDistanceToNow } from '../utils/storage';

/**
 * Renders a list of notes with actions.
 */
// PUBLIC_INTERFACE
export default function NoteList({ notes, selectedId, onSelect, onDelete, onToggleFavorite }) {
  return (
    <section className="note-list" aria-label="Notes list">
      <div className="note-list-header">
        <strong>Notes</strong>
        <span aria-live="polite" className="note-count">{notes.length} items</span>
      </div>
      <div className="note-items" role="list">
        {notes.length === 0 && (
          <div className="note-card" role="listitem" aria-label="No notes">
            No notes found.
          </div>
        )}
        {notes.map(n => (
          <article
            key={n.id}
            role="listitem"
            className={`note-card ${n.id === selectedId ? 'active' : ''}`}
            onClick={() => onSelect(n.id)}
            tabIndex={0}
            aria-label={`Note: ${n.title || 'Untitled'}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onSelect(n.id);
            }}
          >
            <div className="note-card-actions" onClick={(e) => e.stopPropagation()}>
              <button
                className="icon-btn"
                aria-label={n.favorite ? 'Unfavorite note' : 'Favorite note'}
                onClick={() => onToggleFavorite(n.id)}
                title={n.favorite ? 'Unfavorite' : 'Favorite'}
              >
                {n.favorite ? '★' : '☆'}
              </button>
              <button
                className="icon-btn"
                aria-label="Delete note"
                onClick={() => onDelete(n.id)}
                title="Delete"
              >
                🗑
              </button>
            </div>
            <h3 className="note-card-title">{n.title || 'Untitled'}</h3>
            <div className="note-card-meta">
              <span>Updated {formatDistanceToNow(n.updatedAt)}</span>
              {n.favorite && <span className="badge" aria-label="Favorite">★ Favorite</span>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
