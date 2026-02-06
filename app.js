import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDfwOMvgcKIrNNjdlA4Dk6QrGn2dV7OQBM",
  authDomain: "todo-app-73a5e.firebaseapp.com",
  databaseURL: "https://todo-app-73a5e-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "todo-app-73a5e",
  storageBucket: "todo-app-73a5e.firebasestorage.app",
  messagingSenderId: "621739440753",
  appId: "1:621739440753:web:aa2e915763ddd8b03379d0"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);