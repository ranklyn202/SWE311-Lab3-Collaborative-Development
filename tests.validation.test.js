const test = require("node:test");
const assert = require("node:assert");
const { validateUsername, validatePassword } = require("../src/validation");

test("accepts a valid username", () => {
  assert.strictEqual(validateUsername("Franklyn"), true);
});

test("rejects a short username", () => {
  assert.strictEqual(validateUsername("Jo"), false);
});

test("rejects a non-string username", () => {
  assert.strictEqual(validateUsername(123), false);
});

test("rejects an empty username", () => {
  assert.strictEqual(validateUsername("   "), false);
});

test("accepts a valid password", () => {
  assert.strictEqual(validatePassword("secret123"), true);
});

test("rejects a short password", () => {
  assert.strictEqual(validatePassword("abc"), false);
});

test("rejects a non-string password", () => {
  assert.strictEqual(validatePassword(123), false);
});
