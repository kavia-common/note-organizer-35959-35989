import React, { useEffect, useState } from 'react';

/**
 * Edits the currently selected note. Debounced updates are handled by parent via hook.
 */
// PUBLIC_INTERFACE
export default function NoteEditor({ note, onUpdate }) {
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');

  // Sync local state when note changes
  useEffect(() => {
    setTitle(note?.title || '');
    setContent(note?.content || '');
  }, [note?.id]);

  if (!note) {
    return (
      <section className="editor" aria-label="Note editor">
        <div className="badge">
          Select or create a note to start editing.
        </div>
      </section>
    );
  }

  return (
    <section className="editor" aria-label="Note editor">
      <input
        className="editor-title"
        type="text"
        placeholder="Note title"
        aria-label="Note title"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          onUpdate({ title: e.target.value });
        }}
      />
      <textarea
        className="editor-content"
        placeholder="Write your content here..."
        aria-label="Note content"
        value={content}
        onChange={(e) => {
          setContent(e.target.value);
          onUpdate({ content: e.target.value });
        }}
      />
      <div className="editor-meta">
        <div className="badge" title="Created time">
          <span className="asset-chip one" aria-hidden="true" />
          Created: {new Date(note.createdAt).toLocaleString()}
        </div>
        <div className="badge" title="Updated time">
          <span className="asset-chip two" aria-hidden="true" />
          Updated: {new Date(note.updatedAt).toLocaleString()}
        </div>
      </div>
    </section>
  );
}
