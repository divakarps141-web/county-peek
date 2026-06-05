import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCountry } from '../hooks/useCountry';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import '../styles/CountryPage.css';

export default function CountryPage() {
  const { code } = useParams();
  const navigate = useNavigate();
  const { country, loading, error } = useCountry(code);

  const borderCountries = useMemo(() => country?.borders ?? [], [country]);

  if (loading) {
    return (
      <main className="country-page-shell">
        <LoadingSpinner message="Loading country details…" />
      </main>
    );
  }

  if (error) {
    return (
      <main className="country-page-shell">
        <ErrorMessage
          title="Unable to load country information."
          description={error}
        />
      </main>
    );
  }

  if (!country) {
    return (
      <main className="country-page-shell">
        <ErrorMessage
          title="Country not found"
          description="Please return to the home page and try another country."
        />
      </main>
    );
  }

  const countryName = country.name?.common ?? 'Unknown Country';
  const officialName = country.name?.official ?? countryName;
  const population = country.population?.toLocaleString() ?? 'N/A';
  const region = country.region ?? 'N/A';
  const subregion = country.subregion ?? 'N/A';
  const capital = country.capital?.join(', ') ?? 'N/A';
  const currencies = Object.values(country.currencies ?? {}).map((currency) => currency.name).join(', ') || 'N/A';
  const languages = Object.values(country.languages ?? {}).join(', ') || 'N/A';
  const flagUrl = country.flags?.svg || country.flags?.png || '';

  return (
    <main className="country-page-shell">
      <button className="back-button" type="button" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <section className="country-detail-panel">
        <div className="country-hero">
          <div className="country-flag-card">
            <img src={flagUrl} alt={`Flag of ${countryName}`} />
          </div>

          <div className="country-summary">
            <div className="country-meta">
              <span className="country-badge">Country detail</span>
              <h1>{countryName}</h1>
              <p className="country-official">Official name: {officialName}</p>
            </div>

            <div className="country-grid-detail">
              <div className="country-info-block">
                <div className="country-info-item">
                  <span>Population</span>
                  <strong>{population}</strong>
                </div>
                <div className="country-info-item">
                  <span>Region</span>
                  <strong>{region}</strong>
                </div>
                <div className="country-info-item">
                  <span>Subregion</span>
                  <strong>{subregion}</strong>
                </div>
              </div>

              <div className="country-info-block">
                <div className="country-info-item">
                  <span>Capital</span>
                  <strong>{capital}</strong>
                </div>
                <div className="country-info-item">
                  <span>Currencies</span>
                  <strong>{currencies}</strong>
                </div>
                <div className="country-info-item">
                  <span>Languages</span>
                  <strong>{languages}</strong>
                </div>
              </div>
            </div>

            <div className="borders-panel">
              <span className="borders-label">Border Countries</span>
              <div className="borders-list">
                {borderCountries.length > 0 ? (
                  borderCountries.map((border) => (
                    <button
                      type="button"
                      className="border-pill"
                      key={border}
                      onClick={() => navigate(`/country/${border}`)}
                    >
                      {border}
                    </button>
                  ))
                ) : (
                  <span className="borders-empty">No border countries</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
