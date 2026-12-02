import foto from '../assets/foto.jpg';
import { emailLink, site, whatsappLink } from '../config';

export function Hero() {
  return (
    <section className="hero" id="topo">
      <div className="container hero__inner">
        <div className="hero__text">
          <h1 className="hero__name">{site.name}</h1>
          <p className="hero__role">
            {site.title}
            {site.crp && <span className="hero__crp">{site.crp}</span>}
          </p>
          <p className="hero__specialty">
            {site.specialty.prefix} <strong>{site.specialty.name}</strong>
          </p>
          <p className="hero__headline">{site.headline}</p>
          <div className="hero__actions">
            <a className="button button--light" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              Agendar pelo WhatsApp
            </a>
            <a className="button button--ghost" href={emailLink()}>
              Enviar e-mail
            </a>
          </div>
        </div>
        <div className="hero__photo-wrap">
          <div className="hero__psi" aria-hidden="true" />
          <img className="hero__photo" src={foto} alt={`Foto de ${site.name}`} width={360} height={360} />
        </div>
      </div>
    </section>
  );
}
