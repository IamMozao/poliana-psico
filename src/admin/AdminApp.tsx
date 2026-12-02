import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { site } from '../config';
import type { Review, ReviewStatus } from '../reviews/types';
import { loadBackend, type AdminBackend, type AdminUser } from './backend';
import { SwipeDeck } from './SwipeDeck';
import { ReviewedList } from './ReviewedList';
import { describeError } from './errors';

type Tab = 'review' | 'done';
interface Toast {
  id: number;
  text: string;
  undo?: boolean;
  error?: boolean;
}

export function AdminApp() {
  const [backend, setBackend] = useState<AdminBackend>();
  const [user, setUser] = useState<AdminUser | null>();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState<Tab>('review');
  const [history, setHistory] = useState<{ id: string; from: ReviewStatus }[]>([]);
  const [toast, setToast] = useState<Toast>();
  const toastTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    loadBackend().then(setBackend);
  }, []);

  useEffect(() => backend?.onAuthChange(setUser), [backend]);

  const allowed = !!user && (backend?.mode === 'local' || site.adminEmails.some((email) => email.toLowerCase() === user.email.toLowerCase()));

  const showToast = useCallback((t: Omit<Toast, 'id'>) => {
    window.clearTimeout(toastTimer.current);
    setToast({ ...t, id: Date.now() });
    toastTimer.current = window.setTimeout(() => setToast(undefined), 4000);
  }, []);

  const refresh = useCallback(async () => {
    if (!backend || !allowed) return;
    try {
      setReviews(await backend.listAll());
    } catch (error) {
      showToast({
        text: describeError(error, 'Não foi possível carregar as avaliações. Verifique a internet e tente de novo.'),
        error: true,
      });
    } finally {
      setLoaded(true);
    }
  }, [backend, allowed, showToast]);

  useEffect(() => {
    refresh();
    const onVisible = () => document.visibilityState === 'visible' && refresh();
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [refresh]);

  const pending = useMemo(
    () => reviews.filter((r) => r.status === 'pending').sort((a, b) => a.createdAt.localeCompare(b.createdAt)),
    [reviews],
  );
  const reviewed = useMemo(() => reviews.filter((r) => r.status !== 'pending'), [reviews]);

  async function changeStatus(review: Review, status: ReviewStatus, opts: { undoable: boolean }) {
    if (!backend) return;
    const from = review.status;
    setReviews((list) => list.map((r) => (r.id === review.id ? { ...r, status } : r)));
    if (opts.undoable) setHistory((h) => [...h, { id: review.id, from }]);
    try {
      await backend.setStatus(review.id, status);
      if (opts.undoable) {
        showToast({ text: status === 'approved' ? 'Publicada no site' : 'Recusada', undo: true });
      } else {
        showToast({ text: status === 'approved' ? 'Publicada no site' : 'Retirada do site' });
      }
    } catch {
      setReviews((list) => list.map((r) => (r.id === review.id ? { ...r, status: from } : r)));
      if (opts.undoable) setHistory((h) => h.slice(0, -1));
      showToast({ text: 'Não foi possível salvar. Verifique a internet e tente de novo.', error: true });
    }
  }

  async function undo() {
    const last = history[history.length - 1];
    if (!last || !backend) return;
    const review = reviews.find((r) => r.id === last.id);
    if (!review) return;
    setHistory((h) => h.slice(0, -1));
    setReviews((list) => list.map((r) => (r.id === last.id ? { ...r, status: last.from } : r)));
    setTab('review');
    try {
      await backend.setStatus(last.id, last.from);
      showToast({ text: 'Desfeito' });
    } catch {
      setReviews((list) => list.map((r) => (r.id === last.id ? { ...r, status: review.status } : r)));
      setHistory((h) => [...h, last]);
      showToast({ text: 'Não foi possível desfazer. Tente de novo.', error: true });
    }
  }

  if (!backend || user === undefined) {
    return <div className="screen screen--center" aria-busy="true" />;
  }

  if (!user) {
    return <Login backend={backend} />;
  }

  if (!allowed) {
    return (
      <div className="screen screen--brand screen--center">
        <div className="login">
          <div className="login__mark" aria-hidden="true" />
          <h1>Sem acesso</h1>
          <p>
            A conta <strong>{user.email}</strong> não tem permissão para revisar as avaliações.
          </p>
          <button type="button" className="pill pill--light" onClick={() => backend.signOut()}>
            Entrar com outra conta
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="screen">
      <header className="bar">
        <div className="bar__title">
          <span className="bar__mark" aria-hidden="true" />
          Avaliações
        </div>
        <button type="button" className="bar__user" onClick={() => backend.signOut()} title={`Sair (${user.email})`}>
          {user.photoURL ? <img src={user.photoURL} alt="" referrerPolicy="no-referrer" /> : <span>{user.name[0]}</span>}
          Sair
        </button>
      </header>

      {backend.mode === 'local' && (
        <p className="test-banner">
          Modo de teste
        </p>
      )}

      <nav className="tabs" aria-label="Avaliações">
        <button type="button" className={tab === 'review' ? 'tab tab--active' : 'tab'} onClick={() => setTab('review')}>
          Para revisar
          {pending.length > 0 && <span className="tab__count">{pending.length}</span>}
        </button>
        <button type="button" className={tab === 'done' ? 'tab tab--active' : 'tab'} onClick={() => setTab('done')}>
          Revisadas
        </button>
      </nav>

      <main className="content">
        {!loaded ? null : tab === 'review' ? (
          <SwipeDeck
            reviews={pending}
            canUndo={history.length > 0}
            onDecide={(review, decision) => changeStatus(review, decision, { undoable: true })}
            onUndo={undo}
            onRefresh={refresh}
          />
        ) : (
          <ReviewedList reviews={reviewed} onChange={(review, status) => changeStatus(review, status, { undoable: false })} />
        )}
      </main>

      {toast && (
        <div key={toast.id} className={`toast${toast.error ? ' toast--error' : ''}`} role="status">
          <span>{toast.text}</span>
          {toast.undo && (
            <button type="button" onClick={undo}>
              Desfazer
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function Login({ backend }: { backend: AdminBackend }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function signIn() {
    setBusy(true);
    setError('');
    try {
      await backend.signIn();
    } catch (err) {
      setError(describeError(err, 'Não foi possível entrar. Tente de novo.'));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="screen screen--brand screen--center">
      <div className="login">
        <div className="login__mark" aria-hidden="true" />
        <h1>Avaliações do site</h1>
        <p>Entre com a sua conta Google para revisar o que as pessoas escreveram antes de aparecer no site.</p>
        <button type="button" className="pill pill--light" onClick={signIn} disabled={busy}>
          {backend.mode === 'local' ? 'Entrar no modo de teste' : busy ? 'Entrando…' : 'Entrar com Google'}
        </button>
        {error && <p className="login__error">{error}</p>}
      </div>
    </div>
  );
}
