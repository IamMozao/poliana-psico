import { useState } from 'react';

export function Stars({ value, size = 'md' }: { value: number; size?: 'sm' | 'md' | 'lg' }) {
  const rounded = Math.round(value);
  return (
    <span className={`stars stars--${size}`} role="img" aria-label={`${value.toFixed(1).replace('.', ',')} de 5 estrelas`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= rounded ? 'star star--on' : 'star'} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  );
}

const labels = ['', 'Ruim', 'Regular', 'Bom', 'Muito bom', 'Excelente'];

export function StarInput({
  value,
  onChange,
  invalid,
}: {
  value: number;
  onChange: (value: 1 | 2 | 3 | 4 | 5) => void;
  invalid?: boolean;
}) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;

  return (
    <fieldset className={`star-input${invalid ? ' star-input--invalid' : ''}`}>
      <legend>Sua nota</legend>
      <div className="star-input__row" onMouseLeave={() => setHover(0)}>
        {([1, 2, 3, 4, 5] as const).map((n) => (
          <label key={n} className={n <= shown ? 'star star--on' : 'star'} onMouseEnter={() => setHover(n)}>
            <input
              type="radio"
              name="rating"
              value={n}
              checked={value === n}
              onChange={() => onChange(n)}
            />
            <span aria-hidden="true">★</span>
            <span className="visually-hidden">
              {n} {n === 1 ? 'estrela' : 'estrelas'}
            </span>
          </label>
        ))}
        <span className="star-input__label" aria-live="polite">
          {labels[shown]}
        </span>
      </div>
    </fieldset>
  );
}
