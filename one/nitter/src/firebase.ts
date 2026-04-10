import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyB9X3AsiLGXfb0RFRqAgSCvSMrvZe9BZ0g",
  authDomain: "nitter-reloaded.firebaseapp.com",
  projectId: "nitter-reloaded",
  storageBucket: "nitter-reloaded.firebasestorage.app",
  // nitter-reloaded.firebasestorage.app
  messagingSenderId: "532717634035",
  appId: "1:532717634035:web:a0153e0b04e5dd12431286"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const storage = getStorage(app);

export const db = getFirestore(app);