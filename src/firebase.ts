// Firebase configuration — sirf yahan se initialize hota hai,
// baaki poori app isi file ko import karti hai (no repetition).
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
  signOut,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDaZX6vzSkvbqr3DkfF7_7MF7dsiyf58zM",
  authDomain: "polling-app-8c08a.firebaseapp.com",
  projectId: "polling-app-8c08a",
  storageBucket: "polling-app-8c08a.firebasestorage.app",
  messagingSenderId: "680566545297",
  appId: "1:680566545297:web:e354aff16b7abcae039830",
  measurementId: "G-LKY9014HYB"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

// Auth helper functions — components inhi ko call karenge,
// taake firebase ki calls har jagah repeat na hon.
export const signupWithEmail = async (
  name: string,
  email: string,
  password: string
) => {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(cred.user, { displayName: name });
  return cred.user;
};

export const loginWithEmail = async (email: string, password: string) => {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
};

export const loginWithGoogle = async () => {
  const cred = await signInWithPopup(auth, googleProvider);
  return cred.user;
};

export const logout = async () => {
  await signOut(auth);
};
