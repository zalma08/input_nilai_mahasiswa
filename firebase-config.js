// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDixm8ho25TK2L8rh_Trpj0bPg1zFycPtI",
  authDomain: "mahasiswa-33310.firebaseapp.com",
  projectId: "mahasiswa-33310",
  storageBucket: "mahasiswa-33310.firebasestorage.app",
  messagingSenderId: "336206139727",
  appId: "1:336206139727:web:3ce38fe51f6ea0dce7353a",
  measurementId: "G-CHN3V86VJH"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
