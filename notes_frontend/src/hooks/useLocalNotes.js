import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { loadNotes, saveNotes, uid, versionKey } from '../utils/storage';

const STORAGE_KEY = 'notes.v1';
const SAVE_DEBOUNCE_MS = 300;

/**
 * Hook to manage notes in localStorage with CRUD, selection, search and filters.
 * PUBLIC_INTERFACE
 */
export default function useLocalNotes() {
  const [rawState, setRawState] = useState(() => loadNotes(STORAGE_KEY));
  const [selectedId, setSelectedId] = useState(rawState.selectedId || (rawState.notes[0]?.id ?? null));
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const saveTimer = useRef(null);

  const scheduleSave = useCallback((next) => {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      saveNotes(STORAGE_KEY, next);
    }, SAVE_DEBOUNCE_MS);
  }, []);

  // Derived filtered/searched notes
  const notes = useMemo(() => {
    let list = rawState.notes;
    if (filter === 'favorites') list = list.filter(n => n.favorite);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(n =>
        (n.title || '').toLowerCase().includes(q) ||
        (n.content || '').toLowerCase().includes(q)
      );
    }
    // sort by updated desc
    return [...list].sort((a, b) => b.updatedAt - a.updatedAt);
  }, [rawState.notes, filter, search]);

  // Create initial sample note if none
  useEffect(() => {
    if (rawState.notes.length === 0) {
      const id = uid();
      const now = Date.now();
      const sample = {
        id,
        title: 'Welcome to Notes',
        content:
          'This is a sample note. Use the New button to create, edit the title and content, and mark favorites.',
        createdAt: now,
        updatedAt: now,
        favorite: true,
        tags: ['ideas'],
      };
      const next = { ...rawState, notes: [sample], selectedId: id, [versionKey]: 1 };
      setRawState(next);
      setSelectedId(id);
      scheduleSave(next);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Select helpers
  const selectNote = useCallback((id) => {
    setSelectedId(id);
    const next = { ...rawState, selectedId: id };
    setRawState(next);
    scheduleSave(next);
  }, [rawState, scheduleSave]);

  const createNote = useCallback(() => {
    const id = uid();
    const now = Date.now();
    const newNote = {
      id,
      title: 'Untitled',
      content: '',
      createdAt: now,
      updatedAt: now,
      favorite: false,
      tags: [],
    };
    const next = { ...rawState, notes: [newNote, ...rawState.notes], selectedId: id, [versionKey]: 1 };
    setRawState(next);
    setSelectedId(id);
    scheduleSave(next);
    return id;
  }, [rawState, scheduleSave]);

  const updateNote = useCallback((id, partial) => {
    const nextNotes = rawState.notes.map(n =>
      n.id === id ? { ...n, ...partial, updatedAt: Date.now() } : n
    );
    const next = { ...rawState, notes: nextNotes, [versionKey]: 1 };
    setRawState(next);
    scheduleSave(next);
  }, [rawState, scheduleSave]);

  const deleteNote = useCallback((id) => {
    const idx = rawState.notes.findIndex(n => n.id === id);
    const nextNotes = rawState.notes.filter(n => n.id !== id);
    const nextSelected =
      selectedId === id
        ? nextNotes[Math.max(0, idx - 1)]?.id ?? null
        : selectedId;
    const next = { ...rawState, notes: nextNotes, selectedId: nextSelected, [versionKey]: 1 };
    setRawState(next);
    setSelectedId(nextSelected);
    scheduleSave(next);
  }, [rawState, selectedId, scheduleSave]);

  const toggleFavorite = useCallback((id) => {
    const n = rawState.notes.find(n => n.id === id);
    if (!n) return;
    updateNote(id, { favorite: !n.favorite });
  }, [rawState.notes, updateNote]);

  // Return public API
  return {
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
  };
}
