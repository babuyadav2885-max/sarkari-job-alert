
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD3-fiIDWIADUdJYv0W7r-V2_owWp_eYDE",
  authDomain: "sarkari-job-alert-439f0.firebaseapp.com",
  projectId: "sarkari-job-alert-439f0",
  storageBucket: "sarkari-job-alert-439f0.firebasestorage.app",
  messagingSenderId: "750039104047",
  appId: "1:750039104047:web:2811faa11c63d4c2b8e4da",
  measurementId: "G-0EQ8S5BW0S"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
