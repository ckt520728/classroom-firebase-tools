import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD-Mmjwmi2Rc13aGx6nNmq9XWOujgyOKl0",
  authDomain: "teachers-study.firebaseapp.com",
  projectId: "teachers-study",
  storageBucket: "teachers-study.firebasestorage.app",
  messagingSenderId: "914262628141",
  appId: "1:914262628141:web:89edaf38b4140c2581a5a4",
  measurementId: "G-0N1SPG3ZGH"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
