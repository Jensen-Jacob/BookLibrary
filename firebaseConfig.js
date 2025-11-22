// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyANxqPUbXlo8mOdItRMy9wwiQtASvsUK5A",
  authDomain: "booklibrary-779d8.firebaseapp.com",
  projectId: "booklibrary-779d8",
  storageBucket: "booklibrary-779d8.firebasestorage.app",
  messagingSenderId: "829745515306",
  appId: "1:829745515306:web:1958daed6ba531824e2c53"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);