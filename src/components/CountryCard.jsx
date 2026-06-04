import { Link } from 'react-router-dom';

export default function CountryCard({ country }) {
  const countryName = country.name?.common ?? 'Unknown Country';
  const flagUrl = country.flags?.svg || country.flags?.png || '';
  const capital = country.capital?.[0] ?? 'N/A';
  const population = country.population?.toLocaleString() ?? 'N/A';
  const region = country.region ?? 'N/A';

  return (
    <article className="country-card">
      <Link to={`/country/${encodeURIComponent(countryName)}`}>
        <div className="country-flag">
          <img src={flagUrl} alt={`${countryName} flag`} />
        </div>
        <div className="country-info">
          <h2>{countryName}</h2>
          <p>
            <strong>Population:</strong> {population}
          </p>
          <p>
            <strong>Region:</strong> {region}
          </p>
          <p>
            <strong>Capital:</strong> {capital}
          </p>
        </div>
      </Link>
    </article>
  );
}
