import { enviarTemperatura } from "./crud.js";

// gera temperatura entre 20 e 35
function gerarTemp() {
  return (Math.random() * 15 + 20).toFixed(1);
}

// envia a cada 5 segundos
setInterval(async () => {
  const temp = Number(gerarTemp());

  await enviarTemperatura(temp);

  console.log("Temp enviada:", temp);
}, 5000);

