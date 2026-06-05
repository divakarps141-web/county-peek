import { Link } from 'react-router-dom';

export default function Favourites() {
  return (
    <div className="main-container">
      <div className="empty-state">
        <h1>Favourites</h1>
        <p>There are no favourites yet.</p>
        <Link to="/">Browse countries</Link>
      </div>
    </div>
  );
}
