const makeCountdown = function (start) {
    return function () {
        if (start === 0) return 0;
        return start--;
    };
};

const countdown = makeCountdown(3);

console.log(countdown()); // 3
console.log(countdown()); // 2
console.log(countdown()); // 1
console.log(countdown()); // 0
console.log(countdown()); // 0
