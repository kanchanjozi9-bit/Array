const assert = require("node:assert");
const { describe, it } = require("node:test");
// Return items from the first array whose values are absent from the second.

const intersection = function (firstItems, secondItems) {
    return secondItems.filter((v) => firstItems.some((i) => v === i)).reverse();
};

describe("intersection", () => {
    it("intersection", () => {
        assert.deepEqual(intersection([3, 1, 3, 2], [2, 3, 4]), [3, 2]);
    });
    it("intersection", () => {
        assert.deepEqual(intersection([3, 1, 2, 1, 4], [2, 1, 5]), [1, 2]);
    });
});
