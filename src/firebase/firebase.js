import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCm5Lk1pTB_yQuWciV6Ts_6uFSVTs7d96w",
  authDomain: "zapdaspromos-34096.firebaseapp.com",
  projectId: "zapdaspromos-34096",
  storageBucket: "zapdaspromos-34096.firebasestorage.app",
  messagingSenderId: "542885416999",
  appId: "1:542885416999:web:0097fedc8ebb14577c7e02"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

