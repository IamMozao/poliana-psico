import { useEffect, useRef, useState, type PointerEvent } from 'react';
import type { Review, ReviewStatus } from '../reviews/types';
import { Stars } from '../components/Stars';

type Decision = Extract<ReviewStatus, 'approved' | 'rejected'>;

const FLY_MS = 280;
const dateFormat = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });

interface Props {
  reviews: Review[];
  canUndo: boolean;
  onDecide: (review: Review, decision: Decision) => void;
  onUndo: () => void;
  onRefresh: () => void;
}

export function SwipeDeck({ reviews, canUndo, onDecide, onUndo, onRefresh }: Props) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [leaving, setLeaving] = useState<Decision | null>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const offsetRef = useRef(offset);
  const deckRef = useRef<HTMLDivElement>(null);

  const top = reviews[0];
  const threshold = Math.min(120, (deckRef.current?.clientWidth ?? 360) * 0.28);

  function decide(decision: Decision) {
    if (!top || leaving) return;
    setLeaving(decision);
    window.setTimeout(() => {
      onDecide(top, decision);
      setLeaving(null);
      setOffset({ x: 0, y: 0 });
      offsetRef.current = { x: 0, y: 0 };
    }, FLY_MS);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest('input, textarea')) return;
      if (e.key === 'ArrowRight') decide('approved');
      else if (e.key === 'ArrowLeft') decide('rejected');
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && canUndo) onUndo();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  function onPointerDown(e: PointerEvent<HTMLElement>) {
    if (leaving || e.button !== 0) return;
    start.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  }

  function onPointerMove(e: PointerEvent<HTMLElement>) {
    if (!start.current) return;
    const next = { x: e.clientX - start.current.x, y: (e.clientY - start.current.y) * 0.25 };
    offsetRef.current = next;
    setOffset(next);
  }

  function endDrag() {
    if (!start.current) return;
    start.current = null;
    setDragging(false);
    const { x } = offsetRef.current;
    if (Math.abs(x) > threshold) {
      decide(x > 0 ? 'approved' : 'rejected');
    } else {
      offsetRef.current = { x: 0, y: 0 };
      setOffset({ x: 0, y: 0 });
    }
  }

  function cancelDrag() {
    start.current = null;
    setDragging(false);
    offsetRef.current = { x: 0, y: 0 };
    setOffset({ x: 0, y: 0 });
  }

  if (!top) {
    return (
      <div className="deck deck--empty">
        <div className="empty">
          <div className="empty__mark" aria-hidden="true" />
          <h2>Tudo revisado</h2>
          <p>Quando chegarem novas avaliações, elas aparecem aqui.</p>
          <div className="empty__actions">
            <button type="button" className="text-button" onClick={onRefresh}>
              Atualizar
            </button>
            {canUndo && (
              <button type="button" className="text-button" onClick={onUndo}>
                Desfazer a última
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const progress = leaving ? (leaving === 'approved' ? 1 : -1) : Math.max(-1, Math.min(1, offset.x / threshold));
  const flyX = (typeof window !== 'undefined' ? window.innerWidth : 800) + 200;
  const transform = leaving
    ? `translate(${leaving === 'approved' ? flyX : -flyX}px, ${offset.y}px) rotate(${leaving === 'approved' ? 24 : -24}deg)`
    : `translate(${offset.x}px, ${offset.y}px) rotate(${offset.x / 16}deg)`;

  return (
    <div className="deck" ref={deckRef}>
      <div className="deck__stack">
        {reviews
          .slice(0, 3)
          .reverse()
          .map((review) => {
            const depth = reviews.indexOf(review);
            const isTop = depth === 0;
            const lift = Math.abs(progress);
            const scale = isTop ? 1 : 1 - depth * 0.05 + (depth === 1 ? lift * 0.05 : 0);
            const translateY = isTop ? 0 : depth * 14 - (depth === 1 ? lift * 14 : 0);
            return (
              <article
                key={review.id}
                className={`card${isTop ? ' card--top' : ''}${isTop && dragging ? ' card--dragging' : ''}`}
                style={
                  isTop
                    ? { transform, transition: dragging ? 'none' : `transform ${FLY_MS}ms ease-out` }
                    : { transform: `translateY(${translateY}px) scale(${scale})` }
                }
                aria-hidden={!isTop}
                onPointerDown={isTop ? onPointerDown : undefined}
                onPointerMove={isTop ? onPointerMove : undefined}
                onPointerUp={isTop ? endDrag : undefined}
                onPointerCancel={isTop ? cancelDrag : undefined}
              >
                {isTop && (
                  <>
                    <span className="stamp stamp--approve" style={{ opacity: Math.max(0, progress) }}>
                      Publicar
                    </span>
                    <span className="stamp stamp--reject" style={{ opacity: Math.max(0, -progress) }}>
                      Recusar
                    </span>
                  </>
                )}
                <Stars value={review.rating} size="lg" />
                <p className={`card__text${review.text.length > 320 ? ' card__text--long' : ''}`}>{review.text}</p>
                <footer className="card__meta">
                  <span className="card__name">{review.name || 'Anônimo'}</span>
                  <span>Recebida em {dateFormat.format(new Date(review.createdAt))}</span>
                </footer>
              </article>
            );
          })}
      </div>

      <p className="deck__hint">
        Arraste para a direita para publicar no site, ou para a esquerda para recusar.
      </p>

      <div className="deck__actions">
        <button type="button" className="round round--reject" onClick={() => decide('rejected')} aria-label="Recusar">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        <button
          type="button"
          className="round round--undo"
          onClick={onUndo}
          disabled={!canUndo}
          aria-label="Desfazer a última decisão"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 14L4 9l5-5" />
            <path d="M4 9h10a6 6 0 010 12h-3" />
          </svg>
        </button>
        <button type="button" className="round round--approve" onClick={() => decide('approved')} aria-label="Publicar no site">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </button>
      </div>
    </div>
  );
}
