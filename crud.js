import { database } from "./firebaseConfig.js";
import {
  ref,
  push,
  set,
  get,
  update,
  remove
} from "https://www.gstatic.com/firebasejs/9.22.1/firebase-database.js";

const tempRef = ref(database, "temperaturas");

// CREATE
export async function salvarTemperatura(valor) {
  const novo = push(tempRef);

  await set(novo, {
    valor: valor,
    timestamp: Date.now()
  });
}

// READ
export async function buscarTemperaturas() {
  const snapshot = await get(tempRef);
  return snapshot.exists() ? snapshot.val() : {};
}

// UPDATE
export async function editarTemperatura(id, novoValor) {
  const itemRef = ref(database, temperaturas/$(id));

  await update(itemRef, {
    valor: novoValor
  });
}

// DELETE
export async function excluirTemperatura(id) {
  const itemRef = ref(database, temperaturas/$(id));
  await remove(itemRef);
}