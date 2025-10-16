// js/auth.js
import { auth, provider } from "./firebase-config.js";
import { 
  signInWithEmailAndPassword,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

// LOGIN DENGAN EMAIL & PASSWORD
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      alert(`Selamat datang, ${user.email}!`);
      window.location.href = "home.html";
    } catch (error) {
      alert("Login gagal: " + error.message);
    }
  });
}

// LOGIN DENGAN GOOGLE
const googleLoginBtn = document.getElementById("googleLogin");
if (googleLoginBtn) {
  googleLoginBtn.addEventListener("click", async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      alert(`Login Google berhasil, selamat datang ${user.displayName}!`);
      window.location.href = "home.html";
    } catch (error) {
      alert("Login Google gagal: " + error.message);
    }
  });
}
