const assert = require("node:assert");
const { describe, it } = require("node:test");
// Return items from the first array whose values are absent from the second.

const difference = function (items, excludedItems) {
    return items.filter((v) => !excludedItems.some((i) => v === i));
};

describe("difference", () => {
    it("difference", () => {
        assert.deepEqual(difference([3, 1, 2, 1], [2, 3]), [1, 1]);
    });
    it("difference", () => {
        assert.deepEqual(difference([3, 1, 2, 1], [2, 1]), [3]);
    });
    it("difference", () => {
        assert.deepEqual(difference([1, 1, 1, 1], [1]), []);
    });
});
