const assert = require("node:assert");
const { describe, it } = require("node:test");

// Split the array into consecutive groups of size items.

const chunk = (items, size) => {
    const result = [];
    for (let i = 0; i < items.length; i = i + size) {
        result.push(items.slice(i, i + size));
    }
    return result;
};

describe("chunk", () => {
    it("chunk", () => {
        assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
    });
});
