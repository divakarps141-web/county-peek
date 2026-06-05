import { useState, useMemo } from 'react';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import CountryCard from '../components/CountryCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { useCountries } from '../hooks/useCountries';

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('All');
  const { countries, loading, error } = useCountries();

  const filteredCountries = useMemo(() => {
    const search = query.trim().toLowerCase();

    return countries.filter((country) => {
      const name = country.name?.common?.toLowerCase() ?? '';
      const regionName = country.region?.toLowerCase() ?? '';
      const matchesText = search === '' || name.includes(search);
      const matchesRegion = region === 'All' || regionName === region.toLowerCase();
      return matchesText && matchesRegion;
    });
  }, [countries, query, region]);

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">CountryPeek</p>
          <h1 className="hero-title">Explore the world with confidence.</h1>
          <p className="hero-copy">
            Search countries, compare population, region, capitals, and open the detail page for every nation.
          </p>
        </div>
        <div className="hero-actions">
          <SearchBar query={query} onQueryChange={setQuery} />
          <FilterBar region={region} onRegionChange={setRegion} />
        </div>
      </section>

      {loading && (
        <div className="home-loading">
          <LoadingSpinner message="Fetching countries…" />
        </div>
      )}

      {error && !loading && (
        <ErrorMessage title="Unable to load countries." description={error} />
      )}

      {!loading && !error && filteredCountries.length === 0 && (
        <div className="empty-state-card">
          <p>Start typing to search for countries, or clear the filter to view all results.</p>
        </div>
      )}

      {!loading && !error && filteredCountries.length > 0 && (
        <section className="cards-grid" aria-label="Country results">
          {filteredCountries.map((country) => (
            <CountryCard key={country.cca3} country={country} />
          ))}
        </section>
      )}
    </main>
  );
}
