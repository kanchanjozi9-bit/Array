const assert = require("node:assert");
const { log } = require("node:console");
const { describe, it } = require("node:test");
// Return items from the first array whose values are absent from the second.

const intersection = function (firstItems, secondItems) {
    const arr = firstItems.filter((v) => secondItems.some((i) => v === i));
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] === arr[j]) arr.splice(j, 1);
        }
    }
    return arr;
};

describe("intersection", () => {
    it("intersection", () => {
        assert.deepEqual(intersection([3, 1, 3, 2], [2, 3, 4]), [3, 2]);
    });
    it("intersection", () => {
        assert.deepEqual(intersection([3, 1, 2, 1, 4], [2, 1, 5, 2]), [1, 2]);
    });
});
