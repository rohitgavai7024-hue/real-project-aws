
const test = require("node:test");
const assert = require("node:assert");
const calculator = require("./calculator");

test("Addition", () => {
    assert.strictEqual(calculator.add(10, 5), 15);
});

test("Subtraction", () => {
    assert.strictEqual(calculator.subtract(10, 5), 5);
});

test("Multiplication", () => {
    assert.strictEqual(calculator.multiply(10, 5), 50);
});

test("Division", () => {
    assert.strictEqual(calculator.divide(10, 5), 2);
});

test("Division by zero", () => {
    assert.throws(() => calculator.divide(10, 0));
});
