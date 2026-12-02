import type { Review, ReviewStatus } from '../reviews/types';
import { Stars } from '../components/Stars';

const dateFormat = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' });

interface Props {
  reviews: Review[];
  onChange: (review: Review, status: ReviewStatus) => void;
}

export function ReviewedList({ reviews, onChange }: Props) {
  if (reviews.length === 0) {
    return (
      <div className="empty empty--inline">
        <p>As avaliações que você publicar ou recusar ficam aqui, e dá para mudar de ideia depois.</p>
      </div>
    );
  }

  return (
    <ul className="reviewed">
      {reviews.map((review) => {
        const published = review.status === 'approved';
        return (
          <li key={review.id} className="reviewed__item">
            <div className="reviewed__top">
              <Stars value={review.rating} size="sm" />
              <span className={`chip ${published ? 'chip--on' : 'chip--off'}`}>{published ? 'No site' : 'Recusada'}</span>
            </div>
            <p className="reviewed__text">{review.text}</p>
            <div className="reviewed__bottom">
              <span className="reviewed__meta">
                {review.name || 'Anônimo'}, {dateFormat.format(new Date(review.createdAt))}
              </span>
              <button
                type="button"
                className="text-button"
                onClick={() => onChange(review, published ? 'rejected' : 'approved')}
              >
                {published ? 'Tirar do site' : 'Publicar'}
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
