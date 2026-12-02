import { addDoc, collection, getDocs, query, serverTimestamp, where } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { REVIEWS_COLLECTION, toReview } from './firestore';
import { byNewest, type NewReview, type ReviewsRepository } from './types';

export const firestoreRepository: ReviewsRepository = {
  async list() {
    const q = query(collection(db, REVIEWS_COLLECTION), where('status', '==', 'approved'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(toReview).sort(byNewest);
  },

  async submit(review: NewReview) {
    await addDoc(collection(db, REVIEWS_COLLECTION), {
      name: review.name,
      rating: review.rating,
      text: review.text,
      status: 'pending',
      createdAt: serverTimestamp(),
    });
  },
};
