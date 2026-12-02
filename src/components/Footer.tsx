import { site } from '../config';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__name">{site.name}</p>
        <p>
          {site.title}
          {site.crp && `, ${site.crp}`}
        </p>
        <p className="footer__address">
          {site.location.street}, {site.location.city}
        </p>
        <p className="footer__small">© {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
