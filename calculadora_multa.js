/**
 * Calcula a velocidade de um veículo e determina se será multado
 * @param {number} espaco - Distância percorrida em metros
 * @param {number} tempo - Tempo gasto em segundos
 * @param {number} limiteVelocidade - Limite de velocidade em km/h
 * @returns {object} Objeto com informações sobre velocidade e multa
 */
function verificarMulta(espaco, tempo, limiteVelocidade) {
  // Validação dos parâmetros
  if (espaco <= 0 || tempo <= 0 || limiteVelocidade <= 0) {
    throw new Error("Todos os valores devem ser positivos");
  }

  // Calcula velocidade em m/s
  const velocidadeMS = espaco / tempo;

  // Converte para km/h (multiplica por 3.6)
  const velocidadeKMH = velocidadeMS * 3.6;

  // Verifica se excedeu o limite (considera margem de tolerância)
  const excesso = velocidadeKMH - limiteVelocidade;
  const seraMultado = excesso > 0;

  // Determina o tipo de multa baseado no excesso
  let tipoMulta = null;
  let valorMulta = 0;

  if (seraMultado) {
    const percentualExcesso = (excesso / limiteVelocidade) * 100;

    if (percentualExcesso <= 20) {
      tipoMulta = "Leve";
      valorMulta = 130.16; // Valor base para multa leve
    } else if (percentualExcesso <= 50) {
      tipoMulta = "Grave";
      valorMulta = 195.23; // Valor base para multa grave
    } else {
      tipoMulta = "Gravíssima";
      valorMulta = 880.41; // Valor base para multa gravíssima
    }
  }

  return {
    velocidadeCalculada: Math.round(velocidadeKMH * 100) / 100, // Arredonda para 2 casas decimais
    limiteVelocidade: limiteVelocidade,
    excesso: seraMultado ? Math.round(excesso * 100) / 100 : 0,
    seraMultado: seraMultado,
    tipoMulta: tipoMulta,
    valorMulta: valorMulta,
    percentualExcesso: seraMultado
      ? Math.round((excesso / limiteVelocidade) * 100 * 100) / 100
      : 0,
  };
}

// Função auxiliar para exibir o resultado de forma formatada
function exibirResultado(resultado) {
  console.log("=== RESULTADO DA VERIFICAÇÃO ===");
  console.log(`Velocidade calculada: ${resultado.velocidadeCalculada} km/h`);
  console.log(`Limite de velocidade: ${resultado.limiteVelocidade} km/h`);

  if (resultado.seraMultado) {
    console.log(`❌ VEÍCULO SERÁ MULTADO!`);
    console.log(
      `Excesso de velocidade: ${resultado.excesso} km/h (${resultado.percentualExcesso}%)`
    );
    console.log(`Tipo da multa: ${resultado.tipoMulta}`);
    console.log(`Valor da multa: R$ ${resultado.valorMulta.toFixed(2)}`);
  } else {
    console.log(`✅ VEÍCULO NÃO SERÁ MULTADO`);
    console.log(`Velocidade dentro do limite permitido`);
  }
  console.log("===============================");
}

// Exemplos de uso
console.log("=== EXEMPLOS DE USO ===\n");

// Exemplo 1: Veículo dentro do limite
console.log("Exemplo 1: Veículo respeitando o limite");
const exemplo1 = verificarMulta(400, 60, 30); // 400m em 60s = 24 km/h, limite 30 km/h
exibirResultado(exemplo1);

console.log("\n");

// Exemplo 2: Veículo com excesso leve
console.log("Exemplo 2: Veículo com excesso leve (até 20%)");
const exemplo2 = verificarMulta(1000, 60, 50); // 1000m em 60s = 60 km/h, limite 50 km/h
exibirResultado(exemplo2);

console.log("\n");

// Exemplo 3: Veículo com excesso grave
console.log("Exemplo 3: Veículo com excesso grave (20% a 50%)");
const exemplo3 = verificarMulta(2000, 60, 60); // 2000m em 60s = 120 km/h, limite 60 km/h
exibirResultado(exemplo3);

console.log("\n");

// Exemplo 4: Veículo com excesso gravíssimo
console.log("Exemplo 4: Veículo com excesso gravíssimo (acima de 50%)");
const exemplo4 = verificarMulta(3000, 60, 60); // 3000m em 60s = 180 km/h, limite 60 km/h
exibirResultado(exemplo4);

// Exporta a função para uso em outros módulos (se necessário)
if (typeof module !== "undefined" && module.exports) {
  module.exports = { verificarMulta, exibirResultado };
}
