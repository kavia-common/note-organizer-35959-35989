import React from 'react';

/**
 * Sidebar with filters and quick actions.
 * Reflects visual cues from home-screen assets via chips and rounded cards.
 */
// PUBLIC_INTERFACE
export default function Sidebar({ filter, setFilter, onCreateNote }) {
  /** Accessible filter button builder */
  const FilterButton = ({ value, label, active, icon }) => (
    <button
      className={`filter-chip ${active ? 'active' : ''}`}
      onClick={() => setFilter(value)}
      aria-pressed={active}
      aria-label={`Filter: ${label}`}
    >
      {icon} {label}
    </button>
  );

  return (
    <aside className="sidebar" aria-label="Sidebar with filters and actions">
      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
        <h2>Filters</h2>
        <button className="btn btn-primary" onClick={onCreateNote} aria-label="Create a new note">
          <svg className="icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"/>
          </svg>
          New
        </button>
      </div>

      <div className="filter-group">
        <FilterButton
          value="all"
          label="All"
          active={filter === 'all'}
          icon={<span className="asset-chip one" aria-hidden="true" />}
        />
        <FilterButton
          value="favorites"
          label="Favorites"
          active={filter === 'favorites'}
          icon={<span className="asset-chip two" aria-hidden="true" />}
        />
      </div>

      <div className="sidebar-section">
        <h2>Tags</h2>
        <div className="filter-group" aria-label="Tag filters">
          <span className="filter-chip" role="button" tabIndex={0}>
            <span className="asset-chip three" aria-hidden="true" /> Personal
          </span>
          <span className="filter-chip" role="button" tabIndex={0}>
            <span className="asset-chip four" aria-hidden="true" /> Work
          </span>
          <span className="filter-chip" role="button" tabIndex={0}>
            <span className="asset-chip five" aria-hidden="true" /> Ideas
          </span>
        </div>
      </div>
    </aside>
  );
}
