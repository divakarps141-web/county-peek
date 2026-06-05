import { memo } from 'react';
import { Link } from 'react-router-dom';
import '../styles/CountryCard.css';

function CountryCard({ country }) {
  const { name, flags, population, region, capital, cca3 } = country;
  const countryName = name?.common ?? 'Unknown Country';
  const flagUrl = flags?.svg || flags?.png || '';
  const capitalName = capital?.[0] ?? 'N/A';

  return (
    <article className="country-card">
      <Link to={`/country/${cca3}`} className="country-card__link">
        <div className="country-card__flag">
          <img src={flagUrl} alt={`Flag of ${countryName}`} loading="lazy" />
        </div>

        <div className="country-card__content">
          <div className="country-card__headline">
            <h3>{countryName}</h3>
            <span className="country-card__tag">{region}</span>
          </div>

          <div className="country-card__meta">
            <div>
              <span>Population</span>
              <strong>{population?.toLocaleString() ?? 'N/A'}</strong>
            </div>
            <div>
              <span>Capital</span>
              <strong>{capitalName}</strong>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default memo(CountryCard);
