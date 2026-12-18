const BoundedCounter = function (min, max) {
    return {
        increement: function () {
            return min >= max ? max : min++;
        },
        decreement: function () {
            return max <= min ? min : max--;
        },
    };
};

const count = BoundedCounter(3, 6);
console.log(count.increement());
console.log(count.increement());
console.log(count.increement());
console.log(count.increement());
console.log(count.increement());
console.log(count.increement());
console.log(count.increement());

const countDec = BoundedCounter(3, 6);
console.log(countDec.decreement());
console.log(countDec.decreement());
console.log(countDec.decreement());
console.log(countDec.decreement());
console.log(countDec.decreement());
console.log(countDec.decreement());
console.log(countDec.decreement());
