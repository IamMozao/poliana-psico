import { site } from '../config';

export function Specialty() {
  const { prefix, name, description, uses } = site.specialty;
  return (
    <section className="section specialty" id="especialidade" aria-labelledby="specialty-title">
      <div className="container specialty__inner">
        <h2 id="specialty-title" className="specialty__title">
          <span className="specialty__prefix">{prefix}</span>
          {name}
        </h2>
        <div className="specialty__body">
          <p>{description}</p>
          <p className="specialty__uses-label">Indicados para:</p>
          <ul className="tags">
            {uses.map((use) => (
              <li key={use}>{use}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
