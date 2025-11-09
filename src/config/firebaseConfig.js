// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
    apiKey: "AIzaSyBbJGrPL-EZMjieME-Vp_EHZeo-IaM_xaI",
    authDomain: "e-shop-363e7.firebaseapp.com",
    databaseURL: "https://e-shop-363e7-default-rtdb.firebaseio.com",
    projectId: "e-shop-363e7",
    storageBucket: "e-shop-363e7.firebasestorage.app",
    messagingSenderId: "188209762115",
    appId: "1:188209762115:web:0495e2973167c75d6ca9f6",
    measurementId: "G-V7J8R9DG1B"
};

// ✅ initialize the app
const app = initializeApp(firebaseConfig);

// ✅ getAuth must be passed the app instance
export const auth = getAuth(app);
export const database = getDatabase(app);
export default app;
