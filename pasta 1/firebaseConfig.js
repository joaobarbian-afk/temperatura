// firebaseConfig.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.1.3/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/9.1.3/firebase-database.js";

// Configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCEuMkAktl3pMWg8XxmxmbaRqeh6ylRY70",
  authDomain: "projeto-31-03-2026.firebaseapp.com",
  databaseURL: "https://projeto-31-03-2026-default-rtdb.firebaseio.com",
  projectId: "projeto-31-03-2026",
  storageBucket: "projeto-31-03-2026.firebasestorage.app",
  messagingSenderId: "624592330826",
  appId: "1:624592330826:web:565789da575ab8b09a86b3"
};

// Inicialização do Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Exporta apenas o banco de dados
export { database };