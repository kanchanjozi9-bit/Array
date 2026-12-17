const assert = require("node:assert");
const { describe, it } = require("node:test");

//Keep one copy of each run of consecutive equal values.

const dedupe = function (items) {
    const arr = [];
    for (const v of items) {
        if (arr.at(-1) !== v) arr.push(v);
    }
    return arr;
};

describe("dedupe", () => {
    it("dedupe", () => {
        assert.deepEqual(dedupe([1, 1, 2, 2, 1, 1]), [1, 2, 1]);
    });
});
