import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js';
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js';

const firebaseConfig = {
  apiKey: 'AIzaSyD9vlpWvJnb6Sm7EfdykYfLLZTehJp6Ums',
  authDomain: 'econorte-prueba.firebaseapp.com',
  projectId: 'econorte-prueba',
  storageBucket: 'econorte-prueba.appspot.com',
  messagingSenderId: '241633452565',
  appId: '1:241633452565:web:5b873be6e2ebbbea85e41c'
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
window.firebaseLogin = (e,p)=>signInWithEmailAndPassword(auth,e,p);
window.firebaseRegister = (e,p)=>createUserWithEmailAndPassword(auth,e,p);
window.firebaseLogout = ()=>signOut(auth);
