import { isFirebaseConfigured } from '../firebaseConfig';
import type { Review, ReviewStatus } from '../reviews/types';

export interface AdminUser {
  email: string;
  name: string;
  photoURL?: string;
}

export interface AdminBackend {
  mode: 'firebase' | 'local';
  onAuthChange(callback: (user: AdminUser | null) => void): () => void;
  signIn(): Promise<void>;
  signOut(): Promise<void>;
  listAll(): Promise<Review[]>;
  setStatus(id: string, status: ReviewStatus): Promise<void>;
}

export function loadBackend(): Promise<AdminBackend> {
  return isFirebaseConfigured
    ? import('./firebaseBackend').then((m) => m.firebaseBackend)
    : import('./localBackend').then((m) => m.localBackend);
}
