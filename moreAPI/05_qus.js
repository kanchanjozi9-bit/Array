// 5.Skip the first count items and return the rest.
const assert = require("node:assert");
const { describe, it } = require("node:test");

// drop([10, 20, 30, 40], 2) → [30, 40]
const drop = (items, count) => items.slice(count);

describe("drop", () => {
    it("drop", () => {
        assert.deepEqual(drop([10, 20, 30, 40], 2), [30, 40]);
    });
});
