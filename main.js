import {
  salvarTemperatura,
  buscarTemperaturas,
  editarTemperatura,
  excluirTemperatura
} from "./crud.js";

const lista = document.getElementById("lista");
const tempAtual = document.getElementById("tempAtual");
const btnEnviar = document.getElementById("btnEnviar");

let grafico;

// gerar temperatura fake
function gerarTemperatura() {
  return (Math.random() * 15 + 20).toFixed(1);
}

// envio automático
setInterval(async () => {
  const temp = Number(gerarTemperatura());
  await salvarTemperatura(temp);
}, 5000);

// botão manual
btnEnviar.addEventListener("click", async () => {
  const input = document.getElementById("tempManual");
  const valor = Number(input.value);

  if (!valor) return alert("Digite uma temperatura válida");

  await salvarTemperatura(valor);
  input.value = "";
});

// 🔥 render com botões
function renderItem(id, valor, hora) {
  const li = document.createElement("li");

  li.innerHTML = `
    ${valor} °C - ${hora}
    <button onclick="editar('${id}', ${valor})">✏️</button>
    <button onclick="excluir('${id}')">🗑️</button>
  `;

  lista.appendChild(li);
}

// 🔥 funções globais (necessário pro onclick funcionar)
window.editar = async (id, valorAtual) => {
  const novo = prompt("Nova temperatura:", valorAtual);

  if (novo === null) return;

  const numero = Number(novo);
  if (!numero) return alert("Valor inválido");

  await editarTemperatura(id, numero);
};

window.excluir = async (id) => {
  if (confirm("Deseja excluir?")) {
    await excluirTemperatura(id);
  }
};

// gráfico
function gerarGrafico(labels, dados) {
  const canvas = document.getElementById("graficoTemp");

  if (!canvas) return;

  if (grafico) grafico.destroy();

  grafico = new Chart(canvas, {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: "Temperatura (°C)",
        data: dados,
        borderWidth: 2,
        tension: 0.4,
        fill: true
      }]
    }
  });
}

// atualizar tela
async function atualizarLista() {
  const dados = await buscarTemperaturas();

  lista.innerHTML = "";

  let labels = [];
  let valores = [];

  if (!dados) {
    gerarGrafico([], []);
    return;
  }

  for (let id in dados) {
    const item = dados[id];
    const hora = new Date(item.timestamp).toLocaleTimeString();

    renderItem(id, item.valor, hora);

    labels.push(hora);
    valores.push(item.valor);
  }

  labels = labels.slice(-10);
  valores = valores.slice(-10);

  if (valores.length > 0) {
    tempAtual.innerText = valores[valores.length - 1] + " °C";
  }

  gerarGrafico(labels, valores);
}

setInterval(atualizarLista, 5000);
window.addEventListener("load", atualizarLista);