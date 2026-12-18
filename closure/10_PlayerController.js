const move = function () {
    let px = 0;
    let py = 0;
    return {
        moveUp: function () {
            py++;
            return py;
        },
        moveDown: function () {
            py--;
            return py;
        },
        moveLeft: function () {
            px--;
            return px;
        },
        moveRight: function () {
            px++;
            return px;
        },
        getPosition: function () {
            console.log(px, py);
            return { x: px, y: py };
        },
    };
};

const player = move();

console.log(player.getPosition());
console.log(player.moveUp());
console.log(player.moveDown());
console.log(player.moveLeft());
console.log(player.moveRight());
console.log(player.moveRight());
console.log(player.moveUp());
console.log(player.getPosition());
