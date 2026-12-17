const assert = require("node:assert");
const { describe, it } = require("node:test");

// Keep only truthy values in their original order.

const compact = (items) => items.filter((n) => Boolean(n) === true);

describe("compact", () => {
    it("compact", () => {
        assert.deepEqual(compact([0, "0", false, 2, "", null, "hi", []]), [
            "0",
            2,
            "hi",
            [],
        ]);
    });
});
