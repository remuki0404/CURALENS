// Firebase Configuration
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyCtHn85E1eFQATe7NtsjWqKoj8c8h2u-Zo",
    authDomain: "curalens-48bc9.firebaseapp.com",
    projectId: "curalens-48bc9",
    storageBucket: "curalens-48bc9.firebasestorage.app",
    messagingSenderId: "1074759300969",
    appId: "1:1074759300969:web:6152aeec5aff9a8b386ff8",
    measurementId: "G-HNBGVCBE26"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
export default app;
