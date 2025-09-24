// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";

// import { getAnalytics } from "firebase/analytics";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBKf0sQIJ4Vc7N6POnIl3WHYDi8ZLwLsvI",
  authDomain: "psspl-booking.firebaseapp.com",
  projectId: "psspl-booking",
  storageBucket: "psspl-booking.appspot.com", // ✅ fixed domain (.app → .appspot.com)
  messagingSenderId: "658653991396",
  appId: "1:658653991396:web:0d855622685d34fd19b7f1",
  measurementId: "G-NJQJVHGYW9", // optional, not used in RN
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Auth with persistence for React Native
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// ✅ Firestore
export const db = getFirestore(app);


// const analytics = getAnalytics(app);
