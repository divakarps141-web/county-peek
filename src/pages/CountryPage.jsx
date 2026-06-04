import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Loader from '../components/Loader';

export default function CountryPage() {
  const { name } = useParams();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchCountry() {
      setLoading(true);
      setError(null);
      setCountry(null);

      try {
        if (!name) {
          throw new Error('Country name is missing.');
        }

        const response = await fetch(
          `https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?fullText=true`
        );

        if (!response.ok) {
          throw new Error('Country not found.');
        }

        const data = await response.json();
        setCountry(data[0] || null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchCountry();
  }, [name]);

  if (loading) {
    return (
      <div className="main-container">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="main-container">
        <div className="error-message">
          <p>{error}</p>
          <Link to="/">Back to Home</Link>
        </div>
      </div>
    );
  }

  if (!country) {
    return (
      <div className="main-container">
        <div className="error-message">
          <p>Country data is not available.</p>
          <Link to="/">Back to Home</Link>
        </div>
      </div>
    );
  }

  const countryName = country.name?.common ?? 'Unknown Country';
  const nativeName = Object.values(country.name?.nativeName ?? {})[0]?.common || countryName;
  const population = country.population?.toLocaleString() ?? 'N/A';
  const region = country.region ?? 'N/A';
  const subregion = country.subregion ?? 'N/A';
  const capital = country.capital?.join(', ') || 'N/A';
  const tld = country.tld?.join(', ') || 'N/A';
  const currencies = Object.values(country.currencies ?? {}).map((currency) => currency.name).join(', ') || 'N/A';
  const languages = Object.values(country.languages ?? {}).join(', ') || 'N/A';
  const flagUrl = country.flags?.svg || country.flags?.png || '';

  return (
    <div className="main-container">
      <Link to="/" className="back-link">
        &larr; Back to Home
      </Link>
      <div className="country-detail">
        <div className="detail-flag">
          <img src={flagUrl} alt={`${countryName} flag`} />
        </div>
        <div className="detail-info">
          <h1>{countryName}</h1>
          <div className="detail-grid">
            <div>
              <p>
                <strong>Native Name:</strong> {nativeName}
              </p>
              <p>
                <strong>Population:</strong> {population}
              </p>
              <p>
                <strong>Region:</strong> {region}
              </p>
              <p>
                <strong>Subregion:</strong> {subregion}
              </p>
              <p>
                <strong>Capital:</strong> {capital}
              </p>
            </div>
            <div>
              <p>
                <strong>Top Level Domain:</strong> {tld}
              </p>
              <p>
                <strong>Currencies:</strong> {currencies}
              </p>
              <p>
                <strong>Languages:</strong> {languages}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
