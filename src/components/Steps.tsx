import { site } from '../config';

export function Steps() {
  return (
    <section className="section steps" id="como-funciona" aria-labelledby="steps-title">
      <div className="container">
        <h2 id="steps-title" className="section-title">
          Como funciona
        </h2>
        <ol className="steps__list">
          {site.steps.map((step, index) => (
            <li key={step.title} className="steps__item">
              <span className="steps__marker" aria-hidden="true">
                {index + 1}
              </span>
              <h3 className="steps__title">{step.title}</h3>
              <p className="steps__text">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
