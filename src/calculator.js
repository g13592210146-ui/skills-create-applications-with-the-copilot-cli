#!/usr/bin/env node

// Supports addition (+), subtraction (-), multiplication (*, ×), and division (/, ÷).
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
    default:
      throw new Error(`Unsupported operator: ${operator}`);
  }
}

function runCli(args) {
  if (args.length !== 3) {
    console.error('Usage: node src/calculator.js <number> <operator> <number>');
    process.exitCode = 1;
    return;
  }

  const [leftText, operator, rightText] = args;
  const left = Number(leftText);
  const right = Number(rightText);

  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    console.error('Both operands must be finite numbers.');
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

module.exports = { add, subtract, multiply, divide, calculate };
