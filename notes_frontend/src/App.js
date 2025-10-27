import React, { useEffect, useMemo, useState } from 'react';
import './App.css';
import './index.css';
import TopBar from './components/TopBar';
import Sidebar from './components/Sidebar';
import NoteList from './components/NoteList';
import NoteEditor from './components/NoteEditor';
import useLocalNotes from './hooks/useLocalNotes';

// PUBLIC_INTERFACE
function App() {
  /**
   * Root App for Notes. Provides the main three-region layout:
   * - TopBar: search and "New Note"
   * - Sidebar: filters, favorites toggle
   * - Main: Note list and editor
   * Integrates Ocean Professional theme and persists notes to localStorage.
   */
  const {
    notes,
    selectedId,
    createNote,
    updateNote,
    deleteNote,
    selectNote,
    toggleFavorite,
    filter,
    setFilter,
    search,
    setSearch,
  } = useLocalNotes();

  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const selectedNote = useMemo(
    () => notes.find((n) => n.id === selectedId) || null,
    [notes, selectedId]
  );

  // PUBLIC_INTERFACE
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const onCreateNote = () => {
    const id = createNote();
    selectNote(id);
  };

  const onDeleteNote = (id) => {
    deleteNote(id);
  };

  const onUpdateNote = (id, partial) => {
    updateNote(id, partial);
  };

  return (
    <div className="notes-app ocean-theme">
      <TopBar
        theme={theme}
        onToggleTheme={toggleTheme}
        search={search}
        onSearchChange={setSearch}
        onCreateNote={onCreateNote}
      />
      <div className="app-body">
        <Sidebar
          filter={filter}
          setFilter={setFilter}
          onCreateNote={onCreateNote}
        />
        <main className="main-content" aria-label="Main content with note list and editor">
          <NoteList
            notes={notes}
            selectedId={selectedId}
            onSelect={selectNote}
            onDelete={onDeleteNote}
            onToggleFavorite={toggleFavorite}
          />
          <NoteEditor
            note={selectedNote}
            onUpdate={(partial) => {
              if (!selectedNote) return;
              onUpdateNote(selectedNote.id, partial);
            }}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
