// Return the first count items.
const assert = require("node:assert");
const { describe, it } = require("node:test");

const take = (items, count) => items.slice(0, -count);

describe("take", () => {
    it("take", () => {
        assert.deepEqual(take([10, 20, 30, 40], 2), [10, 20]);
    });
});
