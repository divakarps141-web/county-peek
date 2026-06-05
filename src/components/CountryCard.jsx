import { Link } from 'react-router-dom';

export default function CountryCard({ country }) {
  const { name, flags, population, region, capital, cca3 } = country;
  const countryName = name?.common ?? 'Unknown Country';
  const flagUrl = flags?.svg || flags?.png || '';

  return (
    <Link to={`/country/${cca3}`} className="card">
      <div className="card__flag">
        <img src={flagUrl} alt={`${countryName} flag`} />
      </div>
      <div className="card__body">
        <h3 className="card__name">{countryName}</h3>
        <p>
          <span>Population: </span>
          {population?.toLocaleString() ?? 'N/A'}
        </p>
        <p>
          <span>Region: </span>
          {region ?? 'N/A'}
        </p>
        <p>
          <span>Capital: </span>
          {capital?.[0] ?? 'N/A'}
        </p>
      </div>
    </Link>
  );
}
