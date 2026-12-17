// Return items from the start while the predicate returns true.

const assert = require("node:assert");
const { describe, it } = require("node:test");

// Keep only truthy values in their original order.

const takeWhile = function (items, predicate) {
    const arr = [];

    for (const value of items) {
        if (!predicate(value)) return arr;
        arr.push(value);
    }

    return arr;
};

describe("takeWhile", () => {
    it("takeWhile", () => {
        assert.deepEqual(
            takeWhile([2, 4, 1, 6], (n) => n % 2 === 0),
            [2, 4],
        );
    });
});
