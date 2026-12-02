#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   - addition / +       adição
 *   - subtraction / -  subtração
 *   - multiplication / x  multiplicação
 *   - division / /    divisão
 *   - modulo / %         resto da divisão
 *   - power / ^          potenciação
 *   - squareRoot         raiz quadrada
 *
 * Uso:
 *   node src/calculator.js <operação> <a> <b>
 *   node src/calculator.js addition 2 3
 *   node src/calculator.js squareRoot 16
 */

// Adição: retorna a + b
function addition(a, b) {
  return a + b;
}

// Subtração: retorna a - b
function subtraction(a, b) {
  return a - b;
}

// Multiplicação: retorna a * b
function multiplication(a, b) {
  return a * b;
}

// Divisão: retorna a / b (lança erro se b for zero)
function division(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

// Módulo: retorna o resto de a / b (lança erro se b for zero)
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

// Potência: retorna base elevada a exponent
function power(base, exponent) {
  return Math.pow(base, exponent);
}

// Raiz quadrada: retorna a raiz de n (lança erro se n for negativo)
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Não é possível calcular a raiz quadrada de número negativo.');
  }
  return Math.sqrt(n);
}

const operations = {
  addition,
  '+': addition,
  subtraction,
  '-': subtraction,
  multiplication,
  x: multiplication,
  division,
  '/': division,
  modulo,
  '%': modulo,
  power,
  '^': power,
  squareRoot,
};

function main(args) {
  const [op, rawA, rawB] = args;
  const fn = operations[op];
  const a = Number(rawA);
  const b = Number(rawB);

  // squareRoot recebe 1 operando; as demais recebem 2
  const expectedArgs = fn ? fn.length + 1 : 0;

  if (!fn || args.length !== expectedArgs || Number.isNaN(a) || (fn.length === 2 && Number.isNaN(b))) {
    console.error('Uso: node src/calculator.js <addition|subtraction|multiplication|division|modulo|power> <a> <b>');
    console.error('     node src/calculator.js squareRoot <n>');
    process.exit(1);
  }

  try {
    console.log(fn(a, b));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { addition, subtraction, multiplication, division, modulo, power, squareRoot };
