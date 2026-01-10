import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For a graduation project, it's okay to have these here,
// but normally you'd use process.env.NEXT_PUBLIC_...
const firebaseConfig = {
  apiKey: "AIzaSyBbcUi02rCzwZOVY3uRloGKk21-fC7IFDk",
  authDomain: "sia-project-2458a.firebaseapp.com",
  projectId: "sia-project-2458a",
  storageBucket: "sia-project-2458a.firebasestorage.app",
  messagingSenderId: "415064406442",
  appId: "1:415064406442:web:c1550b2aad4d331b8b53d3",
  measurementId: "G-4F3VZ10MX1"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

let analytics;
if (typeof window !== "undefined") {
  import("firebase/analytics").then(({ getAnalytics }) => {
    analytics = getAnalytics(app);
  });
}

export { app, auth, analytics };
