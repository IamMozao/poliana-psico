import { type DocumentData, type QueryDocumentSnapshot, Timestamp } from 'firebase/firestore';
import type { Review } from './types';

export const REVIEWS_COLLECTION = 'reviews';

export function toReview(snap: QueryDocumentSnapshot<DocumentData>): Review {
  const data = snap.data();
  const createdAt =
    data.createdAt instanceof Timestamp ? data.createdAt.toDate().toISOString() : new Date().toISOString();
  return {
    id: snap.id,
    name: typeof data.name === 'string' ? data.name : '',
    rating: data.rating,
    text: typeof data.text === 'string' ? data.text : '',
    createdAt,
    status: data.status,
  };
}
