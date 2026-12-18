const makeRangeValidator = function (lowerBound, upperBound) {
    return function (value) {
        return value > lowerBound && value < upperBound;
    };
};

const inRange = makeRangeValidator(1, 5);
console.log(inRange(4));
console.log(inRange(9));

const inRangeOf100 = makeRangeValidator(0, 100);
console.log(inRangeOf100(80));
console.log(inRangeOf100(110));
