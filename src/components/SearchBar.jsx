function SearchBar({ value, onChange, placeholder = 'Find by name, WhatsApp number, or bio' }) {
  return (
    <label className="search-bar">
      <span>Find by</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </label>
  )
}

export default SearchBar
