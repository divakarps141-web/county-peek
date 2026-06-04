import { useState, useMemo } from 'react';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import CountryCard from '../components/CountryCard';
import Loader from '../components/Loader';
import { useCountries } from '../hooks/useCountries';

export default function Home() {
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('All');
  const { countries, loading, error } = useCountries();

  const filteredCountries = useMemo(() => {
    const lowerQuery = query.trim().toLowerCase();

    return countries.filter((country) => {
      const name = country.name?.common?.toLowerCase() ?? '';
      const regionName = country.region?.toLowerCase() ?? '';
      const matchesQuery = lowerQuery === '' || name.includes(lowerQuery);
      const matchesRegion = region === 'All' || regionName === region.toLowerCase();
      return matchesQuery && matchesRegion;
    });
  }, [countries, query, region]);

  const handleQueryChange = (newQuery) => {
    setQuery(newQuery);
  };

  const handleRegionChange = (newRegion) => {
    setRegion(newRegion);
  };

  return (
    <div className="main-container">
      <div className="home-actions">
        <SearchBar query={query} onQueryChange={handleQueryChange} />
        <FilterBar region={region} onRegionChange={handleRegionChange} />
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <div className="error-message">{error}</div>
      ) : filteredCountries.length > 0 ? (
        <div className="country-grid">
          {filteredCountries.map((country) => (
            <CountryCard key={country.cca3} country={country} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No countries found. Try a different search or region filter.</p>
        </div>
      )}
    </div>
  );
}
