import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'
import { getAuth } from 'firebase/auth'

// TODO: Replace these placeholder values with your actual Firebase project configuration
// Get your config from: Firebase Console > Project Settings > General > Your apps > Web app

const firebaseConfig = {
  apiKey: "AIzaSyA-geWhx6phG3za-h47sqTZGsoNwTHe4R8",
  authDomain: "team-finder-bfbbf.firebaseapp.com",
  projectId: "team-finder-bfbbf",
  storageBucket: "team-finder-bfbbf.firebasestorage.app",
  messagingSenderId: "541716075434",
  appId: "1:541716075434:web:f0e53f1295bfa6504111d3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize services
const db = getFirestore(app)
const storage = getStorage(app)
const auth = getAuth(app)

export { app, db, storage, auth }
