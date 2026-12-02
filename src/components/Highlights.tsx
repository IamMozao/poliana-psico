import { site } from '../config';

export function Highlights() {
  return (
    <section className="section section--tint highlights" aria-labelledby="highlights-title">
      <div className="container">
        <h2 id="highlights-title" className="section-title">
          O que você encontra aqui
        </h2>
        <ol className="highlights__list">
          {site.highlights.map((item, index) => (
            <li key={item.title} className="highlights__item">
              <span className="highlights__number" aria-hidden="true">
                {index + 1}
              </span>
              <h3 className="highlights__title">{item.title}</h3>
              <p className="highlights__text">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
