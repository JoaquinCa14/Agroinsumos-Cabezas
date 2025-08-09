import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAV49NgPU2293jnTaQesvNNsBUdlWeBss0",
  authDomain: "agroinsumos-cabezas.firebaseapp.com",
  projectId: "agroinsumos-cabezas",
  storageBucket: "agroinsumos-cabezas.firebasestorage.app",
  messagingSenderId: "1098211329723",
  appId: "1:1098211329723:web:61f71eac38e4b4bfa10b9e",
  measurementId: "G-N0D6WPX1YB"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);