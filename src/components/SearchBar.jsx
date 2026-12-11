export default function SearchBar({ value, onChange }) {
  return (
    <div className="search">
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M13 13l4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <input
        type="search"
        className="input"
        placeholder="Search by name, email or company"
        aria-label="Search users"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
