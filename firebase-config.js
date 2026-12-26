// firebase-config.js — EduNovaOne
// Configuración centralizada del proyecto edunovaone-24593
// Importar desde cualquier módulo con:
//   import { app, auth, db } from './firebase-config.js';

import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth }      from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey:            "AIzaSyD_qJpWro8FU-rKknATXTYY9TK_tZ3t4Qc",
  authDomain:        "edunovaone-24593.firebaseapp.com",
  projectId:         "edunovaone-24593",
  storageBucket:     "edunovaone-24593.firebasestorage.app",
  messagingSenderId: "461700169783",
  appId:             "1:461700169783:web:f0ec55d2db7974dddbbfb2",
  measurementId:     "G-W3K2103X7M"
};

export const app  = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db   = getFirestore(app);
