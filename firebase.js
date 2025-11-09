// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBuVOZ-sHxqpq6Sp-HnU6ed9w85eEA6NYA",
  authDomain: "joystick-app-66a96.firebaseapp.com",
  projectId: "joystick-app-66a96",
  storageBucket: "joystick-app-66a96.firebasestorage.app",
  messagingSenderId: "20767056537",
  appId: "1:20767056537:web:cbc27abb36fc4128a4ce08"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);