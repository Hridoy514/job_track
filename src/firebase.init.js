import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCgwioge-aggC5Klro8FYJwpJodYvB5_Wc",
  authDomain: "jobtrack-76578.firebaseapp.com",
  projectId: "jobtrack-76578",
  storageBucket: "jobtrack-76578.firebasestorage.app",
  messagingSenderId: "898294756715",
  appId: "1:898294756715:web:7427d214b17049b903c82e"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
