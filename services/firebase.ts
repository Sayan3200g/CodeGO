import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAAV8q3HUPeN8xGrR5IEyrcO5yjHtludW4",
  authDomain: "my-project-a6b0e.firebaseapp.com",
  projectId: "my-project-a6b0e",
  storageBucket: "my-project-a6b0e.firebasestorage.app",
  messagingSenderId: "940608206730",
  appId: "1:940608206730:web:10d196a5c05ea3e8a63a73",
  measurementId: "G-MJLY83YB3R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { app, auth, analytics, db };