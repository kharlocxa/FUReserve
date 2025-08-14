import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, initializeAuth, getReactNativePersistence } from "firebase/auth";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyDESJFenzhPh-gdDW9gznIMZWSVi_k5BmY",
  authDomain: "fureserve.firebaseapp.com",
  databaseURL: "https://fureserve-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "fureserve",
  storageBucket: "fureserve.firebasestorage.app",
  messagingSenderId: "116426167510",
  appId: "1:116426167510:web:9cf3cc3f6a1c97b1f9e577",
  measurementId: "G-V4B0JYGXEY"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);


// Initialize Firebase Auth with AsyncStorage persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

export { db, auth }; // Export Firestore and Auth
export default app; // Export the app instance if needed
