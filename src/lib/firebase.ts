import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// La config web de Firebase es pública (la seguridad está en firestore.rules),
// así que va como valor por defecto. Las variables de entorno la pisan si existen.
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyDKKE1Hi8UTpdruicWVP5QFWRAjW7Iek7A",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "invitacion-alma-f1158.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "invitacion-alma-f1158",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "invitacion-alma-f1158.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "77294982947",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:77294982947:web:cbf0216839d3ce0756de96",
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
