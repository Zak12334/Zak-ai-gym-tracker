import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { initializeFirestore, persistentLocalCache } from 'firebase/firestore';

const env = (import.meta as any).env;

if (!env.VITE_FIREBASE_API_KEY || !env.VITE_FIREBASE_PROJECT_ID) {
  console.warn('Firebase is not configured. Add the VITE_FIREBASE_* variables (see README).');
}

// Placeholders let the app boot without configuration; requests then fail visibly.
const app = initializeApp({
  apiKey: env.VITE_FIREBASE_API_KEY || 'missing-api-key',
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || 'missing.firebaseapp.com',
  projectId: env.VITE_FIREBASE_PROJECT_ID || 'missing-project',
  appId: env.VITE_FIREBASE_APP_ID || 'missing-app-id',
});

export const auth = getAuth(app);

// The local cache keeps data readable and queues writes when there is no signal.
export const db = initializeFirestore(app, {
  localCache: persistentLocalCache(),
  ignoreUndefinedProperties: true,
});
