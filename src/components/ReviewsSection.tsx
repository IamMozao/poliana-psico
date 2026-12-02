import { useCallback, useEffect, useState } from 'react';
import { reviewsRepository, type Review } from '../reviews';
import { googleLinks, site } from '../config';
import { Stars } from './Stars';
import { ReviewForm } from './ReviewForm';

const dateFormat = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' });

export function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      setReviews(await reviewsRepository.list());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const approved = reviews.filter((r) => r.status === 'approved');
  const average = approved.length ? approved.reduce((sum, r) => sum + r.rating, 0) / approved.length : 0;

  return (
    <section className="section section--tint reviews" id="avaliacoes" aria-labelledby="reviews-title">
      <div className="container reviews__inner">
        <div className="reviews__column">
          <h2 id="reviews-title" className="section-title">
            Avaliações
          </h2>

          {approved.length > 0 && (
            <div className="reviews__summary">
              <span className="reviews__average">{average.toFixed(1).replace('.', ',')}</span>
              <Stars value={average} size="lg" />
              <span className="reviews__count">
                {approved.length} {approved.length === 1 ? 'avaliação' : 'avaliações'}
              </span>
            </div>
          )}

          {site.googlePlaceId && (
            <p className="reviews__google-link">
              <a href={googleLinks(site.googlePlaceId).maps} target="_blank" rel="noopener noreferrer">
                Ver também as avaliações no Google Maps
              </a>
            </p>
          )}

          {!loading && reviews.length === 0 && (
            <p className="reviews__empty">
              Ainda não há avaliações publicadas. Se você já passou por atendimento, conte como foi a sua experiência.
            </p>
          )}

          {reviews.length > 0 && (
            <ul className="reviews__list">
              {reviews.map((review) => (
                <li key={review.id} className="review">
                  <div className="review__header">
                    <Stars value={review.rating} size="sm" />
                    {review.status === 'pending' && (
                      <span className="review__badge" title="Visível só no modo de desenvolvimento">
                        Aguardando aprovação
                      </span>
                    )}
                  </div>
                  <p className="review__text">{review.text}</p>
                  <p className="review__meta">
                    {review.name || 'Anônimo'}, {dateFormat.format(new Date(review.createdAt))}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <ReviewForm onSubmitted={load} />
      </div>
    </section>
  );
}
