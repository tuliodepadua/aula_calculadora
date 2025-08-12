# 🚗 Calculadora de Multas de Trânsito

Este projeto contém uma função JavaScript que calcula a velocidade de um veículo baseada no espaço percorrido e tempo gasto, determinando se o veículo será multado de acordo com o limite de velocidade estabelecido.

## 📁 Arquivos do Projeto

- `calculadora_multa.js` - Função principal com exemplos de uso
- `teste_multa.js` - Testes adicionais e uso simplificado
- `calculadora_multa.html` - Interface web para usar a calculadora
- `README.md` - Esta documentação

## 🔧 Como Funciona

### Função Principal: `verificarMulta(espaco, tempo, limiteVelocidade)`

**Parâmetros:**
- `espaco` (number): Distância percorrida em metros
- `tempo` (number): Tempo gasto em segundos  
- `limiteVelocidade` (number): Limite de velocidade em km/h

**Retorna:**
Um objeto com as seguintes propriedades:
- `velocidadeCalculada`: Velocidade em km/h (arredondada para 2 casas decimais)
- `limiteVelocidade`: Limite informado
- `excesso`: Velocidade excedente (0 se não houver)
- `seraMultado`: Boolean indicando se será multado
- `tipoMulta`: Tipo da multa (Leve, Grave, Gravíssima ou null)
- `valorMulta`: Valor da multa em reais
- `percentualExcesso`: Percentual de excesso sobre o limite

### Fórmulas Utilizadas

1. **Velocidade em m/s**: `velocidade = espaço / tempo`
2. **Conversão para km/h**: `velocidade_kmh = velocidade_ms × 3.6`
3. **Excesso**: `excesso = velocidade_calculada - limite`
4. **Percentual de excesso**: `(excesso / limite) × 100`

### Classificação das Multas

- **Leve**: Até 20% acima do limite - R$ 130,16
- **Grave**: 20% a 50% acima do limite - R$ 195,23  
- **Gravíssima**: Acima de 50% do limite - R$ 880,41

## 🚀 Como Usar

### 1. No Node.js (Terminal)

```bash
# Execute o arquivo principal
node calculadora_multa.js

# Ou execute os testes
node teste_multa.js
```

### 2. No Navegador

Abra o arquivo `calculadora_multa.html` no seu navegador para usar a interface visual.

### 3. Importar em Outros Projetos

```javascript
// Se usando módulos CommonJS
const { verificarMulta, exibirResultado } = require('./calculadora_multa');

// Exemplo de uso
const resultado = verificarMulta(1000, 60, 50); // 1km em 1min, limite 50km/h
console.log(resultado);
```

## 📊 Exemplos

### Exemplo 1: Veículo dentro do limite
```javascript
verificarMulta(400, 60, 30); 
// 400m em 60s = 24 km/h, limite 30 km/h
// Resultado: Não será multado
```

### Exemplo 2: Excesso leve
```javascript
verificarMulta(1000, 60, 50);
// 1000m em 60s = 60 km/h, limite 50 km/h
// Resultado: Multa leve - R$ 130,16
```

### Exemplo 3: Excesso grave  
```javascript
verificarMulta(2000, 60, 60);
// 2000m em 60s = 120 km/h, limite 60 km/h
// Resultado: Multa gravíssima - R$ 880,41
```

## ⚠️ Validações

A função inclui validações para:
- Valores negativos ou zero
- Tipos de dados incorretos
- Divisão por zero

## 💡 Casos de Uso

- Sistemas de monitoramento de velocidade
- Aplicativos de trânsito
- Simuladores educacionais
- Ferramentas para autoescolas
- Análise de dados de tráfego

## 🛠️ Personalização

Você pode facilmente modificar:
- Valores das multas (variável `valorMulta`)
- Percentuais para classificação das multas
- Adicionar novos tipos de multa
- Incluir outras penalidades (pontos na carteira, etc.)

---

**Desenvolvido em JavaScript** | **Compatível com Node.js e Navegadores**
