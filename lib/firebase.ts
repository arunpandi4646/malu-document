import { initializeApp, getApps, getApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getStorage } from "firebase/storage"

const firebaseConfig = {
  apiKey:
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY ||
    "AIzaSyC0r7c9MR2CCuYH6BnfJnYIjnO9UuxFjE8",
  authDomain:
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ||
    "malu-document-70984.firebaseapp.com",
  projectId:
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ||
    "malu-document-70984",
  storageBucket:
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ||
    "malu-document-70984.firebasestorage.app",
  messagingSenderId:
    process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ||
    "818752830612",
  appId:
    process.env.NEXT_PUBLIC_FIREBASE_APP_ID ||
    "1:818752830612:web:386e9f8ed1197bba93c881",
  measurementId:
    process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID ||
    "G-33M15KY7D9"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig)
const auth = getAuth(app)
const storage = getStorage(app)

export { app, auth, storage }

