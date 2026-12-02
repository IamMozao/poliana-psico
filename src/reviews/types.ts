export type ReviewStatus = 'pending' | 'approved' | 'rejected';

export interface Review {
  id: string;
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  createdAt: string;
  status: ReviewStatus;
}

export type NewReview = Pick<Review, 'name' | 'rating' | 'text'>;

export interface ReviewsRepository {
  list(): Promise<Review[]>;
  submit(review: NewReview): Promise<void>;
}

export const REVIEW_LIMITS = {
  nameMax: 40,
  textMin: 10,
  textMax: 600,
};

export const byNewest = (a: Review, b: Review) => b.createdAt.localeCompare(a.createdAt);
