// تسجيل الدخول بالإيميل + حفظ التقدم في الحساب (Firebase)
// لا تعدّل هذا الملف. الإعدادات في config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut, sendPasswordResetEmail, updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const app = initializeApp(CONFIG.firebase);
const auth = getAuth(app);
let db = null;
try { db = getFirestore(app); } catch (e) {}

function errKey(e) {
  const c = (e && e.code) || "";
  if (c.includes("email-already-in-use")) return "emailUsed";
  if (c.includes("weak-password")) return "weakPass";
  if (c.includes("invalid-email")) return "badEmail";
  return "authErr";
}

window.Auth = {
  ready: true,
  user: null,
  async signUp(name, email, pass) {
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, pass);
      if (name) await updateProfile(cred.user, { displayName: name });
      window.App.onUser(cred.user);
      return null;
    } catch (e) { return errKey(e); }
  },
  async signIn(email, pass) {
    try { await signInWithEmailAndPassword(auth, email, pass); return null; }
    catch (e) { return errKey(e); }
  },
  async reset(email) {
    try { await sendPasswordResetEmail(auth, email); return null; }
    catch (e) { return errKey(e); }
  },
  async signOut() { await signOut(auth); },
  async loadProgress(uid) {
    if (!db) return null;
    try {
      const snap = await getDoc(doc(db, "users", uid));
      return snap.exists() ? snap.data().progress || null : null;
    } catch (e) { return null; }
  },
  async saveProgress(uid, progress) {
    if (!db) return;
    try { await setDoc(doc(db, "users", uid), { progress, updated: Date.now() }, { merge: true }); }
    catch (e) {}
  }
};

onAuthStateChanged(auth, user => {
  window.Auth.user = user;
  window.App.onUser(user);
});
