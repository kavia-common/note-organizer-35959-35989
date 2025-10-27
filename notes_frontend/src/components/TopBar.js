import React from 'react';

// PUBLIC_INTERFACE
export default function TopBar({ theme, onToggleTheme, search, onSearchChange, onCreateNote }) {
  /** Top bar with brand, search and actions */
  return (
    <header className="topbar" role="banner">
      <div className="topbar-inner">
        <div className="brand" aria-label="App brand">
          <div className="brand-badge" aria-hidden="true">N</div>
          Notes
        </div>

        <div className="search-wrap">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <input
            className="search-input"
            type="search"
            placeholder="Search notes..."
            aria-label="Search notes"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className="actions">
          <button className="btn btn-primary" onClick={onCreateNote} aria-label="Create a new note">
            <svg className="icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"/>
            </svg>
            New Note
          </button>
          <button className="btn btn-ghost" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </div>
      </div>
    </header>
  );
}
