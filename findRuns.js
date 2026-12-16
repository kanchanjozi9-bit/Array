const e = require("./equalitychecker");

const isBelongsTo = function (runs, element) {
    const a = Math.sign(element - runs.at(-1));
    const b = Math.sign(runs.at(-1) - runs.at(-2));
    //  if (a + b === 1) return true;
    console.log(a, b);

    return a === b;
};

const findRuns = function (arr) {
    const runs = [];
    let currRun = [];
    //if (arr.length < 3) return true;
    for (const element of arr) {
        if (!isBelongsTo(runs, element, arr)) {
            console.log("yes");

            runs.push(currRun.slice());
            currRun = [];
        }
        currRun.push(element);
    }

    runs.push(currRun.slice());
    console.log(runs);

    return runs;
};

const test = function (title, expected, array) {
    const result = findRuns(array);
    const symbol = e.isObjectEqual(expected, result) ? "✅" : "❌";
    console.log(`${symbol} ${title}  `);
};

const main = function () {
    test("ascending array is same array", [[1, 2, 3, 4, 5]], [1, 2, 3, 4, 5]);
    test("desending array is same array", [[3, 2, 1]], [3, 2, 1]);
    test("same value array is same array", [[3, 3, 3]], [3, 3, 3]);
    test("an array with less than 3 elements should be same", [[1, 3]], [1, 3]);
    test(
        "create new array if direction change",
        [[1, 2, 3, 4], [3, 2], [2]],
        [1, 2, 3, 4, 3, 2, 2],
    );
};

main();
