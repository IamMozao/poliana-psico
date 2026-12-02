import whatsappIcon from '../assets/icon-whatsapp.png';
import envelopeIcon from '../assets/icon-envelope.png';
import { emailLink, site, whatsappLink } from '../config';

function EmailText({ email }: { email: string }) {
  const at = email.indexOf('@');
  if (at < 0) return <span className="nowrap">{email}</span>;
  return (
    <>
      <span className="nowrap">{email.slice(0, at + 1)}</span>
      <wbr />
      <span className="nowrap">{email.slice(at + 1)}</span>
    </>
  );
}

export function ContactSection() {
  return (
    <section className="section contact" id="contato" aria-labelledby="contact-title">
      <div className="container contact__inner">
        <div>
          <h2 id="contact-title" className="contact__title">
            Vamos conversar?
          </h2>
          <p className="contact__text">Agende uma conversa inicial ou tire suas dúvidas pelo canal que preferir.</p>
        </div>
        <ul className="contact-card">
          <li>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <img src={whatsappIcon} alt="" width={32} height={32} />
              <span>
                <span className="contact-card__label">WhatsApp</span>
                {site.whatsapp.display}
              </span>
            </a>
          </li>
          <li>
            <a href={emailLink()}>
              <img src={envelopeIcon} alt="" width={32} height={32} />
              <span>
                <span className="contact-card__label">E-mail</span>
                <EmailText email={site.email} />
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
