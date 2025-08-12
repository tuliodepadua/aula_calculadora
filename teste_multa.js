// Importa a função (descomente se estiver usando módulos)
// const { verificarMulta, exibirResultado } = require('./calculadora_multa');

// Função simplificada para uso básico
function calcularMulta(distancia, tempo, limite) {
  console.log(
    `\n📊 Analisando: ${distancia}m em ${tempo}s, limite ${limite} km/h`
  );
  const resultado = verificarMulta(distancia, tempo, limite);
  exibirResultado(resultado);
  return resultado;
}

// Exemplos práticos de uso
console.log("🚗 === CALCULADORA DE MULTAS DE TRÂNSITO ===\n");

// Teste em uma via urbana (limite 40 km/h)
calcularMulta(800, 72, 40); // 40 km/h exatos

// Teste em uma rodovia (limite 80 km/h)
calcularMulta(2000, 80, 80); // 90 km/h (excesso leve)

// Teste com velocidade alta
calcularMulta(1500, 45, 60); // 120 km/h (excesso grave)

// Função para entrada personalizada
function testePersonalizado() {
  console.log("\n🔧 === TESTE PERSONALIZADO ===");

  // Simula entrada do usuário (você pode modificar estes valores)
  const distancia = 1200; // metros
  const tempo = 50; // segundos
  const limite = 50; // km/h

  console.log(`Dados inseridos:`);
  console.log(`- Distância: ${distancia} metros`);
  console.log(`- Tempo: ${tempo} segundos`);
  console.log(`- Limite: ${limite} km/h`);

  const resultado = calcularMulta(distancia, tempo, limite);

  return resultado;
}

// Executa o teste personalizado
testePersonalizado();
