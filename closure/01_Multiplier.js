const makeMultiplier = function (num) {
    return function (vlue) {
        return vlue * num;
    };
};

const double = makeMultiplier(2);
const triple = makeMultiplier(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15
