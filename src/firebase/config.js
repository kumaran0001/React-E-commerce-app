import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// TODO: Replace these placeholder values with your actual Firebase project
// configuration. You can find these in the Firebase Console:
// Project Settings -> General -> Your apps -> SDK setup and configuration.
const firebaseConfig = {
  apiKey: "AIzaSyB5E5fVgLFkBDkaFZ_FQt97Vxml0rBAyeg",
  authDomain: "my-ecommerce-app-7e5d3.firebaseapp.com",
  projectId: "my-ecommerce-app-7e5d3",
  storageBucket: "my-ecommerce-app-7e5d3.firebasestorage.app",
  messagingSenderId: "1082295637531",
  appId: "1:1082295637531:web:b49b9c4c96fddbf5618abe"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export default app;