const test = require("node:test");
const assert = require("node:assert");
const { validateUsername } = require("../src/validation");

test("accepts a valid username", () => {
  assert.strictEqual(validateUsername("Joseph"), true);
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
