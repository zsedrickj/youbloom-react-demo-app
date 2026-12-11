export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="search"
      className="input"
      placeholder="Search by name, username, email or company"
      aria-label="Search users"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
