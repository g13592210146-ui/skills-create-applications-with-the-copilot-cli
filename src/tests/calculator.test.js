const test = require('node:test');
const assert = require('node:assert/strict');

const { add, subtract, multiply, divide, calculate } = require('../calculator');

test('addition', async (t) => {
  await t.test('adds the example operands', () => {
    assert.equal(add(2, 3), 5);
  });

  await t.test('handles zero, negative, and decimal operands', () => {
    assert.equal(add(0, 7), 7);
    assert.equal(add(-4, 10), 6);
    assert.equal(add(1.25, 2.5), 3.75);
  });
});

test('subtraction', async (t) => {
  await t.test('subtracts the example operands', () => {
    assert.equal(subtract(10, 4), 6);
  });

  await t.test('handles negative results, zero, and decimals', () => {
    assert.equal(subtract(3, 8), -5);
    assert.equal(subtract(5, 0), 5);
    assert.equal(subtract(4.5, 1.25), 3.25);
  });
});

test('multiplication', async (t) => {
  await t.test('multiplies the example operands', () => {
    assert.equal(multiply(45, 2), 90);
  });

  await t.test('handles zero, negative, and decimal operands', () => {
    assert.equal(multiply(0, 12), 0);
    assert.equal(multiply(-3, 4), -12);
    assert.equal(multiply(1.5, 2), 3);
  });
});

test('division', async (t) => {
  await t.test('divides the example operands', () => {
    assert.equal(divide(20, 5), 4);
  });

  await t.test('handles zero, negative, and decimal operands', () => {
    assert.equal(divide(0, 4), 0);
    assert.equal(divide(-12, 3), -4);
    assert.equal(divide(7.5, 2.5), 3);
  });

  await t.test('throws a clear error when dividing by zero', () => {
    assert.throws(() => divide(1, 0), {
      message: 'Division by zero is not allowed.',
    });
    assert.throws(() => divide(1, -0), {
      message: 'Division by zero is not allowed.',
    });
  });
});

test('calculate dispatches all supported operators', () => {
  assert.equal(calculate(2, '+', 3), 5);
  assert.equal(calculate(10, '-', 4), 6);
  assert.equal(calculate(45, '*', 2), 90);
  assert.equal(calculate(45, '×', 2), 90);
  assert.equal(calculate(20, '/', 5), 4);
  assert.equal(calculate(20, '÷', 5), 4);
});

test('calculate rejects unsupported operators', () => {
  assert.throws(() => calculate(2, '%', 3), {
    message: 'Unsupported operator: %',
  });
});
