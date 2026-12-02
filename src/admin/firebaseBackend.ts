import {
  GoogleAuthProvider,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
} from 'firebase/auth';
import { collection, doc, getDocs, serverTimestamp, updateDoc } from 'firebase/firestore';
import { app, db } from '../lib/firebase';
import { REVIEWS_COLLECTION, toReview } from '../reviews/firestore';
import { byNewest } from '../reviews/types';
import type { AdminBackend } from './backend';

const auth = getAuth(app);
auth.languageCode = 'pt-BR';

export const firebaseBackend: AdminBackend = {
  mode: 'firebase',

  onAuthChange(callback) {
    return onAuthStateChanged(auth, (user) =>
      callback(
        user?.email
          ? { email: user.email, name: user.displayName ?? user.email, photoURL: user.photoURL ?? undefined }
          : null,
      ),
    );
  },

  async signIn() {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      const code = (error as { code?: string }).code;
      if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
        await signInWithRedirect(auth, provider);
        return;
      }
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return;
      throw error;
    }
  },

  async signOut() {
    await signOut(auth);
  },

  async listAll() {
    const snapshot = await getDocs(collection(db, REVIEWS_COLLECTION));
    return snapshot.docs.map(toReview).sort(byNewest);
  },

  async setStatus(id, status) {
    await updateDoc(doc(db, REVIEWS_COLLECTION, id), { status, reviewedAt: serverTimestamp() });
  },
};
