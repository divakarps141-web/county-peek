import { useState, useEffect } from 'react';

export function useCountries() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountries = async () => {
      setLoading(true);
      setError(null);
      try {
        // Request only the fields we need to reduce response size and avoid issues
        const response = await fetch('https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,cca3');
        if (!response.ok) {
          throw new Error(`Failed to fetch countries (${response.status})`);
        }
        const data = await response.json();
        setCountries(data);
      } catch (err) {
        // Provide a friendly error message while preserving the original for debugging
        setError(err.message || 'Failed to fetch countries');
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  return { countries, loading, error };
}
