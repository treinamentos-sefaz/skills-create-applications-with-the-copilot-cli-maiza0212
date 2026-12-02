#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   - addition / +       adição
 *   - subtraction / -  subtração
 *   - multiplication / x  multiplicação
 *   - division / /    divisão
 *
 * Uso:
 *   node src/calculator.js <operação> <a> <b>
 *   node src/calculator.js addition 2 3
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

const operations = {
  addition,
  '+': addition,
  subtraction,
  '-': subtraction,
  multiplication,
  x: multiplication,
  division,
  '/': division,
};

function main(args) {
  const [op, rawA, rawB] = args;
  const fn = operations[op];
  const a = Number(rawA);
  const b = Number(rawB);

  if (!fn || args.length !== 3 || Number.isNaN(a) || Number.isNaN(b)) {
    console.error('Uso: node src/calculator.js <addition|subtraction|multiplication|division> <a> <b>');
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

module.exports = { addition, subtraction, multiplication, division };
