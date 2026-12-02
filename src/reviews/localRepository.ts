import { byNewest, type NewReview, type Review, type ReviewsRepository } from './types';

const KEY = 'poliana-psico:reviews';

export function readLocalReviews(): Review[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Review[]) : [];
  } catch {
    return [];
  }
}

export function writeLocalReviews(reviews: Review[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(reviews));
  } catch {
  }
}

export const localRepository: ReviewsRepository = {
  async list() {
    const showPending = import.meta.env.DEV;
    return readLocalReviews()
      .filter((r) => r.status === 'approved' || (showPending && r.status === 'pending'))
      .sort(byNewest);
  },

  async submit(input: NewReview) {
    const review: Review = {
      ...input,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    writeLocalReviews([review, ...readLocalReviews()]);
  },
};
