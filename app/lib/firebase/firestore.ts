import {
  doc,
  setDoc,
  getDoc,
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "./client";
import { UserProfile, Trip, SearchHistoryEntry, FavoriteEntry } from "../../types";

// --- User Profile ---
export async function createUserProfile(uid: string, name: string, email: string) {
  await setDoc(doc(db, "users", uid), {
    name,
    email,
    createdAt: serverTimestamp(),
  });
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? (snap.data() as UserProfile) : null;
}

// --- Trips ---
export async function addTrip(uid: string, trip: Omit<Trip, "id" | "createdAt">) {
  const ref = await addDoc(collection(db, "users", uid, "trips"), {
    ...trip,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function getTrips(uid: string): Promise<Trip[]> {
  const q = query(collection(db, "users", uid, "trips"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Trip));
}

// --- Search History ---
export async function addSearchHistory(
  uid: string,
  entry: Omit<SearchHistoryEntry, "id" | "searchedAt">
) {
  await addDoc(collection(db, "users", uid, "searchHistory"), {
    ...entry,
    searchedAt: serverTimestamp(),
  });
}

export async function getSearchHistory(uid: string): Promise<SearchHistoryEntry[]> {
  const q = query(
    collection(db, "users", uid, "searchHistory"),
    orderBy("searchedAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as SearchHistoryEntry));
}

// --- Favorites ---
export async function addFavorite(uid: string, favorite: Omit<FavoriteEntry, "id" | "savedAt">) {
  await addDoc(collection(db, "users", uid, "favorites"), {
    ...favorite,
    savedAt: serverTimestamp(),
  });
}

export async function getFavorites(uid: string): Promise<FavoriteEntry[]> {
  const q = query(collection(db, "users", uid, "favorites"), orderBy("savedAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as FavoriteEntry));
}