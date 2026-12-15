// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

export const firebaseConfig = {
    apiKey: "AIzaSyA13DkwxQPbznhjz6k02w7XP88JCn3-EVI",
    authDomain: "equipe-gaditas.firebaseapp.com",
    projectId: "equipe-gaditas",
    storageBucket: "equipe-gaditas.firebasestorage.app",
    messagingSenderId: "228465556497",
    appId: "1:228465556497:web:fa02a4db17759d8e5b45b0"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);