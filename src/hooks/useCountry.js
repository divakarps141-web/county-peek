import { useState, useEffect } from 'react';

export function useCountry(code) {
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!code) {
      setCountry(null);
      setError('Country code is missing.');
      setLoading(false);
      return;
    }

    let isActive = true;
    setLoading(true);
    setError(null);
    setCountry(null);

    async function fetchCountry() {
      try {
        const response = await fetch(`https://restcountries.com/v3.1/alpha/${encodeURIComponent(code)}`);

        if (!response.ok) {
          throw new Error('Unable to load country information.');
        }

        const data = await response.json();
        if (!isActive) return;

        const loadedCountry = Array.isArray(data) ? data[0] : data;
        setCountry(loadedCountry);
      } catch (fetchError) {
        if (!isActive) return;
        setError(fetchError.message || 'Unable to load country information.');
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    fetchCountry();

    return () => {
      isActive = false;
    };
  }, [code]);

  return { country, loading, error };
}
