export default function LoadingSpinner({ message = 'Loading…' }) {
  return (
    <div className="spinner-shell">
      <div className="spinner" aria-hidden="true" />
      <p className="spinner__label">{message}</p>
    </div>
  );
}
