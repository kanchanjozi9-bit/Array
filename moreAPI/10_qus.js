// Return items from the start while the predicate returns true.

const assert = require("node:assert");
const { describe, it } = require("node:test");

// Keep only truthy values in their original order.

const takeWhile = function (items, predicate) {
    const arr = [];

    for (let i = 0; i < items.length; i++) {
        if (!predicate(items[i])) return arr;
        arr.push(items[i]);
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
