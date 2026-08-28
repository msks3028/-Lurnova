import { initializeApp } from "firebase/app";
import {
  getAuth,
  setPersistence,
  browserLocalPersistence,
  GoogleAuthProvider,
  onAuthStateChanged as firebaseOnAuthStateChanged,
  signInWithPopup as firebaseSignInWithPopup,
  signInWithEmailAndPassword as firebaseSignInWithEmailAndPassword,
  createUserWithEmailAndPassword as firebaseCreateUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile as firebaseUpdateProfile,
  sendPasswordResetEmail as firebaseSendPasswordResetEmail,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

/*
 * Lurnova Firebase configuration.
 * Firebase Web API keys are public identifiers; security is enforced by
 * Firebase Authentication + Firestore/Storage Security Rules.
 *
 * This configuration is intentionally self-contained so the project starts
 * correctly after a fresh download without requiring a .env file.
 */
const firebaseConfig = {
  apiKey: "AIzaSyAUAl8zBcZTi_hC3JeGXcMoWXc3ew0A6Mc",
  authDomain: "lurnova-bd661.firebaseapp.com",
  projectId: "lurnova-bd661",
  storageBucket: "lurnova-bd661.firebasestorage.app",
  messagingSenderId: "952868719393",
  appId: "1:952868719393:web:5e329dbf2727e0aed94c60",
  measurementId: "G-779138ZCW5",
};

const app = initializeApp(firebaseConfig);

export const firebaseAuth = getAuth(app);
// Keep the Firebase session across reloads/browser restarts.
// This is explicit so a fresh copy of the project behaves consistently.
setPersistence(firebaseAuth, browserLocalPersistence).catch((error) => {
  console.warn("Firebase auth persistence setup failed:", error?.message || error);
});
export const firebaseDb = getFirestore(app);
export const firebaseStorage = getStorage(app);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

/*
 * Separate provider used only when the teacher explicitly chooses Google Drive
 * upload. The Drive scope is requested only for that action.
 */
export const googleDriveProvider = new GoogleAuthProvider();
googleDriveProvider.addScope("https://www.googleapis.com/auth/drive.file");
googleDriveProvider.setCustomParameters({ prompt: "consent" });

export const onAuthStateChanged = firebaseOnAuthStateChanged;

export async function signInWithPopup(auth, provider) {
  return firebaseSignInWithPopup(auth, provider);
}

export async function signInWithEmailAndPassword(auth, email, password) {
  return firebaseSignInWithEmailAndPassword(auth, email, password);
}

export async function createUserWithEmailAndPassword(auth, email, password) {
  return firebaseCreateUserWithEmailAndPassword(auth, email, password);
}

export async function signOut(auth) {
  return firebaseSignOut(auth);
}

export async function updateProfile(user, data) {
  return firebaseUpdateProfile(user, data);
}

export async function sendPasswordResetEmail(auth, email) {
  return firebaseSendPasswordResetEmail(auth, email);
}

export { GoogleAuthProvider };
