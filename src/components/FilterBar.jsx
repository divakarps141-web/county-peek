const regions = ['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

export default function FilterBar({ region, onRegionChange }) {
  return (
    <div className="filter-bar">
      <label htmlFor="region-select">Filter by region</label>
      <select
        id="region-select"
        value={region}
        onChange={(event) => onRegionChange(event.target.value)}
      >
        {regions.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
