const test = require("node:test");
const assert = require("node:assert");
const { getUserName } = require("../src/user");

test("returns the original username", () => {
  assert.strictEqual(getUserName(), "Jeremiah");
});
