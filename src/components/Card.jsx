import './Card.css';

export default function Card({ title, children }) {
  return (
    <section className="hh-card">
      {title && <h2>{title}</h2>}
      {children}
    </section>
  );
}
