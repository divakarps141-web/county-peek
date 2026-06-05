import { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import CountryCard from '../components/CountryCard';
import Loader from '../components/Loader';

export default function Home() {
  const [query, setQuery] = useState('');
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) {
      setCountries([]);
      setError(null);
      return;
    }

    const timer = setTimeout(() => {
      const fetchCountries = async () => {
        setLoading(true);
        setError(null);
        try {
          const res = await fetch(
            `https://restcountries.com/v3.1/name/${encodeURIComponent(query)}`
          );
          if (!res.ok) throw new Error('No countries found.');
          const data = await res.json();
          setCountries(data);
        } catch (err) {
          setCountries([]);
          setError(err.message || 'Failed to fetch countries.');
        } finally {
          setLoading(false);
        }
      };

      fetchCountries();
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="home">
      <SearchBar query={query} onQueryChange={setQuery} />

      {loading && <p className="home__status">Loading...</p>}

      {error && <p className="home__status home__status--error">{error}</p>}

      {!loading && !error && countries.length > 0 && (
        <div className="cards-grid">
          {countries.map((country) => (
            <CountryCard key={country.cca3} country={country} />
          ))}
        </div>
      )}

      {!loading && !error && countries.length === 0 && !query && (
        <p className="home__status">Start searching to explore countries.</p>
      )}
    </div>
  );
}
