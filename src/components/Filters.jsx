export default function Filters({
  filters,
  filterOptions,
  sortBy,
  onFilterChange,
  onSortChange,
}) {
  return (
    <div className="grid gap-3 md:grid-cols-4">
      <select
        value={filters.status}
        onChange={(event) => onFilterChange('status', event.target.value)}
        className="field-input"
      >
        <option value="">All Statuses</option>
        {filterOptions.statuses.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>

      <select
        value={filters.platform}
        onChange={(event) => onFilterChange('platform', event.target.value)}
        className="field-input"
      >
        <option value="">All Platforms</option>
        {filterOptions.platforms.map((platform) => (
          <option key={platform} value={platform}>
            {platform}
          </option>
        ))}
      </select>

      <select
        value={filters.location}
        onChange={(event) => onFilterChange('location', event.target.value)}
        className="field-input"
      >
        <option value="">All Locations</option>
        {filterOptions.locations.map((location) => (
          <option key={location} value={location}>
            {location}
          </option>
        ))}
      </select>

      <select
        value={sortBy}
        onChange={(event) => onSortChange(event.target.value)}
        className="field-input"
      >
        <option value="date-newest">Applied Date: Newest First</option>
        <option value="date-oldest">Applied Date: Oldest First</option>
        <option value="salary-high">Salary: High to Low</option>
        <option value="salary-low">Salary: Low to High</option>
        <option value="company-asc">Company Name: A-Z</option>
        <option value="company-desc">Company Name: Z-A</option>
      </select>
    </div>
  );
}
