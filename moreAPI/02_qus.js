const assert = require("node:assert");
const { describe, it } = require("node:test");

// 2.Sort the items by the values returned by the selector.

const orderBy = function (items, selectValue, direction) {
    if (direction === "desc")
        return items.toSorted((l, r) => selectValue(r) - selectValue(l));
    return items.toSorted((l, r) => selectValue(l) - selectValue(r));
};

describe("order by", () => {
    it("order by desc", () => {
        assert.deepEqual(
            orderBy(["ant", "elephant", "cat"], (word) => word.length, "desc"),
            ["elephant", "ant", "cat"],
        );
    });
    it("order by asc", () => {
        assert.deepEqual(
            orderBy(["ant", "elephant", "cat"], (word) => word.length, "asc"),
            ["ant", "cat", "elephant"],
        );
    });
});
