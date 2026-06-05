export default function ErrorMessage({ title, description }) {
  return (
    <section className="error-card" role="alert">
      <div className="error-card__icon">⚠</div>
      <div>
        <h2 className="error-card__title">{title}</h2>
        <p className="error-card__description">{description}</p>
      </div>
    </section>
  );
}
