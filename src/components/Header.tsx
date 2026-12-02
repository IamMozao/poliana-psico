import { useEffect, useState } from 'react';
import { site, whatsappLink } from '../config';
import { hasPhotos } from '../gallery';

const links = [
  { href: '#especialidade', label: 'Especialidade' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#avaliacoes', label: 'Avaliações' },
  ...(hasPhotos ? [{ href: '#espaco', label: 'O espaço' }] : []),
  { href: '#localizacao', label: 'Localização' },
  { href: '#contato', label: 'Contato' },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth > 900 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header className={`header${open ? ' header--open' : ''}`}>
      <div className="container header__inner">
        <a className="header__brand" href="#topo" onClick={() => setOpen(false)}>
          {site.name}
        </a>
        <nav id="menu" className="header__nav" aria-label="Seções">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="button button--light button--small" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
          Agendar
        </a>
        <button
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
