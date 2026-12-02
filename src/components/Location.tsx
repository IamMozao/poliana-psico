import { locationLinks, site } from '../config';

export function Location() {
  const { place, street, city, zip, note } = site.location;
  const links = locationLinks();

  return (
    <section className="section section--tint location" id="localizacao" aria-labelledby="location-title">
      <div className="container location__inner">
        <div className="location__text">
          <h2 id="location-title" className="section-title">
            Onde fica o consultório
          </h2>
          <address className="location__address">
            <strong>{place}</strong>
            <span>{street}</span>
            <span>
              {city}, CEP {zip}
            </span>
          </address>
          {note && <p className="location__note">{note}</p>}
          <div className="location__actions">
            <a className="button" href={links.directions} target="_blank" rel="noopener noreferrer">
              Como chegar
            </a>
            <a className="button button--outline" href={links.waze} target="_blank" rel="noopener noreferrer">
              Abrir no Waze
            </a>
          </div>
        </div>
        <div className="location__map">
          <iframe
            title={`Mapa: ${place}, ${street}, ${city}`}
            src={links.embed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
