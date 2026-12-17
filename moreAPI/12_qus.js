const assert = require("node:assert");
const { describe, it } = require("node:test");

//Return each value once, in the order it first appears.

const distinct = function (items) {
    const arr = [];
    for (const v of items) {
        if (!arr.includes(v)) arr.push(v);
    }
    return arr;
};

describe("distinct", () => {
    it("distinct", () => {
        assert.deepEqual(distinct([3, 1, 3, 2, 1]), [3, 1, 2]);
    });
});
