import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { site } from '../config';
import { photos, type Photo } from '../gallery';

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  if (photos.length === 0) return null;

  const layout = `gallery__grid--n${Math.min(photos.length, 5)}`;

  const tiles = photos.length + 3;
  const threeCols = photos.length >= 5 && tiles % 4 !== 0 && tiles % 3 === 0;

  return (
    <section className="section gallery" id="espaco" aria-labelledby="gallery-title">
      <div className="container">
        <h2 id="gallery-title" className="section-title">
          {site.gallery.title}
        </h2>
        <ul className={`gallery__grid ${layout}${threeCols ? ' gallery__grid--cols3' : ''}`}>
          {photos.map((photo, index) => (
            <li key={photo.file} className="gallery__cell">
              <button
                type="button"
                className="gallery__item"
                onClick={() => setOpen(index)}
                aria-label={`Ampliar foto: ${photo.caption}`}
              >
                <img src={photo.src} alt={photo.caption} loading="lazy" decoding="async" />
              </button>
            </li>
          ))}
        </ul>
      </div>
      {open !== null && <Lightbox photos={photos} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}

interface LightboxProps {
  photos: Photo[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

function Lightbox({ photos, index, onChange, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<number | null>(null);
  const photo = photos[index];
  const many = photos.length > 1;

  const go = (step: number) => onChange((index + step + photos.length) % photos.length);
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  function onPointerDown(e: PointerEvent) {
    swipeStart.current = e.clientX;
  }

  function onPointerUp(e: PointerEvent) {
    if (swipeStart.current === null) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (many && Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  }

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label={`Foto ${index + 1} de ${photos.length}: ${photo.caption}`}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <button type="button" className="lightbox__close" onClick={close} aria-label="Fechar">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <figure className="lightbox__figure" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
        <img src={photo.src} alt={photo.caption} />
        <figcaption>
          {photo.caption}
          {many && (
            <span className="lightbox__count">
              {index + 1} de {photos.length}
            </span>
          )}
        </figcaption>
      </figure>

      {many && (
        <>
          <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => go(-1)} aria-label="Foto anterior">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => go(1)} aria-label="Próxima foto">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}
    </dialog>
  );
}
