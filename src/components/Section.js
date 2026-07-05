export default function Section({ label, title, children }) {
  return (
    <section className="section">
      {label && <p className="section-subtitle">{label}</p>}
      {title && <h2 className="section-title">{title}</h2>}
      <div className="section-body space-y-4 mt-4">{children}</div>
    </section>
  );
}
