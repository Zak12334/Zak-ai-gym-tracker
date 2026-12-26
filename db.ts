// All database access lives here. Layout: users/{uid} is the profile,
// and each list is a subcollection underneath it.
import { collection, deleteDoc, doc, getDoc, getDocs, orderBy, query, setDoc, updateDoc } from 'firebase/firestore';
import { db } from './firebaseClient';

export type ListName = 'sessions' | 'food_logs' | 'water_logs' | 'saved_meals';

// Firestore only resolves a write once the server confirms it, which never happens
// with no signal. After a few seconds, treat it as queued: it syncs later.
const settle = (write: Promise<void>): Promise<void> =>
  Promise.race([write, new Promise<void>(resolve => setTimeout(resolve, 4000))]);

export const getProfile = async (uid: string): Promise<any | null> => {
  const snapshot = await getDoc(doc(db, 'users', uid));
  return snapshot.exists() ? { ...snapshot.data(), id: uid } : null;
};

export const createProfile = (uid: string, data: object) =>
  settle(setDoc(doc(db, 'users', uid), data));

export const updateProfile = (uid: string, changes: object) =>
  settle(updateDoc(doc(db, 'users', uid), changes as any));

export const listItems = async (uid: string, list: ListName, newestBy: string): Promise<any[]> => {
  const snapshot = await getDocs(query(collection(db, 'users', uid, list), orderBy(newestBy, 'desc')));
  return snapshot.docs.map(d => ({ ...d.data(), id: d.id }));
};

export const addItem = (uid: string, list: ListName, item: { id: string }) =>
  settle(setDoc(doc(db, 'users', uid, list, item.id), item));

export const updateItem = (uid: string, list: ListName, id: string, changes: object) =>
  settle(updateDoc(doc(db, 'users', uid, list, id), changes as any));

export const removeItem = (uid: string, list: ListName, id: string) =>
  settle(deleteDoc(doc(db, 'users', uid, list, id)));
