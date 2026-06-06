// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBSyBI9w10XPAoFJHiPdaVqRKm8rKHLy6o",
  authDomain: "dashboard-d13ea.firebaseapp.com",
  projectId: "dashboard-d13ea",
  storageBucket: "dashboard-d13ea.firebasestorage.app",
  messagingSenderId: "239893297759",
  appId: "1:239893297759:web:7d7afdb43515ea83bc79ea",
  measurementId: "G-1KJPG930Y7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);