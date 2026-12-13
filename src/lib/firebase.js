import { initializeApp, getApps } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyBDHP120ZsVgmHACluxtr_6KM9tWGkP7YY',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'website-bb9d8.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'website-bb9d8',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'website-bb9d8.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '105923101914',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:105923101914:web:9f864b019f8d1cac22d1e3',
}

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId
)

// Authorized Editor emails (also enforced server-side in Firestore Security Rules)
const extraAdmins = (import.meta.env.VITE_ADMIN_EMAILS || '')
  .split(',')
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean)

export const ADMIN_EMAILS = Array.from(
  new Set(['drrajesh81pathak@gmail.com', ...extraAdmins])
)

export function isAuthorizedEditor(user) {
  if (!user || !user.email) return false
  return ADMIN_EMAILS.includes(user.email.toLowerCase())
}

const app = isFirebaseConfigured
  ? getApps().length
    ? getApps()[0]
    : initializeApp(firebaseConfig)
  : null

export const auth = app ? getAuth(app) : null
export const db = app ? getFirestore(app) : null
export const googleProvider = new GoogleAuthProvider()
googleProvider.setCustomParameters({ prompt: 'select_account' })
