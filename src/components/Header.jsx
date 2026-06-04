import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header>
      <div className="header-container">
        <Link to="/" className="brand">
          CountryPeek
        </Link>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/favourites">Favourites</Link>
        </nav>
      </div>
    </header>
  );
}
