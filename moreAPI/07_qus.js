// Create an object containing the requested own properties.
// pick({ name: "Asha", score: 0, team: "Blue" }, ["name", "score", "city"]) → { name: "Asha", score: 0 }
const assert = require("node:assert");
const { describe, it } = require("node:test");

const pick = function (object, keys) {
    const picked = {};
    for (const v of keys) {
        if (v in object) picked[v] = object[v];
    }
    return picked;
};

describe("pick", () => {
    it("pick", () => {
        assert.deepEqual(
            pick({ name: "Asha", score: 0, team: "Blue" }, [
                "name",
                "score",
                "city",
            ]),
            { name: "Asha", score: 0 },
        );
    });
});
