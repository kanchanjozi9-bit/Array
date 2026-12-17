const assert = require("node:assert");
const { describe, it } = require("node:test");

//Skip items from the start while the predicate returns false.

const dropWhile = function (items, predicate) {
    for (let i = 0; i < items.length; i++) {
        if (!predicate(items[i])) return items.slice(i);
    }
};

describe("dropWhile", () => {
    it("dropWhile", () => {
        assert.deepEqual(
            dropWhile([2, 4, 1, 6], (n) => n % 2 === 0),
            [1, 6],
        );
    });
});
