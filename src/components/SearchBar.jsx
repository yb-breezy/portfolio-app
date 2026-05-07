const SearchBar = ({ query, onChange, totalCount }) => {
  return (
    <div className="search-section">
      <div className="sidebar-section-label">— Search</div>

      <div className="search-wrap">
        <input
          type="text"
          placeholder="Search projects..."
          value={query}
          onChange={(e) => onChange(e.target.value)}
        />
        <span className="search-icon">⌕</span>
      </div>

      <div className="project-count">
        <span>{totalCount}</span>
        projects archived
      </div>
    </div>
  );
};

export default SearchBar;