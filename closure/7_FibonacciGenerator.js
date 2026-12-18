const FibonacciGenerator = function () {
    let first = 0;
    let sec = 1;

    return function () {
        const value = first;
        first = sec;
        sec = first + value;
        return value;
    };
};

const series = FibonacciGenerator();

console.log(series());
console.log(series());
console.log(series());
console.log(series());
console.log(series());
console.log(series());
console.log(series());
console.log(series());
