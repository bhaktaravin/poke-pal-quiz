import { initializeApp } from "firebase/app";

// ─── YOUR Firebase config ────────────────────────────────────────────────────
// 1. Go to https://console.firebase.google.com
// 2. Create a new project (or use an existing one)
// 3. Add a Web app, copy the config object below and replace these values
// ─────────────────────────────────────────────────────────────────────────────
const firebaseConfig = {
  apiKey: "AIzaSyCjhKeTmGWO8c2_qvfiJVdknmp-HF5mgNI",
  authDomain: "pokemonquiz-8b62f.firebaseapp.com",
  projectId: "pokemonquiz-8b62f",
  storageBucket: "pokemonquiz-8b62f.firebasestorage.app",
  messagingSenderId: "473235349093",
  appId: "1:473235349093:web:6c8bf061580415ab2f308c",
  measurementId: "G-17ZL615LNM"
};

const app = initializeApp(firebaseConfig);

export { app };