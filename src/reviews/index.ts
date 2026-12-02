import { isFirebaseConfigured } from '../firebaseConfig';
import { localRepository } from './localRepository';
import type { ReviewsRepository } from './types';

function lazyFirestore(): ReviewsRepository {
  let loading: Promise<ReviewsRepository> | undefined;
  const get = () => (loading ??= import('./firestoreRepository').then((m) => m.firestoreRepository));
  return {
    list: async () => (await get()).list(),
    submit: async (review) => (await get()).submit(review),
  };
}

export const reviewsRepository: ReviewsRepository = isFirebaseConfigured ? lazyFirestore() : localRepository;

export * from './types';
