import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyA5Hi_BwBy8pF89FeNI8n629h-F86kdAjg",
  authDomain: "nittet-reloaded.firebaseapp.com",
  projectId: "nittet-reloaded",
  storageBucket: "nittet-reloaded.firebasestorage.app",
  messagingSenderId: "583958703702",
  appId: "1:583958703702:web:383a9890dc14ffe559d5f7",
  measurementId: "G-EWPC8FPYNS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const storage = getStorage(app);

export const db = getFirestore(app);