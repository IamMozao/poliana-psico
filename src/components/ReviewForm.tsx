import { useState, type FormEvent } from 'react';
import { REVIEW_LIMITS, reviewsRepository } from '../reviews';
import { googleLinks, site } from '../config';
import { StarInput } from './Stars';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export function ReviewForm({ onSubmitted }: { onSubmitted: () => void }) {
  const [name, setName] = useState('');
  const [rating, setRating] = useState<0 | 1 | 2 | 3 | 4 | 5>(0);
  const [text, setText] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [triedSubmit, setTriedSubmit] = useState(false);

  const trimmed = text.trim();
  const errors = {
    rating: rating === 0 ? 'Escolha uma nota de 1 a 5 estrelas.' : '',
    text:
      trimmed.length < REVIEW_LIMITS.textMin
        ? `Escreva pelo menos ${REVIEW_LIMITS.textMin} caracteres.`
        : '',
    consent: !consent ? 'Precisamos da sua autorização para publicar.' : '',
  };
  const hasErrors = Object.values(errors).some(Boolean);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setTriedSubmit(true);
    if (hasErrors || rating === 0) return;

    if (honeypot) {
      setStatus('sent');
      return;
    }

    setStatus('sending');
    try {
      await reviewsRepository.submit({ name: name.trim(), rating, text: trimmed });
      setStatus('sent');
      onSubmitted();
    } catch {
      setStatus('error');
    }
  }

  function reset() {
    setName('');
    setRating(0);
    setText('');
    setConsent(false);
    setTriedSubmit(false);
    setStatus('idle');
  }

  if (status === 'sent') {
    return (
      <div className="review-form review-form--done" role="status">
        <h3>Obrigada pela sua avaliação!</h3>
        <p>Ela será publicada aqui depois de uma revisão rápida.</p>
        {site.googlePlaceId && (
          <>
            <p>Se quiser, você também pode avaliar no Google. Isso ajuda outras pessoas a encontrarem o consultório.</p>
            <a
              className="button button--outline"
              href={googleLinks(site.googlePlaceId).writeReview}
              target="_blank"
              rel="noopener noreferrer"
            >
              Avaliar no Google
            </a>
          </>
        )}
        <button type="button" className="link-button" onClick={reset}>
          Enviar outra avaliação
        </button>
      </div>
    );
  }

  const show = (field: keyof typeof errors) => triedSubmit && errors[field];

  return (
    <form className="review-form" onSubmit={handleSubmit} noValidate>
      <h3>Deixe sua avaliação</h3>
      <p className="review-form__hint">
        Por favor, não inclua detalhes sobre sua saúde ou sobre o que é conversado nas sessões.
      </p>

      <StarInput value={rating} onChange={setRating} invalid={!!show('rating')} />
      {show('rating') && <p className="field-error">{errors.rating}</p>}

      <label className="field">
        <span className="field__label">Seu nome ou iniciais (opcional)</span>
        <input
          type="text"
          value={name}
          maxLength={REVIEW_LIMITS.nameMax}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex.: Ana S."
          autoComplete="off"
          aria-describedby="name-hint"
        />
        <span id="name-hint" className="field__hint">
          Se deixar em branco, sua avaliação aparece como Anônimo.
        </span>
      </label>

      <label className="field">
        <span className="field__label">Sua avaliação</span>
        <textarea
          value={text}
          maxLength={REVIEW_LIMITS.textMax}
          onChange={(e) => setText(e.target.value)}
          rows={5}
          aria-invalid={!!show('text')}
          placeholder="Como foi a sua experiência?"
        />
        <span className="field__counter">
          {text.length}/{REVIEW_LIMITS.textMax}
        </span>
      </label>
      {show('text') && <p className="field-error">{errors.text}</p>}

      <label className="honeypot" aria-hidden="true">
        Website
        <input type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </label>

      <label className="checkbox">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
        <span>Autorizo a publicação deste comentário no site. Entendo que ele passará por uma revisão antes de aparecer.</span>
      </label>
      {show('consent') && <p className="field-error">{errors.consent}</p>}

      {status === 'error' && (
        <p className="field-error" role="alert">
          Não foi possível enviar agora. Tente novamente em instantes.
        </p>
      )}

      <button type="submit" className="button" disabled={status === 'sending'}>
        {status === 'sending' ? 'Enviando…' : 'Enviar avaliação'}
      </button>
    </form>
  );
}
