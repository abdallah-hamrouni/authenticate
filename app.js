import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
import { GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAsZAgyH6dg5_Cr0ZfhNUV9Fwq5DyCHqKo",
  authDomain: "anthenticate.firebaseapp.com",
  projectId: "anthenticate",
  storageBucket: "anthenticate.firebasestorage.app",
  messagingSenderId: "235545069893",
  appId: "1:235545069893:web:dc98bb2877ea6cc025d62c"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const loginForm = document.getElementById("login-form");

loginForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    alert("Connexion réussie : " + userCredential.user.email);
    window.location.href = "dashboard.html";
  } catch (error) {
    alert("Erreur : " + error.message);
  }
});

const registerForm = document.getElementById("register-form");

registerForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("register-email").value;
  const password = document.getElementById("register-password").value;

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    alert("Compte créé !");
    window.location.href = "dashboard.html";
  } catch (error) {
    alert("Erreur : " + error.message);
  }
});

const forgotForm = document.getElementById("forgot-password-form");

forgotForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("forgot-email").value;

  try {
    await sendPasswordResetEmail(auth, email);
    alert("Email de réinitialisation envoyé !");
  } catch (error) {
    alert("Erreur : " + error.message);
  }
});

onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("Utilisateur connecté :", user.email);
  } else {
    console.log("Utilisateur non connecté");
  }
});

const logoutBtn = document.getElementById("logout-button");

logoutBtn?.addEventListener("click", async () => {
  await signOut(auth);
  alert("Déconnecté !");
  window.location.href = "index.html";
});
const googleBtn = document.getElementById("google-login");

googleBtn?.addEventListener("click", async () => {
  const provider = new GoogleAuthProvider();

  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    alert("Connecté avec Google : " + user.email);

    window.location.href = "dashboard.html";
  } catch (error) {
    alert("Erreur Google : " + error.message);
  }
});