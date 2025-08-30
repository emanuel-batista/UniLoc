// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, initializeAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getReactNativePersistence } from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDviUSj5sqnmuclPnt6rKYE5RIe63ecbLk",
  authDomain: "un1l0c.firebaseapp.com",
  projectId: "un1l0c",
  storageBucket: "un1l0c.firebasestorage.app",
  messagingSenderId: "670542305627",
  appId: "1:670542305627:web:169a865261b7cd7a26e27e",
  measurementId: "G-N33Y1XYZXJ",
  databaseURL: "https://un1l0c-default-rtdb.firebaseio.com/" // Add your Realtime Database URL
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Auth with AsyncStorage persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

// Initialize Realtime Database
const database = getDatabase(app);

export { auth, database };