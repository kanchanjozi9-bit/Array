const sequences = function (initial, transitionFn) {
    let state = initial;
    return function () {
        const old = transitionFn(state);
        state++;
        return old;
    };
};

const squre = sequences(1, (n) => n * n);

console.log(squre());
console.log(squre());
console.log(squre());
console.log(squre());
console.log(squre());
console.log(squre());

const powerThree = sequences(1, (n) => n * n * n);

console.log([1, 2, 3, 4, 5].map(powerThree));
