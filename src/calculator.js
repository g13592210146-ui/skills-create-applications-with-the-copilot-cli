#!/usr/bin/env node

// Supports addition (+), subtraction (-), multiplication (*, ×), division (/, ÷),
// modulo (%), exponentiation (^), and square root (sqrt, √).
function add(left, right) {
  return left + right;
}

function subtract(left, right) {
  return left - right;
}

function multiply(left, right) {
  return left * right;
}

function divide(left, right) {
  if (right === 0) {
    throw new Error('Division by zero is not allowed.');
  }

  return left / right;
}

function modulo(a, b) {
  if (b === 0) {
    throw new Error('Modulo by zero is not allowed.');
  }

  return a % b;
}

function power(base, exponent) {
  return base ** exponent;
}

function squareRoot(n) {
  if (n < 0) {
    throw new Error('Square root of a negative number is not allowed.');
  }

  return Math.sqrt(n);
}

function calculate(left, operator, right) {
  switch (operator) {
    case '+':
      return add(left, right);
    case '-':
      return subtract(left, right);
    case '*':
    case '×':
      return multiply(left, right);
    case '/':
    case '÷':
      return divide(left, right);
    case '%':
      return modulo(left, right);
    case '^':
      return power(left, right);
    case 'sqrt':
    case '√':
      return squareRoot(left);
    default:
      throw new Error(`Unsupported operator: ${operator}`);
  }
}

function runCli(args) {
  if (args.length !== 2 && args.length !== 3) {
    console.error(
      'Usage: node src/calculator.js <number> <operator> <number> | node src/calculator.js sqrt <number>',
    );
    process.exitCode = 1;
    return;
  }

  const isSquareRoot = args.length === 2;
  const startsWithSquareRoot =
    isSquareRoot && (args[0] === 'sqrt' || args[0] === '√');
  const endsWithSquareRoot =
    isSquareRoot && (args[1] === 'sqrt' || args[1] === '√');

  if (isSquareRoot && !startsWithSquareRoot && !endsWithSquareRoot) {
    console.error(
      'Usage: node src/calculator.js <number> <operator> <number> | node src/calculator.js sqrt <number>',
    );
    process.exitCode = 1;
    return;
  }

  const operator = isSquareRoot
    ? startsWithSquareRoot
      ? args[0]
      : args[1]
    : args[1];
  const leftText = isSquareRoot
    ? startsWithSquareRoot
      ? args[1]
      : args[0]
    : args[0];
  const left = Number(leftText);
  const right = isSquareRoot ? undefined : Number(args[2]);

  if (!Number.isFinite(left) || (!isSquareRoot && !Number.isFinite(right))) {
    console.error(
      isSquareRoot
        ? 'The operand must be a finite number.'
        : 'Both operands must be finite numbers.',
    );
    process.exitCode = 1;
    return;
  }

  try {
    console.log(calculate(left, operator, right));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

if (require.main === module) {
  runCli(process.argv.slice(2));
}

module.exports = {
  add,
  subtract,
  multiply,
  divide,
  modulo,
  power,
  squareRoot,
  calculate,
};
