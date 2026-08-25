import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA3sHOOhsoq6R9FOibAQ9VdDok6xB2SGQU",
  authDomain: "aa-store-22419.firebaseapp.com",
  projectId: "aa-store-22419",
  storageBucket: "aa-store-22419.firebasestorage.app",
  messagingSenderId: "142081749438",
  appId: "1:142081749438:web:bf8d45e302d7ccde6349ef",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const auth = getAuth(app);

export default app;