const assert = require("node:assert");
const { describe, it } = require("node:test");

// 1.Split the array into consecutive groups.
// partitionBy([1, 3, 2, 4, 5], n => n % 2) → [[1, 3], [2, 4], [5]]

const partitionBy = function (items, selectKey) {
    const groups = [];
    let newRow = [];
    for (let i = 0; i < items.length; i++) {
        const r1 = selectKey(items[i]);
        const r2 = selectKey(items[i + 1]);
        if (r1 === r2) {
            newRow.push(items[i]);
            continue;
        }
        newRow.push(items[i]);
        groups.push(newRow.slice());
        newRow = [];
    }

    return groups;
};

//console.log(partitionBy([1, 3, 2, 4, 5, 7, 8], (n) => n % 2));

describe("partition by", () => {
    it("group by mode 2", () => {
        assert.deepEqual(
            partitionBy([1, 3, 2, 4, 5], (n) => n % 2),
            [[1, 3], [2, 4], [5]],
        );
    });
    it("group by mode 2", () => {
        assert.deepEqual(
            partitionBy([1, 3, 2, 4, 5, 7, 8], (n) => n % 2),
            [[1, 3], [2, 4], [5, 7], [8]],
        );
    });
    it("group by mode 3", () => {
        assert.deepEqual(
            partitionBy([6, 3, 9, 7, 4, 11, 8], (n) => n % 3),
            [
                [6, 3, 9],
                [7, 4],
                [11, 8],
            ],
        );
    });
});
