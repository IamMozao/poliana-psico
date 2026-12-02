import { readLocalReviews, writeLocalReviews } from '../reviews/localRepository';
import { byNewest } from '../reviews/types';
import type { AdminBackend, AdminUser } from './backend';

const testUser: AdminUser = { email: 'teste@local', name: 'Modo de teste' };
const SESSION_KEY = 'poliana-psico:admin-test-session';

const listeners = new Set<(user: AdminUser | null) => void>();

function signedIn() {
  try {
    return localStorage.getItem(SESSION_KEY) !== 'out';
  } catch {
    return true;
  }
}

function setSignedIn(value: boolean) {
  try {
    localStorage.setItem(SESSION_KEY, value ? 'in' : 'out');
  } catch {
  }
  listeners.forEach((cb) => cb(value ? testUser : null));
}

export const localBackend: AdminBackend = {
  mode: 'local',

  onAuthChange(callback) {
    listeners.add(callback);
    callback(signedIn() ? testUser : null);
    return () => listeners.delete(callback);
  },

  async signIn() {
    setSignedIn(true);
  },

  async signOut() {
    setSignedIn(false);
  },

  async listAll() {
    return readLocalReviews().sort(byNewest);
  },

  async setStatus(id, status) {
    writeLocalReviews(readLocalReviews().map((r) => (r.id === id ? { ...r, status } : r)));
  },
};
